import express from "express";
import cors from "cors";
import { config } from "./config";
import {
  requestLogger,
  errorHandler,
  validateStoryRequest,
  configureCORS,
} from "./middleware";
import { generateStoryHandler, getAvailableLLMsHandler } from "./routes/story";
import { healthCheckHandler } from "./routes/health";

const app = express();

// Middleware
app.use(cors(configureCORS()));
app.use(express.json({ limit: "10mb" }));
app.use(requestLogger);

// Routes
app.post("/api/generateStory", validateStoryRequest, generateStoryHandler);
app.get("/api/llms", getAvailableLLMsHandler);

// Health check (conditional)
if (config.features.healthCheck) {
  app.get("/api/health", healthCheckHandler);
}

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found",
    path: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
const server = app.listen(config.server.port, config.server.host, () => {
  const { port, host, localIp } = config.server;

  console.log("🚀 StoryBuddy Backend Server Started");
  console.log("=====================================");
  console.log(`📍 Environment: ${config.server.nodeEnv}`);
  console.log(
    `🌐 Local: http://${host === "0.0.0.0" ? "localhost" : host}:${port}`
  );
  console.log(`📱 Network: http://${localIp}:${port}`);
  console.log("");
  console.log("📡 API Endpoints:");
  console.log(`   POST /api/generateStory - Generate stories`);
  console.log(`   GET  /api/llms         - Available LLMs`);

  if (config.features.healthCheck) {
    console.log(`   GET  /api/health       - Health check`);
  }

  console.log("");
  console.log("🤖 Available AI Providers:");

  if (config.isOpenAIAvailable()) {
    console.log(`   ✅ OpenAI (${config.models.openai.model})`);
  } else {
    console.log("   ❌ OpenAI (API key not configured)");
  }

  if (config.isGeminiAvailable()) {
    console.log(`   ✅ Gemini (${config.models.gemini.model})`);
  } else {
    console.log("   ❌ Gemini (API key not configured)");
  }

  console.log("");
  console.log(`🔧 Default LLM: ${config.story.defaultLLM}`);
  console.log(
    `📝 Story Config: ${config.story.maxWords} words, ${config.story.timeoutMs}ms timeout`
  );
  console.log("=====================================");
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("🛑 SIGTERM received, shutting down gracefully");
  server.close(() => {
    console.log("✅ Server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("🛑 SIGINT received, shutting down gracefully");
  server.close(() => {
    console.log("✅ Server closed");
    process.exit(0);
  });
});
