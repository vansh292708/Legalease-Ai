//const { GoogleGenerativeAI } = require('@google/generative-ai');
const Groq = require('groq-sdk');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});
const pdfParse = require('pdf-parse');
const Document = require('../models/Document');

// Initialize Gemini API SDK (same pattern as chatController.js)
const initGemini = () => {
    const apiKey = process.env.GROQ_API_KEY;
    console.log("GROQ DOC KEY:", !!apiKey);
    if (!apiKey) {
        console.warn('WARNING: GEMINI_API_KEY is not defined. Document Analyzer will return simulated analysis.');
        return null;
    }
    return new GoogleGenerativeAI(apiKey);
};

// Ask Gemini to analyze the extracted PDF text and return strict JSON
// matching the Document model's shape (summary, docType, jurisdiction,
// effectiveDate, complexityScore, riskAssessment[], keyClauses[]).
const analyzeWithGroq = async(text) => {

    const completion = await groq.chat.completions.create({
        messages: [{
                role: "system",
                content: `
You are a legal document analyzer.

Return ONLY valid JSON.

{
  "summary":"",
  "docType":"",
  "jurisdiction":"",
  "effectiveDate":"",
  "complexityScore":"",
  "riskAssessment":[
    {
      "severity":"High",
      "title":"",
      "description":""
    }
  ],
  "keyClauses":[
    {
      "title":"",
      "content":""
    }
  ]
}
`
            },
            {
                role: "user",
                content: text.slice(0, 10000)
            }
        ],
        model: "llama-3.3-70b-versatile",
        temperature: 0.2
    });
    console.log("========== GROQ RESPONSE ==========");
    console.log(completion.choices[0].message.content);
    console.log("==================================");

    let raw =
        completion.choices[0].message.content.trim();

    raw = raw
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```\s*$/i, '');

    try {
        return JSON.parse(raw);
    } catch (err) {
        console.log("Groq Raw Response:");
        console.log(raw);

        throw err;
    }
};
// Fallback simulated analysis when no Gemini API key is configured
const getSimulatedAnalysis = (text, wordCount) => {
    return {
        summary: `This document contains approximately ${wordCount} words. Automated simulated analysis is active because no AI key is configured. Please review the full text manually or configure GEMINI_API_KEY for AI-powered analysis.`,
        docType: 'Unknown',
        jurisdiction: 'Not Specified',
        effectiveDate: 'Not Found',
        complexityScore: String(analysis.complexityScore || "Unknown"),
        riskAssessment: [{
            severity: 'Info',
            title: 'Simulated Analysis',
            description: 'This is informational assistance, not formal legal advice. Configure GEMINI_API_KEY for full AI-powered document analysis.',
        }, ],
        keyClauses: [],
    };
};

// @desc    Upload a PDF document, extract text, analyze with Gemini, save record
// @route   POST /api/documents/upload
// @access  Private
const uploadDocument = async(req, res) => {
    const userId = req.user._id;

    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'Please upload a PDF document' });
        }

        // Extract text from the in-memory PDF buffer (uploadMiddleware uses memoryStorage)
        const pdfData = await pdfParse(req.file.buffer);
        const extractedText = pdfData.text || '';
        const wordCount = extractedText.trim().split(/\s+/).filter(Boolean).length;

        if (!extractedText.trim()) {
            return res.status(400).json({ success: false, message: 'No readable text could be extracted from this PDF' });
        }

        let analysis;
        const hasGroq = !!process.env.GROQ_API_KEY;

        if (hasGroq) {
            try {
                analysis = await analyzeWithGroq(
                    extractedText
                );
            } catch (aiError) {
                console.error('Gemini analysis error, falling back to simulated analysis:', aiError.message);
                analysis = getSimulatedAnalysis(extractedText, wordCount);
            }
        } else {
            analysis = getSimulatedAnalysis(extractedText, wordCount);
        }

        const document = await Document.create({
            userId,
            fileName: req.file.originalname,
            fileSize: req.file.size,
            summary: analysis.summary,
            docType: analysis.docType || 'Unknown',
            jurisdiction: analysis.jurisdiction || 'Not Specified',
            effectiveDate: analysis.effectiveDate || 'Not Found',
            pages: pdfData.numpages || 1,
            wordCount,
            complexityScore: analysis.complexityScore || 'Unknown',
            riskAssessment: analysis.riskAssessment || [],
            keyClauses: analysis.keyClauses || [],
        });

        res.status(201).json({
            success: true,
            data: document,
        });
    } catch (error) {
        console.error('Document upload error:', error);
        res.status(500).json({ success: false, message: 'Document processing error: ' + error.message });
    }
};

// @desc    Get all documents uploaded by the logged-in user
// @route   GET /api/documents
// @access  Private
const getDocuments = async(req, res) => {
    try {
        const documents = await Document.find({ userId: req.user._id })
            .select('fileName fileSize docType jurisdiction complexityScore createdAt updatedAt')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            data: documents,
        });
    } catch (error) {
        console.error('Get documents error:', error);
        res.status(500).json({ success: false, message: 'Server database error: ' + error.message });
    }
};

// @desc    Get a single document and its full analysis
// @route   GET /api/documents/:id
// @access  Private
const getDocumentById = async(req, res) => {
    try {
        const document = await Document.findOne({ _id: req.params.id, userId: req.user._id });

        if (!document) {
            return res.status(404).json({ success: false, message: 'Document not found' });
        }

        res.json({
            success: true,
            data: document,
        });
    } catch (error) {
        console.error('Get document details error:', error);
        res.status(500).json({ success: false, message: 'Server database error: ' + error.message });
    }
};

// @desc    Delete a document
// @route   DELETE /api/documents/:id
// @access  Private
const deleteDocument = async(req, res) => {
    try {
        const document = await Document.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

        if (!document) {
            return res.status(404).json({ success: false, message: 'Document not found' });
        }

        res.json({
            success: true,
            message: 'Document deleted successfully',
        });
    } catch (error) {
        console.error('Delete document error:', error);
        res.status(500).json({ success: false, message: 'Server database error: ' + error.message });
    }
};

module.exports = {
    uploadDocument,
    getDocuments,
    getDocumentById,
    deleteDocument,
};