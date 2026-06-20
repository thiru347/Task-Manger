import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import CustomCursor from "./components/CustomCursor";
import Toast from "./components/Toast";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "" });
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast({ message: "", type: "" });
    }, 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
    showToast("Logged out", "success");
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <Router>
      <CustomCursor />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} token={token} handleLogout={handleLogout} />
      <Routes>
        <Route 
          path="/" 
          element={token ? <Dashboard showToast={showToast} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/login" 
          element={!token ? <Login setToken={setToken} showToast={showToast} /> : <Navigate to="/" />} 
        />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Toast message={toast.message} type={toast.type} />
    </Router>
  );
}

export default App;
