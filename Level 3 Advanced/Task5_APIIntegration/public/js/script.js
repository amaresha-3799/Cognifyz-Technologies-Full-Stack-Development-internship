const API_URL = "http://localhost:5000/api/tasks";
const taskContainer = document.getElementById("taskContainer");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");

// Load existing tasks
async function loadTasks() {
  const res = await fetch(API_URL);
  const data = await res.json();
  displayTasks(data);
}

// Display tasks on screen
function displayTasks(tasks) {
  taskContainer.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.classList.add("task-item");
    li.innerHTML = `
      <span class="task-title">${task.title}</span>
      <span class="status ${task.status}">${task.status}</span>
      <div class="action-btns">
        <button class="update-btn" onclick="updateTask(${task.id})">✅</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">🗑️</button>
      </div>
    `;
    taskContainer.appendChild(li);
  });
}

// Add new task
addTaskBtn.addEventListener("click", async () => {
  const title = taskInput.value.trim();
  if (!title) return alert("Please enter a task!");
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });
  taskInput.value = "";
  loadTasks();
});

// Update task (mark as Completed)
async function updateTask(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "Completed" })
  });
  loadTasks();
}

// Delete task
async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadTasks();
}

// Initial load
loadTasks();
