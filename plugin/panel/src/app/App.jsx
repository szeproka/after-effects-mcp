import React from 'react';
import { LangProvider, useLang } from './i18n';
import { StatusBar } from '../components/shell/StatusBar';
import { TabBar } from '../components/shell/TabBar';
import { ConfirmDialog } from '../components/shell/ConfirmDialog';
import { SettingsScreen } from '../screens/SettingsScreen';
import { ActivityScreen } from '../screens/ActivityScreen';
import { WizardScreen } from '../screens/WizardScreen';
import { ConnectionDrawer } from '../screens/ConnectionDrawer';
import { ToolsScreen } from '../screens/ToolsScreen';
import { ToolApprovalDialog } from '../components/tools/ToolApprovalDialog';
import { QuestionFormDialog } from '../components/tools/QuestionFormDialog';
import { questionsFromElicitationSchema } from '../lib/questionForm';
import { createPanelFileDropGuard } from '../lib/panelFileDrop';
import { revertToPreviousCheckpoint } from '../lib/activityModel';
import { createMcpClient } from '../cep/mcpClient';
import { createToolsApi } from '../cep/toolsApi';
import { chooseWorkDirectory } from '../cep/toolFileDialogs.js';
import { createPanelUpdateChecker, PANEL_UPDATE_DISMISSED, showPanelUpdate } from '../lib/panelUpdates.js';
import { PanelUpdateBanner } from '../components/shell/PanelUpdate';
import { openExternal } from '../lib/externalLinks.js';
import { useActivity } from '../cep/useActivity';
import { isWizardDone, markWizardDone, clearWizardDone } from '../cep/firstRun';
import { useWizardWiring } from './wizardWiring';
import { runDiagnostics } from '../cep/diagnostics';
import { copyText } from '../lib/clipboard';
import { copyWizardConfig } from '../lib/wizardCopy.js';
import { createHostController, loadSavedPort, savePort, DEFAULT_PORT, isValidPort } from '../cep/hostBridge';
import { httpConfigFor } from '../cep/externalClients.js';
import pkg from '../../package.json';
import { buildLogExport, exportFileName, keepLogLine } from '../lib/logExport.js';
import { writeLogExport, revealInExplorer } from '../cep/logExportFs.js';
import { createPlatformAdapter } from '../cep/platform/index.js';
import { readCepSystemPath } from '../cep/platform/paths.js';
import { createElicitationCoordinator } from '../lib/elicitationCoordinator.js';
import { createHostConversation } from '../lib/hostConversation.js';
import { createHostApprovalBridge } from '../lib/hostApprovalBridge.js';
import { decideToolPlan } from '../../../shared/tool-approval.mjs';

const T = {
  zh: {
    connected: '服务运行中',
    starting: '正在启动...',
    error: '服务故障',
    paused: '已暂停 — AI 操作已被拦截',
    pauseAll: '暂停所有 AI 操作',
    resume: '恢复',
    activity: '活动',
    tools: '工具',
    settings: '设置',
    actEmptyT: '还没有操作记录',
    actEmptyB: 'AI 客户端执行的每个 AE 操作都会出现在这里。',
    regenTitle: '重新生成访问 Token？',
    regenBody: '所有已连接的 AI 客户端会立即失去访问权限，需要重启它们才能重新连接。',
    regenConfirm: '重新生成',
    approvalSyncError: '审批档位未同步，请重载面板后再操作',
    cancel: '取消',
  },
  en: {
    connected: 'Service running',
    starting: 'Starting...',
    error: 'Service error',
    paused: 'Paused — AI actions are blocked',
    pauseAll: 'Pause all AI actions',
    resume: 'Resume',
    activity: 'Activity',
    tools: 'Tools',
    settings: 'Settings',
    actEmptyT: 'No activity yet',
    actEmptyB: 'Every AE operation by an AI client will appear here.',
    regenTitle: 'Regenerate access token?',
    regenBody: 'Every connected AI client loses access immediately and must be restarted to reconnect.',
    regenConfirm: 'Regenerate',
    approvalSyncError: 'Approval mode is not synced. Reload the panel before continuing.',
    cancel: 'Cancel',
  },
};

const pkgVersion = pkg.version;
// Tool calls made from the panel's own Tools tab ask before they write.
const PANEL_CONVERSATION = { label: 'panel', approvalTier: 'manual' };

function readPref(key, fallback) {
  try {
    const v = window.localStorage.getItem(key);
    return v || fallback;
  } catch (e) { return fallback; }
}
function writePref(key, value) {
  try { window.localStorage.setItem(key, value); } catch (e) { /* best-effort */ }
}

function cepRequire(mod) {
  if (window.cep_node && window.cep_node.require) return window.cep_node.require(mod);
  if (window.require) return window.require(mod);
  return null;
}

function Shell({ cs }) {
  const { lang, setLang } = useLang();
  const t = T[lang];
  const [tab, setTab] = React.useState('activity');
  const [status, setStatus] = React.useState({ state: 'starting', port: DEFAULT_PORT, error: null });
  const [workDir, setWorkDir] = React.useState('');
  const [workDirError, setWorkDirError] = React.useState('');
  const [paused, setPaused] = React.useState(false);
  const [logs, setLogs] = React.useState([]);
  const panelLogRef = React.useRef(null);
  const ctrl = React.useRef(null);
  const getHost = React.useCallback(() => (ctrl.current ? ctrl.current.getHost() : null), []);
  const hostConversation = React.useMemo(() => createHostConversation({
    getHost, getWorkContext: () => getHost()?.getInstanceInfo?.(),
  }), [getHost]);
  const hostApprovalBridge = React.useMemo(() => createHostApprovalBridge(), []);
  const [hostConversationError, setHostConversationError] = React.useState('');
  const runHostConversationSync = React.useCallback((operation) => {
    try {
      const value = operation();
      setHostConversationError('');
      return value;
    } catch (error) {
      const message = error?.message || String(error);
      setHostConversationError(message);
      panelLogRef.current?.(`Host conversation sync failed: ${message}`);
      return null;
    }
  }, []);

  // First-run wizard
  const [wizardDone, setWizardDone] = React.useState(() => isWizardDone(window.localStorage));
  const [wizStep, setWizStep] = React.useState(1);

  // Connection drawer + diagnostics
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [connInfo, setConnInfo] = React.useState(null);
  const [diagnostics, setDiagnostics] = React.useState(null);

  // Activity feed (in-process subscription)
  const { events, clear } = useActivity(getHost);

  // Settings: live client registry + token regeneration
  const [clients, setClients] = React.useState([]);
  const [mcpSessions, setMcpSessions] = React.useState([]);
  const [confirmRegen, setConfirmRegen] = React.useState(false);
  const [tokenEpoch, setTokenEpoch] = React.useState(0);

  const platform = React.useMemo(() => createPlatformAdapter(), []);
  const [logLevel, setLogLevel] = React.useState(() => readPref('ae_mcp_log_level', 'info'));
  const logLevelRef = React.useRef(logLevel);
  logLevelRef.current = logLevel;
  const elicitationCoordinator = React.useMemo(() => createElicitationCoordinator({
    resolveApproval: (_request, { plan }) => decideToolPlan({
      tier: PANEL_CONVERSATION.approvalTier,
      plan,
    }),
    // Generic MCP elicitation reaches the visible question form (#219); only
    // schemas the form cannot faithfully render are declined. Permission tier
    // is deliberately not consulted: automatic modes never answer questions.
    presentGenericForm: (request) => {
      const built = questionsFromElicitationSchema(
        request && request.message,
        request && request.requestedSchema,
      );
      if (!built.ok) return { action: 'decline', content: {} };
      return {
        kind: 'question-form',
        title: (request && request.message) || '',
        questions: built.questions,
      };
    },
  }), []);
  const [toolApproval, setToolApproval] = React.useState(() => elicitationCoordinator.snapshot());
  React.useEffect(() => elicitationCoordinator.subscribe(setToolApproval), [elicitationCoordinator]);
  React.useEffect(() => () => {
    elicitationCoordinator.dispose();
  }, [elicitationCoordinator]);
  // Panel-lifetime navigation guard (#208): file drops must never navigate the
  // CEP WebView, on any tab. Text/URL drags keep their native behavior.
  React.useEffect(() => {
    const guard = createPanelFileDropGuard({ target: window });
    return guard.dispose;
  }, []);
  React.useEffect(() => {
    if (status.state !== 'ok') return;
    runHostConversationSync(() => hostConversation.ensureConversation(PANEL_CONVERSATION));
  }, [hostConversation, runHostConversationSync, status.state]);
  const resolveHostConversationContext = React.useCallback((conversationId) => {
    const current = hostConversation.currentConversation();
    if (!current || current.id !== conversationId) return null;
    return {
      conversationId,
      conversationLabel: current.label || PANEL_CONVERSATION.label,
    };
  }, [hostConversation]);
  React.useEffect(() => {
    if (status.state !== 'ok') {
      hostApprovalBridge.detach();
      return undefined;
    }
    const host = getHost();
    const approvals = host && host.mcp && host.mcp.approvals;
    hostApprovalBridge.attach({
      approvals,
      coordinator: elicitationCoordinator,
      resolveConversationContext: resolveHostConversationContext,
    });
    return () => hostApprovalBridge.detach();
  }, [elicitationCoordinator, getHost, hostApprovalBridge, resolveHostConversationContext, status.state]);
  const checkPanelUpdate = React.useMemo(() => createPanelUpdateChecker({ requestJson: platform.requestJson, readPref, writePref }), [platform]);
  const [panelUpdate, setPanelUpdate] = React.useState({ status: 'checking' });
  const [panelRecheck, setPanelRecheck] = React.useState(0);
  const [dismissedRelease, setDismissedRelease] = React.useState(() => readPref(PANEL_UPDATE_DISMISSED, ''));
  React.useEffect(() => {
    let alive = true;
    setPanelUpdate({ status: 'checking' });
    checkPanelUpdate(pkgVersion, { force: panelRecheck > 0 }).then((result) => { if (alive) setPanelUpdate(result); });
    return () => { alive = false; };
  }, [checkPanelUpdate, panelRecheck]);
  const openPanelRelease = () => openExternal(panelUpdate.url, { onFailure: () => {
    setTab('settings');
    setPanelUpdate((value) => ({ ...value, openFailed: true }));
  } });
  const extRoot = React.useMemo(() => readCepSystemPath({ cs, platform }), [cs, platform]);
  const hostPortRef = React.useRef(status.port);
  hostPortRef.current = status.port;
  const mcp = React.useMemo(() => createMcpClient({
    extRoot,
    getHost,
    getPort: () => hostPortRef.current,
    getConversation: () => hostConversation.ensureConversation(PANEL_CONVERSATION),
  }), [extRoot, getHost, hostConversation]);
  const toolsApi = React.useMemo(() => createToolsApi(mcp), [mcp]);
  React.useEffect(() => () => mcp.stop(), [mcp]);

  const applyWorkDirectory = async (directory) => {
    try {
      setWorkDir(await ctrl.current.refreshWorkDirectory(directory));
      setWorkDirError('');
      // Rebind the Tools tab to the new directory.
      runHostConversationSync(() => {
        hostConversation.closeConversation();
        return hostConversation.ensureConversation(PANEL_CONVERSATION);
      });
    } catch (error) { setWorkDirError(error.message || String(error)); }
  };

  // Note: the log-level filter is intentionally applied at append time only; existing buffered lines are unaffected by later level changes.
  const pushLog = React.useCallback((m) => {
    const message = String(m ?? '');
    const host = getHost();
    try {
      if (host && host.hostLog && typeof host.hostLog.record === 'function') {
        const level = /error|failed|exception/i.test(message)
          ? 'error'
          : (/warn|timeout|unavailable/i.test(message) ? 'warn' : 'info');
        host.hostLog.record({ source: 'panel', level, message });
      }
    } catch (error) {
      // Logging must never change the panel's existing error path.
    }
    if (!keepLogLine(logLevelRef.current, message)) return;
    setLogs((xs) => [...xs.slice(-199), `[${new Date().toLocaleTimeString()}] ${message}`]);
  }, [getHost]);
  panelLogRef.current = pushLog;

  const exportLogs = React.useCallback(async () => {
    try {
      const host = getHost();
      let diagnosticItems;
      let diagnosticsError = null;
      try {
        diagnosticItems = await runDiagnostics({
          getHost,
          port: status.port,
          fs: cepRequire('fs'),
          fetchImpl: window.fetch.bind(window),
          platform,
        });
      } catch (error) {
        diagnosticsError = error?.message || String(error);
      }
      const safeValue = (read, fallback = undefined) => {
        try { return read(); } catch (error) { return fallback; }
      };
      const connection = (host && typeof host.getConnectionInfo === 'function')
        ? safeValue(() => host.getConnectionInfo(), {})
        : (connInfo || {});
      const hostLog = host && host.hostLog;
      const hostLogStats = hostLog && typeof hostLog.stats === 'function'
        ? (safeValue(() => hostLog.stats(), {}) || {})
        : {};
      const logsDir = hostLogStats.dir || platform.paths.logsRoot;
      const processApi = window.cep_node?.process || globalThis.process || {};
      let aeApp = {};
      try {
        const env = cs.getHostEnvironment ? (cs.getHostEnvironment() || {}) : {};
        // Identity fields only; appSkinInfo is a UI palette and just noise here.
        for (const key of ['appName', 'appId', 'appVersion', 'appLocale', 'appUILocale', 'isAppOnline']) {
          if (env[key] !== undefined) aeApp[key] = env[key];
        }
      } catch (error) { aeApp = {}; }
      let cepVersion = '-';
      try {
        const apiVersion = cs.getCurrentApiVersion ? cs.getCurrentApiVersion() : null;
        const parts = [apiVersion?.major, apiVersion?.minor, apiVersion?.micro];
        if (parts.every((part) => part !== undefined && part !== null && part !== '')) cepVersion = parts.join('.');
      } catch (error) { /* best effort */ }
      // OS identity comes from the platform adapter (no direct `os` module in
      // business code — see scripts/package/test/no-platform-leaks.test.mjs);
      // the Chromium UA line in the same header carries the OS release.
      const osInfo = { platform: platform.id || '-' };
      const text = buildLogExport({
        panelLogs: logs,
        hostInfo: {
          hostVersion: connection.hostVersion || '-',
          aeApp,
          cepVersion,
          os: osInfo,
          hostNode: hostLogStats.nodeVersion || processApi.version || '-',
          chromiumUa: navigator.userAgent || '-',
          pluginPort: connection.port || status.port,
          logsDir,
          logLevel: logLevelRef.current,
        },
        hostActivity: host && host.activity && typeof host.activity.list === 'function'
          ? safeValue(() => host.activity.list())
          : undefined,
        hostLogMemory: hostLog && typeof hostLog.tail === 'function'
          ? safeValue(() => hostLog.tail(500))
          : undefined,
        hostLogDisk: hostLog && typeof hostLog.readFileTail === 'function'
          ? safeValue(() => hostLog.readFileTail({ days: 2, lines: 500 }))
          : undefined,
        diagnostics: diagnosticItems,
        diagnosticsError,
        version: pkgVersion,
      });
      const file = writeLogExport({ text, fileName: exportFileName() });
      revealInExplorer(file, undefined, (err) => pushLog('Log export reveal failed: ' + (err && err.message ? err.message : String(err))));
      pushLog('Log exported: ' + file);
    } catch (e) {
      pushLog('Log export failed: ' + (e && e.message ? e.message : String(e)));
    }
  }, [
    logs,
    connInfo,
    pushLog,
    getHost,
    platform,
    status.port,
    cs,
  ]);

  const undoToPreviousCheckpoint = React.useCallback(async () => {
    try {
      await revertToPreviousCheckpoint(mcp);
      pushLog('Reverted to previous checkpoint');
    } catch (e) {
      pushLog('Checkpoint revert failed: ' + (e && e.message ? e.message : String(e)));
    }
  }, [mcp, pushLog]);

  React.useEffect(() => {
    const port = loadSavedPort(window.localStorage) || DEFAULT_PORT;
    ctrl.current = createHostController({
      cs,
      platform,
      extensionRoot: extRoot,
      onStatus: (state, p, error) => {
        setStatus({ state, port: p, error: error || null });
        if (state === 'ok') {
          setWorkDir(ctrl.current?.getHost()?.getInstanceInfo?.().workDir || '');
          savePort(window.localStorage, p);
          pushLog('Host ready on 127.0.0.1:' + p);
        }
        if (state === 'error') pushLog('Error: ' + (error || 'unknown'));
      },
      onLog: pushLog,
    });
    ctrl.current.start(port);
  }, [cs, extRoot, platform, pushLog]);

  // Keep connection info fresh while the drawer is open.
  React.useEffect(() => {
    if (!drawerOpen) return undefined;
    const update = () => {
      const h = getHost();
      if (h && h.getConnectionInfo) setConnInfo(h.getConnectionInfo());
    };
    update();
    const i = setInterval(update, 3000);
    return () => clearInterval(i);
  }, [drawerOpen, getHost]);

  // Keep the client registry fresh while Settings is visible.
  React.useEffect(() => {
    if (tab !== 'settings') return undefined;
    const update = () => {
      const h = getHost();
      if (h && h.getClients) setClients(h.getClients());
      if (h && h.getMcpSessions) setMcpSessions(h.getMcpSessions());
      if (h && h.getConnectionInfo) setConnInfo(h.getConnectionInfo());
    };
    update();
    const i = setInterval(update, 4000);
    return () => clearInterval(i);
  }, [tab, getHost]);

  const runDiag = React.useCallback(async () => {
    setDiagnostics('running');
    try {
      const items = await runDiagnostics({
        getHost,
        port: status.port,
        fs: cepRequire('fs'),
        fetchImpl: window.fetch.bind(window),
        platform,
      });
      setDiagnostics(items);
    } catch (e) {
      setDiagnostics([{ id: 'host-listening', ok: false, detail: String(e && e.message), fixHint: { zh: '诊断执行失败，重启面板后重试。', en: 'Diagnostics failed to run; reload the panel and retry.' } }]);
    }
  }, [getHost, platform, status.port]);

  const togglePause = () => {
    const host = getHost();
    if (!host || typeof host.setPaused !== 'function') {
      pushLog('Pause unavailable: host not running');
      return;
    }
    const next = !paused;
    host.setPaused(next);
    setPaused(next);
    pushLog(next ? 'Paused: /exec is blocked' : 'Resumed');
  };

  const applyPort = (p) => {
    const port = parseInt(p, 10);
    if (!isValidPort(port)) {
      setStatus((s) => ({ ...s, state: 'error', error: 'Invalid port' }));
      pushLog('Invalid port');
      return;
    }
    hostConversation.closeConversation();
    if (ctrl.current) ctrl.current.restart(port);
  };

  const finishWizard = () => {
    markWizardDone(window.localStorage);
    setWizardDone(true);
  };

  const externalMcpReady = status.state === 'ok';
  const mcpConfigStr = externalMcpReady
    ? JSON.stringify(httpConfigFor('claude-desktop', status.port, extRoot), null, 2)
    : '';
  const wizard = useWizardWiring({
    lang,
    platform,
    port: status.port,
    fetchImpl: window.fetch.bind(window),
  });

  if (!wizardDone) {
    return (
      <WizardScreen
        step={wizStep}
        lang={lang}
        onLangChange={setLang}
        extensionRoot={extRoot}
        mcpReady={externalMcpReady}
        port={status.port}
        onNext={() => setWizStep((s) => Math.min(2, s + 1))}
        onBack={() => setWizStep((s) => Math.max(1, s - 1))}
        onCopy={(text) => copyWizardConfig(copyText, mcpConfigStr, text)}
        onDone={finishWizard}
        onSkip={finishWizard}
        {...wizard.props}
      />
    );
  }

  const statusForBar = hostConversationError
    ? 'error'
    : paused ? 'paused' : status.state === 'ok' ? 'connected' : status.state === 'starting' ? 'waiting' : 'error';
  const tabs = [
    { id: 'activity', icon: 'list-checks', label: t.activity },
    { id: 'tools', icon: 'wrench', label: t.tools },
    { id: 'settings', icon: 'settings', label: t.settings },
  ];

  return (
    <React.Fragment>
      <StatusBar
        status={statusForBar}
        label={hostConversationError
          ? `${t.error} · ${t.approvalSyncError}`
          : paused ? t.paused : status.state === 'ok' ? `${t.connected} · 127.0.0.1:${status.port}` : status.state === 'error' ? `${t.error} · ${status.error || ''}` : t.starting}
        onStatusClick={() => { setDrawerOpen(true); }}
        onTogglePause={togglePause}
        onSettings={() => setTab('settings')}
        pauseTitle={t.pauseAll}
        resumeTitle={t.resume}
        settingsTitle={t.settings}
      />
      {showPanelUpdate(panelUpdate, dismissedRelease) ? <PanelUpdateBanner update={panelUpdate} lang={lang}
        onOpen={openPanelRelease} onDismiss={() => {
          writePref(PANEL_UPDATE_DISMISSED, panelUpdate.latest);
          setDismissedRelease(panelUpdate.latest);
        }} /> : null}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {tab === 'activity' ? (
          <ActivityScreen
            events={events}
            lang={lang}
            onClear={clear}
            onUndoCheckpoint={undoToPreviousCheckpoint}
            emptyTitle={t.actEmptyT}
            emptyCaption={t.actEmptyB}
          />
        ) : null}
        {tab === 'tools' ? (
          <ToolsScreen
            api={toolsApi}
            lang={lang}
            port={status.port}
          />
        ) : null}
        {tab === 'settings' ? (
          <SettingsScreen
            key={tokenEpoch}
            lang={lang}
            onLangChange={setLang}
            port={status.port}
            onApplyPort={applyPort}
            workDir={workDir}
            workDirError={workDirError}
            onApplyWorkDir={(value) => applyWorkDirectory(String(value || '').trim())}
            onResetWorkDir={() => applyWorkDirectory(null)}
            onBrowseWorkDir={() => {
              try {
                const directory = chooseWorkDirectory(window.cep?.fs, {
                  title: lang === 'zh' ? '选择工作目录' : 'Choose work directory', initialPath: workDir,
                });
                if (directory) applyWorkDirectory(directory);
              } catch (error) { setWorkDirError(error.message || String(error)); }
            }}
            mcpConfig={mcpConfigStr}
            mcpReady={externalMcpReady}
            logs={logs}
            clients={clients}
            mcpSessions={mcpSessions}
            extensionRoot={extRoot}
            onBlockClient={(label, v) => {
              const h = getHost();
              if (h && h.setClientBlocked) {
                h.setClientBlocked(label, v);
                if (h.getClients) setClients(h.getClients());
                pushLog((v ? 'Blocked client: ' : 'Unblocked client: ') + label);
              }
            }}
            onBlockMcpClient={(name, v) => {
              const h = getHost();
              if (h && h.setClientBlocked) {
                h.setClientBlocked(name, v);
                if (h.getMcpSessions) setMcpSessions(h.getMcpSessions());
                pushLog((v ? 'Blocked MCP client: ' : 'Unblocked MCP client: ') + name);
              }
            }}
            onRegenToken={() => setConfirmRegen(true)}
            hostVersion={(connInfo && connInfo.hostVersion) || '-'}
            panelUpdate={panelUpdate}
            onCheckPanelUpdate={() => setPanelRecheck((value) => value + 1)}
            onOpenPanelRelease={openPanelRelease}
            logLevel={logLevel}
            onLogLevel={(v) => { setLogLevel(v); writePref('ae_mcp_log_level', v); }}
            onExportLogs={exportLogs}
            onRerunWizard={() => {
              clearWizardDone(window.localStorage);
              setWizStep(1);
              setWizardDone(false);
            }}
          />
        ) : null}
      </div>
      <TabBar tabs={tabs} active={tab} onChange={setTab} />
      <ConnectionDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lang={lang}
        info={connInfo || {}}
        diagnostics={Array.isArray(diagnostics) ? diagnostics : []}
        copyReady={externalMcpReady}
        connecting={status.state === 'starting'}
        onDiagnose={runDiag}
        onCopyConfig={() => copyText(mcpConfigStr)}
        onRestart={() => applyPort(status.port)}
      />
      <ConfirmDialog
        open={confirmRegen}
        danger
        title={t.regenTitle}
        body={t.regenBody}
        confirmLabel={t.regenConfirm}
        cancelLabel={t.cancel}
        onCancel={() => setConfirmRegen(false)}
        onConfirm={() => {
          const h = getHost();
          if (h && h.regenerateToken) {
            h.regenerateToken((err) => {
              pushLog(err ? 'Token regeneration failed: ' + err.message : 'Token regenerated');
            });
          }
          setConfirmRegen(false);
          setTokenEpoch((n) => n + 1);
        }}
      />
      <ToolApprovalDialog
        record={toolApproval && toolApproval.plan ? toolApproval : null}
        lang={lang}
        onResolve={(result) => elicitationCoordinator.resolveVisible(result)}
      />
      <QuestionFormDialog
        record={toolApproval && !toolApproval.plan ? toolApproval : null}
        lang={lang}
        onResolve={(result) => elicitationCoordinator.resolveVisible(result)}
      />
    </React.Fragment>
  );
}

export function App({ cs }) {
  const readWorker = React.useMemo(() => {
    try { return createPlatformAdapter().completeSpawnEnv().AE_MCP_INSTANCE_ROLE === 'worker'; }
    catch { return false; }
  }, []);
  if (readWorker) return null;
  return <LangProvider><Shell cs={cs} /></LangProvider>;
}
