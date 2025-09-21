import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import analytics from '../utils/analytics';

const RouteChangeTracker = () => {
    const location = useLocation();

    useEffect(() => {
        // Track page view whenever the route changes
        analytics.trackPageView(location.pathname);
    }, [location.pathname]);

    // This component doesn't render anything
    return null;
};

export default RouteChangeTracker;