import express from "express";
import Device from "../models/device.js";
import Log from "../models/log.js";

const router = express.Router();

// GET all devices
router.get("/", async (req, res) => {
  try {
    const devices = await Device.find().sort({ createdAt: 1 });
    res.json(devices);
  } catch (err) {
    res.status(500).json({ message: "Error fetching devices" });
  }
});

// 🔥 PUT THIS HERE — REPLACING OLD TOGGLE ROUTE
router.post("/toggle/:id", async (req, res) => {
  try {
    const device = await Device.findById(req.params.id);
    if (!device) return res.status(404).json({ message: "Device not found" });

    let newStatus;

    if (device.name.includes("Door")) {
      newStatus = device.status === "LOCKED" ? "UNLOCKED" : "LOCKED";
    } else {
      newStatus = device.status === "ON" ? "OFF" : "ON";
    }

    device.status = newStatus;
    await device.save();

    // 🔥 SAVE TO LOGS COLLECTION
    await Log.create({
      message: `${device.name} turned ${newStatus}`,
    });

    res.json({ message: "Device updated", device });

  } catch (err) {
    res.status(500).json({ message: "Error toggling device" });
  }
});

export default router;
