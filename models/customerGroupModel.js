import mongoose from "mongoose";

const customerGroupSchema = new mongoose.Schema({
  groupName: { type: String, required: true },
  groupManagerName: { type: String, required: true },
  contactNumber: { type: String, required: true },
  emailAddress: { type: String, required: true }
}, { timestamps: true }); // adds createdAt and updatedAt automatically

const CustomerGroup = mongoose.model("CustomerGroup", customerGroupSchema);

export default CustomerGroup;
