const taskModel = require("../models/taskModel");

// GET /tasks - get all tasks
const getTasks = (req, res) => {
  taskModel.getAllTasks((err, results) => {
    if (err) {
      console.log("Error fetching tasks:", err);
      return res.status(500).json({ message: "Something went wrong" });
    }
    res.status(200).json(results);
  });
};

// POST /tasks - create new task
const createTask = (req, res) => {
  const { title, description, status } = req.body;

  // Basic validation
  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Title is required" });
  }

  if (!description || description.trim().length < 20) {
    return res
      .status(400)
      .json({ message: "Description must be at least 20 characters" });
  }

  const validStatuses = ["Pending", "In Progress"];
  if (!status || !validStatuses.includes(status)) {
    return res
      .status(400)
      .json({ message: "Status must be Pending or In Progress" });
  }

  const taskData = { title: title.trim(), description: description.trim(), status };

  taskModel.createTask(taskData, (err, result) => {
    if (err) {
      console.log("Error creating task:", err);
      return res.status(500).json({ message: "Could not create task" });
    }
    res.status(201).json({
      message: "Task created successfully",
      taskId: result.insertId,
    });
  });
};

// PUT /tasks/:id - update task status
const updateTask = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ message: "Status is required" });
  }

  taskModel.updateTaskStatus(id, status, (err, result) => {
    if (err) {
      console.log("Error updating task:", err);
      return res.status(500).json({ message: "Could not update task" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ message: "Task updated successfully" });
  });
};

// DELETE /tasks/:id - delete a task
const deleteTask = (req, res) => {
  const { id } = req.params;

  taskModel.deleteTask(id, (err, result) => {
    if (err) {
      console.log("Error deleting task:", err);
      return res.status(500).json({ message: "Could not delete task" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ message: "Task deleted successfully" });
  });
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
