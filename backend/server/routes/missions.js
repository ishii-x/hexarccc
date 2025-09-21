// routes/missions.js
import express from "express";
import Mission from "../models/Mission.js";

const router = express.Router();

// GET all missions
router.get("/", async (req, res) => {
  try {
    const missions = await Mission.find();
    res.json(missions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch missions" });
  }
});

export default router;
