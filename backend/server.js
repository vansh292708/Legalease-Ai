/**
 * server.js
 * LegalEase AI Backend — Main entry point
 *
 * Confirmed against actual project files:
 *  - config/db.js                   -> exports async connectDB(), reads process.env.MONGO_URI
 *  - controllers/authController.js  -> exports { registerUser, loginUser }
 *  - controllers/chatController.js  -> exports { sendChatMessage, getChatHistory, getChatDetails }
 *  - controllers/documentController.js -> exports { uploadDocument, getDocuments,
 *                                          getDocumentById, deleteDocument }
 *                                          (generated alongside this file — did not
 *                                          previously exist)
 *  - middleware/authMiddleware.js   -> exports { protect }, sets req.user (password omitted)
 *  - middleware/uploadMiddleware.js -> default-exports a multer instance
 *                                       (memoryStorage, PDF-only, 10MB limit)
 *  - models/User.js, Chat.js, Document.js -> as provided
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const connectDB = require('./config/db');

// Route imports
const authRoutes = require('./routes/authRoutes');
const chatRoutes = require('./routes/chatRoutes');
const documentRoutes = require('./routes/documentRoutes');

const app = express();

// ---------------------------------------------------------------------------
// Connect to MongoDB
// ---------------------------------------------------------------------------
connectDB();

// ---------------------------------------------------------------------------
// Core middleware
// ---------------------------------------------------------------------------
app.use(
    cors({
        origin: process.env.CLIENT_URL || '*',
        credentials: true,
    })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static(path.join(__dirname, "../")));

// Static file serving for uploaded documents (e.g. previews/downloads)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Simple request logger (helpful in dev, harmless in prod)
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
    next();
});

// ---------------------------------------------------------------------------
// Health check
// ---------------------------------------------------------------------------
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'LegalEase AI backend is running',
        timestamp: new Date().toISOString(),
    });
});

// ---------------------------------------------------------------------------
// API routes
// ---------------------------------------------------------------------------
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/documents', documentRoutes);
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../index.html"));
});
// ---------------------------------------------------------------------------
// 404 handler — unmatched routes
// ---------------------------------------------------------------------------
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`,
    });
});

// ---------------------------------------------------------------------------
// Global error handler
// Catches errors passed via next(err), thrown in async route handlers
// (when wrapped), Multer errors, JWT errors, Mongoose validation errors, etc.
// ---------------------------------------------------------------------------
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    if (process.env.NODE_ENV !== 'production') {
        console.error(err.stack);
    }

    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal server error';

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors)
            .map((val) => val.message)
            .join(', ');
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        statusCode = 400;
        const field = Object.keys(err.keyValue || {})[0];
        message = `Duplicate value for field: ${field}`;
    }

    // Mongoose invalid ObjectId
    if (err.name === 'CastError') {
        statusCode = 400;
        message = `Invalid ${err.path}: ${err.value}`;
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        statusCode = 401;
        message = 'Invalid token, please log in again';
    }
    if (err.name === 'TokenExpiredError') {
        statusCode = 401;
        message = 'Token expired, please log in again';
    }

    // Multer errors
    if (err.name === 'MulterError') {
        statusCode = 400;
        message = `File upload error: ${err.message}`;
    }

    res.status(statusCode).json({
        success: false,
        message,
    });
});

// ---------------------------------------------------------------------------
// Process-level safety nets
// ---------------------------------------------------------------------------
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err.message);
    // Optional: server.close(() => process.exit(1));
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err.message);
    process.exit(1);
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`LegalEase AI backend running on port ${PORT} [${process.env.NODE_ENV || 'development'}]`);
});

module.exports = server;