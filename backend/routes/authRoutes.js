/**
 * routes/authRoutes.js
 *
 * Matches controllers/authController.js, which exports:
 *   - registerUser  (POST /register)
 *   - loginUser     (POST /login)
 *
 * Note: there is no "get current user / me" endpoint in the existing
 * authController, so it isn't routed here. Add a getMe export to
 * authController.js and a corresponding route below if you need one later.
 */

const express = require('express');
const router = express.Router();

const { registerUser, loginUser } = require('../controllers/authController');

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', registerUser);

// @route   POST /api/auth/login
// @desc    Authenticate user & return JWT
// @access  Public
router.post('/login', loginUser);

module.exports = router;
