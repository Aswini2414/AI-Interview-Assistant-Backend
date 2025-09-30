import express, { json } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { config } from "dotenv";
import cors from "cors";

config();

const app = express();

const genAI = new GoogleGenerativeAI(process.env.API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

app.use(json());
app.use(cors());

app.post("/api/geminiAi", async (req, res) => {
  const { prompt } = req.body;

  const result = await model.generateContent(prompt);
  let parsed = {};

  try {
    const clean = result.response
      .text()
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    parsed = JSON.parse(clean);
    res.status(200).json(parsed);
  } catch (e) {
    console.error("Error parsing Gemini response", e);
    res.status(400).json(e.message);
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
