// This file contains all the database queries for tasks

const db = require("../config/db");

// Get all tasks
const getAllTasks = (callback) => {
  const sql = "SELECT * FROM tasks ORDER BY created_at DESC";
  db.query(sql, callback);
};

// Create a new task
const createTask = (taskData, callback) => {
  const { title, description, status } = taskData;
  const sql =
    "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)";
  db.query(sql, [title, description, status], callback);
};

// Update task status
const updateTaskStatus = (id, status, callback) => {
  const sql = "UPDATE tasks SET status = ? WHERE id = ?";
  db.query(sql, [status, id], callback);
};

// Delete a task
const deleteTask = (id, callback) => {
  const sql = "DELETE FROM tasks WHERE id = ?";
  db.query(sql, [id], callback);
};

module.exports = {
  getAllTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
};
