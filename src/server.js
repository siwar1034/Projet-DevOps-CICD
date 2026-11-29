const express = require("express");

const {
  getTasks,
  getTaskById,
  addTask,
  updateTask,
  deleteTask
} = require("./tasks");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Task Manager API is running"
  });
});

// Get all tasks
app.get("/api/tasks", (req, res) => {
  res.json(getTasks());
});

// Get task by ID
app.get("/api/tasks/:id", (req, res) => {
  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  res.json(task);
});

// Add task
app.post("/api/tasks", (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required"
    });
  }

  const task = addTask(title, description);
  res.status(201).json(task);
});

// Update task
app.put("/api/tasks/:id", (req, res) => {
  const task = updateTask(req.params.id, req.body);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  res.json(task);
});

// Delete task
app.delete("/api/tasks/:id", (req, res) => {
  const deleted = deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  res.json({
    message: "Task deleted successfully"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});