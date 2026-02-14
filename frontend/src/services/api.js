import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request interceptor - log requests for debugging
api.interceptors.request.use(
    (config) => {
        console.log('Making request to:', config.url);
        console.log('With data:', config.data);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - better error handling
api.interceptors.response.use(
    (response) => {
        console.log('Response received:', response.data);
        return response;
    },
    (error) => {
        console.error('API Error Details:', {
            url: error.config?.url,
            method: error.config?.method,
            data: error.config?.data,
            response: error.response?.data,
            status: error.response?.status
        });
        
        if (error.response) {
            // Server responded with error
            const message = error.response.data.message || 'An error occurred';
            const errors = error.response.data.errors;
            
            if (errors && errors.length > 0) {
                errors.forEach(err => {
                    toast.error(`${err.path}: ${err.msg}`);
                });
            } else {
                toast.error(message);
            }
        } else if (error.request) {
            toast.error('Network error. Please check your connection.');
        } else {
            toast.error('An unexpected error occurred.');
        }
        return Promise.reject(error);
    }
);

// Rest of your API functions remain the same...
export const getApplications = async (page = 1, limit = 10, status = '') => {
    const params = new URLSearchParams({ page, limit });
    if (status && status !== 'All') params.append('status', status);
    const response = await api.get(`/applications?${params}`);
    return response.data;
};

export const getApplicationById = async (id) => {
    const response = await api.get(`/applications/${id}`);
    return response.data;
};

export const createApplication = async (data) => {
    const response = await api.post('/applications', data);
    return response.data;
};

export const updateApplication = async (id, data) => {
    const response = await api.put(`/applications/${id}`, data);
    return response.data;
};

export const deleteApplication = async (id) => {
    const response = await api.delete(`/applications/${id}`);
    return response.data;
};

export const getStatistics = async () => {
    const response = await api.get('/applications/statistics');
    return response.data;
};

export const searchApplications = async (query) => {
    const response = await api.get(`/applications/search?q=${encodeURIComponent(query)}`);
    return response.data;
};

export default api;