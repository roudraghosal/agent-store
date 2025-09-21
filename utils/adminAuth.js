// Admin authentication utility
export const ADMIN_PASSWORD = process.env.NODE_ENV === 'production'
    ? process.env.REACT_APP_ADMIN_PASSWORD
    : 'admin123';

export const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export const authenticateAdmin = (password) => {
    if (password === ADMIN_PASSWORD) {
        const sessionData = {
            isAuthenticated: true,
            timestamp: new Date().getTime()
        };
        localStorage.setItem('adminSession', JSON.stringify(sessionData));
        return true;
    }
    return false;
};

export const isAdminAuthenticated = () => {
    try {
        const sessionData = localStorage.getItem('adminSession');
        if (!sessionData) return false;

        const session = JSON.parse(sessionData);
        const now = new Date().getTime();

        // Check if session is still valid (within 24 hours)
        if (now - session.timestamp > SESSION_DURATION) {
            localStorage.removeItem('adminSession');
            return false;
        }

        return session.isAuthenticated;
    } catch (error) {
        localStorage.removeItem('adminSession');
        return false;
    }
};

export const logoutAdmin = () => {
    localStorage.removeItem('adminSession');
};

export const getSessionTimeRemaining = () => {
    try {
        const sessionData = localStorage.getItem('adminSession');
        if (!sessionData) return 0;

        const session = JSON.parse(sessionData);
        const now = new Date().getTime();
        const elapsed = now - session.timestamp;
        const remaining = SESSION_DURATION - elapsed;

        return Math.max(0, remaining);
    } catch (error) {
        return 0;
    }
};