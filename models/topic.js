import mongoose from "mongoose";

const problemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    youtubeLink: { type: String, default: "" },
    leetcodeLink: { type: String, default: "" },
    codeforcesLink: { type: String, default: "" },
    articleLink: { type: String, default: "" },
    level: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Easy" },
  },
  { timestamps: true }
);

const subtopicSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    problems: [problemSchema],
  },
  { timestamps: true }
);

const topicSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    subtopics: [subtopicSchema],
  },
  { timestamps: true }
);

const Topic = mongoose.model("Topic", topicSchema);
export default Topic;
