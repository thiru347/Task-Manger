import { useEffect, useState } from "react";
import TaskCard from "../components/TaskCard";
import { fetchTasks, completeTask, removeTask, addTask } from "../services/taskService";

function Dashboard({ showToast }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState("");

  // Add Task State
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
  });
  const [formErrors, setFormErrors] = useState({});
  const [addingTask, setAddingTask] = useState(false);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks. Make sure the backend is running.");
      showToast("Backend connection failed", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleComplete = async (id) => {
    try {
      await completeTask(id);
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status: "Completed" } : t))
      );
      showToast("Task completed!", "success");
    } catch (err) {
      showToast("Could not mark task as complete", "error");
    }
  };

  const handleDelete = async (id) => {
    try {
      await removeTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      showToast("Task deleted", "success");
    } catch (err) {
      showToast("Could not delete task", "error");
    }
  };

  const handleClearCompleted = async () => {
    const completedTasks = tasks.filter((t) => t.status === "Completed");
    if (completedTasks.length === 0) {
      showToast("No completed tasks to clear", "error");
      return;
    }

    try {
      await Promise.all(completedTasks.map((t) => removeTask(t.id)));
      setTasks((prev) => prev.filter((t) => t.status !== "Completed"));
      showToast("All completed tasks cleared!", "success");
    } catch (err) {
      showToast("Error clearing some tasks", "error");
    }
  };

  // Add Task Functions
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (formData.description.trim().length < 20) {
      newErrors.description = "Description must be at least 20 characters";
    }
    return newErrors;
  };

  const handleAddTask = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors);
      showToast("Please fix the errors in the form", "error");
      return;
    }

    try {
      setAddingTask(true);
      await addTask(formData);
      showToast("Task created successfully!", "success");
      setFormData({ title: "", description: "", status: "Pending" });
      setFormErrors({});
      loadTasks(); // Reload to get the new task with ID
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong";
      setFormErrors({ api: msg });
      showToast(msg, "error");
    } finally {
      setAddingTask(false);
    }
  };

  // Analytics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === "Completed").length;
  const pendingTasks = totalTasks - completedTasks;

  // Filter & Search
  const filteredTasks = tasks
    .filter((t) => filter === "All" || t.status === filter)
    .filter((t) => t.title.toLowerCase().includes(searchQuery.toLowerCase()));

  if (loading && tasks.length === 0) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading your tasks...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="page-title">Project Management Portal</h2>

      {/* Main Two Column Layout */}
      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", alignItems: "flex-start" }}>
        
        {/* Left Side: Add Task Form */}
        <div className="form-card glass" style={{ flex: "1 1 350px", margin: "0", position: "sticky", top: "100px" }}>
          <h2 style={{ marginBottom: "20px", fontSize: "1.2rem" }}>✨ Add New Task</h2>
          {formErrors.api && <p style={{ color: "#dc3545", marginBottom: "14px" }}>{formErrors.api}</p>}
          <form onSubmit={handleAddTask} noValidate>
            <div className="form-group">
              <label htmlFor="title">Task Title</label>
              <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Build Login Page" />
              {formErrors.title && <p className="error-msg">{formErrors.title}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea id="description" name="description" value={formData.description} onChange={handleChange} placeholder="Task details (min 20 chars)..." style={{ minHeight: "80px" }} />
              <p className="char-count">{formData.description.trim().length} / 20 chars</p>
              {formErrors.description && <p className="error-msg">{formErrors.description}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="status">Initial Status</label>
              <select id="status" name="status" value={formData.status} onChange={handleChange}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
              </select>
            </div>
            <button type="submit" className="btn-submit" disabled={addingTask}>
              {addingTask ? "Creating..." : "Create Task"}
            </button>
          </form>
        </div>

        {/* Right Side: Dashboard & Tasks */}
        <div style={{ flex: "2 1 600px" }}>
          
          {/* Analytics Cards */}
          <div className="analytics-cards" style={{ marginBottom: "20px" }}>
            <div className="stat-card glass" style={{ padding: "15px" }}>
              <h3 style={{ fontSize: "0.9rem" }}>Total</h3>
              <div className="stat-value" style={{ fontSize: "2rem" }}>{totalTasks}</div>
            </div>
            <div className="stat-card glass" style={{ padding: "15px" }}>
              <h3 style={{ fontSize: "0.9rem" }}>Completed</h3>
              <div className="stat-value" style={{ color: "#28a745", fontSize: "2rem" }}>{completedTasks}</div>
            </div>
            <div className="stat-card glass" style={{ padding: "15px" }}>
              <h3 style={{ fontSize: "0.9rem" }}>Pending</h3>
              <div className="stat-value" style={{ color: "#ffc107", fontSize: "2rem" }}>{pendingTasks}</div>
            </div>
          </div>

          {error && <p style={{ color: "red", marginBottom: "16px", textAlign: "center" }}>{error}</p>}

          {/* Controls: Search, Filter, Clear */}
          <div className="controls-bar" style={{ background: "rgba(255,255,255,0.2)", padding: "15px", borderRadius: "16px", backdropFilter: "blur(10px)" }}>
            <input type="text" className="search-input" placeholder="🔍 Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ width: "200px" }} />
            <div className="filter-bar">
              {["All", "Pending", "In Progress", "Completed"].map((status) => (
                <button key={status} className={`filter-btn ${filter === status ? "active" : ""}`} onClick={() => setFilter(status)} style={{ padding: "6px 12px", fontSize: "0.85rem" }}>
                  {status}
                </button>
              ))}
              <button className="btn-clear" onClick={handleClearCompleted} style={{ padding: "6px 12px", fontSize: "0.85rem" }}>
                🗑 Clear
              </button>
            </div>
          </div>

          {/* Task list */}
          {filteredTasks.length === 0 ? (
            <div className="empty-state glass" style={{ borderRadius: "16px", marginTop: "20px" }}>
              <span>📭</span>
              <h3>No tasks found</h3>
              <p>Try adjusting your search or add a new task!</p>
            </div>
          ) : (
            <div className="task-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", marginTop: "20px" }}>
              {filteredTasks.map((task) => (
                <TaskCard key={task.id} task={task} onComplete={handleComplete} onDelete={handleDelete} />
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
