// Analytics utility for tracking visitors and signups
class Analytics {
    constructor() {
        this.isProduction = process.env.REACT_APP_ENVIRONMENT === 'production';
        this.sessionId = this.generateSessionId();
        this.startTime = Date.now();
        this.setupTracking();
    }

    generateSessionId() {
        return 'session_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
    }

    setupTracking() {
        // Page view tracking is handled by RouteChangeTracker component
        // Track time on site
        window.addEventListener('beforeunload', () => {
            this.trackTimeOnSite();
        });

        // Track scroll depth
        this.trackScrollDepth();
    }

    // Track visitors
    async trackPageView(page = window.location.pathname) {
        const data = {
            event: 'page_view',
            page,
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId,
            userAgent: navigator.userAgent,
            referrer: document.referrer || 'direct',
            screenResolution: `${screen.width}x${screen.height}`,
            viewport: `${window.innerWidth}x${window.innerHeight}`,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            language: navigator.language,
            country: await this.getCountry()
        };

        await this.sendEvent(data);
    }

    // Get user's country from IP
    async getCountry() {
        try {
            const response = await fetch('https://ipapi.co/json/');
            const data = await response.json();
            return data.country_name || 'Unknown';
        } catch (error) {
            return 'Unknown';
        }
    }

    // Track signups with backward compatibility for both signatures
    async trackSignup(typeOrUserData, payloadOrSource = 'waitlist') {
        let userData, source;

        // Check if using old signature (type, payload) or new signature (userData, source)
        if (typeof typeOrUserData === 'string' && typeof payloadOrSource === 'object') {
            // Old signature: trackSignup('email', { email, source })
            userData = {
                email: payloadOrSource.email,
                name: payloadOrSource.name || '',
                picture: payloadOrSource.picture || '',
                userType: payloadOrSource.userType || 'buyer'
            };
            source = payloadOrSource.source || 'waitlist';
        } else {
            // New signature: trackSignup(userData, source)
            userData = typeOrUserData;
            source = typeof payloadOrSource === 'string' ? payloadOrSource : 'waitlist';
        }

        const data = {
            event: 'signup',
            email: userData.email,
            name: userData.name || '',
            picture: userData.picture || '',
            source,
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId,
            page: window.location.pathname,
            userType: userData.userType || 'buyer'
        };

        await this.sendEvent(data);
    }

    // Track Google OAuth attempts
    async trackGoogleAuth(action, success = true, error = null) {
        const data = {
            event: 'google_auth',
            action, // 'started', 'completed', 'failed'
            success,
            error: error ? error.toString() : null,
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId
        };

        await this.sendEvent(data);
    }

    // Track button clicks
    async trackButtonClick(buttonName, location) {
        const data = {
            event: 'button_click',
            buttonName,
            location,
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId
        };

        await this.sendEvent(data);
    }

    // Track time on site
    async trackTimeOnSite() {
        const timeSpent = Math.floor((Date.now() - this.startTime) / 1000);

        const data = {
            event: 'time_on_site',
            timeSpent, // in seconds
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId
        };

        await this.sendEvent(data);
    }

    // Track scroll depth
    trackScrollDepth() {
        let maxScroll = 0;
        let scrollTimer;

        window.addEventListener('scroll', () => {
            const scrollPercent = Math.round(
                (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
            );

            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
            }

            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(() => {
                this.sendEvent({
                    event: 'scroll_depth',
                    maxScrollPercent: maxScroll,
                    timestamp: new Date().toISOString(),
                    sessionId: this.sessionId
                });
            }, 1000);
        });
    }

    // Send event to backend or local storage for demo
    async sendEvent(data) {
        // For development - store in localStorage
        if (!this.isProduction) {
            console.log('📊 Analytics Event:', data);

            // Store for demo dashboard
            const events = JSON.parse(localStorage.getItem('analytics_events') || '[]');
            events.push(data);

            // Keep only last 1000 events
            if (events.length > 1000) {
                events.splice(0, events.length - 1000);
            }

            localStorage.setItem('analytics_events', JSON.stringify(events));
            return;
        }

        // For production - send to your backend
        try {
            await fetch('/api/analytics', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
        } catch (error) {
            console.error('Analytics error:', error);
        }
    }

    // Google Analytics 4 integration
    initGoogleAnalytics(measurementId) {
        if (!measurementId) return;

        // Load Google Analytics script
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        document.head.appendChild(script);

        // Initialize gtag
        window.dataLayer = window.dataLayer || [];
        function gtag() { window.dataLayer.push(arguments); }
        gtag('js', new Date());
        gtag('config', measurementId, {
            send_page_view: true
        });

        window.gtag = gtag;
    }

    // Track with Google Analytics
    trackGAEvent(eventName, parameters = {}) {
        if (window.gtag) {
            window.gtag('event', eventName, parameters);
        }
    }

    // Get analytics data for admin dashboard
    getStoredAnalytics() {
        const events = JSON.parse(localStorage.getItem('analytics_events') || '[]');

        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        const thisMonth = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

        const pageViews = events.filter(e => e.event === 'page_view');
        const signups = events.filter(e => e.event === 'signup');

        return {
            visitors: {
                total: new Set(pageViews.map(e => e.sessionId)).size,
                today: new Set(pageViews.filter(e => new Date(e.timestamp) >= today).map(e => e.sessionId)).size,
                thisWeek: new Set(pageViews.filter(e => new Date(e.timestamp) >= thisWeek).map(e => e.sessionId)).size,
                thisMonth: new Set(pageViews.filter(e => new Date(e.timestamp) >= thisMonth).map(e => e.sessionId)).size,
            },
            signups: {
                total: signups.length,
                today: signups.filter(e => new Date(e.timestamp) >= today).length,
                thisWeek: signups.filter(e => new Date(e.timestamp) >= thisWeek).length,
                thisMonth: signups.filter(e => new Date(e.timestamp) >= thisMonth).length,
                buyers: signups.filter(e => e.userType === 'buyer').length,
                creators: signups.filter(e => e.userType === 'creator').length,
                both: signups.filter(e => e.userType === 'both').length,
            },
            recentSignups: signups.slice(-10).reverse(),
            topPages: this.getTopPages(pageViews),
            countries: this.getCountryStats(pageViews),
            hourlyTraffic: this.getHourlyTraffic(pageViews),
        };
    }

    getTopPages(pageViews) {
        const pageCounts = {};
        pageViews.forEach(view => {
            pageCounts[view.page] = (pageCounts[view.page] || 0) + 1;
        });

        return Object.entries(pageCounts)
            .map(([page, count]) => ({ page, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);
    }

    getCountryStats(pageViews) {
        const countryCounts = {};
        pageViews.forEach(view => {
            if (view.country) {
                countryCounts[view.country] = (countryCounts[view.country] || 0) + 1;
            }
        });

        return Object.entries(countryCounts)
            .map(([country, count]) => ({ country, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);
    }

    getHourlyTraffic(pageViews) {
        const hourlyData = Array.from({ length: 24 }, (_, i) => ({ hour: i, count: 0 }));

        pageViews.forEach(view => {
            const hour = new Date(view.timestamp).getHours();
            hourlyData[hour].count++;
        });

        return hourlyData;
    }
}

// Create global analytics instance
const analytics = new Analytics();

// Initialize Google Analytics (replace with your GA4 Measurement ID)
// analytics.initGoogleAnalytics('G-XXXXXXXXXX');

export default analytics;