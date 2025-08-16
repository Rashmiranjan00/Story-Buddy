import { Request, Response } from "express";
import { config } from "../config";
import { getAvailableLLMs } from "../services/llm";

export interface HealthResponse {
  status: string;
  timestamp: string;
  environment: string;
  version: string;
  uptime: number;
  availableLLMs: string[];
  configuration: {
    defaultLLM: string;
    storyMaxWords: number;
    timeoutMs: number;
  };
}

export function healthCheckHandler(
  _req: Request,
  res: Response<HealthResponse>
): void {
  const availableLLMs = getAvailableLLMs();

  const healthData: HealthResponse = {
    status: "healthy",
    timestamp: new Date().toISOString(),
    environment: config.server.nodeEnv,
    version: process.env.npm_package_version || "1.0.0",
    uptime: Math.floor(process.uptime()),
    availableLLMs: availableLLMs.map((llm) => llm.id),
    configuration: {
      defaultLLM: config.story.defaultLLM,
      storyMaxWords: config.story.maxWords,
      timeoutMs: config.story.timeoutMs,
    },
  };

  res.json(healthData);
}
