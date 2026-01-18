import mongoose from "mongoose";

const deviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, default: "generic" },
  status: { type: String, default: "OFF" },
}, { timestamps: true });

export default mongoose.model("Device", deviceSchema);
