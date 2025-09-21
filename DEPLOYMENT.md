# AgentZ Store - Launch Ready Deployment Guide

## 🚀 Pre-Launch Checklist

### Environment Setup
- [ ] Copy `.env.example` to `.env` and configure all variables
- [ ] Set up Google Sheets API credentials
- [ ] Configure email service (Gmail SMTP or Resend)
- [ ] Set up Sentry for error tracking (optional but recommended)
- [ ] Configure Google Analytics (optional)

### Security Verification
- [ ] Verify CORS origins are set correctly
- [ ] Test rate limiting is working
- [ ] Confirm HTTPS is enforced in production
- [ ] Validate CSP headers are not blocking legitimate resources
- [ ] Test email validation and input sanitization

### Performance Testing
- [ ] Run `npm run build` successfully
- [ ] Verify gzip compression is working
- [ ] Test form submission under load
- [ ] Check Google Sheets API rate limits
- [ ] Monitor memory usage and response times

### Deployment Options

## Option 1: Vercel (Recommended for Frontend + Serverless)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Environment Variables**
   - Add all environment variables in Vercel dashboard
   - Ensure `NODE_ENV=production`

## Option 2: Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**
   ```bash
   netlify deploy --prod --dir=.
   ```

3. **Configure Environment Variables**
   - Add variables in Netlify dashboard
   - Functions will be automatically deployed

## Option 3: Docker + VPS

1. **Build and Run**
   ```bash
   docker-compose up -d --build
   ```

2. **SSL Certificate Setup**
   ```bash
   # Use Let's Encrypt with Certbot
   sudo certbot --nginx -d yourdomain.com
   ```

3. **Environment Variables**
   - Update `.env` file with production values
   - Ensure proper file permissions (600)

## Option 4: Traditional VPS

1. **Install Dependencies**
   ```bash
   npm ci --production
   ```

2. **Process Manager (PM2)**
   ```bash
   npm install -g pm2
   pm2 start server.js --name "agentz-store"
   pm2 startup
   pm2 save
   ```

3. **Reverse Proxy (Nginx)**
   - Use provided `nginx.conf`
   - Set up SSL certificates

## 🔧 Configuration Details

### Google Sheets Setup
1. Create a Google Cloud Project
2. Enable Google Sheets API
3. Create a service account
4. Download credentials JSON
5. Share your sheet with the service account email
6. Add headers: "Email", "Role", "Timestamp"

### Email Service Setup

**Option A: Gmail SMTP**
1. Enable 2-factor authentication
2. Generate app-specific password
3. Use in SMTP_PASS environment variable

**Option B: Resend (Recommended)**
1. Sign up at resend.com
2. Get API key
3. Add to RESEND_API_KEY environment variable

### Monitoring Setup (Optional)

**Sentry Error Tracking**
1. Create account at sentry.io
2. Create new project
3. Copy DSN to SENTRY_DSN environment variable

**Google Analytics**
1. Create GA4 property
2. Copy Measurement ID to GOOGLE_ANALYTICS_ID

## 🧪 Testing Procedures

### Local Testing
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Test production build
npm run start
```

### Production Testing
1. **Form Submission Test**
   - Fill out waitlist form with test email
   - Verify email is sent
   - Check Google Sheets for new row
   - Test validation errors

2. **Rate Limiting Test**
   - Submit form rapidly (should be blocked after limit)
   - Test API endpoints with high frequency

3. **Security Test**
   - Check HTTPS enforcement
   - Verify security headers with securityheaders.com
   - Test CORS from different origins

4. **Performance Test**
   - Run Lighthouse audit (aim for 90+ scores)
   - Test load times from different locations
   - Monitor server response times

## 📊 Monitoring & Maintenance

### Log Files
- `logs/error.log` - Error logs only
- `logs/combined.log` - All application logs
- Check regularly for issues

### Health Check Endpoint
- `GET /health` - Returns server status
- Use for uptime monitoring

### Performance Monitoring
- Monitor memory usage: `free -h`
- Check disk space: `df -h`
- Monitor process: `pm2 monit`

### Backup Procedures
- Regularly backup Google Sheets data
- Keep environment variables secure
- Maintain deployment configuration backups

## 🚨 Emergency Procedures

### Server Down
1. Check server logs: `pm2 logs agentz-store`
2. Restart application: `pm2 restart agentz-store`
3. Check system resources: `htop`
4. Verify environment variables

### High Error Rate
1. Check Sentry dashboard for error patterns
2. Review recent deployments
3. Check external service status (Google Sheets, email)
4. Review rate limiting logs

### Email Issues
1. Verify SMTP credentials
2. Check email service status
3. Test with different email provider
4. Review email logs in application logs

## 📈 Post-Launch Optimization

### SEO Improvements
- Submit sitemap to Google Search Console
- Monitor Core Web Vitals
- Optimize images and fonts
- Add structured data

### Performance Monitoring
- Set up uptime monitoring (UptimeRobot, Pingdom)
- Monitor Google Sheets API quota usage
- Track form completion rates
- Monitor server response times

### User Experience
- A/B test form layouts
- Monitor user feedback
- Track conversion rates
- Optimize for mobile devices

## 🔐 Security Maintenance

### Regular Updates
- Update dependencies monthly: `npm audit fix`
- Review security advisories
- Update server OS and packages
- Rotate API keys annually

### Security Monitoring
- Monitor failed login attempts
- Check for unusual traffic patterns
- Review CORS and CSP policies
- Monitor SSL certificate expiration

---

## Quick Start Commands

```bash
# Development
npm install
npm run dev

# Production
npm ci --production
npm start

# Docker
docker-compose up -d --build

# Deployment
vercel --prod
# or
netlify deploy --prod --dir=.
```

## Support & Troubleshooting

For issues or questions, check:
1. Application logs in `logs/` directory
2. Environment variable configuration
3. External service status (Google Sheets, email provider)
4. Network and firewall settings

**Ready for launch! 🚀**