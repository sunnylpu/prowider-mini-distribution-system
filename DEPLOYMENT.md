# 🚀 Deployment Guide - Prowider Mini Lead Distribution System

## Project Overview

✅ **Status**: Ready for Production
- Stack: **Next.js 16** + **MongoDB** + **Mongoose** + **Tailwind CSS**
- Features: Fair lead allocation, real-time dashboard, webhook idempotency
- Currently runs with mock data; enable real data by adding MongoDB

---

## 📋 Pre-Deployment Checklist

- [x] Next.js application built and tested locally
- [x] All pages functional (/, /request-service, /dashboard, /test-tools)
- [x] API routes working with mock fallbacks
- [x] README.md and documentation complete
- [ ] MongoDB Atlas account created
- [ ] Environment variables configured
- [ ] GitHub repository created
- [ ] Vercel account connected

---

## Step 1: Create MongoDB Atlas Account

### 1.1 Setup MongoDB Atlas
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free"
3. Sign up with email or Google
4. Create new organization and project

### 1.2 Create Cluster
1. Click "Create Deployment"
2. Select **M0 (Free)** tier ✓
3. Choose region close to you (e.g., us-east-1)
4. Click "Create Deployment"
5. Wait 2-3 minutes for cluster to initialize

### 1.3 Setup Database User
1. Go to "Database Access" in left menu
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `prowider`
5. Password: Generate strong password (or use `prowider123` for demo)
6. Click "Add User"

### 1.4 Get Connection String
1. Go to "Database" → "Clusters"
2. Click "Connect" on your cluster
3. Select "Drivers"
4. Choose "Node.js" driver
5. Copy the connection string
6. Replace `<password>` with your actual password

**Example**:
```
mongodb+srv://prowider:yourpassword@cluster0.mongodb.net/lead-distribution?retryWrites=true&w=majority
```

### 1.5 Whitelist IP (Important!)
1. Click "Network Access" in left menu
2. Click "Add IP Address"
3. Select "Allow access from anywhere" (for development/Vercel)
4. Confirm

---

## Step 2: Push to GitHub

```bash
# Navigate to project
cd /Users/sunnytyagi/Downloads/prowider-mini-lead-distribution/distribution_system

# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Prowider lead distribution system"

# Create repo on GitHub, then:
git branch -M main
git remote add origin https://github.com/yourusername/prowider.git
git push -u origin main
```

---

## Step 3: Deploy to Vercel

### 3.1 Connect GitHub to Vercel
1. Go to https://vercel.com/new
2. Click "Continue with GitHub"
3. Authorize Vercel
4. Select your `prowider` repository
5. Click "Import"

### 3.2 Configure Environment Variables
In Vercel dashboard, under "Environment Variables", add:

```
DATABASE_URL = mongodb+srv://prowider:yourpassword@cluster0.mongodb.net/lead-distribution?retryWrites=true&w=majority
NEXTAUTH_SECRET = (generate random string or use: $(openssl rand -base64 32))
NEXTAUTH_URL = https://your-vercel-domain.vercel.app
```

### 3.3 Deploy
1. Click "Deploy"
2. Wait 2-3 minutes for build to complete
3. Once done, you'll get a live URL: `https://your-app.vercel.app`

---

## Step 4: Test Live Deployment

1. **Home**: https://your-app.vercel.app/
2. **Request Service**: https://your-app.vercel.app/request-service
3. **Dashboard**: https://your-app.vercel.app/dashboard
4. **Test Tools**: https://your-app.vercel.app/test-tools

### Test Scenarios
- [ ] Create a lead (fills MongoDB)
- [ ] View dashboard (shows real leads)
- [ ] Generate test leads (concurrent allocation)
- [ ] Reset quota (webhook idempotency)
- [ ] Check duplicate prevention

---

## Deployment Script (Optional)

Create `.github/workflows/deploy.yml` for automated deployments:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## Environment Variables Reference

| Variable | Purpose | Example |
|----------|---------|---------|
| `DATABASE_URL` | MongoDB connection | `mongodb+srv://...` |
| `NEXTAUTH_SECRET` | Session encryption | Auto-generated 32-char string |
| `NEXTAUTH_URL` | Auth callback URL | `https://yourdomain.vercel.app` |
| `NODE_ENV` | Environment | `production` |

---

## Troubleshooting Deployment

### "Build failed"
```bash
# Clear Vercel cache and redeploy
# In Vercel dashboard → Settings → Git → Clear Cache
```

### "MongoDB connection timeout"
- Verify IP whitelist in MongoDB Atlas
- Check DATABASE_URL format
- Ensure password doesn't have special chars (URL encode if needed)

### "Leads not showing in dashboard"
- Go to `/api/init` endpoint to seed database
- Check MongoDB Atlas for collections created
- Verify API calls in browser DevTools

---

## Production Checklist

- [ ] Use strong password for MongoDB
- [ ] Enable MongoDB backup
- [ ] Set up monitoring/logging
- [ ] Configure custom domain
- [ ] Add rate limiting to `/api/leads/create`
- [ ] Implement authentication for admin routes
- [ ] Add CORS middleware
- [ ] Set up error tracking (Sentry optional)

---

## Live Demo URL

Once deployed:
```
https://your-app.vercel.app/
```

Share this URL for assignment submission!

---

## Support & Issues

### API Endpoints
- `POST /api/leads/create` - Create lead
- `GET /api/leads` - Get all leads
- `GET /api/providers` - Get all providers
- `GET /api/providers/[id]/leads` - Get provider's leads
- `POST /api/webhook/reset-quota` - Reset quota
- `POST /api/test-tools/generate-leads` - Generate test leads
- `POST /api/init` - Initialize database

### Common Issues
- **Port already in use**: Kill process on port 3000 (`lsof -i :3000 | kill`)
- **Node modules error**: Delete `node_modules` and `package-lock.json`, then `npm install`
- **Build timeout**: Increase Vercel build timeout in Settings

---

**Deployment completed! 🎉**

Your Prowider Lead Distribution System is now live and ready for testing!
