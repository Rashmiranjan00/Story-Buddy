import { OpenAI } from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { config } from "../config";

// Initialize AI services
let openaiClient: OpenAI | null = null;
let geminiClient: GoogleGenerativeAI | null = null;

// Initialize OpenAI client if API key is available
if (config.isOpenAIAvailable()) {
  openaiClient = new OpenAI({
    apiKey: config.apiKeys.openai,
  });
}

// Initialize Gemini client if API key is available
if (config.isGeminiAvailable()) {
  geminiClient = new GoogleGenerativeAI(config.apiKeys.gemini!);
}

export interface LLMInfo {
  id: string;
  name: string;
  description: string;
  available: boolean;
}

export interface StoryGenerationParams {
  childName: string;
  age: number;
  interests: string[];
}

// Generate story prompt
function createStoryPrompt(params: StoryGenerationParams): string {
  const { childName, age, interests } = params;
  return `You are a children's storyteller. Create a bedtime story for a ${age}-year-old named ${childName} who loves ${interests.join(
    " and "
  )}. Make the story friendly, imaginative, and ${
    config.story.maxWords
  } words long. End with a calming goodnight message.`;
}

// Story generation with OpenAI
export async function generateStoryWithOpenAI(
  params: StoryGenerationParams
): Promise<string> {
  if (!openaiClient) {
    throw new Error(
      "OpenAI client not initialized. Check API key configuration."
    );
  }

  const prompt = createStoryPrompt(params);

  const completion = await openaiClient.chat.completions.create({
    model: config.models.openai.model,
    messages: [{ role: "user", content: prompt }],
    max_tokens: config.models.openai.maxTokens,
  });

  const story = completion.choices[0]?.message?.content;
  if (!story) {
    throw new Error("OpenAI returned empty response");
  }

  return story;
}

// Story generation with Gemini
export async function generateStoryWithGemini(
  params: StoryGenerationParams
): Promise<string> {
  if (!geminiClient) {
    throw new Error(
      "Gemini client not initialized. Check API key configuration."
    );
  }

  const model = geminiClient.getGenerativeModel({
    model: config.models.gemini.model,
  });
  const prompt = createStoryPrompt(params);

  const result = await model.generateContent(prompt);
  const response = result.response;
  const story = response.text();

  if (!story) {
    throw new Error("Gemini returned empty response");
  }

  return story;
}

// Get available LLMs
export function getAvailableLLMs(): LLMInfo[] {
  const llms: LLMInfo[] = [];

  if (config.isOpenAIAvailable()) {
    llms.push({
      id: "openai",
      name: "OpenAI GPT-3.5",
      description: "Creative and detailed stories",
      available: true,
    });
  }

  if (config.isGeminiAvailable()) {
    llms.push({
      id: "gemini",
      name: "Google Gemini",
      description: "Free and imaginative stories",
      available: true,
    });
  }

  return llms;
}

// Generate story with specified LLM
export async function generateStory(
  llm: "openai" | "gemini",
  params: StoryGenerationParams
): Promise<string> {
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(
      () => reject(new Error("Story generation timeout")),
      config.story.timeoutMs
    );
  });

  const generationPromise =
    llm === "openai"
      ? generateStoryWithOpenAI(params)
      : generateStoryWithGemini(params);

  return Promise.race([generationPromise, timeoutPromise]);
}
