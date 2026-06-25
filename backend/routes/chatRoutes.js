/**
 * routes/chatRoutes.js
 *
 * Matches controllers/chatController.js, which exports:
 *   - sendChatMessage  (POST /)            -> send a query to Gemini, save + return reply
 *   - getChatHistory   (GET /history)       -> list user's chat sessions (topic, timestamps only)
 *   - getChatDetails    (GET /:id)          -> full message thread for one chat session
 *
 * Note: there is no delete endpoint in the existing chatController, so it
 * isn't routed here. Add a deleteChat export to chatController.js and a
 * corresponding route below if you need that capability later.
 *
 * All routes are protected via middleware/authMiddleware.js's `protect`,
 * which sets req.user (Mongoose User doc, password omitted).
 */

const express = require('express');
const router = express.Router();

const {
    sendChatMessage,
    getChatHistory,
    getChatDetails,
} = require('../controllers/chatController');

const { protect } = require('../middleware/authMiddleware');

// All chat routes require authentication
router.use(protect);

// @route   POST /api/chat
// @desc    Send a message to the legal assistant (Gemini) and get a reply
// @access  Private
router.post('/', sendChatMessage);

// @route   GET /api/chat/history
// @desc    Get list of chat sessions (topic + timestamps) for the logged-in user
// @access  Private
router.get('/history', getChatHistory);

// @route   GET /api/chat/:id
// @desc    Get full message thread for a single chat session
// @access  Private
router.get('/:id', getChatDetails);

module.exports = router;
