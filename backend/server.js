import connectDB from "./config/db.config.js";
import express from "express";
import dotenv from "dotenv";
import taskRoutes from "./routes/task.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import cors from "cors";

dotenv.config();

const app = express();
// app.use(cors());
app.use(cors({
    origin: "http://localhost:5173"
}));
// Connect to MongoDB
connectDB();

app.use(express.json());

// Define your routes here
app.get("/", (req, res) => {
    res.send("API is running...");
});
// Task routes
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

