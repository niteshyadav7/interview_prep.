const express = require("express");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();
const app = express();
app.use(express.json())
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/content", async (req, res) => {
  try {
    let {  prompts } = req.body;
    const geminiModel = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await geminiModel.generateContent({
      contents: [{ role: "user", parts: [{ text: prompts }] }],
    });
    const test = result.response.text();
    res.json({ content: test });
  } catch (err) {
    res.json({ message: err.message });
  }
});

app.listen(process.env.PORT, () => {
  console.log("server is running on PORT:", process.env.PORT);
});
