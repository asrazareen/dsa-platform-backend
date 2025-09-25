import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import topicRoutes from "./routes/topics.js";
import progressRoutes from "./routes/progress.js";
import { protect } from "./middleware/auth.js";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => res.send("DSA Practice Platform API"));

app.use("/api/auth", authRoutes);

app.get("/api/auth/me", protect, (req, res) => {
  res.json({ user: req.user });
});

app.use("/api/topics", topicRoutes);
app.use("/api/progress", progressRoutes);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect DB, exiting.", err);
    process.exit(1);
  });
