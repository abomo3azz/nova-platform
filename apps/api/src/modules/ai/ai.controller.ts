import type {
  Request,
  Response,
} from "express";

import { aiService } from "./ai.service.js";

export async function chat(
  req: Request,
  res: Response,
) {
  try {
    const message =
      typeof req.body.message === "string"
        ? req.body.message.trim()
        : "";

    if (!message) {
      return res.status(400).json({
        success: false,
        message:
          "Message is required.",
      });
    }

    const result =
      await aiService.chat(message);

    return res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error(
      "AI chat error:",
      error,
    );

    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "AI Error",
    });
  }
}