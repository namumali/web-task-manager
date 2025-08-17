// Import required modules
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/TaskRoutes.js";

// Load environment variables from .env file
dotenv.config();
// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Middleware
// Enable CORS for frontend origin and allow credentials
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true
}));
// Parse incoming JSON requests
app.use(express.json());

// Routes
// Mount task-related API routes
app.use("/api/tasks", taskRoutes);

// Start the server on the specified port
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
