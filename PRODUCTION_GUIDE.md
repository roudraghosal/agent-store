# 🚀 AgentZ Store - Production Deployment Guide

## ⚡ Quick Start (5 Minutes)

### 1. Setup Environment
```bash
# Run the startup script
start.bat   # Windows (double-click)
```

### 2. Access Your Website
- **Main Website**: http://localhost:3001
- **Admin Dashboard**: http://localhost:3001/admin
- **Backend API**: http://localhost:3000
- **Admin Password**: `AgentZ2025!`

---

## 🔧 Production Configuration

### Backend Environment (.env)
```env
# Environment Configuration
NODE_ENV=production
PORT=3000

# Email Configuration (Gmail SMTP)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Alternative Email Service (Resend)
RESEND_API_KEY=your-resend-api-key

# Google Sheets Configuration
GOOGLE_SERVICE_ACCOUNT_KEY={"type":"service_account"...}
SHEET_ID=your-google-sheet-id

# Security Configuration
CORS_ORIGIN=https://your-domain.com

# Optional Services
SENTRY_DSN=your-sentry-dsn-url
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
```

### Frontend Environment (react-app/.env)
```env
REACT_APP_ENVIRONMENT=production
REACT_APP_ADMIN_PASSWORD=YourSecurePassword123!
REACT_APP_API_URL=https://your-domain.com
```

### Environment Variables Explained

#### Backend (.env)
- **NODE_ENV**: Set to `production` for optimized performance and security
- **PORT**: Server port (default: 3000)
- **CORS_ORIGIN**: Frontend URL for CORS (adjust for production domain)
- **EMAIL_USER/EMAIL_PASS**: Gmail SMTP credentials for email notifications
- **RESEND_API_KEY**: Alternative email service (Resend) API key
- **GOOGLE_SERVICE_ACCOUNT_KEY**: Service account JSON for Google Sheets integration
- **SHEET_ID**: Google Sheets ID for storing waitlist data
- **SENTRY_DSN**: Error tracking service URL (optional)
- **GOOGLE_ANALYTICS_ID**: Analytics tracking ID (optional)
- **RATE_LIMIT_WINDOW_MS**: Rate limiting window in milliseconds (default: 15 minutes)
- **RATE_LIMIT_MAX_REQUESTS**: Max requests per window (default: 100)
- **LOG_LEVEL**: Logging level (`info`, `debug`, `warn`, `error`)

#### Frontend (react-app/.env)
- **REACT_APP_ENVIRONMENT**: Set to `production` for production builds
- **REACT_APP_ADMIN_PASSWORD**: Admin dashboard password (change for production)
- **REACT_APP_API_URL**: Backend API URL

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd react-app
npm run build
vercel --prod

# Deploy backend (separate project)
cd ..
vercel --prod
```

### Option 2: Traditional VPS
```bash
# Upload files to server
scp -r . user@your-server:/var/www/agentz-store/

# On server
cd /var/www/agentz-store
npm run start:prod
```

---

## 📊 Admin Dashboard Access

### Daily Monitoring
1. **URL**: `https://your-domain.com/admin`
2. **Password**: Change in `react-app/.env`
3. **Daily Tracker**: "Daily Visits" tab
4. **Waitlist**: "Waitlist" tab
5. **Export Data**: "Google Sheets" tab

### Key Metrics
- **Today's Visitors**: Real-time count
- **Signup Conversion**: Email signups vs visitors
- **Geographic Data**: Visitor locations
- **Device Analytics**: Mobile vs Desktop

---

## 🔒 Security Checklist

- [ ] Change default admin password
- [ ] Configure CORS for your domain
- [ ] Set up HTTPS (automatic with Vercel)
- [ ] Configure rate limiting
- [ ] Set up error monitoring (Sentry)
- [ ] Regular security updates

---

## 🚨 Troubleshooting

### Server Won't Start
```bash
# Check logs
tail -f logs/combined.log

# Test health
curl http://localhost:3000/health

# Check environment
node -e "console.log(process.env.NODE_ENV)"
```

### React App Issues
```bash
# Clear cache
rm -rf node_modules/.vite
npm run dev

# Check environment
echo $REACT_APP_API_URL
```

### Admin Panel Not Working
1. Check URL: `/admin` (not `/dashboard`)
2. Verify password in `.env`
3. Clear browser cache
4. Check console errors (F12)

---

## 📈 Success Metrics

### Growth Targets
- **Daily Visitors**: 10% weekly growth
- **Signup Rate**: 3-5% conversion
- **Geographic Spread**: International reach
- **Mobile Usage**: 60%+ mobile traffic

### Monitoring Schedule
- **Daily**: Check visitor count and signups
- **Weekly**: Export data to Google Sheets
- **Monthly**: Analyze trends and optimize

---

## 🎯 Launch Checklist

### Pre-Launch
- [ ] Test all forms and functionality
- [ ] Verify admin dashboard access
- [ ] Configure email notifications
- [ ] Set up Google Sheets integration
- [ ] Test on mobile devices

### Launch Day
- [ ] Deploy to production
- [ ] Test live website
- [ ] Share on social media
- [ ] Monitor for issues
- [ ] Celebrate! 🎉

### Post-Launch
- [ ] Daily admin dashboard checks
- [ ] Weekly data exports
- [ ] Monthly performance reviews
- [ ] Continuous optimization

---

## 📞 Support

**Your AgentZ Store is production-ready!**

- **Main Website**: Your landing page with waitlist
- **Admin Dashboard**: Real-time analytics and monitoring
- **Backend API**: Handles signups and emails
- **Google Sheets**: Automatic data storage
- **Email System**: Welcome emails for signups

**Ready to launch and scale! 🚀**