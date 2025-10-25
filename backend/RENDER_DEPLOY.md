# Render Backend Deployment Configuration

## Build Settings
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment**: Node

## Environment Variables
Add these in Render Dashboard:
- `OPENAI_API_KEY`: Your OpenAI API key
- `PORT`: 5000 (or let Render set it automatically)

## Health Check Endpoint
- Path: `/api/health`
- This ensures your service is running correctly

## Auto-Deploy
- Connect your GitHub repository
- Enable auto-deploy on push to main branch
