# 🚀 Deployment Guide for Luminax.ai

This guide will help you deploy your AI-powered learning platform to GitHub and various hosting services.

## 📋 Prerequisites

- GitHub account
- Node.js 18+ installed
- Git configured with your credentials

## 🔧 GitHub Setup

### 1. Create a New Repository on GitHub

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `luminax-ai` (or your preferred name)
   - **Description**: "AI-powered learning platform with note summarizer"
   - **Visibility**: Public (recommended for portfolio)
   - **Initialize**: Don't check any boxes (we already have files)

### 2. Connect Local Repository to GitHub

Run these commands in your project directory:

```bash
# Add the remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/luminax-ai.git

# Set the main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

### 3. Verify Upload

- Go to your GitHub repository
- You should see all your files uploaded
- Check that the README.md displays properly

## 🌐 Frontend Deployment (Vercel)

### Option 1: Vercel (Recommended)

1. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Build Settings**:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (root)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

3. **Environment Variables** (if needed):
   - Add any frontend environment variables
   - Most should work with defaults

4. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete
   - Get your live URL!

### Option 2: Netlify

1. Go to [netlify.com](https://netlify.com)
2. Connect your GitHub repository
3. Set build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Deploy!

## 🖥️ Backend Deployment (Railway)

### Option 1: Railway (Recommended)

1. **Setup Railway**:
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

2. **Configure Backend**:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

3. **Environment Variables**:
   Add these in Railway dashboard:
   ```
   NODE_ENV=production
   PORT=3001
   JWT_SECRET=your-secret-key
   DATABASE_URL=your-database-url
   SUPABASE_URL=your-supabase-url
   SUPABASE_ANON_KEY=your-supabase-key
   ```

4. **Deploy**:
   - Click "Deploy"
   - Get your backend URL

### Option 2: Heroku

1. Create a `Procfile` in the server directory:
   ```
   web: npm start
   ```

2. Deploy to Heroku:
   ```bash
   # Install Heroku CLI
   # Login to Heroku
   heroku login
   
   # Create app
   heroku create your-app-name
   
   # Set environment variables
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your-secret
   
   # Deploy
   git subtree push --prefix=server heroku main
   ```

## 🔗 Update Frontend API URLs

After deploying the backend, update your frontend to use the production API:

1. **Update Vite Config** (for development):
   ```typescript
   // vite.config.ts
   export default defineConfig(({ mode }) => ({
     server: {
       proxy: {
         '/api': {
           target: process.env.NODE_ENV === 'production' 
             ? 'https://your-backend-url.railway.app' 
             : 'http://localhost:3001',
           changeOrigin: true,
         },
       },
     },
   }));
   ```

2. **Update Service URLs** (for production):
   ```typescript
   // src/services/noteSummarizerService.ts
   const API_BASE_URL = process.env.NODE_ENV === 'production' 
     ? 'https://your-backend-url.railway.app' 
     : '';

   export const summarizeNotes = async (request: SummaryRequest) => {
     const response = await fetch(`${API_BASE_URL}/api/ai/summarize-notes`, {
       // ... rest of the code
     });
   };
   ```

## 🗄️ Database Setup

### Option 1: Supabase (Recommended)

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Get your project URL and anon key
4. Update environment variables in your backend
5. Run migrations:
   ```bash
   cd server
   npx prisma migrate deploy
   ```

### Option 2: Railway PostgreSQL

1. Add PostgreSQL service in Railway
2. Get connection string
3. Update `DATABASE_URL` environment variable
4. Run migrations

## 🔄 Continuous Deployment

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel and Railway

on:
  push:
    branches: [ main ]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        uses: railway-app/railway-deploy@v1
        with:
          railway-token: ${{ secrets.RAILWAY_TOKEN }}
          working-directory: ./server
```

## 🧪 Testing Deployment

### Frontend Testing
1. Visit your Vercel/Netlify URL
2. Navigate to `/notes`
3. Test the note summarizer
4. Check all navigation works

### Backend Testing
1. Test health endpoint: `https://your-backend-url.railway.app/health`
2. Test AI endpoint: `https://your-backend-url.railway.app/api/ai/summarize-notes`
3. Check CORS settings

## 🔧 Troubleshooting

### Common Issues

1. **CORS Errors**:
   - Update CORS settings in backend
   - Add your frontend domain to allowed origins

2. **Environment Variables**:
   - Double-check all environment variables are set
   - Use the correct format for each service

3. **Build Failures**:
   - Check Node.js version compatibility
   - Ensure all dependencies are in package.json

4. **API Connection**:
   - Verify backend URL is correct
   - Check if backend is running
   - Test endpoints manually

### Debug Commands

```bash
# Check if backend is running
curl https://your-backend-url.railway.app/health

# Test API endpoint
curl -X POST https://your-backend-url.railway.app/api/ai/summarize-notes \
  -H "Content-Type: application/json" \
  -d '{"notes":"Test notes","summaryType":"brief","subject":"Test"}'

# Check frontend build locally
npm run build
npm run preview
```

## 📊 Monitoring

### Frontend (Vercel)
- Check Vercel dashboard for build logs
- Monitor performance metrics
- Set up error tracking

### Backend (Railway)
- Monitor logs in Railway dashboard
- Check resource usage
- Set up uptime monitoring

## 🎉 Success!

Once deployed, you'll have:
- ✅ Live frontend at your Vercel/Netlify URL
- ✅ Live backend API at your Railway/Heroku URL
- ✅ Working AI note summarizer
- ✅ Full-stack application ready for users

## 📝 Next Steps

1. **Custom Domain**: Set up a custom domain for your app
2. **Analytics**: Add Google Analytics or similar
3. **Error Tracking**: Set up Sentry or similar
4. **Performance**: Optimize images and bundle size
5. **SEO**: Add meta tags and sitemap
6. **Security**: Set up proper authentication
7. **Real AI**: Replace mock AI with real AI services

## 🆘 Support

If you encounter issues:
1. Check the logs in your hosting platform
2. Verify environment variables
3. Test locally first
4. Check GitHub issues for similar problems
5. Contact support for your hosting platform

---

**Happy Deploying! 🚀**
