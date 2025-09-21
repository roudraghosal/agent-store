# AgentZ Store - Setup Google Analytics

To enable Google Analytics tracking for your website, follow these steps:

## 1. Create Google Analytics Account

1. Go to [Google Analytics](https://analytics.google.com/)
2. Sign in with your Google account
3. Click "Start measuring"
4. Create a new account for "AgentZ Store"
5. Choose "Web" as the platform
6. Enter your website URL
7. Copy your **Measurement ID** (starts with GA4-XXXXXXXXX)

## 2. Configure Environment Variables

Create a `.env` file in your React app root directory:

```bash
# .env file
REACT_APP_GOOGLE_CLIENT_ID=your_google_oauth_client_id_here
REACT_APP_GA_MEASUREMENT_ID=GA4-XXXXXXXXX
```

## 3. Setup Google OAuth (for Sign-In)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth client ID"
5. Choose "Web application"
6. Add your authorized domains:
   - `http://localhost:3001` (for development)
   - `https://yourdomain.com` (for production)
7. Copy the **Client ID**

## 4. Update Analytics Configuration

In `src/utils/analytics.js`, update the Google Analytics initialization:

```javascript
// Uncomment and add your Measurement ID
analytics.initGoogleAnalytics('GA4-XXXXXXXXX');
```

## 5. Production Deployment

When deploying to production:

1. Set environment variables in your hosting platform
2. Update the domains in Google Cloud Console
3. Test the tracking in Google Analytics Real-Time reports

## 6. Admin Dashboard Access

To access the admin analytics dashboard:

1. Go to `http://localhost:3001/admin`
2. View real-time visitor and signup statistics
3. Monitor user engagement and conversion rates

## Analytics Features Included:

✅ **Visitor Tracking**: Page views, unique visitors, session duration
✅ **Signup Tracking**: Email signups, Google OAuth signups, user types
✅ **Engagement Metrics**: Scroll depth, button clicks, time on site  
✅ **Geographic Data**: Country-wise visitor breakdown
✅ **Real-time Dashboard**: Live analytics and user activity
✅ **Google Analytics Integration**: Send events to GA4 for advanced reporting

## Test Analytics (Development Mode)

Currently, analytics data is stored in localStorage for testing:

1. Visit different pages on your site
2. Sign up with email or Google
3. Go to `/admin` to see the dashboard
4. Check browser console for analytics events

The system automatically switches to API mode when deployed to production.