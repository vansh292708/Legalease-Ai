const multer = require('multer');
const path = require('path');

// Store files in memory as a buffer rather than writing to disk
const storage = multer.memoryStorage();

// File filter to restrict uploads to PDF documents
const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === '.pdf') {
        cb(null, true);
    } else {
        cb(new Error('Only PDF documents are supported for legal analysis'), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB maximum file size limit
    }
});

module.exports = upload;
