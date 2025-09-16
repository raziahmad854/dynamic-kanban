// js/dnd.js
// Drag & Drop interactions (HTML5 DnD)

import { moveTask } from './state.js';
import { renderBoard } from './dom.js';

export function setupDnd(boardEl) {
  // Delegate dragstart from cards
  boardEl.addEventListener('dragstart', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    e.dataTransfer.setData('text/plain', card.dataset.id);
    // Use a transparent image for nicer effect on some browsers
    if (e.dataTransfer.setDragImage) {
      const img = new Image();
      img.src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=';
      e.dataTransfer.setDragImage(img, 0, 0);
    }
  });

  // Allow drop
  boardEl.addEventListener('dragover', (e) => {
    const zone = e.target.closest('.dropzone');
    if (!zone) return;
    e.preventDefault();
    zone.classList.add('is-over');
  });

  boardEl.addEventListener('dragleave', (e) => {
    const zone = e.target.closest('.dropzone');
    if (zone) zone.classList.remove('is-over');
  });

  boardEl.addEventListener('drop', (e) => {
    const zone = e.target.closest('.dropzone');
    if (!zone) return;
    e.preventDefault();
    zone.classList.remove('is-over');
    const id = e.dataTransfer.getData('text/plain');
    const newStatus = zone.dataset.status;
    moveTask(id, newStatus);
    renderBoard(boardEl);
  });
}
