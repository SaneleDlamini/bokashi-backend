import mongoose from "mongoose";

const serviceAreaSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // e.g. "Cape Town North"
    active: { type: Boolean, default: true }, // optional: to enable/disable service area
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);

const ServiceArea = mongoose.model("ServiceArea", serviceAreaSchema);

export default ServiceArea;
