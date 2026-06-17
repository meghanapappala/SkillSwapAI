import OpenAI from "openai";
import User from "../models/User.js";
import { buildRoadmap, recommendPartnersFor } from "../utils/aiFallback.js";

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function getRecommendations(req, res) {
  const users = await User.find().select("-password");
  return res.json(recommendPartnersFor(req.user, users));
}

export async function generateRoadmap(req, res) {
  const { skill } = req.body;
  if (!openai) {
    return res.json({ roadmap: buildRoadmap(skill), provider: "fallback" });
  }

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Create concise beginner learning roadmaps for peer skill swaps." },
      { role: "user", content: `Create a 5-step roadmap to learn ${skill}.` },
    ],
  });

  return res.json({
    roadmap: completion.choices[0].message.content.split("\n").filter(Boolean),
    provider: "openai",
  });
}

export async function askAssistant(req, res) {
  const { question } = req.body;
  if (!openai) {
    return res.json({
      answer: `Break "${question}" into one concept, one practice task, and one teaching moment with a peer.`,
      provider: "fallback",
    });
  }

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Answer beginner learning questions in a friendly, practical way." },
      { role: "user", content: question },
    ],
  });

  return res.json({ answer: completion.choices[0].message.content, provider: "openai" });
}
