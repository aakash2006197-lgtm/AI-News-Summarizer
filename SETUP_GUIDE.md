# 🚀 Quick Setup Guide

Follow these steps to get the AI News Summarizer running on your local machine.

## Prerequisites

✅ Node.js 18 or higher installed
✅ OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Step-by-Step Setup

### 1️⃣ Backend Setup (5 minutes)

Open PowerShell and navigate to the backend folder:

```powershell
cd "c:\Users\aakas\Downloads\NEWS SUMMARIZER\backend"
```

Install dependencies:
```powershell
npm install
```

Create environment file:
```powershell
copy .env.example .env
```

Open `.env` in a text editor and add your OpenAI API key:
```env
OPENAI_API_KEY=sk-your-actual-api-key-here
PORT=5000
```

Start the backend server:
```powershell
npm start
```

✅ You should see: **"✅ Server is running on port 5000"**

---

### 2️⃣ Frontend Setup (5 minutes)

Open a **NEW** PowerShell window and navigate to the frontend folder:

```powershell
cd "c:\Users\aakas\Downloads\NEWS SUMMARIZER\frontend"
```

Install dependencies:
```powershell
npm install
```

Create environment file:
```powershell
copy .env.example .env
```

The default `.env` should already have:
```env
REACT_APP_API_URL=http://localhost:5000
```

Start the React app:
```powershell
npm start
```

✅ Your browser should automatically open to **http://localhost:3000**

---

## 🎉 You're Ready!

1. The backend is running on port 5000
2. The frontend is running on port 3000
3. Try pasting a news article URL and click "Summarize"

## 🧪 Test It Out

Try these example URLs:
- Any BBC News article
- Any TechCrunch article
- Any New York Times article
- Any public news website article

## ❓ Troubleshooting

**Backend won't start:**
- Make sure port 5000 isn't already in use
- Check that your OpenAI API key is valid
- Ensure all dependencies installed (`npm install`)

**Frontend won't start:**
- Make sure port 3000 isn't already in use
- Check that backend is running on port 5000
- Clear cache: `npm cache clean --force`

**CORS errors:**
- Ensure backend is running
- Check that `REACT_APP_API_URL` matches backend URL

**API errors:**
- Verify OpenAI API key is correct
- Check you have credits on your OpenAI account
- Ensure no extra spaces in `.env` file

## 🔄 Stopping the Servers

To stop either server, press `Ctrl + C` in the PowerShell window.

## 📚 Next Steps

- Read the main README.md for full documentation
- Customize the app (see Customization section in README)
- Deploy to production (see Deployment section in README)

---

**Need help?** Check the main README.md or the troubleshooting section.
