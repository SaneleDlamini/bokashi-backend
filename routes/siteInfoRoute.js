import express from "express";
import SiteInfo from "../models/siteInfoModel.js";

const router = express.Router();

// CREATE SiteInfo
router.post("/", async (req, res) => {
  try {
    const newSiteInfo = new SiteInfo(req.body);
    await newSiteInfo.save();
    res.status(201).json({ message: "SiteInfo created successfully", data: newSiteInfo });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL SiteInfo
router.get("/", async (req, res) => {
  try {
    const siteInfos = await SiteInfo.find().populate("customerId").populate("userId");
    res.status(200).json(siteInfos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET SINGLE SiteInfo
router.get("/:id", async (req, res) => {
  try {
    const siteInfo = await SiteInfo.findById(req.params.id).populate("customerId").populate("userId");
    if (!siteInfo) return res.status(404).json({ message: "SiteInfo not found" });
    res.status(200).json(siteInfo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE SiteInfo
router.put("/:id", async (req, res) => {
  try {
    const updatedSiteInfo = await SiteInfo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedSiteInfo) return res.status(404).json({ message: "SiteInfo not found" });
    res.status(200).json({ message: "SiteInfo updated", data: updatedSiteInfo });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE SiteInfo
router.delete("/:id", async (req, res) => {
  try {
    const deletedSiteInfo = await SiteInfo.findByIdAndDelete(req.params.id);
    if (!deletedSiteInfo) return res.status(404).json({ message: "SiteInfo not found" });
    res.status(200).json({ message: "SiteInfo deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
