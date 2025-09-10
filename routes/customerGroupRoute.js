import express from "express";
import CustomerGroup from "../models/customerGroupModel.js";

const router = express.Router();

// ================== CREATE CustomerGroup ==================
router.post("/", async (req, res) => {
  try {
    const newGroup = new CustomerGroup(req.body);
    await newGroup.save();
    res.status(201).json({ message: "Customer group created successfully", data: newGroup });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== GET ALL CustomerGroups ==================
router.get("/", async (req, res) => {
  try {
    const groups = await CustomerGroup.find();
    res.status(200).json(groups);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== GET SINGLE CustomerGroup ==================
router.get("/:id", async (req, res) => {
  try {
    const group = await CustomerGroup.findById(req.params.id);
    if (!group) return res.status(404).json({ message: "Customer group not found" });
    res.status(200).json(group);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== UPDATE CustomerGroup ==================
router.put("/:id", async (req, res) => {
  try {
    const updatedGroup = await CustomerGroup.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedGroup) return res.status(404).json({ message: "Customer group not found" });
    res.status(200).json({ message: "Customer group updated", data: updatedGroup });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== DELETE CustomerGroup ==================
router.delete("/:id", async (req, res) => {
  try {
    const deletedGroup = await CustomerGroup.findByIdAndDelete(req.params.id);
    if (!deletedGroup) return res.status(404).json({ message: "Customer group not found" });
    res.status(200).json({ message: "Customer group deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
