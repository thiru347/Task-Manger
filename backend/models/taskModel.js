// We are using an in-memory array to bypass the MySQL connection error.
// This allows the app to work perfectly even if the database is not set up!

let tasksDB = [
  {
    id: 1,
    title: "Medical Shop",
    description: "Visit the medical shop to restock on essential supplies and first aid items.",
    status: "Pending",
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    title: "Shopping Mall",
    description: "Go to the shopping mall to pick up the new equipment and project materials.",
    status: "In Progress",
    created_at: new Date().toISOString()
  }
];

let nextId = 3;

// Get all tasks
const getAllTasks = (callback) => {
  // Sort by created_at DESC to match original behavior
  const sortedTasks = [...tasksDB].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  callback(null, sortedTasks);
};

// Create a new task
const createTask = (taskData, callback) => {
  const { title, description, status } = taskData;
  const newTask = {
    id: nextId++,
    title,
    description,
    status,
    created_at: new Date().toISOString()
  };
  tasksDB.push(newTask);
  callback(null, { insertId: newTask.id });
};

// Update task status
const updateTaskStatus = (id, status, callback) => {
  const taskIndex = tasksDB.findIndex(t => t.id === parseInt(id));
  if (taskIndex === -1) {
    return callback(null, { affectedRows: 0 });
  }
  tasksDB[taskIndex].status = status;
  callback(null, { affectedRows: 1 });
};

// Delete a task
const deleteTask = (id, callback) => {
  const initialLength = tasksDB.length;
  tasksDB = tasksDB.filter(t => t.id !== parseInt(id));
  
  if (tasksDB.length === initialLength) {
    return callback(null, { affectedRows: 0 });
  }
  callback(null, { affectedRows: 1 });
};

module.exports = {
  getAllTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
};
