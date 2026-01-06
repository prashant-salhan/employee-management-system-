// models/RecentActivity.js
import mongoose from "mongoose";

const recentActivitySchema = new mongoose.Schema(
  {message: { type: String, required: true }},
  { timestamps: true }
);

export default mongoose.model("RecentActivity", recentActivitySchema);
