// Application Constants

const TOKEN_PREFIX = 'P';
const TOKEN_LENGTH = 4;
const ITEMS_PER_PAGE = 6;
const JWT_EXPIRY = '3d';
const DEFAULT_DEPARTMENT = 'all';

// Database Configuration
const DB_FILE = './hospital.db';

// API Response Messages
const MESSAGES = {
    PATIENT_SAVED: 'Patient Saved',
    PATIENT_FETCH_ERROR: 'Error fetching patients',
    PATIENT_SAVE_ERROR: 'Error saving patient',
    INVALID_AUTH: 'Invalid email or password',
    NOT_AUTHORIZED: 'Not authorized as admin',
    UNAUTHORIZED: 'Unauthorized Access',
};

// Admin Routes
const ADMIN_ROUTES = {
    LOGIN: '/api/admin/login',
    DASHBOARD: '/api/admin/dashboard',
};

// Patient Routes
const PATIENT_ROUTES = {
    REGISTER: '/api/patients',
    FETCH: '/api/patients/:id',
};

module.exports = {
    TOKEN_PREFIX,
    TOKEN_LENGTH,
    ITEMS_PER_PAGE,
    JWT_EXPIRY,
    DEFAULT_DEPARTMENT,
    DB_FILE,
    MESSAGES,
    ADMIN_ROUTES,
    PATIENT_ROUTES,
};
