const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Temporary in-memory data
let tasks = [
  { id: 1, title: "Learn HTML", status: "Pending" },
  { id: 2, title: "Build a REST API", status: "In Progress" },
];

// Routes

// GET all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// POST - add new task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });
  const newTask = { id: Date.now(), title, status: "Pending" };
  tasks.push(newTask);
  res.json(newTask);
});

// PUT - update task status
app.put("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const task = tasks.find(t => t.id == id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  task.status = status;
  res.json(task);
});

// DELETE - remove task
app.delete("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(t => t.id != id);
  res.json({ message: "Task deleted" });
});

// Start Server
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
