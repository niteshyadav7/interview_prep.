import express from "express";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const app = express();
app.use(express.json());

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Default config values
const defaultConfig = {
  temperature: 0.7, // randomness: 0.0 deterministic, 1.0 creative
  topP: 0.9, // nucleus sampling probability
  topK: 40, // max token candidates per generation step
  maxOutputTokens: 1024, // max tokens in response
  model: "gemini-2.5-flash", // default Gemini model
};

// ---------------------------
// POST /generate-content
// ---------------------------
app.post("/generate-content", async (req, res) => {
  try {
    let {
      prompt, // Custom prompt text
      temperature,
      topP,
      topK,
      maxOutputTokens,
      model,
    } = req.body;

    if (!prompt) {
      return res
        .status(400)
        .json({ success: false, error: "Prompt is required" });
    }

    // Merge defaults with provided config
    const generationConfig = {
      temperature: temperature ?? defaultConfig.temperature,
      topP: topP ?? defaultConfig.topP,
      topK: topK ?? defaultConfig.topK,
      maxOutputTokens: maxOutputTokens ?? defaultConfig.maxOutputTokens,
    };

    const selectedModel = model ?? defaultConfig.model;

    // Initialize Gemini model
    const geminiModel = genAI.getGenerativeModel({ model: selectedModel });

    // Generate text with config
    const result = await geminiModel.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig,
    });

    const generatedText = result.response.text();

    res.json({
      success: true,
      generatedText,
      usedConfig: { ...generationConfig, model: selectedModel },
      promptUsed: prompt,
    });
  } catch (error) {
    console.error("❌ Text generation error:", error);
    res
      .status(500)
      .json({ success: false, error: "Failed to generate content" });
  }
});

// ---------------------------
// Start server
// ---------------------------
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
