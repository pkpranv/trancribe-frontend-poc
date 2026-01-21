/**
 * API Client for Video Analysis Backend
 * Handles all HTTP requests with Basic Authentication
 */

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Store credentials in memory (POC-level security)
let authCredentials = null;

/**
 * Set authentication credentials for all subsequent requests
 */
export const setAuthCredentials = (username, password) => {
  authCredentials = {
    username,
    password,
  };

  // Store in localStorage for persistence across page refreshes (POC only!)
  localStorage.setItem('auth', btoa(`${username}:${password}`));
};

/**
 * Clear authentication credentials
 */
export const clearAuthCredentials = () => {
  authCredentials = null;
  localStorage.removeItem('auth');
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  if (authCredentials) return true;

  // Try to restore from localStorage
  const storedAuth = localStorage.getItem('auth');
  if (storedAuth) {
    try {
      const decoded = atob(storedAuth);
      const [username, password] = decoded.split(':');
      authCredentials = { username, password };
      return true;
    } catch (e) {
      localStorage.removeItem('auth');
      return false;
    }
  }

  return false;
};

/**
 * Get current username
 */
export const getCurrentUsername = () => {
  if (authCredentials) {
    return authCredentials.username;
  }

  const storedAuth = localStorage.getItem('auth');
  if (storedAuth) {
    try {
      const decoded = atob(storedAuth);
      const [username] = decoded.split(':');
      return username;
    } catch (e) {
      return null;
    }
  }

  return null;
};

// Add auth header to all requests
apiClient.interceptors.request.use(
  (config) => {
    if (authCredentials) {
      const token = btoa(`${authCredentials.username}:${authCredentials.password}`);
      config.headers.Authorization = `Basic ${token}`;
    } else {
      // Try to restore from localStorage
      const storedAuth = localStorage.getItem('auth');
      if (storedAuth) {
        config.headers.Authorization = `Basic ${storedAuth}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      clearAuthCredentials();
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

/**
 * Test authentication credentials
 */
export const testAuth = async (username, password) => {
  try {
    const token = btoa(`${username}:${password}`);
    const response = await axios.get(`${API_BASE_URL}/jobs`, {
      headers: {
        Authorization: `Basic ${token}`,
      },
    });
    return response.status === 200;
  } catch (error) {
    return false;
  }
};

/**
 * Create a new analysis job
 */
export const createJob = async (videoUrl, topics) => {
  const response = await apiClient.post('/analyze', {
    video_url: videoUrl,
    topics: topics,
  });
  return response.data;
};

/**
 * Get job details by ID
 */
export const getJob = async (jobId) => {
  const response = await apiClient.get(`/analyze/${jobId}`);
  return response.data;
};

/**
 * List all jobs for the current user
 */
export const listJobs = async () => {
  const response = await apiClient.get('/jobs');
  return response.data.jobs;
};

/**
 * Health check
 */
export const healthCheck = async () => {
  const response = await axios.get(`${API_BASE_URL}/`);
  return response.data;
};

export default apiClient;
