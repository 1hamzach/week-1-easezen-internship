import Task from "./Task.js";

let tasks = [];
let taskId = 1;

export function addTask(title) {
  const newTask = new Task(taskId++, title);
  tasks.push(newTask);
  return tasks;
}

export function updateTask(id, newTitle) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      return new Task(task.id, newTitle, task.status);
    }
    return task;
  });

  return tasks;
}

export function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  return tasks;
}

export function getTasks() {
  return tasks;
}