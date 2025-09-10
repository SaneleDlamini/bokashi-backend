import mongoose from "mongoose";

const wasteEntrySchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    serviceAreaId: { type: mongoose.Schema.Types.ObjectId, ref: "ServiceArea", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    weight: { type: Number, required: true },
    time: { type: String, required: true }, // e.g. "10:58"
    notes: { type: String, default: null },
    photo: { type: String, default: null }, // optional, store file path or URL
    recordedAt: { type: Date, required: true }
  },
  { timestamps: true } // auto adds createdAt, updatedAt
);

const WasteEntry = mongoose.model("WasteEntry", wasteEntrySchema);

export default WasteEntry;
