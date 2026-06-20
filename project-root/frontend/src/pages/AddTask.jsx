import { useState } from "react";
import { addTask } from "../services/taskService";

function AddTask() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (formData.description.trim().length < 20) {
      newErrors.description = `Description is too short (${formData.description.trim().length}/20 characters)`;
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      await addTask(formData);
      setSuccessMsg("Task created successfully!");
      // reset form
      setFormData({ title: "", description: "", status: "Pending" });
      setErrors({});
    } catch (err) {
      const msg =
        err.response?.data?.message || "Something went wrong. Try again.";
      setErrors({ api: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2>Add New Task</h2>

        {successMsg && <div className="success-msg">✅ {successMsg}</div>}
        {errors.api && (
          <p style={{ color: "red", marginBottom: "14px" }}>{errors.api}</p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title">Task Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
            />
            {errors.title && <p className="error-msg">{errors.title}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description (at least 20 characters)"
            />
            <p className="char-count">
              {formData.description.trim().length} / 20 characters minimum
            </p>
            {errors.description && (
              <p className="error-msg">{errors.description}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
            </select>
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Creating..." : "Create Task"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTask;
