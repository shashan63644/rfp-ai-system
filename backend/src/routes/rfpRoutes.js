import express from "express";
import Rfp from "../models/rfp_model.js";
import Vendor from "../models/Vendor.js";
import { sendEmail } from "../services/emailService.js";

const router = express.Router();

/**
 * CREATE RFP
 * POST /api/rfps
 */
router.post("/", async (req, res) => {
  try {
    const rfp = await Rfp.create(req.body);
    res.status(201).json(rfp);
  } catch (err) {
    console.error("Create RFP error:", err);
    res.status(500).json({ message: "Failed to create RFP" });
  }
});

/**
 * GET ALL RFPS
 * GET /api/rfps
 */
router.get("/", async (req, res) => {
  try {
    const rfps = await Rfp.find();
    res.json({ rfps });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch RFPs" });
  }
});

/**
 * SEND RFP TO VENDORS (EMAIL)
 * POST /api/rfps/:rfpId/send
 */
router.post("/:rfpId/send", async (req, res) => {
  try {
    const { rfpId } = req.params;
    const { vendorIds } = req.body;

    console.log("RFP ID received:", rfpId);
    console.log("Vendor IDs received:", vendorIds);

    if (!vendorIds || vendorIds.length === 0) {
      return res.status(400).json({ message: "Vendor IDs required" });
    }

    const rfp = await Rfp.findById(rfpId);
    if (!rfp) {
      return res.status(404).json({ message: "RFP not found" });
    }

    const vendors = await Vendor.find({ _id: { $in: vendorIds } });
    if (vendors.length === 0) {
      return res.status(404).json({ message: "No vendors found" });
    }

    // Send email to each vendor
    for (const vendor of vendors) {
      console.log("Sending email to:", vendor.email);

      const html = `
        <h2>${rfp.title}</h2>
        <p>${rfp.description || "No description provided"}</p>
        <p><b>Timeline:</b> ${rfp.timeline || "N/A"}</p>
        <p><b>Budget:</b> ${rfp.budget || "N/A"}</p>
        <p>Please submit your proposal.</p>
      `;

      await sendEmail(
        vendor.email,
        `RFP Invitation: ${rfp.title}`,
        html
      );
    }

    // Save vendors to RFP
    rfp.vendors = vendorIds;
    await rfp.save();

    res.json({ message: "RFP emails sent successfully" });

  } catch (err) {
    console.error("SEND RFP ERROR:", err);
    res.status(500).json({ message: "Failed to send RFP emails" });
  }
});

export default router;