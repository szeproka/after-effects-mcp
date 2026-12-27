// Only the connection section starts expanded; expansion state persists per
// machine.
const KEY = 'ae_mcp_settings_sections';

export const SECTION_IDS = ['conn', 'externalClients', 'sec', 'gen', 'about'];

export function defaultSectionState() {
  return { conn: true, externalClients: false, sec: false, gen: false, about: false };
}

export function loadSectionState(storage) {
  try {
    const raw = storage.getItem(KEY);
    if (!raw) return defaultSectionState();
    const parsed = JSON.parse(raw);
    const state = defaultSectionState();
    for (const id of SECTION_IDS) {
      if (typeof parsed[id] === 'boolean') state[id] = parsed[id];
    }
    return state;
  } catch (e) {
    return defaultSectionState();
  }
}

export function saveSectionState(storage, state) {
  try { storage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* best effort */ }
}

export function toggleSection(state, id) {
  return { ...state, [id]: !state[id] };
}
