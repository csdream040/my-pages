// =================================================================
// Authentication and Session Management
// =================================================================

const SESSION_KEY = 'cs_session';
const USERS_KEY = 'cs_users';
const THEME_KEY = 'cs_theme';

// Read users from localStorage
function readUsers() {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    } catch (e) {
        return [];
    }
}

// Save users to localStorage
function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Save session with expiry (30 days)
function saveSession(obj) {
    const expiry = Date.now() + (30 * 24 * 60 * 60 * 1000);
    const payload = { ...obj, expires: expiry };
    localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
}

// Read session from localStorage
function readSession() {
    try {
        const s = JSON.parse(localStorage.getItem(SESSION_KEY));
        if (!s) return null;
        if (Date.now() > s.expires) {
            localStorage.removeItem(SESSION_KEY);
            return null;
        }
        return s;
    } catch (e) {
        return null;
    }
}

// Clear session
function clearSession() {
    localStorage.removeItem(SESSION_KEY);
}

// Hash password using Web Crypto API (SHA-256)
async function hashPassword(pw) {
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
        const enc = new TextEncoder();
        const data = enc.encode(pw);
        const hash = await crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(hash))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    } else {
        return 'plain:' + pw;
    }
}

// Escape HTML to prevent XSS
function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}

// Generate profile picture URL based on username
function profilePicFor(username, size = 30) {
    const initial = (username || 'U').charAt(0).toUpperCase();
    return `https://via.placeholder.com/${size}/00ffff/000000?text=${initial}`;
}
