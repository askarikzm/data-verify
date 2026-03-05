# Vercel Deployment Guide

## Local Development
To run the project locally:

```bash
npm install      # Install dependencies
npm run dev      # Start development server (http://localhost:5175)
```

## Production Build
To build for production:

```bash
npm run build    # Creates optimized build in dist/ folder
npm run preview  # Preview production build locally
```

## Vercel Deployment

The project is now configured for Vercel deployment with:

### Configuration Files:
- **vercel.json** - Specifies build command, output directory, and routing rules
- **.vercelignore** - Excludes unnecessary files from deployment

### Deployment Steps:

1. **Push to Git Repository**
   ```bash
   git remote add origin <your-repo-url>
   git push origin main
   ```

2. **Deploy via Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Import your Git repository
   - Project settings should auto-detect the configuration
   - Click "Deploy"

3. **Deploy via Vercel CLI**
   ```bash
   npm install -g vercel
   vercel          # Deploy to preview
   vercel --prod   # Deploy to production
   ```

### Key Features:
✅ Vite framework auto-detected  
✅ React Router SPA rewrites configured  
✅ Optimized production build  
✅ Environment variables ready (use .env files)  
✅ One-click deployment from Git

### Environment Variables:
If you need environment variables, create a `.env` file locally:
```
VITE_API_URL=your_api_endpoint
```

Then add them in Vercel Dashboard → Project Settings → Environment Variables

---
The project is now **ready for Vercel deployment**! 🚀
