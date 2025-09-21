# AgentZ Store - React Application

A modern React application for the AgentZ Store waitlist website, built with Vite, TailwindCSS, and comprehensive analytics.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── utils/              # Utility functions
├── hooks/              # Custom React hooks
└── App.jsx             # Main application component
```

## 🔧 Environment Variables

Copy `.env.example` to `.env` and configure the following variables:

### 🔐 Authentication & OAuth
- `REACT_APP_GOOGLE_CLIENT_ID` - Google OAuth 2.0 client ID for social login
- `REACT_APP_ENABLE_GOOGLE_SIGNIN` - Enable/disable Google sign-in functionality

### 📊 Analytics & Tracking
- `REACT_APP_ANALYTICS_ENABLED` - Enable/disable analytics tracking (true/false)
- `REACT_APP_GOOGLE_ANALYTICS_ID` - Google Analytics 4 measurement ID (G-XXXXXXXXXX)
- `REACT_APP_SENTRY_DSN` - Sentry DSN for error tracking and monitoring
- `REACT_APP_LOG_LEVEL` - Application log level (error, warn, info, debug)

### 🌐 API & Backend
- `REACT_APP_API_URL` - Backend API base URL (http://localhost:3000 for development)
- `REACT_APP_EMAIL_SERVICE_ENDPOINT` - Email signup service endpoint
- `REACT_APP_ENVIRONMENT` - Application environment (development, staging, production)

### 📧 Email & Communication
- `REACT_APP_SUPPORT_EMAIL` - Support email address for customer inquiries

### 📋 Google Sheets Integration
- `REACT_APP_GOOGLE_SHEETS_ID` - Google Sheets document ID for waitlist data
- `REACT_APP_GOOGLE_SERVICE_ACCOUNT_EMAIL` - Service account email for Sheets API

### 🎛️ Feature Flags
- `REACT_APP_ENABLE_ADMIN_DASHBOARD` - Enable/disable admin dashboard access
- `REACT_APP_ENABLE_SERVICE_WORKER` - Enable PWA service worker functionality

### 🎨 UI/UX Configuration
- `REACT_APP_THEME` - Application theme (dark/light)
- `REACT_APP_BRAND_NAME` - Brand name displayed throughout the app

### 🔒 Security & Rate Limiting
- `REACT_APP_MAX_SIGNUP_ATTEMPTS` - Maximum signup attempts per session
- `REACT_APP_SIGNUP_COOLDOWN_MINUTES` - Cooldown period between signup attempts

### ⚡ Performance & Caching
- `REACT_APP_CACHE_TTL_MINUTES` - Cache time-to-live in minutes
- `REACT_APP_ENABLE_SERVICE_WORKER` - Enable service worker for offline support

### 🌍 Social Media & Marketing
- `REACT_APP_TWITTER_HANDLE` - Official Twitter handle
- `REACT_APP_LINKEDIN_URL` - LinkedIn company page URL
- `REACT_APP_DISCORD_INVITE` - Discord community invite link

### 📋 Example Configuration

```bash
# Copy the example file
cp .env.example .env

# Edit with your actual values
nano .env
```

## 📊 Features

- **Waitlist Collection**: Email signup with analytics tracking
- **Admin Dashboard**: Real-time visitor and signup analytics
- **Google OAuth**: Social login integration
- **Responsive Design**: Mobile-first approach
- **Analytics**: Comprehensive user behavior tracking

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Router** - Navigation
- **Lucide React** - Icons

## 📈 Analytics

The application includes comprehensive analytics tracking:
- Page views and user sessions
- Signup conversions
- Button clicks and engagement
- Geographic and device data

## 🚀 Deployment

The application is ready for deployment to:
- Vercel (recommended)
- Netlify
- Any static hosting service

```bash
# Build for production
npm run build

# The dist/ folder contains the production build
```