// We'll allow the UI to pass the key, or fall back to process.env if available
let genAI = null;

async function initializeGemini(apiKey) {
  // Always re-initialize if a new key is provided or if genAI is null
  try {
    // Try standard require first (works if CJS version is resolved)
    const { GoogleGenerativeAI } = require("@google/generative-ai");
    genAI = new GoogleGenerativeAI(apiKey);
  } catch (e) {
    // Fallback to dynamic import for ESM
    console.log("Falling back to dynamic import for Gemini SDK...");
    const module = await import("@google/generative-ai");
    const GoogleGenerativeAI = module.GoogleGenerativeAI;
    genAI = new GoogleGenerativeAI(apiKey);
  }
}

async function validateApiKey(apiKey) {
  if (!apiKey) return false;
  try {
    await initializeGemini(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    // Simple lightweight call to check validity
    await model.countTokens("Test validation");
    return true;
  } catch (error) {
    console.error("API Key Validation Failed:", error);
    return false;
  }
}

const SYSTEM_PROMPT = `
You are an advanced UI Layout Engine for a dynamic browser.
Your goal is to analyze the user's raw text content and generate a structured JSON layout that presents the information in the most effective way.

**Output Format:**
You must return ONLY valid JSON. Do not include markdown formatting (like \`\`\`json).
The JSON must follow this schema:

{
  "layout": "single_column" | "two_column",
  "sections": [
    {
      "type": "summary" | "bullets" | "notes" | "two_column" | "generic",
      "title": "Section Title",
      "content": "Text content for the section (optional)",
      "items": ["List item 1", "List item 2"] (optional, for bullets),
      "tags": ["Tag1", "Tag2"] (optional),
      "meta": { "label": "Small Label" } (optional),
      "columns": [ [ ...sections... ], [ ...sections... ] ] (only for type 'two_column')
    }
  ]
}

**Section Types Guide:**
- "summary": Use for high-level overviews or introductions.
- "bullets": Use for lists, key points, or steps.
- "notes": Use for side-notes, warnings, or "next actions".
- "two_column": Use when you want to split content side-by-side (e.g., Pros vs Cons, Code vs Explanation).
- "generic": Standard text block.

**Guidelines:**
1. **Analyze the Content**: Understand the core message, tone, and structure of the input text.
2. **Structure Intelligently**: Don't just dump text. Break it down.
   - If it's a long article, start with a "summary".
   - If there are steps, use "bullets".
   - If there are contrasting ideas, use "two_column".
3. **Be Concise**: The user wants to consume information quickly.
4. **Tags**: Add relevant tags to sections to help categorization.
5. **Meta Labels**: Use the 'meta.label' field for tiny context headers (e.g., "KEY TAKEAWAY", "AUTHOR", "DATE").

**Example Input:**
"React is a library for building UIs. It uses components. It's declarative."

**Example Output:**
{
  "layout": "single_column",
  "sections": [
    {
      "type": "summary",
      "title": "React Overview",
      "content": "React is a declarative library for building user interfaces using components.",
      "tags": ["React", "Frontend"],
      "meta": { "label": "Definition" }
    }
  ]
}
`;

async function callGeminiLayoutAPI(content, apiKey) {
  if (!apiKey) {
    throw new Error("API Key is required");
  }

  // Ensure initialized with current key
  await initializeGemini(apiKey);

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const chat = model.startChat({
    history: [
      {
        role: "user",
        parts: [{ text: SYSTEM_PROMPT }],
      },
      {
        role: "model",
        parts: [{ text: "Understood. I am ready to generate JSON layouts based on your input." }],
      },
    ],
  });

  try {
    const result = await chat.sendMessage(content);
    const response = await result.response;
    const text = response.text();

    // Cleanup potential markdown code blocks if the model ignores the "no markdown" rule
    const cleanJson = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return JSON.parse(cleanJson);
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}

module.exports = { callGeminiLayoutAPI, validateApiKey };
