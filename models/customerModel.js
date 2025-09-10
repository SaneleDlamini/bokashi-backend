import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  email: { type: String, required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  receiveNotifications: { type: Boolean, default: false },
}, { _id: false });

const customerSchema = new mongoose.Schema({
  accounts: {
    email: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    brandId: { type: String, required: true },
  },
  chef: contactSchema,
  manager: contactSchema,
  sculler: contactSchema,
  teamLeader: contactSchema,
  wasteAreaManager: contactSchema,
  siteContact: { type: String },
  starRating: { type: Number, default: 0 },
  type: { 
    type: String, 
    enum: ["hotel", "restaurant", "school", "casino", "conference center"], 
    required: true 
  },
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: "CustomerGroup" }, // reference to CustomerGroup
  regionId: { type: mongoose.Schema.Types.ObjectId, ref: "Region" },       // reference to Region
}, { timestamps: true }); // automatically adds createdAt and updatedAt

const Customer = mongoose.model("Customer", customerSchema);

export default Customer;
