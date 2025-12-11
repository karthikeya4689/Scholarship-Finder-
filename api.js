import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Scholarships
export const getScholarships = async () => {
    try {
        const response = await api.get('/scholarships');
        return response.data;
    } catch (error) {
        console.error('Error fetching scholarships:', error);
        throw error;
    }
};

export const getScholarshipById = async (id) => {
    try {
        const response = await api.get(`/scholarships/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching scholarship:', error);
        throw error;
    }
};

// Users
export const getUsers = async () => {
    try {
        const response = await api.get('/users');
        return response.data;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};

export const getUserById = async (id) => {
    try {
        const response = await api.get(`/users/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching user:', error);
        throw error;
    }
};

export const createUser = async (userData) => {
    try {
        const response = await api.post('/users', userData);
        return response.data;
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
};

export const updateUser = async (id, userData) => {
    try {
        const response = await api.put(`/users/${id}`, userData);
        return response.data;
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
};

export default api;
