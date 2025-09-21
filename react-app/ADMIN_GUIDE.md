# 🔐 AgentZ Store Admin Guide

## How to Access Your Admin Dashboard

### 🌐 **Admin Panel URL**
- **Development**: `http://localhost:3001/admin`
- **Production**: `https://your-domain.com/admin`

### 🔑 **Admin Login Credentials**
- **Default Password**: `AgentZ2025!`
- **Session Duration**: 24 hours (auto-logout)
- **Security**: Password can be changed in `.env.production`

---

## 📊 **Daily Tracker Features**

### **1. Overview Tab**
- **Total Visitors**: All-time website visitors
- **Today's Visits**: Real-time daily count
- **Weekly/Monthly Stats**: Growth trends
- **Signup Conversion**: Email signups vs visitors

### **2. Daily Visits Tab** ⭐ **YOUR MAIN TRACKER**
- **📈 30-Day Chart**: Visual daily visit trends
- **📊 Daily Stats**: Today vs yesterday comparison
- **👥 Recent Visitors**: Live visitor feed with:
  - Device type (Mobile/Desktop)
  - Browser information
  - Geographic location
  - Visit timestamp

### **3. Waitlist Tab**
- **📧 Email Signups**: All waitlist subscribers
- **👤 User Types**: Buyers vs Creators vs Both
- **📅 Signup Timeline**: When people joined
- **📍 Signup Sources**: Which page/button they used

### **4. Traffic Details Tab**
- **🕐 Hourly Patterns**: Peak traffic times
- **📱 Device Breakdown**: Mobile vs Desktop usage
- **🌍 Geographic Data**: Visitor countries
- **📄 Top Pages**: Most visited sections

### **5. Google Sheets Integration**
- **📥 CSV Export**: Download visitor/signup data
- **📋 Copy Data**: Quick copy for spreadsheets
- **🔧 API Setup**: Instructions for real-time sync

---

## 🚀 **Quick Start Guide**

### **Step 1: Access Admin Panel**
1. Open your website: `http://localhost:3001`
2. Navigate to: `http://localhost:3001/admin`
3. Enter password: `AgentZ2025!`
4. Click "Access Dashboard"

### **Step 2: Monitor Daily Visits**
1. Click **"Daily Visits"** tab
2. View today's visitor count
3. Check the 30-day trend chart
4. Monitor recent visitors in real-time

### **Step 3: Track Waitlist Signups**
1. Click **"Waitlist"** tab
2. See total signups and daily growth
3. View user preferences (Buyer/Creator)
4. Export data to Google Sheets

### **Step 4: Export Data**
1. Click **"Google Sheets"** tab
2. Click **"Export CSV Files"**
3. Import to Google Sheets for analysis
4. Set up automated reports

---

## 🔧 **Admin Actions Available**

### **Data Management**
- **🔄 Refresh Data**: Manual data refresh
- **📥 Export CSV**: Download all analytics
- **📄 Export JSON**: Technical data export
- **🧪 Generate Test Data**: Demo data for testing
- **🗑️ Clear All Data**: Reset analytics (with confirmation)

### **Monitoring Tools**
- **📧 Send Report**: Email daily summary
- **🔗 Copy Admin Link**: Share admin access
- **📊 Real-time Updates**: Auto-refresh every 30 seconds

---

## 🛡️ **Security Features**

- **Password Protection**: Secure admin access
- **Session Management**: 24-hour auto-logout
- **Data Encryption**: Secure local storage
- **Access Logging**: Track admin sessions

---

## 📱 **Mobile Admin Access**

The admin dashboard is fully responsive:
- **Mobile-friendly**: Works on phones/tablets
- **Touch-optimized**: Easy navigation
- **Responsive charts**: Scales to screen size

---

## 🚨 **Important Notes**

1. **Change Default Password**: Update `REACT_APP_ADMIN_PASSWORD` in production
2. **Secure Your Domain**: Use HTTPS for production
3. **Regular Backups**: Export data regularly
4. **Monitor Performance**: Check daily for growth trends

---

## 📞 **Need Help?**

If you can't access the admin panel:
1. Check the URL: `/admin` (not `/dashboard`)
2. Verify password: Default is `AgentZ2025!`
3. Clear browser cache if needed
4. Check console for errors (F12)

**Your daily tracker is in the "Daily Visits" tab - this is your main monitoring tool!** 📈