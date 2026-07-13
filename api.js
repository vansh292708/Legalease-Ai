/**
 * api.js — LegalEase AI shared frontend API layer
 *
 * Include this script in every HTML page BEFORE the page's own <script>:
 *   <script src="api.js"></script>
 *
 * It exposes a single global object: window.API
 *
 * Auth token is stored in localStorage under the key 'legalease_token'.
 * User profile (name, email, tier, _id) is stored under 'legalease_user'.
 */

(function() {
    const BASE_URL =
        window.location.hostname === "localhost" ?
        "http://localhost:5000/api" :
        "/api";

    // ─── Token helpers ───────────────────────────────────────────────────────

    function getToken() {
        return localStorage.getItem('legalease_token');
    }

    function saveAuth(data) {
        localStorage.setItem('legalease_token', data.token);
        localStorage.setItem('legalease_user', JSON.stringify({
            _id: data._id,
            name: data.name,
            email: data.email,
            tier: data.tier,
        }));
    }

    function clearAuth() {
        localStorage.removeItem('legalease_token');
        localStorage.removeItem('legalease_user');
    }

    function getUser() {
        try {
            return JSON.parse(localStorage.getItem('legalease_user')) || null;
        } catch {
            return null;
        }
    }

    /**
     * Redirect to index.html if no token is present.
     * Call this at the top of every protected page's DOMContentLoaded.
     */
    function requireAuth() {
        if (!getToken()) {
            window.location.href = 'index.html';
        }
    }

    // ─── Core fetch wrapper ───────────────────────────────────────────────────

    async function request(path, options = {}) {
        const token = getToken();
        const headers = {...(options.headers || {}) };

        // Don't set Content-Type for FormData — browser does it automatically
        if (!(options.body instanceof FormData)) {
            headers['Content-Type'] = 'application/json';
        }
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${BASE_URL}${path}`, {
            ...options,
            headers,
        });

        // Handle 401 globally: token expired / invalid → log out
        if (response.status === 401) {
            clearAuth();
            window.location.href = 'index.html';
            throw new Error('Session expired. Please log in again.');
        }

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || `Request failed (${response.status})`);
        }

        return data; // Always returns { success: true, data: ... } shape
    }

    // ─── Auth endpoints ───────────────────────────────────────────────────────

    async function register(name, email, password) {
        const result = await request('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ name, email, password }),
        });
        saveAuth(result.data);
        return result.data;
    }

    async function login(email, password) {
        const result = await request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
        saveAuth(result.data);
        return result.data;
    }

    function logout() {
        clearAuth();
        window.location.href = 'index.html';
    }

    // ─── Chat endpoints ───────────────────────────────────────────────────────

    /**
     * Send a message to the Gemini-powered legal assistant.
     * @param {string} query  The user's legal question.
     * @param {string|null} chatId  Existing chat session ID (null to start new).
     * @returns {{ chatId, topic, reply, messages }}
     */
    async function sendMessage(query, chatId = null) {
        const result = await request('/chat', {
            method: 'POST',
            body: JSON.stringify({ query, chatId }),
        });
        return result.data;
    }

    /**
     * Fetch the list of all chat sessions for the logged-in user.
     * @returns {Array<{ _id, topic, createdAt, updatedAt }>}
     */
    async function getChatHistory() {
        const result = await request('/chat/history');
        return result.data;
    }

    /**
     * Fetch the full message thread for one chat session.
     * @param {string} chatId
     * @returns {{ _id, userId, topic, messages, createdAt, updatedAt }}
     */
    async function getChatById(chatId) {
        const result = await request(`/chat/${chatId}`);
        return result.data;
    }

    // ─── Document endpoints ───────────────────────────────────────────────────

    /**
     * Upload a PDF file for AI analysis.
     * @param {File} file  A File object from an <input type="file"> or drag-drop.
     * @returns {Document} The full saved Document object from the DB.
     */
    async function uploadDocument(file) {
        const formData = new FormData();
        formData.append('document', file);
        const result = await request('/documents/upload', {
            method: 'POST',
            body: formData,
        });
        return result.data;
    }

    /**
     * Fetch the list of documents uploaded by the logged-in user.
     * @returns {Array<Document>}
     */
    async function getDocuments() {
        const result = await request('/documents');
        return result.data;
    }

    /**
     * Fetch a single document with full analysis.
     * @param {string} documentId
     * @returns {Document}
     */
    async function getDocumentById(documentId) {
        const result = await request(`/documents/${documentId}`);
        return result.data;
    }

    /**
     * Delete a document.
     * @param {string} documentId
     */
    async function deleteDocument(documentId) {
        await request(`/documents/${documentId}`, { method: 'DELETE' });
    }

    // ─── Export ───────────────────────────────────────────────────────────────

    window.API = {
        // Auth
        register,
        login,
        logout,
        requireAuth,
        getUser,
        getToken,

        // Chat
        sendMessage,
        getChatHistory,
        getChatById,

        // Documents
        uploadDocument,
        getDocuments,
        getDocumentById,
        deleteDocument,
    };
})();