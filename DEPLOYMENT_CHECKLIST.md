# 🚀 Deployment Checklist

Use this checklist when deploying to production.

## Pre-Deployment

### Backend Preparation
- [ ] Test all API endpoints locally
- [ ] Verify OpenAI API key is valid and has credits
- [ ] Update CORS settings for production domain
- [ ] Check error handling for all edge cases
- [ ] Review and optimize timeout settings
- [ ] Ensure all dependencies are in `package.json`

### Frontend Preparation
- [ ] Test all UI components and interactions
- [ ] Verify responsive design on mobile/tablet
- [ ] Test error states and loading indicators
- [ ] Build production version (`npm run build`)
- [ ] Check for console errors
- [ ] Optimize images and assets

---

## Backend Deployment (Render)

### 1. Prepare Repository
- [ ] Push latest code to GitHub
- [ ] Ensure `.gitignore` excludes `.env` and `node_modules`
- [ ] Verify `package.json` has correct start script

### 2. Configure Render
- [ ] Sign up/login to [Render.com](https://render.com)
- [ ] Create new Web Service
- [ ] Connect GitHub repository
- [ ] Select `backend` folder as root directory (if needed)
- [ ] Set build command: `npm install`
- [ ] Set start command: `npm start`
- [ ] Add environment variable: `OPENAI_API_KEY`

### 3. Deploy & Test
- [ ] Deploy the service
- [ ] Wait for deployment to complete
- [ ] Note the deployed URL (e.g., `https://your-app.onrender.com`)
- [ ] Test health endpoint: `https://your-app.onrender.com/api/health`
- [ ] Test summarize endpoint with curl or Postman

### 4. Post-Deployment
- [ ] Update CORS in `server.js` to allow frontend domain
- [ ] Set up monitoring/alerts in Render dashboard
- [ ] Enable auto-deploy on GitHub push (optional)

---

## Frontend Deployment (Netlify)

### 1. Prepare Repository
- [ ] Push latest code to GitHub
- [ ] Ensure `.gitignore` excludes `.env` and `node_modules`
- [ ] Verify `package.json` has correct build script
- [ ] Confirm `netlify.toml` is present

### 2. Configure Netlify
- [ ] Sign up/login to [Netlify.com](https://netlify.com)
- [ ] Create new site from Git
- [ ] Connect GitHub repository
- [ ] Select `frontend` folder as base directory
- [ ] Set build command: `npm run build`
- [ ] Set publish directory: `build`
- [ ] Add environment variable: `REACT_APP_API_URL` (Render backend URL)

### 3. Deploy & Test
- [ ] Deploy the site
- [ ] Wait for deployment to complete
- [ ] Visit your Netlify URL
- [ ] Test all functionality:
  - [ ] URL input validation
  - [ ] Article summarization
  - [ ] Error handling
  - [ ] Copy to clipboard
  - [ ] Clear functionality
  - [ ] Responsive design

### 4. Post-Deployment
- [ ] Update backend CORS to allow this Netlify domain
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS (auto-enabled by Netlify)
- [ ] Set up deploy notifications (optional)

---

## Final Verification

### Functionality Tests
- [ ] Submit a valid news URL
- [ ] Verify summary is generated correctly
- [ ] Test copy to clipboard
- [ ] Test clear functionality
- [ ] Test with invalid URL
- [ ] Test with unreachable URL
- [ ] Test error handling

### Performance Tests
- [ ] Check page load time (should be < 3s)
- [ ] Test on slow network (3G simulation)
- [ ] Verify loading states work properly
- [ ] Check API response time

### Security Checks
- [ ] API key is NOT exposed in frontend code
- [ ] CORS is properly configured
- [ ] HTTPS is enabled
- [ ] No sensitive data in error messages
- [ ] Environment variables are set correctly

### Cross-Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Mobile Testing
- [ ] iOS Safari
- [ ] Android Chrome
- [ ] Tablet view
- [ ] Landscape orientation

---

## Environment Variables Reference

### Backend (Render)
```
OPENAI_API_KEY=sk-your-key-here
```

### Frontend (Netlify)
```
REACT_APP_API_URL=https://your-backend.onrender.com
```

---

## Rollback Plan

If something goes wrong:

### Backend
1. Go to Render dashboard
2. Navigate to your service
3. Click "Deploys" tab
4. Select a previous working deployment
5. Click "Redeploy"

### Frontend
1. Go to Netlify dashboard
2. Navigate to your site
3. Click "Deploys" tab
4. Find a previous working deployment
5. Click "Publish deploy"

---

## Monitoring

### What to Monitor
- [ ] API response times
- [ ] Error rates
- [ ] OpenAI API usage and costs
- [ ] Server uptime
- [ ] User traffic

### Tools
- Render dashboard (backend metrics)
- Netlify analytics (frontend traffic)
- OpenAI dashboard (API usage)
- Google Analytics (optional)

---

## Cost Optimization

- [ ] Set OpenAI API spending limits
- [ ] Monitor Render usage (free tier: 750 hours/month)
- [ ] Optimize API calls (consider caching)
- [ ] Set up billing alerts

---

## Documentation

- [ ] Update README with production URLs
- [ ] Document any environment-specific settings
- [ ] Create user guide if needed
- [ ] Document API rate limits

---

## 🎉 Deployment Complete!

Once all items are checked, your AI News Summarizer is live!

**Production URLs:**
- Frontend: `https://your-app.netlify.app`
- Backend: `https://your-backend.onrender.com`

Share your app and enjoy! 🚀
