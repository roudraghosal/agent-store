require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const Sentry = require('@sentry/node');
const winston = require('winston');
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');
const { addToWaitlist } = require('./waitlist');

// Initialize Sentry for error tracking
if (process.env.SENTRY_DSN) {
    Sentry.init({
        dsn: process.env.SENTRY_DSN,
        environment: process.env.NODE_ENV || 'development',
        tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0
    });
}

// Ensure logs directory exists
const logsDir = path.join(__dirname, 'logs');
fs.mkdirSync(logsDir, { recursive: true });

// Configure Winston logger
const logger = winston.createLogger({
    level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json()
    ),
    defaultMeta: { service: 'agentz-store' },
    transports: [
        new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
        new winston.transports.File({ filename: 'logs/combined.log' }),
        ...(process.env.NODE_ENV !== 'production' ? [new winston.transports.Console({
            format: winston.format.simple()
        })] : [])
    ]
});

const app = express();

// Request logging middleware
app.use(morgan('combined', {
    stream: {
        write: (message) => logger.info(message.trim())
    }
}));

// The request handler must be the first middleware on the app
if (process.env.SENTRY_DSN) {
    app.use(Sentry.Handlers.requestHandler());
}

// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://www.googletagmanager.com"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'", "https://www.google-analytics.com"]
        }
    }
}));

// CORS configuration
app.use(cors({
    origin: process.env.NODE_ENV === 'production'
        ? ['https://agentzstore.com', 'https://www.agentzstore.com', process.env.CORS_ORIGIN].filter(Boolean)
        : ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003', 'http://127.0.0.1:3000'],
    credentials: true
}));

// Compression and parsing
app.use(compression());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: { error: 'Too many requests from this IP, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false
});

const waitlistLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 3, // limit each IP to 3 waitlist submissions per minute
    message: { error: 'Too many waitlist submissions. Please try again in a minute.' },
    standardHeaders: true,
    legacyHeaders: false
});

app.use(limiter);
app.use('/api/waitlist', waitlistLimiter);

// Serve static files from React build
app.use(express.static(path.join(__dirname, 'react-app/dist'), {
    maxAge: process.env.NODE_ENV === 'production' ? '1d' : '0',
    etag: true,
    lastModified: true
}));

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Input validation middleware
const validateWaitlistInput = (req, res, next) => {
    const { name = 'Waitlist User', email, role = 'Both' } = req.body;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({
            error: 'Please provide a valid email address.'
        });
    }

    // Sanitize inputs
    req.body.name = name.trim().substring(0, 100);
    req.body.email = email.trim().toLowerCase();
    req.body.role = ['Buyer', 'Creator', 'Both'].includes(role) ? role : 'Both';

    next();
};

// Waitlist endpoint
app.post('/api/waitlist', validateWaitlistInput, async (req, res) => {
    const { name, email, role } = req.body;

    try {
        // Add to Google Sheets
        await addToWaitlist({
            name,
            email,
            role,
            serviceAccount: process.env.GOOGLE_SERVICE_ACCOUNT_KEY,
            sheetId: process.env.SHEET_ID,
        });

        // Send confirmation email
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS,
                },
                pool: true,
                maxConnections: 5,
                maxMessages: 10
            });

            const mailOptions = {
                from: `AgentZ Store <${process.env.EMAIL_USER}>`,
                to: email,
                subject: 'Welcome to AgentZ Store Waitlist 🚀',
                html: `
                    <div style="max-width: 600px; margin: 0 auto; font-family: Inter, sans-serif;">
                        <div style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); padding: 40px 20px; text-align: center;">
                            <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to AgentZ Store!</h1>
                        </div>
                        <div style="padding: 40px 20px; background: #f9fafb;">
                            <h2 style="color: #1f2937;">Hi ${name},</h2>
                            <p style="color: #4b5563; line-height: 1.6;">
                                Thank you for joining AgentZ Store as a <strong>${role}</strong>! 
                                You're now part of the world's first AI automation marketplace.
                            </p>
                            <p style="color: #4b5563; line-height: 1.6;">
                                We'll notify you as soon as we launch. Get ready to:
                            </p>
                            <ul style="color: #4b5563; line-height: 1.6;">
                                <li>Buy ready-to-use automation templates</li>
                                <li>Sell your workflows and earn passive income</li>
                                <li>Connect with top automation creators</li>
                            </ul>
                            <div style="text-align: center; margin: 30px 0;">
                                <a href="https://agentzstore.com" style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600;">Visit AgentZ Store</a>
                            </div>
                        </div>
                        <div style="padding: 20px; text-align: center; color: #6b7280; font-size: 14px;">
                            <p>© 2025 AgentZ Store. Building the future of AI automation.</p>
                        </div>
                    </div>
                `,
                text: `Hi ${name}, thanks for joining AgentZ Store as a ${role}. We'll notify you soon when we launch!`
            };

            await transporter.sendMail(mailOptions);
        }

        // Log successful signup
        logger.info(`New waitlist signup: ${email} (${role})`, {
            email,
            role,
            timestamp: new Date().toISOString()
        });

        res.json({
            success: true,
            message: 'Successfully joined the waitlist!'
        });

    } catch (err) {
        logger.error('Waitlist signup error:', {
            error: err.message,
            stack: err.stack,
            email,
            timestamp: new Date().toISOString()
        });

        res.status(500).json({
            error: 'Something went wrong. Please try again later.'
        });
    }
});

// The error handler must be registered before any other error middleware and after all controllers
if (process.env.SENTRY_DSN) {
    app.use(Sentry.Handlers.errorHandler());
}

// Error handling middleware
app.use((err, req, res, next) => {
    logger.error('Unhandled error:', {
        error: err.message,
        stack: err.stack,
        url: req.url,
        method: req.method,
        timestamp: new Date().toISOString()
    });

    res.status(500).json({
        error: process.env.NODE_ENV === 'production'
            ? 'Internal server error'
            : err.message
    });
});

// SPA fallback - serve React app for non-API routes
app.get('*', (req, res) => {
    // Check if it's an API request
    if (req.originalUrl.startsWith('/api/') || req.originalUrl.startsWith('/health')) {
        logger.warn(`404 - API endpoint not found: ${req.method} ${req.originalUrl}`, {
            method: req.method,
            url: req.originalUrl,
            ip: req.ip,
            userAgent: req.get('User-Agent')
        });
        return res.status(404).json({ error: 'API endpoint not found' });
    }

    // Serve React app for all other routes
    res.sendFile(path.join(__dirname, 'react-app/dist/index.html'));
});

// Graceful shutdown
process.on('SIGTERM', () => {
    logger.info('SIGTERM received, shutting down gracefully');
    process.exit(0);
});

process.on('SIGINT', () => {
    logger.info('SIGINT received, shutting down gracefully');
    process.exit(0);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    logger.error('Unhandled Rejection at:', { promise, reason });
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    logger.error('Uncaught Exception:', { error: error.message, stack: error.stack });
    process.exit(1);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    logger.info(`🚀 AgentZ Store server running on port ${PORT}`, {
        port: PORT,
        environment: process.env.NODE_ENV || 'development',
        timestamp: new Date().toISOString()
    });

    console.log(`🚀 AgentZ Store server running on port ${PORT}`);
    console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🕐 Started at: ${new Date().toISOString()}`);
});

module.exports = app;
