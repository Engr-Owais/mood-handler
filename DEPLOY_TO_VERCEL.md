# Deploying Her Inner Forecast to Vercel

This guide will walk you through deploying your Her Inner Forecast app to Vercel for free hosting.

## Prerequisites

- A GitHub account (create one at [github.com](https://github.com) if you don't have one)
- A Vercel account (create one at [vercel.com](https://vercel.com) - you can sign in with GitHub)
- Git installed on your computer

## Step 1: Prepare Your Project

Before deploying, make sure your app builds successfully:

```bash
npm run build
```

If the build completes without errors, you're ready to deploy!

## Step 2: Initialize Git Repository

If you haven't already, initialize a git repository in your project:

```bash
# Navigate to your project directory
cd /Users/owaistaha/Documents/musaykah/fiance_period

# Initialize git
git init

# Add all files
git add .

# Create your first commit
git commit -m "Initial commit - Her Inner Forecast app"
```

## Step 3: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Name your repository (e.g., `her-inner-forecast`)
3. Choose "Private" if you want to keep the code private
4. **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

## Step 4: Push to GitHub

GitHub will show you commands to push your code. Run these commands:

```bash
# Add GitHub as remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/her-inner-forecast.git

# Push your code
git branch -M main
git push -u origin main
```

## Step 5: Deploy to Vercel

### Option A: Using Vercel Website (Recommended)

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" or "Login" (use GitHub for easiest setup)
3. Click "Add New..." → "Project"
4. Click "Import" next to your `her-inner-forecast` repository
5. Vercel will auto-detect it's a Vite project with these settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click "Deploy"

That's it! Vercel will build and deploy your app. 🎉

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from your project directory
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? her-inner-forecast
# - Directory? ./
# - Override settings? No

# For production deployment
vercel --prod
```

## Step 6: Get Your Deployed URL

After deployment completes, Vercel will provide you with:
- A unique URL like: `https://her-inner-forecast.vercel.app`
- A preview URL for each deployment

## Step 7: Set Up Custom Domain (Optional)

If you have a custom domain:

1. Go to your project in Vercel dashboard
2. Click "Settings" → "Domains"
3. Enter your domain name
4. Follow the DNS configuration instructions

## Automatic Deployments

Now that your project is connected to GitHub:

- Every push to the `main` branch triggers a production deployment
- Pull requests create preview deployments
- You get automatic HTTPS, CDN, and global distribution

## Updating Your App

Whenever you make changes:

```bash
# Make your changes, then:
git add .
git commit -m "Description of your changes"
git push

# Vercel automatically deploys the changes!
```

## Environment Variables (If Needed Later)

If you want to use environment variables for your Formspree IDs:

1. Go to Vercel dashboard → Your project
2. Click "Settings" → "Environment Variables"
3. Add variables like:
   - `VITE_FORMSPREE_MOOD_ID` = `xqardkkr`
   - `VITE_FORMSPREE_JOURNAL_ID` = `xkgdzdzw`
4. Update your code to use `import.meta.env.VITE_FORMSPREE_MOOD_ID`
5. Redeploy

## Troubleshooting

### Build Fails
- Check the build logs in Vercel dashboard
- Make sure `npm run build` works locally
- Verify all dependencies are in `package.json`

### 404 Errors on Routes
- Vite React apps work out of the box on Vercel
- Refresh should work correctly

### App Not Loading
- Check browser console for errors
- Verify the build completed successfully
- Check Vercel function logs if using serverless functions

## Free Tier Limits

Vercel's free tier includes:
- Unlimited projects
- 100 GB bandwidth per month
- Automatic HTTPS
- Global CDN
- Commercial use allowed for personal projects

Perfect for your Her Inner Forecast app!

## Next Steps

1. Share your deployed URL with your partner
2. Test all features on the live site
3. Monitor usage in Vercel dashboard
4. Update your app anytime by pushing to GitHub

Your app will be live at: `https://her-inner-forecast-RANDOM.vercel.app`

You can customize the URL or add a custom domain in Vercel settings!
