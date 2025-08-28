# ScriptGenius Deployment Guide

## 🚀 Production Deployment Checklist

### 1. Environment Setup

**Required Environment Variables:**
```env
# OpenAI (CRITICAL - Get from https://platform.openai.com/api-keys)
OPENAI_API_KEY=sk-your-actual-openai-key-here

# NextAuth (Generate secure secrets)
NEXTAUTH_SECRET=generate-random-32-char-string-here
NEXTAUTH_URL=https://your-domain.com

# OAuth Providers (Optional but recommended)
GOOGLE_CLIENT_ID=your-google-oauth-id
GOOGLE_CLIENT_SECRET=your-google-oauth-secret
GITHUB_ID=your-github-oauth-id
GITHUB_SECRET=your-github-oauth-secret

# Database (for user management in production)
DATABASE_URL=postgresql://user:password@host:port/database

# Archon Integration (if using)
ARCHON_API_URL=http://localhost:8181/api
ARCHON_MCP_URL=http://localhost:8051
```

### 2. Pre-Deployment Steps

1. **Get OpenAI API Key**
   - Sign up at https://platform.openai.com
   - Create an API key
   - Add billing method ($5-10/month for moderate usage)

2. **Set up OAuth Providers (Optional)**
   - Google: https://console.developers.google.com
   - GitHub: https://github.com/settings/developers

3. **Test Locally**
   ```bash
   npm install
   npm run build
   npm run start
   ```

### 3. Deployment Options

#### Option A: Vercel (Recommended - Easiest)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# vercel.com -> Project -> Settings -> Environment Variables
```

#### Option B: Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=.next
```

#### Option C: Railway/Render
- Connect GitHub repository
- Add environment variables
- Auto-deploy on push

#### Option D: Self-hosted VPS
```bash
# On your server
git clone your-repo
cd scriptgenius
npm install
npm run build

# Using PM2 for process management
npm i -g pm2
pm2 start npm --name "scriptgenius" -- start
pm2 startup
pm2 save
```

### 4. Post-Deployment Tasks

1. **Update Environment Variables**
   - Set NEXTAUTH_URL to your domain
   - Add all OAuth redirect URIs

2. **Test Authentication**
   - Try Google/GitHub sign-in
   - Verify session persistence

3. **Test Script Generation**
   - Generate a script with OpenAI
   - Verify viral scoring works
   - Test teleprompter view

4. **Set up Monitoring**
   - Add error tracking (Sentry)
   - Monitor API usage (OpenAI dashboard)
   - Track user analytics

### 5. Monetization Setup

1. **Payment Processing (Stripe)**
   ```bash
   npm install stripe @stripe/stripe-js
   ```
   - Add Stripe API keys
   - Create subscription products ($19/month Pro, $49/month Agency)

2. **Database Setup**
   - Set up PostgreSQL (Supabase recommended)
   - Create user, subscription, usage tables
   - Implement usage tracking

3. **Email Marketing**
   - ConvertKit/Mailchimp integration
   - Collect emails from free users
   - Send upgrade campaigns

### 6. Launch Strategy

**Week 1: Beta Launch**
- Deploy to production
- Test with 10-20 creators
- Fix any critical bugs

**Week 2: Public Launch**
- Post on Twitter, LinkedIn
- Submit to Product Hunt
- Create demo videos

**Week 3-4: Growth**
- TikTok ads targeting creators
- Instagram outreach
- Creator partnerships

### 7. Scaling Considerations

**Performance:**
- Enable Next.js caching
- Use CDN for static assets
- Monitor OpenAI rate limits

**Database:**
- Index frequently queried columns
- Implement read replicas for scale
- Cache user data in Redis

**Monitoring:**
- Set up alerts for API failures
- Monitor subscription churn
- Track script generation success rates

## 💰 Revenue Projections

**Conservative Estimates:**
- Month 1: 100 users, $500 MRR
- Month 3: 500 users, $2,500 MRR  
- Month 6: 1,500 users, $7,500 MRR
- Month 12: 4,000 users, $20,000 MRR

**Growth Levers:**
- Viral referral program
- Creator partnerships
- Social media automation
- Template marketplace

## 🎯 Success Metrics

**Key Performance Indicators:**
- Monthly Active Users (MAU)
- Script Generation Rate
- Free-to-Paid Conversion (target: 8-15%)
- Monthly Recurring Revenue (MRR)
- Customer Acquisition Cost (CAC)
- Churn Rate (target: <5% monthly)

## 🔧 Maintenance

**Weekly Tasks:**
- Monitor error rates
- Review OpenAI usage costs
- Check user feedback
- Update viral patterns database

**Monthly Tasks:**
- Analyze conversion metrics
- A/B test pricing/features
- Update script templates
- Competitive analysis

## 📞 Support Setup

**Customer Support:**
- Help widget (Intercom/Crisp)
- FAQ page
- Video tutorials
- Email support (help@scriptgenius.com)

**Community:**
- Discord server for users
- Weekly creator workshops
- Success story showcases
- Template sharing community