import { addTask, updateTask, deleteTask, getTasks } from "./taskHelpers.js";

addTask("Learn JavaScript modules");
addTask("Create Task class");
addTask("Practice spread operator");

console.log("After adding tasks:");
console.log(getTasks());

const firstTaskId = getTasks()[0].id;

updateTask(firstTaskId, "Learn ES Modules properly");

console.log("After updating first task:");
console.log(getTasks());

const secondTaskId = getTasks()[1].id;

deleteTask(secondTaskId);

console.log("After deleting second task:");
console.log(getTasks());