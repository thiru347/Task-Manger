const jwt = require("jsonwebtoken");

// Hardcoded user for simplicity of the assessment
const JWT_SECRET = "supersecretkey_for_assessment";

const login = (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@example.com" && password === "password123") {
    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "1h" });
    return res.status(200).json({
      message: "Login successful",
      token,
      user: { email: "admin@example.com", name: "Admin" }
    });
  }

  return res.status(401).json({ message: "Invalid email or password" });
};

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(403).json({ message: "Unauthorized: No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};

module.exports = { login, verifyToken };
