import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import formRoutes from "./routes/formRoutes.js";

// Load environment variables
dotenv.config();

// Connect database
connectDB();

// Initialize express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/form", formRoutes);

// Test route (optional but useful)
app.get("/", (req, res) => {
  res.send("Backend server is running");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
