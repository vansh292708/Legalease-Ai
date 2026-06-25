const mongoose = require('mongoose');

const riskAlertSchema = new mongoose.Schema({
    severity: {
        type: String,
        enum: ['High', 'Medium', 'Low', 'Info'],
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
});

const keyClauseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }
});

const documentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    fileName: {
        type: String,
        required: true
    },
    fileSize: {
        type: Number // in bytes
    },
    summary: {
        type: String,
        required: true
    },
    docType: {
        type: String,
        default: 'Unknown'
    },
    jurisdiction: {
        type: String,
        default: 'Not Specified'
    },
    effectiveDate: {
        type: String,
        default: 'Not Found'
    },
    pages: {
        type: Number,
        default: 1
    },
    wordCount: {
        type: Number,
        default: 0
    },
    complexityScore: {
        type: String, // e.g. "Medium (5.5/10)"
        default: 'Unknown'
    },
    riskAssessment: [riskAlertSchema],
    keyClauses: [keyClauseSchema]
}, {
    timestamps: true
});

module.exports = mongoose.model('Document', documentSchema);
