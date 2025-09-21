import React, { useState } from 'react';
import analytics from '../utils/analytics';

const GoogleSignInButton = ({ onSuccess, onError, buttonText = "Sign in with Google" }) => {
    const [isLoading, setIsLoading] = useState(false);

    // Initialize Google Sign-In
    React.useEffect(() => {
        const initializeGoogleSignIn = async () => {
            try {
                if (!window.google) {
                    // Load Google Sign-In script
                    const script = document.createElement('script');
                    script.src = 'https://accounts.google.com/gsi/client';
                    script.async = true;
                    script.defer = true;
                    document.head.appendChild(script);

                    script.onload = () => {
                        const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;
                        if (clientId && clientId !== 'demo-client-id') {
                            window.google.accounts.id.initialize({
                                client_id: clientId,
                                callback: handleCredentialResponse,
                                auto_select: false,
                                cancel_on_tap_outside: true,
                            });
                        }
                    };
                }
            } catch (error) {
                console.warn('Google Sign-In initialization failed:', error);
            }
        };

        initializeGoogleSignIn();
    }, []);

    const handleCredentialResponse = async (response) => {
        try {
            setIsLoading(true);
            analytics.trackGoogleAuth('started');

            // Decode the JWT token to get user info
            const userInfo = parseJwt(response.credential);

            const userData = {
                email: userInfo.email,
                name: userInfo.name,
                picture: userInfo.picture,
                sub: userInfo.sub, // Google user ID
                userType: 'buyer' // Default, can be changed later
            };

            // Track successful Google auth
            analytics.trackGoogleAuth('completed', true);
            analytics.trackSignup(userData, 'google_oauth');

            // Store user data locally (for demo)
            const existingSignups = JSON.parse(localStorage.getItem('waitlist_signups') || '[]');
            const isExistingUser = existingSignups.find(user => user.email === userData.email);

            if (!isExistingUser) {
                existingSignups.push({
                    ...userData,
                    timestamp: new Date().toISOString(),
                    source: 'google_oauth'
                });
                localStorage.setItem('waitlist_signups', JSON.stringify(existingSignups));
            }

            onSuccess && onSuccess(userData);

        } catch (error) {
            console.error('Google Sign-In error:', error);
            analytics.trackGoogleAuth('failed', false, error);
            onError && onError(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignIn = () => {
        if (window.google) {
            window.google.accounts.id.prompt();
        } else {
            console.error('Google Sign-In not loaded');
        }
    };

    // Helper function to parse JWT token
    const parseJwt = (token) => {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));
            return JSON.parse(jsonPayload);
        } catch (error) {
            console.error('Error parsing JWT:', error);
            return {};
        }
    };

    return (
        <button
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className={`flex items-center justify-center w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md'
                }`}
        >
            {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
            ) : (
                <>
                    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                        <path
                            fill="#4285f4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                            fill="#34a853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                            fill="#fbbc05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                            fill="#ea4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                    </svg>
                    <span className="text-gray-700 font-medium">{buttonText}</span>
                </>
            )}
        </button>
    );
};

export default GoogleSignInButton;