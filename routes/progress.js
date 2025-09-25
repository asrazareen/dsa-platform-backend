import express from "express";
import { protect } from "../middleware/auth.js";
import mongoose from "mongoose";
import Topic from "../models/topic.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    const progress = req.user.progress || [];
    res.json({ progress: progress.map(String) });
  } catch (err) {
    console.error("Get progress error:", err.message);
    res.status(500).json({ error: "Failed to fetch progress" });
  }
});

router.post("/complete", protect, async (req, res) => {
  try {
    const { problemId } = req.body;
    if (!problemId)
      return res.status(400).json({ error: "problemId is required" });

    let objId;
    try {
      objId = new mongoose.Types.ObjectId(problemId);
    } catch {
      return res.status(400).json({ error: "Invalid problemId format" });
    }

    const exists = await Topic.findOne({
      "subtopics.problems._id": objId,
    });

    if (!exists) return res.status(404).json({ error: "Problem not found" });

    if (!req.user.progress.map(String).includes(String(problemId))) {
      req.user.progress.push(objId);
      await req.user.save();
    }

    res.json({
      message: "Marked completed",
      progress: req.user.progress.map(String),
    });
  } catch (err) {
    console.error("Complete progress error:", err);
    res.status(500).json({ error: "Failed to mark complete" });
  }
});

router.post("/uncomplete", protect, async (req, res) => {
  try {
    const { problemId } = req.body;
    if (!problemId)
      return res.status(400).json({ error: "problemId is required" });

    req.user.progress = req.user.progress.filter(
      (pid) => String(pid) !== String(problemId)
    );
    await req.user.save();

    res.json({
      message: "Marked uncompleted",
      progress: req.user.progress.map(String),
    });
  } catch (err) {
    console.error("Uncomplete progress error:", err.message);
    res.status(500).json({ error: "Failed to uncomplete" });
  }
});

export default router;
