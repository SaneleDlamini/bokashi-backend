import mongoose from "mongoose";

const brandSchema = new mongoose.Schema(
  {
    brandName: { type: String, required: true },
    email: { type: String, required: true },
    manager: { type: String, required: true },
    phone: { type: String, required: true },
    groupId: { type: mongoose.Schema.Types.ObjectId, ref: "CustomerGroup", required: true } // reference to CustomerGroup
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);

const Brand = mongoose.model("Brand", brandSchema);

export default Brand;
