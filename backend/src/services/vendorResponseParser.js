import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function parseVendorEmail(emailText) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You extract structured data from vendor proposal emails. Always respond in pure JSON."
      },
      {
        role: "user",
        content: `
Extract the following fields from this vendor email:

- price
- timeline
- scope

Email:
${emailText}

Return ONLY valid JSON like:
{
  "price": "...",
  "timeline": "...",
  "scope": "..."
}
`
      }
    ],
    temperature: 0
  });

  const raw = completion.choices[0].message.content;

  // 🔐 SAFETY: ensure JSON
  return JSON.parse(raw);
}