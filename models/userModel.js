import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstname: { type: String, required: true },
  lastname:  { type: String, required: true },
  email:     { type: String, required: true, unique: true },
  password:  { type: String, required: true },
  role:      { type: String, enum: ["administrator", "group manager", "brand manager", "area manager", "site manager", "servicearea manager", "waste collector"], default: "user" },
  active:    { type: Boolean, default: true },

  brandId:    { type: mongoose.Schema.Types.ObjectId, ref: "Brand" },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
  customerIds:[{ type: mongoose.Schema.Types.ObjectId, ref: "Customer" }],
  groupId:    { type: mongoose.Schema.Types.ObjectId, ref: "Group" },
  regionId:   { type: mongoose.Schema.Types.ObjectId, ref: "Region" },

}, { timestamps: true });

export default mongoose.model("User", userSchema);
