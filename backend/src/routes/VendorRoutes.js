import express from "express";
import Vendor from "../models/Vendor.js";

const router = express.Router();

/**
 * CREATE vendor
 * POST /api/vendors
 */
router.post("/", async (req, res) => {
  try {
    const vendor = await Vendor.create(req.body);
    res.status(201).json(vendor);
  } catch (err) {
    res.status(400).json({ message: "Failed to create vendor" });
  }
});

/**
 * GET all vendors
 * GET /api/vendors
 */
router.get("/", async (req, res) => {
  try {
    const vendors = await Vendor.find().sort({ createdAt: -1 });
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch vendors" });
  }
});

/**
 * GET single vendor
 * GET /api/vendors/:id
 */
router.get("/:id", async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id);
    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ message: "Invalid vendor ID" });
  }
});

export default router;