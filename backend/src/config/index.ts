import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Validate required environment variables
const requiredEnvVars = ["NODE_ENV"];
const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.error(
    `Missing required environment variables: ${missingEnvVars.join(", ")}`
  );
  process.exit(1);
}

export const config = {
  // Server Configuration
  server: {
    nodeEnv: process.env.NODE_ENV || "development",
    port: parseInt(process.env.PORT || "3000", 10),
    host: process.env.HOST || "0.0.0.0",
    localIp: process.env.LOCAL_IP || "localhost",
  },

  // API Keys
  apiKeys: {
    openai: process.env.OPENAI_API_KEY,
    gemini: process.env.GEMINI_API_KEY,
  },

  // Model Configuration
  models: {
    openai: {
      model: process.env.OPENAI_MODEL || "gpt-3.5-turbo",
      maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS || "400", 10),
    },
    gemini: {
      model: process.env.GEMINI_MODEL || "gemini-1.5-flash",
    },
  },

  // Story Configuration
  story: {
    defaultLLM: (process.env.DEFAULT_LLM as "openai" | "gemini") || "gemini",
    maxWords: parseInt(process.env.STORY_MAX_WORDS || "300", 10),
    timeoutMs: parseInt(process.env.STORY_TIMEOUT_MS || "30000", 10),
  },

  // CORS Configuration
  cors: {
    origin: process.env.CORS_ORIGIN || "*",
    methods: process.env.CORS_METHODS?.split(",") || [
      "GET",
      "POST",
      "PUT",
      "DELETE",
      "OPTIONS",
    ],
    allowedHeaders: process.env.CORS_HEADERS?.split(",") || [
      "Content-Type",
      "Authorization",
    ],
  },

  // Logging
  logging: {
    level: process.env.LOG_LEVEL || "info",
    format: process.env.LOG_FORMAT || "combined",
  },

  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "60000", 10),
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "10", 10),
  },

  // Feature Flags
  features: {
    healthCheck: process.env.HEALTH_CHECK_ENABLED !== "false",
  },

  // Helper methods
  isDevelopment: () => process.env.NODE_ENV === "development",
  isProduction: () => process.env.NODE_ENV === "production",

  // LLM availability checks
  isOpenAIAvailable: () => !!process.env.OPENAI_API_KEY,
  isGeminiAvailable: () =>
    !!process.env.GEMINI_API_KEY &&
    process.env.GEMINI_API_KEY !== "YOUR_GEMINI_API_KEY_HERE",
} as const;

// Log configuration on startup (only in development)
if (config.isDevelopment()) {
  console.log("🔧 Configuration loaded:");
  console.log(`   Environment: ${config.server.nodeEnv}`);
  console.log(`   Port: ${config.server.port}`);
  console.log(`   OpenAI Available: ${config.isOpenAIAvailable()}`);
  console.log(`   Gemini Available: ${config.isGeminiAvailable()}`);
  console.log(`   Default LLM: ${config.story.defaultLLM}`);
}
