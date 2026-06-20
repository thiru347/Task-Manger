function TaskCard({ task, onComplete, onDelete }) {
  // format the date nicely
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getBadgeClass = (status) => {
    if (status === "Completed") return "badge badge-completed";
    if (status === "In Progress") return "badge badge-inprogress";
    return "badge badge-pending";
  };

  return (
    <div className="task-card glass">
      <h3>{task.title}</h3>
      <span className={getBadgeClass(task.status)}>{task.status}</span>
      <p>{task.description}</p>
      <p className="task-date">Created: {formatDate(task.created_at)}</p>
      <div className="card-actions">
        <button
          className="btn-complete"
          onClick={() => onComplete(task.id)}
          disabled={task.status === "Completed"}
        >
          ✓ Complete
        </button>
        <button className="btn-delete" onClick={() => onDelete(task.id)}>
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
