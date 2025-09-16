// js/state.js
// Centralized state & operations on tasks

import { saveTasks } from './storage.js';

export const STATUSES = ['todo', 'inprogress', 'done'];

export const state = {
  tasks: [],
};

export function setTasks(tasks) {
  state.tasks = tasks;
  saveTasks(state.tasks);
}

export function addTask(task) {
  state.tasks.push(task);
  saveTasks(state.tasks);
}

export function moveTask(id, newStatus) {
  const t = state.tasks.find(t => t.id === id);
  if (!t) return;
  t.status = newStatus;
  saveTasks(state.tasks);
}

export function byStatus(status) {
  return state.tasks.filter(t => t.status === status);
}
