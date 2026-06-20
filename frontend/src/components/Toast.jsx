function Toast({ message, type }) {
  if (!message) return null;

  return (
    <div className="toast-container">
      <div className={`toast ${type}`}>
        {type === "success" ? "✅" : "❌"} {message}
      </div>
    </div>
  );
}

export default Toast;
