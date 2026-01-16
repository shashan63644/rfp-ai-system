import OpenAI from "openai";

console.log("OPENAI KEY LOADED:", process.env.OPENAI_API_KEY?.slice(0, 10));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});
export async function parseVendorResponseWithAI(emailText) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "Extract price, timeline, and scope from vendor email. Return VALID JSON only.",
      },
      {
        role: "user",
        content: emailText,
      },
    ],
  });

  // Convert string → JSON
  return JSON.parse(response.choices[0].message.content);
}