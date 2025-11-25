import api from './api';

export const authService = {
    signup: async (userData) => {
        const response = await api.post('/auth/signup', userData);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    },

    login: async (credentials) => {
        const response = await api.post('/auth/login', credentials);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    getToken: () => {
        return localStorage.getItem('token');
    },

    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    }
};

export const pollService = {
    getAllPolls: async () => {
        const response = await api.get('/polls');
        return response.data;
    },

    getPollById: async (id) => {
        const response = await api.get(`/polls/${id}`);
        return response.data;
    },

    createPoll: async (pollData) => {
        const response = await api.post('/polls', pollData);
        return response.data;
    },

    vote: async (pollId, optionId) => {
        const response = await api.post(`/polls/${pollId}/vote`, { optionId });
        return response.data;
    },

    getResults: async (pollId) => {
        const response = await api.get(`/polls/${pollId}/results`);
        return response.data;
    }
};
