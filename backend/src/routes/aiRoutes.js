import express from "express";
import OpenAI from "openai";
import Rfp from "../models/rfp_model.js";

const router = express.Router();
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * CREATE RFP FROM NATURAL LANGUAGE
 */
router.post("/create-rfp", async (req, res) => {
  try {
    const { description } = req.body;

    const response = await client.chat.completions.create({
  model: "gpt-4o-mini",
  response_format: { type: "json_object" },
  messages: [
    {
      role: "system",
      content: "Return ONLY valid JSON. No text. No markdown."
    },
    {
      role: "user",
      content: `
Create an RFP in JSON with fields:
{
  "title": string,
  "description": string,
  "budget": string,
  "timeline": string,
  "scope": string[]
}

User requirement:
${description}
`
    }
  ]
});

    const rfpData = JSON.parse(response.choices[0].message.content);

    const newRfp = await Rfp.create({
      title: rfpData.title,
      description: rfpData.description,
      budget: rfpData.budget,
      timeline: rfpData.timeline,
      scope: rfpData.scope,
      status: "open",
    });

    res.json({ success: true, rfp: newRfp });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;