# 📰 AI News Summarizer

An intelligent web application that uses AI to automatically summarize news articles. Simply paste a URL, and get an instant, concise summary powered by OpenAI's GPT technology.

![AI News Summarizer](https://img.shields.io/badge/React-18.2-blue) ![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![OpenAI](https://img.shields.io/badge/OpenAI-GPT--3.5-orange) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38bdf8)

## ✨ Features

- 🤖 **AI-Powered Summaries**: Uses OpenAI GPT-3.5 for accurate, coherent summaries
- ⚡ **Fast & Efficient**: Get summaries in seconds
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 🎨 **Clean UI**: Modern, intuitive interface built with React and Tailwind CSS
- 🔒 **Secure**: API keys stored safely on the backend
- 📋 **Copy to Clipboard**: Easily copy summaries with one click
- ⚠️ **Error Handling**: Comprehensive error messages and loading states
- 🌐 **Production Ready**: Includes deployment configs for Netlify and Render

## 🛠️ Tech Stack

### Frontend
- **React** 18.2 - UI framework
- **Tailwind CSS** 3.3 - Styling
- **Axios** - HTTP client
- **React Hooks** - State management

### Backend
- **Node.js** 18+ - Runtime
- **Express** 4.18 - Web framework
- **OpenAI API** - AI summarization
- **Axios** - Article fetching
- **CORS** - Cross-origin support
- **dotenv** - Environment configuration

## 📁 Project Structure

```
NEWS SUMMARIZER/
├── backend/
│   ├── server.js              # Express server & API endpoints
│   ├── package.json           # Backend dependencies
│   ├── .env.example           # Environment variables template
│   ├── .gitignore
│   └── RENDER_DEPLOY.md       # Render deployment guide
├── frontend/
│   ├── public/
│   │   └── index.html         # HTML template
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Header.js
│   │   │   ├── URLInput.js
│   │   │   ├── SummaryDisplay.js
│   │   │   ├── LoadingSpinner.js
│   │   │   ├── ErrorMessage.js
│   │   │   └── Footer.js
│   │   ├── App.js             # Main App component
│   │   ├── index.js           # Entry point
│   │   └── index.css          # Global styles
│   ├── package.json           # Frontend dependencies
│   ├── tailwind.config.js     # Tailwind configuration
│   ├── postcss.config.js      # PostCSS configuration
│   ├── netlify.toml           # Netlify configuration
│   ├── .env.example           # Environment variables template
│   ├── .gitignore
│   └── NETLIFY_DEPLOY.md      # Netlify deployment guide
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Backend Setup

1. Navigate to the backend directory:
```powershell
cd backend
```

2. Install dependencies:
```powershell
npm install
```

3. Create `.env` file from example:
```powershell
copy .env.example .env
```

4. Edit `.env` and add your OpenAI API key:
```env
OPENAI_API_KEY=your_actual_api_key_here
PORT=5000
```

5. Start the backend server:
```powershell
npm start
```

The backend will run on `http://localhost:5000`

For development with auto-reload:
```powershell
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```powershell
cd frontend
```

2. Install dependencies:
```powershell
npm install
```

3. Create `.env` file from example:
```powershell
copy .env.example .env
```

4. Edit `.env` to set the backend URL:
```env
REACT_APP_API_URL=http://localhost:5000
```

5. Start the development server:
```powershell
npm start
```

The app will open at `http://localhost:3000`

## 🎯 Usage

1. Open the app in your browser
2. Paste a news article URL in the input field
3. Click "Summarize" button
4. Wait a few seconds while AI processes the article
5. Read the summary and use the "Copy" button to copy it
6. Click "Clear" to summarize another article

### Example URLs to Try
- https://www.bbc.com/news/articles/[article-id]
- https://www.nytimes.com/[year]/[month]/[day]/[article].html
- https://techcrunch.com/[article-url]

## 📦 Deployment

### Deploy Backend to Render

1. Push your code to GitHub
2. Go to [Render](https://render.com) and create a new Web Service
3. Connect your GitHub repository
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**: Add `OPENAI_API_KEY`
5. Deploy!

See `backend/RENDER_DEPLOY.md` for detailed instructions.

### Deploy Frontend to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com) and create a new site
3. Connect your GitHub repository
4. Configure:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `build`
   - **Environment Variables**: Add `REACT_APP_API_URL` (your Render backend URL)
5. Deploy!

See `frontend/NETLIFY_DEPLOY.md` for detailed instructions.

### Important: Update CORS
After deploying the frontend, update `backend/server.js` to allow your Netlify domain:
```javascript
app.use(cors({
  origin: 'https://your-app.netlify.app'
}));
```

## 🔧 Configuration

### Environment Variables

**Backend** (`.env`):
- `OPENAI_API_KEY` - Your OpenAI API key (required)
- `PORT` - Server port (default: 5000)

**Frontend** (`.env`):
- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:5000)

## 🎨 Customization

### Change AI Model
Edit `backend/server.js`:
```javascript
model: 'gpt-4' // or 'gpt-3.5-turbo', 'gpt-4-turbo-preview'
```

### Adjust Summary Length
Edit `backend/server.js`:
```javascript
max_tokens: 500 // Increase for longer summaries
```

### Customize Styling
Edit `frontend/tailwind.config.js` to change colors, fonts, etc.

## 🐛 Troubleshooting

### Backend Issues

**Error: Cannot connect to server**
- Ensure backend is running on port 5000
- Check firewall settings
- Verify `.env` file exists with correct API key

**Error: Invalid API key**
- Verify your OpenAI API key in `.env`
- Ensure no extra spaces in the key
- Check API key is active on OpenAI platform

### Frontend Issues

**Blank page**
- Check browser console for errors
- Ensure all dependencies are installed
- Verify `REACT_APP_API_URL` is set correctly

**CORS errors**
- Backend CORS is configured to allow all origins in development
- For production, update CORS settings to allow your frontend domain

## 📝 API Endpoints

### `GET /api/health`
Health check endpoint
- **Response**: `{ status: 'OK', message: 'News Summarizer API is running' }`

### `POST /api/summarize`
Summarize a news article
- **Request Body**: `{ url: 'https://example.com/article' }`
- **Response**: 
  ```json
  {
    "success": true,
    "summary": "Article summary...",
    "url": "https://example.com/article",
    "timestamp": "2025-10-25T12:00:00.000Z"
  }
  ```
- **Error Response**:
  ```json
  {
    "error": "Error type",
    "message": "Error description"
  }
  ```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- OpenAI for the GPT API
- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section
2. Review environment variable configuration
3. Check backend and frontend logs
4. Ensure all dependencies are installed

## 🚦 Status Codes

- `200` - Success
- `400` - Bad Request (invalid URL, missing parameters)
- `429` - Rate Limit Exceeded
- `500` - Server Error

---

Made with ❤️ using React, Node.js, and OpenAI
