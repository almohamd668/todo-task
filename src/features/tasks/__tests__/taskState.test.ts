import assert from "node:assert/strict";
import test from "node:test";
import type { Task } from "../types.js";
import {
  createTask,
  deleteTask,
  filterTasks,
  parseStoredTasks,
  sanitizeTaskInput,
  taskStats,
  toggleTask,
} from "../utils/taskState.js";

test("sanitizeTaskInput rejects empty title", () => {
  const result = sanitizeTaskInput({ title: "   ", description: "Details" });
  assert.equal(result, null);
});

test("createTask returns full task model", () => {
  const now = 1700000000000;
  const task = createTask(
    { title: "Ship Neon Todo", description: "Finalize V1" },
    now,
    () => "task-1"
  );

  assert.deepEqual(task, {
    id: "task-1",
    title: "Ship Neon Todo",
    description: "Finalize V1",
    completed: false,
    createdAt: now,
  });
});

test("toggleTask flips task completion instantly", () => {
  const tasks: Task[] = [
    { id: "1", title: "A", completed: false, createdAt: 1 },
    { id: "2", title: "B", completed: true, createdAt: 2 },
  ];

  const next = toggleTask(tasks, "1");
  assert.equal(next[0].completed, true);
  assert.equal(next[1].completed, true);
});

test("deleteTask removes only selected task", () => {
  const tasks: Task[] = [
    { id: "1", title: "A", completed: false, createdAt: 1 },
    { id: "2", title: "B", completed: true, createdAt: 2 },
  ];

  const next = deleteTask(tasks, "2");
  assert.equal(next.length, 1);
  assert.equal(next[0].id, "1");
});

test("filterTasks supports all, completed and uncompleted", () => {
  const tasks: Task[] = [
    { id: "1", title: "A", completed: false, createdAt: 1 },
    { id: "2", title: "B", completed: true, createdAt: 2 },
    { id: "3", title: "C", completed: false, createdAt: 3 },
  ];

  assert.equal(filterTasks(tasks, "all").length, 3);
  assert.equal(filterTasks(tasks, "completed").length, 1);
  assert.equal(filterTasks(tasks, "uncompleted").length, 2);
});

test("taskStats returns accurate counters", () => {
  const tasks: Task[] = [
    { id: "1", title: "A", completed: false, createdAt: 1 },
    { id: "2", title: "B", completed: true, createdAt: 2 },
  ];

  const stats = taskStats(tasks);
  assert.deepEqual(stats, {
    total: 2,
    completed: 1,
    uncompleted: 1,
  });
});

test("parseStoredTasks validates data and sorts by createdAt desc", () => {
  const raw = JSON.stringify([
    { id: "a", title: "Old", completed: false, createdAt: 1 },
    { id: "b", title: "New", completed: true, createdAt: 10 },
    { id: "broken", completed: true, createdAt: 10 },
  ]);

  const tasks = parseStoredTasks(raw);
  assert.equal(tasks.length, 2);
  assert.equal(tasks[0].id, "b");
  assert.equal(tasks[1].id, "a");
});
