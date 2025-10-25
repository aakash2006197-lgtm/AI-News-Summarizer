# Backend - AI News Summarizer

Express.js REST API for the AI News Summarizer application.

## 🚀 Quick Start

```powershell
# Install dependencies
npm install

# Copy environment file
copy .env.example .env

# Edit .env and add your OpenAI API key

# Start server
npm start

# Development mode with auto-reload
npm run dev
```

## 📋 API Endpoints

### Health Check
```
GET /api/health
```

### Summarize Article
```
POST /api/summarize
Content-Type: application/json

{
  "url": "https://example.com/news-article"
}
```

## 🔑 Environment Variables

Create a `.env` file with:
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
```

## 📦 Dependencies

- **express** - Web framework
- **cors** - CORS middleware
- **dotenv** - Environment variables
- **axios** - HTTP client
- **openai** - OpenAI API client

## 🌐 Deployment

See `RENDER_DEPLOY.md` for deployment instructions.

## 🔒 Security

- API keys are stored in environment variables
- CORS is configured for security
- Error messages don't expose sensitive info
- Input validation on all endpoints
