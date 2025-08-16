// API service for story generation

export interface LLMOption {
  id: string;
  name: string;
  description: string;
  available: boolean;
}

interface GenerateStoryPayload {
  childName: string;
  age: number;
  interests: string[];
  llm: string;
}

interface GenerateStoryResponse {
  story: string;
  llm: string;
  timestamp: string;
}

interface LLMsResponse {
  llms: LLMOption[];
}

const BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL || "http://localhost:3000/api";

export const generateStoryApi = async (
  payload: GenerateStoryPayload
): Promise<GenerateStoryResponse> => {
  try {
    const response = await fetch(`${BASE_URL}/generateStory`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to generate story from API");
    }

    const data: GenerateStoryResponse = await response.json();
    return data;
  } catch (error) {
    console.error("API call error:", error);
    throw error;
  }
};

export const getAvailableLLMs = async (): Promise<LLMOption[]> => {
  try {
    const response = await fetch(`${BASE_URL}/llms`);

    if (!response.ok) {
      throw new Error("Failed to fetch available LLMs");
    }

    const data: LLMsResponse = await response.json();
    return data.llms;
  } catch (error) {
    console.error("Failed to fetch LLMs:", error);
    // Return default options if API fails
    return [
      {
        id: "gemini",
        name: "Google Gemini",
        description: "Free and imaginative stories",
        available: true,
      },
    ];
  }
};
