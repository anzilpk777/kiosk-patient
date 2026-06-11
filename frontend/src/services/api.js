import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with base URL
const apiClient = axios.create({
    baseURL: API_BASE_URL,
});

// Add request interceptor for auth token
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ==================== PATIENT API ENDPOINTS ====================

/**
 * Register a new patient
 * @param {Object} patientData - Patient information
 * @returns {Promise} Created patient with token
 */
export const createPatient = async (patientData) => {
    try {
        const response = await apiClient.post('/patients', patientData);
        return response.data;
    } catch (error) {
        console.error('Error creating patient:', error.message);
        throw error;
    }
};

/**
 * Fetch patient details by ID
 * @param {number} id - Patient ID
 * @returns {Promise} Patient data
 */
export const fetchPatientData = async (id) => {
    try {
        const response = await apiClient.get(`/patients/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching patient:', error.message);
        throw error;
    }
};

// ==================== ADMIN API ENDPOINTS ====================

/**
 * Admin login
 * @param {string} email - Admin email
 * @param {string} password - Admin password
 * @returns {Promise} Auth token and user data
 */
export const adminLogin = async (email, password) => {
    try {
        const response = await apiClient.post('/admin/login', {
            email,
            password,
        });
        return response.data;
    } catch (error) {
        console.error('Error logging in:', error.message);
        throw error;
    }
};

/**
 * Fetch all patients with optional search
 * @param {string} searchTerm - Optional search query
 * @returns {Promise} Array of patients
 */
export const fetchAllPatients = async (searchTerm = '') => {
    try {
        const response = await apiClient.get('/patients', {
            params: {
                search: searchTerm,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching patients:', error.message);
        throw error;
    }
};

// ==================== UTILITY FUNCTIONS ====================

/**
 * Format date to readable format
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date
 */
export const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
        const date = new Date(dateString);
        return date.toLocaleString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    } catch {
        return dateString;
    }
};

/**
 * Generate patient token
 * @returns {string} Generated token
 */
export const generatePatientToken = () => {
    return 'P' + Math.floor(1000 + Math.random() * 9000);
};

export default {
    createPatient,
    fetchPatientData,
    adminLogin,
    fetchAllPatients,
    formatDate,
    generatePatientToken,
};
