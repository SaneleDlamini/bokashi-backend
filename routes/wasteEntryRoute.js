import express from "express";
import WasteEntry from "../models/wasteEntryModel.js";

const router = express.Router();

// @desc   Create new waste entry
// @route  POST /api/waste-entries
router.post("/", async (req, res) => {
  try {
    const newEntry = new WasteEntry(req.body);
    await newEntry.save();
    res.status(201).json(newEntry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc   Get all waste entries
// @route  GET /api/waste-entries
router.get("/", async (req, res) => {
  try {
    const entries = await WasteEntry.find()
      .populate("customerId")
      .populate("serviceAreaId")
      .populate("userId");
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc   Get single waste entry
// @route  GET /api/waste-entries/:id
router.get("/:id", async (req, res) => {
  try {
    const entry = await WasteEntry.findById(req.params.id)
      .populate("customerId")
      .populate("serviceAreaId")
      .populate("userId");

    if (!entry) return res.status(404).json({ message: "Waste entry not found" });

    res.json(entry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc   Update waste entry
// @route  PUT /api/waste-entries/:id
router.put("/:id", async (req, res) => {
  try {
    const updated = await WasteEntry.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Waste entry not found" });

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc   Delete waste entry
// @route  DELETE /api/waste-entries/:id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await WasteEntry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Waste entry not found" });

    res.json({ message: "Waste entry deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
