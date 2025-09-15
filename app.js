// Basic task storage (in memory for now)
let tasks = [];

// Add a new task
function addTask(title) {
  const task = { id: tasks.length + 1, title: title };
  tasks.push(task);
  console.log(`Task added: ${title}`);
}

// List all tasks
function listTasks() {
  console.table(tasks);
}
