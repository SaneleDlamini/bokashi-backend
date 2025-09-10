import express from "express";
import ServiceArea from "../models/serviceAreaModel.js";

const router = express.Router();

// Create ServiceArea
router.post("/", async (req, res) => {
  try {
    const { name, active } = req.body;

    const newServiceArea = new ServiceArea({ name, active });
    await newServiceArea.save();

    res.status(201).json(newServiceArea);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all ServiceAreas
router.get("/", async (req, res) => {
  try {
    const serviceAreas = await ServiceArea.find();
    res.status(200).json(serviceAreas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single ServiceArea
router.get("/:id", async (req, res) => {
  try {
    const serviceArea = await ServiceArea.findById(req.params.id);
    if (!serviceArea) return res.status(404).json({ message: "Service area not found" });
    res.status(200).json(serviceArea);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update ServiceArea
router.put("/:id", async (req, res) => {
  try {
    const updatedServiceArea = await ServiceArea.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedServiceArea) return res.status(404).json({ message: "Service area not found" });
    res.status(200).json(updatedServiceArea);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete ServiceArea
router.delete("/:id", async (req, res) => {
  try {
    const deletedServiceArea = await ServiceArea.findByIdAndDelete(req.params.id);
    if (!deletedServiceArea) return res.status(404).json({ message: "Service area not found" });
    res.status(200).json({ message: "Service area deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
