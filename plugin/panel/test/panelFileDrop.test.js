import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createPanelFileDropGuard } from '../src/lib/panelFileDrop.js';

// #208: file drops never navigate the WebView; text/URL drags keep native
// browser/editor behavior.

function makeTarget() {
  const listeners = { dragover: [], drop: [] };
  return {
    listeners,
    addEventListener(type, handler) { (listeners[type] ||= []).push(handler); },
    removeEventListener(type, handler) {
      listeners[type] = (listeners[type] || []).filter((entry) => entry !== handler);
    },
    dispatch(type, event) {
      for (const handler of [...(listeners[type] || [])]) handler(event);
    },
  };
}

function dragEvent(types) {
  let prevented = 0;
  return {
    dataTransfer: { types, files: [], dropEffect: undefined },
    preventDefault() { prevented += 1; },
    get prevented() { return prevented; },
  };
}

test('file drops never navigate the WebView', () => {
  const target = makeTarget();
  createPanelFileDropGuard({ target });
  const over = dragEvent(['Files']);
  target.dispatch('dragover', over);
  assert.equal(over.prevented, 1);
  assert.equal(over.dataTransfer.dropEffect, 'none');
  const drop = dragEvent(['Files']);
  target.dispatch('drop', drop);
  assert.equal(drop.prevented, 1);
});

test('text and URL drags keep native behavior untouched', () => {
  const target = makeTarget();
  createPanelFileDropGuard({ target });
  for (const types of [['text/plain'], ['text/uri-list', 'text/plain']]) {
    for (const type of ['dragover', 'drop']) {
      const event = dragEvent(types);
      target.dispatch(type, event);
      assert.equal(event.prevented, 0, `${type} untouched for ${types}`);
    }
  }
});

test('dispose removes both listeners', () => {
  const target = makeTarget();
  createPanelFileDropGuard({ target }).dispose();
  assert.equal(target.listeners.dragover.length, 0);
  assert.equal(target.listeners.drop.length, 0);
});

test('App keeps the guard for the panel lifetime', () => {
  const app = readFileSync(new URL('../src/app/App.jsx', import.meta.url), 'utf8');
  assert.match(app, /createPanelFileDropGuard\(\{ target: window \}\)/);
});
