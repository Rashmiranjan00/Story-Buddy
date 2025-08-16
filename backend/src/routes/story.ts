import { Request, Response } from "express";
import {
  generateStory,
  getAvailableLLMs,
  StoryGenerationParams,
} from "../services/llm";
import { config } from "../config";

// Type definitions
export interface StoryRequest {
  childName: string;
  age: number;
  interests: string[];
  llm?: "openai" | "gemini";
}

export interface StoryResponse {
  story: string;
  llm: string;
  timestamp: string;
  metadata: {
    childName: string;
    age: number;
    interests: string[];
    wordCount: number;
  };
}

export interface LLMsResponse {
  llms: ReturnType<typeof getAvailableLLMs>;
}

// Generate story endpoint
export async function generateStoryHandler(
  req: Request<{}, StoryResponse, StoryRequest>,
  res: Response<StoryResponse | { error: string; details?: string }>
): Promise<void> {
  try {
    const {
      childName,
      age,
      interests,
      llm = config.story.defaultLLM,
    } = req.body;

    // Check if selected LLM is available
    const availableLLMs = getAvailableLLMs();
    const selectedLLM = availableLLMs.find((l) => l.id === llm);

    if (!selectedLLM || !selectedLLM.available) {
      res.status(400).json({
        error: `${llm.toUpperCase()} is not available. Please check API key configuration.`,
      });
      return;
    }

    // Generate story
    const params: StoryGenerationParams = { childName, age, interests };
    const story = await generateStory(llm, params);

    // Calculate word count
    const wordCount = story.split(/\s+/).length;

    res.json({
      story,
      llm,
      timestamp: new Date().toISOString(),
      metadata: {
        childName,
        age,
        interests,
        wordCount,
      },
    });
  } catch (error) {
    console.error(`${req.body.llm?.toUpperCase() || "AI"} API Error:`, error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";

    res.status(500).json({
      error: `Error generating story with ${
        req.body.llm?.toUpperCase() || "AI"
      }`,
      details: config.isDevelopment() ? errorMessage : undefined,
    });
  }
}

// Get available LLMs endpoint
export function getAvailableLLMsHandler(
  _req: Request,
  res: Response<LLMsResponse>
): void {
  const llms = getAvailableLLMs();
  res.json({ llms });
}
