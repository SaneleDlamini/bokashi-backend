import express from "express";
import Region from "../models/regionModel.js";

const router = express.Router();

// 👉 Create Region
router.post("/", async (req, res) => {
  try {
    const { name, active } = req.body;
    const newRegion = new Region({ name, active });
    const savedRegion = await newRegion.save();
    res.status(201).json(savedRegion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 👉 Get All Regions
router.get("/", async (req, res) => {
  try {
    const regions = await Region.find();
    res.status(200).json(regions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 👉 Get Single Region
router.get("/:id", async (req, res) => {
  try {
    const region = await Region.findById(req.params.id);
    if (!region) return res.status(404).json({ message: "Region not found" });
    res.status(200).json(region);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 👉 Update Region
router.put("/:id", async (req, res) => {
  try {
    const updatedRegion = await Region.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedRegion) return res.status(404).json({ message: "Region not found" });
    res.status(200).json(updatedRegion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 👉 Delete Region
router.delete("/:id", async (req, res) => {
  try {
    const deletedRegion = await Region.findByIdAndDelete(req.params.id);
    if (!deletedRegion) return res.status(404).json({ message: "Region not found" });
    res.status(200).json({ message: "Region deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
