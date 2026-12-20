import { Request, Response } from "express";
import { askExerciseAssistant, findExercisesFromEquipmentImage, translateEnglishToThai } from "../services/ai.service";

export const askExerciseAssistantController = async (req: Request, res: Response) => {
  const message = req.body?.message;
  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ message: "Message is required" });
  }

  try {
    const reply = await askExerciseAssistant(message.trim());
    return res.status(200).json({ data: { reply } });
  } catch (error) {
    console.error("AI assistant error:", error);
    return res.status(503).json({ message: "AI assistant is unavailable" });
  }
};

export const findExercisesFromImageController = async (req: Request, res: Response) => {
  const image = req.file;
  if (!image) return res.status(400).json({ message: "Image is required" });

  try {
    const exercises = await findExercisesFromEquipmentImage(image);
    return res.status(200).json({ data: exercises });
  } catch (error) {
    console.error("Exercise image search error:", error);
    return res.status(503).json({ message: "Unable to search exercises from image" });
  }
};

export const translateEnglishToThaiController = async (req: Request, res: Response) => {
  const text = req.body?.text;
  if (typeof text !== "string" || !text.trim()) {
    return res.status(400).json({ message: "Text is required" });
  }

  try {
    const translatedText = await translateEnglishToThai(text.trim());
    return res.status(200).json({ data: { translatedText } });
  } catch (error) {
    console.error("Google Translate error:", error);
    return res.status(503).json({ message: "Translation service is unavailable" });
  }
};
