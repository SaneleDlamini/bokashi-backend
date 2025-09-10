import express from "express";
import Customer from "../models/customerModel.js";

const router = express.Router();

// Allowed customer types
const allowedTypes = ["hotel", "restaurant", "school", "casino", "conference center"];

// ================== CREATE Customer ==================
router.post("/", async (req, res) => {
  try {
    const { type } = req.body;

    // Validate type
    if (!allowedTypes.includes(type)) {
      return res.status(400).json({ message: `Invalid type. Allowed values: ${allowedTypes.join(", ")}` });
    }

    const newCustomer = new Customer(req.body);
    await newCustomer.save();
    res.status(201).json({ message: "Customer created successfully", data: newCustomer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== GET ALL Customers ==================
router.get("/", async (req, res) => {
  try {
    const customers = await Customer.find()
      .populate("groupId", "name")
      .populate("regionId", "name");
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== GET SINGLE Customer ==================
router.get("/:id", async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id)
      .populate("groupId", "name")
      .populate("regionId", "name");
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.status(200).json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== UPDATE Customer ==================
router.put("/:id", async (req, res) => {
  try {
    const { type } = req.body;

    // Validate type if it is being updated
    if (type && !allowedTypes.includes(type)) {
      return res.status(400).json({ message: `Invalid type. Allowed values: ${allowedTypes.join(", ")}` });
    }

    const updatedCustomer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedCustomer) return res.status(404).json({ message: "Customer not found" });
    res.status(200).json({ message: "Customer updated", data: updatedCustomer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== DELETE Customer ==================
router.delete("/:id", async (req, res) => {
  try {
    const deletedCustomer = await Customer.findByIdAndDelete(req.params.id);
    if (!deletedCustomer) return res.status(404).json({ message: "Customer not found" });
    res.status(200).json({ message: "Customer deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
