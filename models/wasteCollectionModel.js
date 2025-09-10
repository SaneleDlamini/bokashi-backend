import mongoose from "mongoose";

const drumSchema = new mongoose.Schema({
  contaminated: {
    type: Boolean,
    default: false,
  },
  weight: {
    type: Number,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const wasteCollectionSchema = new mongoose.Schema({
  collectorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  collectorName: {
    type: String,
    required: true,
  },
  contaminatedDrums: {
    type: Number,
    default: 0,
  },
  customer: {
    type: String,
    required: true,
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },
  drumCount: {
    type: Number,
    required: true,
  },
  notes: {
    type: String,
  },
  status: {
    type: String,
    default: "completed", 
  },
  totalWeight: {
    type: Number,
    required: true,
  },
  photo: {
    type: String,
    default: null,
  },
  drums: [drumSchema], 
}, { timestamps: true });

const WasteCollection = mongoose.model("WasteCollection", wasteCollectionSchema);

export default WasteCollection;
