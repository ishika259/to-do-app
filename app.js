let tasks = []

// Load tasks from localStorage when app starts
function loadTasks() {
  const stored = localStorage.getItem("tasks");
  if (stored) {
    tasks = JSON.parse(stored);
  }
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = ""; // clear old tasks

  tasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task";

    // Task text
    const span = document.createElement("span");
    span.textContent = task.title;
    if (task.completed) {
      span.classList.add("completed");
    }
    span.onclick = () => toggleTask(index);
    div.appendChild(span);

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.title = "Delete task";
    delBtn.onclick = () => deleteTask(index);
    div.appendChild(delBtn);

    taskList.appendChild(div);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  const title = input.value.trim();

  if (title) {
    tasks.push({ title, completed: false });
    input.value = "";
    saveTasks();
    renderTasks();
  } else {
    alert("Please enter a task!");
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Event listeners
document.getElementById("addTaskBtn").addEventListener("click", addTask);

// Enter key support
document.getElementById("taskInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Initialize app
loadTasks();
renderTasks();
