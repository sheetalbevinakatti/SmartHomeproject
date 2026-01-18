import mongoose from "mongoose";

const logSchema = new mongoose.Schema(
  {
    message: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Log", logSchema);
