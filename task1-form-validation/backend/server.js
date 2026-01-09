const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Temporary server-side storage
let users = [];

// Server-side validation
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password too short" });
  }

  users.push({ name, email, password });
  console.log("Stored Users:", users);

  res.json({ message: "Registration successful!" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
