function isFileTransfer(dataTransfer) {
  return Array.from(dataTransfer?.types || []).includes('Files');
}

// Panel-wide file drop handling (#208). CEP's WebView navigates to a dropped
// file (replacing the panel with a media player), so FILE transfers must be
// intercepted everywhere. Text and URL drags are explicitly left alone: the
// guard never calls preventDefault for them, preserving native drop behavior.
export function createPanelFileDropGuard({ target } = {}) {
  function handleDragOver(event) {
    if (!isFileTransfer(event.dataTransfer)) return;
    // preventDefault is what blocks navigation.
    event.preventDefault();
    try {
      event.dataTransfer.dropEffect = 'none';
    } catch (e) { /* some engines expose a readonly dropEffect */ }
  }

  function handleDrop(event) {
    if (!isFileTransfer(event.dataTransfer)) return;
    event.preventDefault();
  }

  if (target && typeof target.addEventListener === 'function') {
    target.addEventListener('dragover', handleDragOver);
    target.addEventListener('drop', handleDrop);
  }

  return {
    handleDragOver,
    handleDrop,
    dispose() {
      if (target && typeof target.removeEventListener === 'function') {
        target.removeEventListener('dragover', handleDragOver);
        target.removeEventListener('drop', handleDrop);
      }
    },
  };
}
