import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoute.js";
import authRoutes from "./routes/authRoute.js";
import taskRoutes from "./routes/taskRoute.js";
import cartRoutes from "./routes/cartRoutes.js";

dotenv.config({ quiet: true });
mongoose.set("sanitizeFilter", true);

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173"
}));

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/cart", cartRoutes);

export default app;
