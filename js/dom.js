// js/dom.js
// All DOM rendering lives here

import { el } from './utils.js';
import { byStatus, STATUSES } from './state.js';

export function renderBoard(boardEl) {
  const zones = boardEl.querySelectorAll('.dropzone');
  zones.forEach(zone => {
    const status = zone.dataset.status;
    // Clear zone
    zone.innerHTML = '';
    const tasks = byStatus(status);
    tasks.forEach(task => {
      zone.appendChild(renderCard(task));
    });
  });
}

export function renderCard(task) {
  const card = el('article', { class: 'card', draggable: 'true', 'data-id': task.id });
  card.append(
    el('h4', {}, task.title),
    task.description ? el('p', {}, task.description) : null,
    el('div', { class: 'meta' },
      el('span', { class: 'badge' }, prettyStatus(task.status)),
      el('span', {}, new Date(task.createdAt).toLocaleString())
    )
  );
  return card;
}

function prettyStatus(s) {
  if (s === 'todo') return 'To Do';
  if (s === 'inprogress') return 'In Progress';
  if (s === 'done') return 'Done';
  return s;
}
