# 📝 Quick Reference Card

## 🚀 Quick Start Commands

### Backend
```powershell
cd backend
npm install
copy .env.example .env
# Edit .env with your OpenAI API key
npm start
```

### Frontend
```powershell
cd frontend
npm install
copy .env.example .env
npm start
```

---

## 📁 Important Files

### Configuration Files
| File | Location | Purpose |
|------|----------|---------|
| `.env` | `backend/` | Backend environment variables |
| `.env` | `frontend/` | Frontend environment variables |
| `server.js` | `backend/` | Express server |
| `App.js` | `frontend/src/` | Main React component |
| `tailwind.config.js` | `frontend/` | Tailwind CSS config |

### Documentation Files
| File | Purpose |
|------|---------|
| `README.md` | Main documentation |
| `SETUP_GUIDE.md` | Quick setup instructions |
| `DEPLOYMENT_CHECKLIST.md` | Production deployment guide |
| `PROJECT_OVERVIEW.md` | Technical overview |

---

## 🔑 Environment Variables

### Backend `.env`
```env
OPENAI_API_KEY=sk-your-key-here
PORT=5000
```

### Frontend `.env`
```env
REACT_APP_API_URL=http://localhost:5000
```

---

## 🌐 URLs

### Development
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- Health Check: `http://localhost:5000/api/health`

### Production
- Frontend: `https://your-app.netlify.app`
- Backend: `https://your-app.onrender.com`

---

## 🛠️ Common Commands

### Backend Commands
```powershell
npm install          # Install dependencies
npm start            # Start production server
npm run dev          # Start with nodemon (auto-reload)
```

### Frontend Commands
```powershell
npm install          # Install dependencies
npm start            # Start development server
npm run build        # Build for production
npm test             # Run tests
```

---

## 🐛 Troubleshooting Quick Fixes

### Port Already in Use
```powershell
# Find process using port 5000 or 3000
netstat -ano | findstr :5000
# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Clear npm Cache
```powershell
npm cache clean --force
rm -r node_modules
npm install
```

### Reset Everything
```powershell
# Backend
cd backend
rm -r node_modules
rm package-lock.json
npm install

# Frontend
cd frontend
rm -r node_modules
rm package-lock.json
npm install
```

---

## 📊 API Endpoints

### GET /api/health
Test if backend is running

### POST /api/summarize
```json
{
  "url": "https://example.com/article"
}
```

---

## 🎨 Key Components

### Frontend
- `Header.js` - App header
- `URLInput.js` - URL input form
- `SummaryDisplay.js` - Summary results
- `LoadingSpinner.js` - Loading animation
- `ErrorMessage.js` - Error display
- `Footer.js` - App footer

---

## 🔒 Security Checklist

- [x] API key in backend `.env` only
- [x] `.env` in `.gitignore`
- [x] CORS configured
- [x] Input validation
- [x] Error handling

---

## 📦 Dependencies

### Backend
- express
- cors
- dotenv
- axios
- openai

### Frontend
- react
- axios
- tailwindcss
- autoprefixer
- postcss

---

## 🚀 Deployment Quick Links

- [Render.com](https://render.com) - Backend hosting
- [Netlify.com](https://netlify.com) - Frontend hosting
- [OpenAI Platform](https://platform.openai.com) - API keys

---

## 📞 Get Help

1. Check `README.md` for full documentation
2. Review `SETUP_GUIDE.md` for setup steps
3. See troubleshooting section in main README
4. Check browser/terminal console for errors

---

## ✅ Testing Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] OpenAI API key configured
- [ ] Can access health endpoint
- [ ] Can submit URL for summarization
- [ ] Summaries generate correctly
- [ ] Copy button works
- [ ] Clear button works
- [ ] Error handling works

---

**Print this page for quick reference while developing! 🖨️**
