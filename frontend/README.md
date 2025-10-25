# Frontend - AI News Summarizer

React application with Tailwind CSS for the AI News Summarizer.

## 🚀 Quick Start

```powershell
# Install dependencies
npm install

# Copy environment file
copy .env.example .env

# Edit .env and set backend URL

# Start development server
npm start

# Build for production
npm run build
```

## 🎨 Components

- **Header** - App header with logo and navigation
- **URLInput** - Input form for article URLs
- **SummaryDisplay** - Display summarized content
- **LoadingSpinner** - Loading state indicator
- **ErrorMessage** - Error display component
- **Footer** - App footer

## 🔑 Environment Variables

Create a `.env` file with:
```env
REACT_APP_API_URL=http://localhost:5000
```

For production, use your deployed backend URL.

## 📦 Dependencies

- **react** - UI library
- **axios** - HTTP client
- **tailwindcss** - Utility-first CSS
- **react-scripts** - React build tools

## 🌐 Deployment

See `NETLIFY_DEPLOY.md` for deployment instructions.

## 🎨 Customization

Edit `tailwind.config.js` to customize:
- Colors
- Fonts
- Spacing
- Breakpoints
