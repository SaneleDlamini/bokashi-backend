import mongoose from "mongoose";

const siteInfoSchema = new mongoose.Schema({
  bedNightsDate: { type: String, required: true },   // e.g. "2025-09-02"
  coversDate: { type: String, required: true },      // e.g. "2025-09-02"
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  foodCosts: { type: Number, default: 0 },
  monthYear: { type: String, required: true },       // e.g. "2025-09"
  numberOfBedNights: { type: Number, default: 0 },
  numberOfCovers: { type: Number, default: 0 },
  siteInfoNotes: { type: String },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true }); // adds createdAt and updatedAt

const SiteInfo = mongoose.model("SiteInfo", siteInfoSchema);

export default SiteInfo;
