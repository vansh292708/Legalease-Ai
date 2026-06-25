/**
 * routes/documentRoutes.js
 *
 * controllers/documentController.js (newly generated alongside this file,
 * since it did not already exist) exports:
 *   - uploadDocument    (POST /upload)   -> multer (memory storage) + pdf-parse
 *                                            extraction + Gemini analysis,
 *                                            saves a Document record
 *   - getDocuments       (GET /)         -> list all documents for logged-in user
 *   - getDocumentById     (GET /:id)     -> fetch a single document + analysis
 *   - deleteDocument      (DELETE /:id)  -> delete a document record
 *
 * middleware/uploadMiddleware.js exports a configured multer instance
 * (memoryStorage, PDF-only filter, 10MB limit) used here as
 * upload.single('document').
 */

const express = require('express');
const router = express.Router();

const {
  uploadDocument,
  getDocuments,
  getDocumentById,
  deleteDocument,
} = require('../controllers/documentController');

const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// All document routes require authentication
router.use(protect);

// @route   POST /api/documents/upload
// @desc    Upload a legal document (PDF) for analysis
// @access  Private
router.post('/upload', upload.single('document'), uploadDocument);

// @route   GET /api/documents
// @desc    Get all documents uploaded by the logged-in user
// @access  Private
router.get('/', getDocuments);

// @route   GET /api/documents/:id
// @desc    Get a single document and its analysis
// @access  Private
router.get('/:id', getDocumentById);

// @route   DELETE /api/documents/:id
// @desc    Delete a document
// @access  Private
router.delete('/:id', deleteDocument);

module.exports = router;
