import express from "express";
import VendorResponse from "../models/vendorResponseModel.js";
import OpenAI from "openai";



const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

function normalizePrice(price) {
  if (!price) return null;

  return Number(
    price
      .replace(/₹/g, "")
      .replace(/,/g, "")
      .trim()
  );
}

function normalizeScope(scope) {
  if (Array.isArray(scope)) return scope;

  if (typeof scope === "string") {
    return scope
      .replace(/[\[\]{}"]/g, "")
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
  }

  return [];
}

const router = express.Router();

/**
 * POST /api/vendor-responses
 * Save a vendor response
 */
router.post("/", async (req, res) => {
  try {
    const {
      rfpId,
      vendorId,
      price,
      timeline,
      scope,
      rawEmail
    } = req.body;

    if (!rfpId || !price || !timeline) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    const response = await VendorResponse.create({
      rfpId,
      vendorId,
      price,
      timeline,
      scope,
      rawEmail
    });

    res.status(201).json({
      success: true,
      data: response
    });
  } catch (error) {
    console.error("Save vendor response error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to save vendor response"
    });
  }
});

/**
 * GET /api/vendor-responses
 * Get all vendor responses (for testing & AI parsing)
 */
router.get("/", async (req, res) => {
  try {
    const responses = await VendorResponse.find();
    res.json(responses);
  } catch (error) {
    console.error("Fetch vendor responses error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch vendor responses"
    });
  }
});

/**
 * GET /api/vendor-responses/compare/:rfpId
 * Compare proposals
 */
router.get("/compare/:rfpId", async (req, res) => {
  try {
    const { rfpId } = req.params;

    const responses = await VendorResponse.find({ rfpId });

    if (!responses.length) {
      return res.status(404).json({
        success: false,
        message: "No vendor responses found for this RFP"
      });
    }

    res.json({
      success: true,
      totalVendors: responses.length,
      comparison: responses
    });
  } catch (error) {
    console.error("Compare proposals error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to compare proposals"
    });
  }
});

/**
 * POST /api/vendor-responses/:id/parse
 * Parse rawEmail using AI
 */
router.post("/:id/parse", async (req, res) => {
  try {
    const responseDoc = await VendorResponse.findById(req.params.id);

    if (!responseDoc || !responseDoc.rawEmail) {
      return res.status(404).json({
        success: false,
        message: "Vendor response or email not found"
      });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Extract price, timeline, and scope from vendor email. Return JSON only."
        },
        {
          role: "user",
          content: responseDoc.rawEmail
        }
      ]
    });

    const parsedData = JSON.parse(
      completion.choices[0].message.content
    );

    responseDoc.price = normalizePrice(parsedData.price);
    responseDoc.timeline = parsedData.timeline;
    responseDoc.scope = normalizeScope(parsedData.scope);
    responseDoc.parsedData = parsedData;

    await responseDoc.save();

    res.json({
      success: true,
      parsedData
    });
  } catch (error) {
    console.error("AI parse error:", error);
    res.status(500).json({
      success: false,
      message: "AI parsing failed",
      error: "AI PARSING failed",
    });
  }
});

export default router;