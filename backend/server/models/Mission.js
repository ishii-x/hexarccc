import mongoose from "mongoose";

const missionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  crew: { type: Number, default: 0 },
  duration: { type: Number, default: 0 }, // days
  health: { type: Number, default: 100 }, // percentage
  fuel: { type: Number, default: 100 },
  oxygen: { type: Number, default: 100 },
  status: { type: String, enum: ["Normal", "Active", "Critical", "Maintenance"], default: "Normal" },
  milestone: { type: String, default: "N/A" },
});

export default mongoose.model("Mission", missionSchema);
