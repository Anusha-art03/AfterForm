
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.GEMINI_API_KEY) {
  console.error("Gemini API key missing. Check server/.env");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// GEMINI RETRY
async function generateWithRetry(request, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.models.generateContent(request);
    } catch (error) {
      const status = Number(error.status || error.code);

      const temporary =
        status === 503 ||
        status === 429 ||
        status >= 500;

      if (!temporary || attempt === maxAttempts) {
        throw error;
      }

      console.log(
        `Gemini temporarily unavailable. Retry ${attempt + 1}/${maxAttempts}...`
      );

      await new Promise(resolve =>
        setTimeout(resolve, attempt * 3000)
      );
    }
  }
}

// SERVER MIDDLEWARE
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

// JSON PARSER
function parseGeminiJSON(text) {
  if (!text || typeof text !== "string") {
    throw new Error("Gemini returned an empty response.");
  }

  const cleaned = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Invalid Gemini JSON:", cleaned);
    throw new Error("Gemini returned invalid JSON.");
  }
}

// HOME
app.get("/", (req, res) => {
  res.json({
    message: "AFTERFORM AI server is running."
  });
});

// MATERIAL ANALYSIS
app.post("/api/analyse", upload.single("image"), async (req, res) => {
  try {
    if (!req.file || !req.file.mimetype.startsWith("image/")) {
      return res.status(400).json({
        error: "Please upload a valid image."
      });
    }

    console.log("Image received:", req.file.originalname);

    const result = await generateWithRetry({
      model: "gemini-3.5-flash-lite",

      config: {
        responseMimeType: "application/json"
      },

      contents: [
        {
          inlineData: {
            data: req.file.buffer.toString("base64"),
            mimeType: req.file.mimetype,
          },
        },
        `You are AFTERFORM's Material Intelligence Engine.

Analyse the uploaded image and return a valid JSON object.

Use exactly this structure:

{
  "material": "",
  "category": "",
  "confidence": "High, Medium, or Low",
  "identificationNote": "",
  "visibleProperties": [],
  "condition": "",
  "limitations": [],
  "creativeApplications": [
    {"name": "", "reason": ""}
  ],
  "industrialApplications": [
    {"name": "", "reason": ""}
  ],
  "precautions": [],
  "verificationNote": ""
}

Rules:
- Only report visually supported observations.
- Do not invent strength, chemical composition, measurements or certifications.
- Clearly label uncertain identification and estimated applications.
- Return JSON only.`
      ],
    });

    const analysis = parseGeminiJSON(result.text);

    if (!analysis.material || !analysis.category) {
      throw new Error("Incomplete material analysis received.");
    }

    console.log("Material analysis successful:", analysis.material);

    return res.json({
      success: true,
      analysis
    });

  } catch (error) {
    console.error("ANALYSIS ERROR:", error);

    return res.status(500).json({
      error: error.message || "Analysis failed."
    });
  }
});

// GENERATE REUSE IDEAS
app.post("/api/ideas", async (req, res) => {
  try {
    const { analysis } = req.body;

    if (!analysis) {
      return res.status(400).json({
        error: "Material analysis is required."
      });
    }

    console.log("Generating ideas for:", analysis.material);

    const result = await generateWithRetry({
      model: "gemini-3.5-flash-lite",

      config: {
        responseMimeType: "application/json"
      },

      contents: `
You are AFTERFORM's Creative Reuse Intelligence Engine.

MATERIAL ANALYSIS:
${JSON.stringify(analysis)}

Generate exactly 6 different creative reuse project concepts.

Return JSON in this structure:

{
  "ideas": [
    {
      "id": "01",
      "title": "",
      "description": "",
      "imagePrompt": "",
      "difficulty": "Beginner",
      "estimatedTime": "",
      "materials": [],
      "tools": [],
      "steps": [],
      "precautions": [],
      "youtubeSearchQuery": ""
    }
  ]
}

REQUIREMENTS:
- Generate exactly 6 distinct ideas.
- Make the identified material central to each concept.
- Keep descriptions clear and practical.
- Include materials, tools, steps and precautions.
- Do not invent material properties.
- imagePrompt describes the finished project.
- Include a useful YouTube tutorial search phrase.
- Return valid JSON only.

SAFETY:
- Never instruct users to cut, break, crush, melt, heat or grind fractured glass.
- Never recommend DIY abrasive blasting or handling sharp fragments.
- For fractured glass, suggest professionally processed material,
  qualified fabricators or authorized recycling facilities.
- Keep user-performed activities non-contact and safe.
      `
    });

    const parsed = parseGeminiJSON(result.text);

    if (!Array.isArray(parsed.ideas) || parsed.ideas.length !== 6) {
      throw new Error("Gemini did not return exactly 6 ideas.");
    }

    console.log("Successfully generated", parsed.ideas.length, "ideas.");

    return res.json({
      success: true,
      ideas: parsed.ideas
    });

  } catch (error) {
    console.error("IDEAS GENERATION ERROR:", error);

    return res.status(500).json({
      error: error.message || "Unable to generate reuse ideas."
    });
  }
});

// START SERVER
app.listen(PORT, () => {
  console.log(`AFTERFORM server running at http://localhost:${PORT}`);
});
