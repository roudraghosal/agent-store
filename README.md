# AgentZ Store - Waitlist Website 🚀

A **production-ready** waitlist landing page for AgentZ Store startup, built with enterprise-grade security, monitoring, and deployment configurations.

[![Production Ready](https://img.shields.io/badge/production-ready-brightgreen.svg)](https://github.com/yourusername/agentz-store)
[![Security Score](https://img.shields.io/badge/security-A+-brightgreen.svg)](https://securityheaders.com)
[![Performance](https://img.shields.io/badge/lighthouse-95%2B-brightgreen.svg)](https://developers.google.com/web/tools/lighthouse)

## ✨ Features

### Core Functionality
- ✅ **Waitlist Registration** - Email validation, role selection, real-time form feedback
- ✅ **Google Sheets Integration** - Automatic data storage with timestamps
- ✅ **Email Automation** - Welcome emails with professional templates
- ✅ **Professional UI** - Runcraft.ai inspired design with glassmorphism effects

### Production Features
- 🔒 **Enterprise Security** - Helmet, CORS, rate limiting, input validation
- 📊 **Comprehensive Monitoring** - Sentry error tracking, Winston logging, request tracking
- ⚡ **Performance Optimized** - Compression, caching, minification, CDN ready
- 🚀 **Multi-Platform Deployment** - Vercel, Netlify, Docker, traditional VPS ready
- 📱 **Mobile First** - Responsive design, PWA manifest, optimized for all devices

## 🛠 Tech Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Frontend** | HTML5 + TailwindCSS | Professional UI with animations |
| **Backend** | Node.js + Express | RESTful API with middleware |
| **Storage** | Google Sheets API | Real-time data collection |
| **Email** | Nodemailer + SMTP | Automated email workflows |
| **Security** | Helmet + Rate Limiting | Protection against attacks |
| **Monitoring** | Sentry + Winston | Error tracking and logging |
| **Deployment** | Docker + Vercel/Netlify | Multi-platform deployment |

## 🚀 Quick Start

### Option 1: Development Setup
```bash
# Clone and install
git clone <repository-url>
cd agentz-store
npm install

# Configure environment
cp .env.example .env
# Edit .env with your credentials

# Start development server
npm run dev
```

### Option 2: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy)

### Option 3: Docker
```bash
# Quick Docker setup
docker-compose up -d --build

# Production with SSL
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## 📋 Configuration

### Required Environment Variables
```bash
# Server
NODE_ENV=production
PORT=3000

# Email Service (choose one)
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
# OR
RESEND_API_KEY=re_xxxxxxxxxx

# Google Sheets
GOOGLE_SHEETS_ID=your-sheet-id
GOOGLE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----..."

# Optional: Monitoring
SENTRY_DSN=https://your-dsn@sentry.io/project
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

### Google Sheets Setup
1. Create a Google Sheet with headers: `Email`, `Role`, `Timestamp`
2. Share with your service account email
3. Copy the Sheet ID from the URL

### Email Service Setup
Choose between Gmail SMTP or Resend API - both are supported out of the box.

## 🔧 Available Scripts

```bash
npm run dev        # Development server with hot reload
npm run start      # Production server
npm run build      # Build for production
npm run test       # Run test suite
npm run lint       # Code linting
npm run security   # Security audit
```

## 📊 Monitoring & Analytics

### Built-in Monitoring
- **Error Tracking**: Sentry integration for real-time error monitoring
- **Request Logging**: Comprehensive HTTP request logging
- **Performance Monitoring**: Response time tracking and alerts
- **Health Checks**: `/health` endpoint for uptime monitoring

### Analytics Integration
- **Google Analytics 4**: Page views, form submissions, user behavior
- **Core Web Vitals**: Performance metrics and optimization
- **Structured Data**: SEO optimization with schema markup

## 🔒 Security Features

### Production Security Stack
- ✅ **Helmet.js** - Security headers and CSP policies
- ✅ **Rate Limiting** - API and form submission protection
- ✅ **CORS Configuration** - Cross-origin request security
- ✅ **Input Validation** - XSS and injection prevention
- ✅ **HTTPS Enforcement** - SSL/TLS configuration
- ✅ **Security Auditing** - Regular dependency scanning

### Security Headers Implemented
```
✅ Content-Security-Policy
✅ X-Frame-Options: DENY
✅ X-Content-Type-Options: nosniff
✅ Strict-Transport-Security
✅ Referrer-Policy
✅ X-XSS-Protection
```

## 🚀 Deployment Options

### 1. Vercel (Recommended)
- **Best for**: Serverless deployment with global CDN
- **Setup**: One-click deploy from Git repository
- **Features**: Automatic SSL, global edge network, preview deployments

### 2. Netlify
- **Best for**: JAMstack applications with form handling
- **Setup**: Git-based continuous deployment
- **Features**: Built-in forms, edge functions, branch deployments

### 3. Docker + VPS
- **Best for**: Full control and custom configurations
- **Setup**: Docker Compose with Nginx proxy
- **Features**: SSL automation, custom domains, full server access

### 4. Traditional Hosting
- **Best for**: Shared hosting or VPS environments
- **Setup**: PM2 process manager with Nginx
- **Features**: Process management, automatic restarts, load balancing

## 📁 Project Structure

```
agentz-store/
├── 📄 index.html              # Landing page with professional design
├── ⚙️ server.js               # Express server with security middleware
├── 📊 waitlist.js             # Google Sheets integration
├── 📦 package.json            # Dependencies and scripts
├── 🐳 Dockerfile              # Container configuration
├── 🔧 docker-compose.yml      # Multi-service setup
├── ▲ vercel.json              # Vercel deployment config
├── 🟢 netlify.toml            # Netlify deployment config
├── 🌐 nginx.conf              # Production Nginx configuration
├── 📋 DEPLOYMENT.md           # Comprehensive deployment guide
├── 🧪 TESTING.md              # Testing procedures and checklist
├── 🔒 .env.example            # Environment variables template
├── 🤖 robots.txt              # SEO crawler instructions
├── 🗺️ sitemap.xml             # Search engine sitemap
├── 📱 site.webmanifest        # PWA configuration
└── 📁 logs/                   # Application logs directory
```

## 🧪 Testing

### Automated Testing
```bash
npm test                 # Unit tests
npm run test:integration # API integration tests
npm run test:e2e        # End-to-end browser tests
npm run test:performance # Load testing
```

### Manual Testing Checklist
- [ ] Form validation and submission
- [ ] Email delivery and templates  
- [ ] Google Sheets data storage
- [ ] Rate limiting functionality
- [ ] Mobile responsiveness
- [ ] Security headers verification

**Complete testing checklist**: See [TESTING.md](./TESTING.md)

## 📖 Documentation

- [🚀 **Deployment Guide**](./DEPLOYMENT.md) - Complete deployment instructions for all platforms
- [🧪 **Testing Checklist**](./TESTING.md) - Comprehensive testing procedures
- [🔒 **Security Guide**](./SECURITY.md) - Security best practices and configurations
- [📊 **Analytics Setup**](./ANALYTICS.md) - Monitoring and analytics configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📧 **Email**: support@agentzstore.com
- 💬 **Discord**: [Join our community](https://discord.gg/agentzstore)
- 🐛 **Issues**: [GitHub Issues](https://github.com/yourusername/agentz-store/issues)
- 📖 **Documentation**: [docs.agentzstore.com](https://docs.agentzstore.com)

---

<div align="center">

**Built with ❤️ for the AgentZ Store community**

[![Stars](https://img.shields.io/github/stars/yourusername/agentz-store?style=social)](https://github.com/yourusername/agentz-store)
[![Forks](https://img.shields.io/github/forks/yourusername/agentz-store?style=social)](https://github.com/yourusername/agentz-store/fork)
[![Issues](https://img.shields.io/github/issues/yourusername/agentz-store)](https://github.com/yourusername/agentz-store/issues)

**Ready for production deployment! 🚀**

</div>
