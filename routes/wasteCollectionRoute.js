import express from "express";
import WasteCollection from "../models/wasteCollectionModel.js";
import multer from "multer";

const router = express.Router();

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"), // folder to store photos
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// CREATE Waste Collection with optional photo
router.post("/create", upload.single("photo"), async (req, res) => {
  try {
    const {
      collectorId,
      collectorName,
      contaminatedDrums,
      customer,
      customerId,
      drumCount,
      notes,
      status,
      totalWeight,
      drums
    } = req.body;

    const newCollection = new WasteCollection({
      collectorId,
      collectorName,
      contaminatedDrums: contaminatedDrums || 0,
      customer,
      customerId,
      drumCount,
      notes,
      status,
      totalWeight,
      drums,
      photo: req.file ? req.file.path : null, // optional photo of collected waste
    });

    await newCollection.save();
    res.status(201).json({ message: "Waste collection created successfully", data: newCollection });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== GET ALL Waste Collections ==================
router.get("/", async (req, res) => {
  try {
    const collections = await WasteCollection.find();
    res.status(200).json(collections);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== GET SINGLE Waste Collection ==================
router.get("/:id", async (req, res) => {
  try {
    const collection = await WasteCollection.findById(req.params.id);
    if (!collection) return res.status(404).json({ message: "Collection not found" });
    res.status(200).json(collection);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== UPDATE Waste Collection ==================
router.put("/:id", async (req, res) => {
  try {
    const updatedCollection = await WasteCollection.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedCollection) return res.status(404).json({ message: "Collection not found" });
    res.status(200).json({ message: "Waste collection updated", data: updatedCollection });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== DELETE Waste Collection ==================
router.delete("/:id", async (req, res) => {
  try {
    const deletedCollection = await WasteCollection.findByIdAndDelete(req.params.id);
    if (!deletedCollection) return res.status(404).json({ message: "Collection not found" });
    res.status(200).json({ message: "Waste collection deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
