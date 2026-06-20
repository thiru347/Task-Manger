function Profile() {
  return (
    <div className="container">
      <div className="form-card glass profile-card">
        <div className="profile-avatar">
          👨‍💻
        </div>
        <h2>Student Developer</h2>
        <p>Software Engineering Intern</p>
        
        <div style={{ textAlign: "left", marginTop: "30px" }}>
          <h3>About This Project</h3>
          <p style={{ marginTop: "10px", fontSize: "0.95rem" }}>
            This Task Manager application was built as part of an internship project.
            It features a full-stack architecture with a React frontend and a Node/Express backend.
            <br /><br />
            <strong>Key Features:</strong>
            <ul>
              <li style={{ marginLeft: "20px", marginTop: "5px" }}>Modern Glassmorphism UI with custom water droplet cursor</li>
              <li style={{ marginLeft: "20px", marginTop: "5px" }}>Real-time task filtering and search</li>
              <li style={{ marginLeft: "20px", marginTop: "5px" }}>Dashboard analytics for task tracking</li>
            </ul>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
