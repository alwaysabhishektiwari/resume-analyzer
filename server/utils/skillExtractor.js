
let mistralClientPromise;

async function getMistralClient() {
  if (!process.env.MISTRAL_API_KEY) {
    throw new Error(
      "MISTRAL_API_KEY is missing. Check your server/.env file."
    );
  }

  if (!mistralClientPromise) {
    mistralClientPromise = import("@mistralai/mistralai").then(
      ({ Mistral }) =>
        new Mistral({
          apiKey: process.env.MISTRAL_API_KEY,
        })
    );
  }

  return mistralClientPromise;
}

async function extractSkills(text) {
  if (typeof text !== "string" || !text.trim()) {
    return [];
  }

  const prompt = `
You are an expert resume parser.

Extract ONLY technical skills explicitly mentioned in the supplied text.

Rules:
- Identify programming languages, frameworks, libraries, databases,
  developer tools, cloud platforms, and other technical skills.
- Do not invent skills that are not present in the text.
- Remove duplicate skills.
- Return a valid JSON object in this exact format:
  {"skills":["Python","React","Node.js","PostgreSQL"]}
- Do not include explanations, markdown, or code fences.

Text to analyze:
${text}

Return the JSON object only.
`;

  try {
    const client = await getMistralClient();

    const response = await client.chat.complete({
      model: process.env.MISTRAL_MODEL || "mistral-small-latest",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0,
      maxTokens: 1500,
      responseFormat: {
        type: "json_object",
      },
    });

    const content = response.choices?.[0]?.message?.content;

    if (typeof content !== "string" || !content.trim()) {
      throw new Error("Mistral returned an empty response.");
    }

    const result = JSON.parse(content);

    if (
      !result ||
      !Array.isArray(result.skills) ||
      !result.skills.every(
        (skill) =>
          typeof skill === "string" && skill.trim().length > 0
      )
    ) {
      throw new Error("Mistral returned an invalid skills format.");
    }

    return [
      ...new Set(
        result.skills
          .map((skill) => skill.trim())
          .filter(Boolean)
      ),
    ];
  } catch (error) {
    console.error("Mistral skill extraction failed:", error.message);
    throw error;
  }
}

module.exports = {
  extractSkills,
};
