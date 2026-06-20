import { useState } from "react";
import { addTask } from "../services/taskService";

function AddTask({ showToast }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
      newErrors.description = `Description must be at least 20 characters`;
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast("Please fix the errors", "error");
      return;
    }

    try {
      setLoading(true);
      await addTask(formData);
      if (showToast) showToast("Task created successfully!", "success");
      setFormData({ title: "", description: "", status: "Pending" });
      setErrors({});
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong";
      setErrors({ api: msg });
      if (showToast) showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-card glass">
        <h2 style={{ marginBottom: "20px" }}>✨ Add New Task</h2>

        {errors.api && (
          <p style={{ color: "#dc3545", marginBottom: "14px" }}>{errors.api}</p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title">Task Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Finish the UI design"
            />
            {errors.title && <p className="error-msg">{errors.title}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add more details about this task..."
            />
            <p className="char-count">
              {formData.description.trim().length} / 20 chars
            </p>
            {errors.description && (
              <p className="error-msg">{errors.description}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="status">Initial Status</label>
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
