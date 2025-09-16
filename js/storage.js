// js/storage.js
// Tiny wrapper around localStorage with JSON handling

const STORAGE_KEY = 'kanban_tasks_v1';

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('Failed to parse storage, resetting.', e);
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
