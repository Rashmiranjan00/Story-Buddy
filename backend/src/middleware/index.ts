import { Request, Response, NextFunction } from "express";
import { config } from "../config";

// Request logging middleware
export function requestLogger(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (config.isDevelopment()) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path}`);
  }
  next();
}

// Error handling middleware
export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error("Error:", error);

  // Don't leak error details in production
  const message = config.isDevelopment()
    ? error.message
    : "Internal server error";
  const details = config.isDevelopment() ? error.stack : undefined;

  res.status(500).json({
    error: message,
    details,
    timestamp: new Date().toISOString(),
  });
}

// Validation middleware for story generation
export function validateStoryRequest(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const { childName, age, interests, llm } = req.body;

  // Check required fields
  if (
    !childName ||
    typeof childName !== "string" ||
    childName.trim().length === 0
  ) {
    res
      .status(400)
      .json({ error: "childName is required and must be a non-empty string" });
    return;
  }

  if (!age || typeof age !== "number" || age < 1 || age > 18) {
    res
      .status(400)
      .json({ error: "age is required and must be a number between 1 and 18" });
    return;
  }

  if (!interests || !Array.isArray(interests) || interests.length === 0) {
    res
      .status(400)
      .json({ error: "interests is required and must be a non-empty array" });
    return;
  }

  // Validate interests array
  if (
    !interests.every(
      (interest) => typeof interest === "string" && interest.trim().length > 0
    )
  ) {
    res.status(400).json({ error: "all interests must be non-empty strings" });
    return;
  }

  // Validate LLM selection
  if (llm && !["openai", "gemini"].includes(llm)) {
    res.status(400).json({ error: 'llm must be either "openai" or "gemini"' });
    return;
  }

  next();
}

// CORS configuration
export function configureCORS() {
  return {
    origin: config.cors.origin,
    methods: config.cors.methods,
    allowedHeaders: config.cors.allowedHeaders,
    credentials: true,
  };
}
