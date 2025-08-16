# StoryBuddy Backend

A TypeScript-based backend service for generating personalized children's bedtime stories using multiple AI providers (OpenAI GPT-3.5 and Google Gemini).

## 🚀 Features

- **Multi-LLM Support**: Choose between OpenAI GPT-3.5 and Google Gemini
- **TypeScript**: Full type safety and better development experience
- **Environment-based Configuration**: Easy configuration for different environments
- **Comprehensive Error Handling**: Robust error handling with detailed logging
- **Health Checks**: Monitor service health and LLM availability
- **Request Validation**: Input validation and sanitization
- **CORS Support**: Configurable CORS for frontend integration

## 📋 Prerequisites

- Node.js 18+
- Yarn package manager
- OpenAI API Key (optional)
- Google Gemini API Key (optional)

## 🛠️ Setup

1. **Install dependencies:**
   ```bash
   yarn install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your configuration:
   ```env
   # API Keys (at least one required)
   OPENAI_API_KEY=your-openai-api-key-here
   GEMINI_API_KEY=your-gemini-api-key-here

   # Server Configuration
   PORT=3000
   LOCAL_IP=192.168.0.77  # Your computer's IP for mobile testing
   ```

3. **Build the project:**
   ```bash
   yarn build
   ```

## 🏃‍♂️ Running

### Development Mode
```bash
yarn dev
```

### Production Mode
```bash
yarn start
```

## 📡 API Endpoints

### Generate Story
```http
POST /api/generateStory
Content-Type: application/json

{
  "childName": "Alice",
  "age": 5,
  "interests": ["dinosaurs", "space"],
  "llm": "gemini"  // optional: "openai" or "gemini"
}
```

### Get Available LLMs
```http
GET /api/llms
```

### Health Check
```http
GET /api/health
```

## 🔧 Configuration

All configuration is managed through environment variables. See `.env.example` for all available options.

### Key Configuration Options:

- `DEFAULT_LLM`: Default AI provider ("openai" or "gemini")
- `STORY_MAX_WORDS`: Target word count for stories (default: 300)
- `STORY_TIMEOUT_MS`: Timeout for story generation (default: 30000ms)
- `PORT`: Server port (default: 3000)
- `LOCAL_IP`: Your computer's IP address for mobile app access

## 🏗️ Project Structure

```
src/
├── config/          # Environment configuration
├── middleware/      # Express middleware
├── routes/          # API route handlers
├── services/        # Business logic (LLM services)
└── server.ts        # Main server file
```

## 🧪 Development

### Type Checking
```bash
yarn type-check
```

### Building
```bash
yarn build
```

### Linting (if configured)
```bash
yarn lint
```

## 🔒 Security

- API keys are stored in environment variables
- Input validation on all endpoints
- Error messages don't leak sensitive information in production
- CORS configuration for frontend access

## 🚀 Deployment

### Local Network (for mobile testing)
1. Update `LOCAL_IP` in `.env` with your computer's IP address
2. Run `yarn dev`
3. Access from mobile device using `http://YOUR_IP:3000`

### Production Deployment
1. Set `NODE_ENV=production`
2. Configure production API keys
3. Build and start: `yarn build && yarn start`

## 🤝 Contributing

1. Follow TypeScript best practices
2. Add proper error handling
3. Update environment configuration as needed
4. Test with both OpenAI and Gemini providers
