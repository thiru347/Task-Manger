import { NavLink } from "react-router-dom";

function Navbar({ darkMode, setDarkMode, token, handleLogout }) {
  return (
    <nav className="navbar">
      <h1>📋 Task Manager</h1>
      <div className="nav-links">
        {token && (
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            Dashboard
          </NavLink>
        )}
        <NavLink
          to="/profile"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Profile
        </NavLink>
        <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
        {token && (
          <button className="btn-clear" onClick={handleLogout} style={{ padding: "5px 12px", fontSize: "0.85rem", background: "rgba(220, 53, 69, 0.8)", border: "none", color: "white", borderRadius: "12px", cursor: "pointer" }}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
