// js/app.js
// Entry-point: wire up events, initialize state, render UI

import { qs } from './utils.js';
import { loadTasks } from './storage.js';
import { setTasks, addTask } from './state.js';
import { renderBoard } from './dom.js';
import { setupDnd } from './dnd.js';
import { uid } from './utils.js';

const boardEl = qs('#board');
const form = qs('#task-form');
const titleEl = qs('#title');
const descEl = qs('#desc');

function init() {
  // 1) Load persisted tasks
  const tasks = loadTasks();
  setTasks(tasks);

  // 2) Initial render
  renderBoard(boardEl);

  // 3) Set up drag & drop
  setupDnd(boardEl);

  // 4) Form submit handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = titleEl.value.trim();
    const description = descEl.value.trim();
    if (!title) {
      titleEl.focus();
      return;
    }
    const task = {
      id: uid(),
      title,
      description,
      status: 'todo',
      createdAt: Date.now(),
    };
    addTask(task);
    renderBoard(boardEl);
    form.reset();
    titleEl.focus();
  });

  // (Optional) sync across tabs
  window.addEventListener('storage', (e) => {
    if (e.key && e.key.includes('kanban_tasks_v1')) {
      setTasks(loadTasks());
      renderBoard(boardEl);
    }
  });
}

init();
