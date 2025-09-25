import express from "express";
import Topic from "../models/topic.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    const topics = await Topic.find().lean();
    const userProgress =
      req.user && req.user.progress ? req.user.progress.map(String) : [];

    const annotated = topics.map((topic) => {
      const t = { ...topic };
      t.subtopics = (t.subtopics || []).map((st) => {
        const s = { ...st };
        s.problems = (s.problems || []).map((p) => {
          const pid = String(p._id);
          return { ...p, completed: userProgress.includes(pid) };
        });
        return s;
      });
      return t;
    });

    res.json(annotated);
  } catch (err) {
    console.error("Get topics error:", err.message);
    res.status(500).json({ error: "Failed to fetch topics" });
  }
});

router.post("/", async (req, res) => {
  try {
    const topic = new Topic(req.body);
    await topic.save();
    res.status(201).json(topic);
  } catch (err) {
    console.error("Create topic error:", err.message);
    res.status(500).json({ error: "Failed to create topic" });
  }
});

router.get("/:id", protect, async (req, res) => {
  try {
    const topic = await Topic.findById(req.params.id).lean();
    if (!topic) return res.status(404).json({ error: "Topic not found" });

    const userProgress =
      req.user && req.user.progress ? req.user.progress.map(String) : [];
    topic.subtopics = (topic.subtopics || []).map((st) => {
      st.problems = (st.problems || []).map((p) => {
        const pid = String(p._id);
        return { ...p, completed: userProgress.includes(pid) };
      });
      return st;
    });

    res.json(topic);
  } catch (err) {
    console.error("Get topic error:", err.message);
    res.status(500).json({ error: "Failed to fetch topic" });
  }
});

router.patch("/progress/:problemId", protect, async (req, res) => {
  try {
    const { problemId } = req.params;
    const user = req.user;

    if (!user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const isCompleted = user.progress.some(
      (p) => String(p) === String(problemId)
    );

    let updatedProgress;

    if (isCompleted) {
      updatedProgress = user.progress.filter(
        (p) => String(p) !== String(problemId)
      );
    } else {
      updatedProgress = [...user.progress, problemId];
    }

    user.progress = updatedProgress;
    await user.save();

    res.json({ success: true, progress: user.progress });
  } catch (err) {
    console.error("Update progress error:", err.message);
    res.status(500).json({ error: "Failed to update progress" });
  }
});

export default router;
