import React, { useState, useEffect } from 'react';
import AdminLogin from './AdminLogin';

const ProtectedAdminRoute = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuthentication();
    }, []);

    const checkAuthentication = () => {
        const isAuth = localStorage.getItem('admin_authenticated') === 'true';
        const loginTime = localStorage.getItem('admin_login_time');

        // Check if login is still valid (24 hours)
        if (isAuth && loginTime) {
            const now = Date.now();
            const loginTimestamp = parseInt(loginTime);
            const twentyFourHours = 24 * 60 * 60 * 1000;

            if (now - loginTimestamp < twentyFourHours) {
                setIsAuthenticated(true);
            } else {
                // Session expired
                localStorage.removeItem('admin_authenticated');
                localStorage.removeItem('admin_login_time');
                setIsAuthenticated(false);
            }
        }
        setLoading(false);
    };

    const handleLogin = (success) => {
        if (success) {
            setIsAuthenticated(true);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_authenticated');
        localStorage.removeItem('admin_login_time');
        setIsAuthenticated(false);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <AdminLogin onLogin={handleLogin} />;
    }

    // Clone children and pass logout function
    return React.cloneElement(children, { onLogout: handleLogout });
};

export default ProtectedAdminRoute;