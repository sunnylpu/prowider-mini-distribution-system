# Prowider - Lead Distribution System

A full-stack lead generation and distribution system demonstrating fair provider allocation using round-robin algorithm with MongoDB persistence.

## ✨ Features

- **Fair Allocation**: Round-robin distribution with mandatory provider assignments
- **Real-Time Dashboard**: Live updates showing assigned leads without page refresh
- **Duplicate Prevention**: Same phone + service combination cannot create multiple leads
- **Webhook Idempotency**: Safe webhook handling to prevent duplicate quota resets
- **Concurrent Safety**: Handles multiple simultaneous lead allocations correctly
- **Database Persistence**: All data persisted in MongoDB

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Installation

```bash
# Clone repo
git clone <your-repo>
cd distribution_system

# Install dependencies
npm install

# Create .env.local
cp .env.example .env.local

# Update DATABASE_URL in .env.local with your MongoDB connection string

# Run development server
npm run dev
```

Visit `http://localhost:3000`

## 🏗️ Tech Stack

- **Frontend**: Next.js 16 with TypeScript and Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose ODM
- **Deployment**: Vercel (recommended)

## 📊 Pages

| Route | Purpose |
|-------|---------|
| `/` | Home page |
| `/request-service` | Customer form to submit leads |
| `/dashboard` | Provider dashboard with real-time updates |
| `/test-tools` | Admin panel for testing and simulation |

## 🎯 Business Rules

### Allocation Logic - Each lead gets assigned to exactly 3 providers

1. **Mandatory Providers** (assigned first if quota available)
   - Service 1 → Provider 1
   - Service 2 → Provider 5
   - Service 3 → Provider 1, 4

2. **Fair Distribution** (remaining slots filled via round-robin)
   - Service 1 Pool: [P2, P3, P4]
   - Service 2 Pool: [P6, P7, P8]
   - Service 3 Pool: [P2, P3, P5, P6, P7, P8]

3. **Quota Enforcement**: Each provider has 10 leads/month quota

## 🔌 API Routes

```bash
# Create lead
POST /api/leads/create

# Get all leads
GET /api/leads

# Get all providers
GET /api/providers

# Get provider's assigned leads
GET /api/providers/[id]/leads

# Reset provider quota (webhook)
POST /api/webhook/reset-quota

# Generate test leads
POST /api/test-tools/generate-leads

# Initialize database
POST /api/init
```

## 🧪 Testing

Use the `/test-tools` page to:
- Generate 10 concurrent test leads
- Reset provider quotas
- Test webhook idempotency

## 🚢 Deploy on Vercel

```bash
# Push to GitHub
git push origin main

# Visit https://vercel.com → Import repo → Deploy
```

Add environment variables in Vercel:
```
DATABASE_URL=mongodb+srv://...
NEXTAUTH_SECRET=your-secret
```

---

**Assignment**: Prowider Mini Lead Distribution System | **Stack**: Next.js + MongoDB + Mongoose

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
