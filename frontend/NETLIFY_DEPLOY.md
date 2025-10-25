# Netlify Frontend Deployment Configuration

## Build Settings
- **Build Command**: `npm run build`
- **Publish Directory**: `build`
- **Node Version**: 18

## Environment Variables
Add these in Netlify Dashboard (Site settings > Build & deploy > Environment):
- `REACT_APP_API_URL`: Your backend API URL (e.g., https://your-backend.onrender.com)

## Redirects
The `netlify.toml` file handles SPA routing by redirecting all routes to index.html

## Custom Domain (Optional)
- Go to Domain settings in Netlify
- Add your custom domain and configure DNS

## Auto-Deploy
- Connect your GitHub repository
- Netlify will automatically deploy on push to main branch
