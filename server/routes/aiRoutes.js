import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || question.trim() === "") {
      return res.status(400).json({
        error: "Question is required",
      });
    }

    const response = await axios.post(
      "https://crazyrouter.com/v1/chat/completions",
      {
        model: "gemini-2.5-flash",
        messages: [
          {
            role: "user",
            content: question,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.CRAZYROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      }
    );

    const answer =
      response.data?.choices?.[0]?.message?.content ||
      "No response received from AI.";

    return res.json({
      answer,
    });
  } catch (error) {
    console.error("========== AI ERROR ==========");

    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Data:", error.response.data);

      return res.status(error.response.status).json({
        error: error.response.data,
      });
    }

    console.error(error.message);

    return res.status(500).json({
      error: error.message,
    });
  }
});

export default router;