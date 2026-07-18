const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function extractSkills(text) {
  const prompt = `
You are an expert resume parser.

Extract ONLY technical skills.

Rules:
- Return ONLY a JSON array.
- No explanation.
- No markdown.
- No \`\`\`.

Example:

[
  "Python",
  "React",
  "Node.js",
  "Docker",
  "MongoDB"
]

Text:

${text}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    let output = response.text.trim();

    output = output
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(output);
  } catch (err) {
    console.error("Gemini Error:", err);
    return [];
  }
}

module.exports = {
  extractSkills,
};