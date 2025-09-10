import mongoose from "mongoose";

const regionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true } // adds createdAt & updatedAt
);

const Region = mongoose.model("Region", regionSchema);

export default Region;
