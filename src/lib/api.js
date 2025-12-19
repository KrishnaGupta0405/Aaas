const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class APIClient {
    async request(endpoint, options = {}) {
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers,
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'API request failed');
        }

        return data;
    }

    get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    post(endpoint, body) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(body),
        });
    }

    put(endpoint, body) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(body),
        });
    }

    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}

const client = new APIClient();

export const authAPI = {
    login: (email, password) => client.post('/auth/login', { email, password }),
    register: (email, password, role) => client.post('/auth/register', { email, password, role }),
    verify: (token) => client.get('/auth/verify'),
};

export const agentsAPI = {
    getAll: (params) => {
        const query = new URLSearchParams(params).toString();
        return client.get(`/agents${query ? `?${query}` : ''}`);
    },
    getById: (id) => client.get(`/agents/${id}`),
    create: (data) => client.post('/agents', data),
    update: (id, data) => client.put(`/agents/${id}`, data),
    delete: (id) => client.delete(`/agents/${id}`),
    getReviews: (id) => client.get(`/agents/${id}/reviews`),
    addReview: (id, review) => client.post(`/agents/${id}/reviews`, review),
};

export const executionAPI = {
    execute: (agentId, inputs) => client.post(`/execute/${agentId}`, { inputs }),
    getHistory: () => client.get('/executions'),
    getById: (id) => client.get(`/executions/${id}`),
};

export const creatorAPI = {
    getMyAgents: () => client.get('/creator/agents'),
    getAnalytics: (agentId) => client.get(`/creator/analytics/${agentId}`),
    getRevenue: () => client.get('/creator/revenue'),
};

export const purchaseAPI = {
    purchase: (agentId) => client.post('/purchase', { agentId }),
    getMyAgents: () => client.get('/purchase/my-agents'),
};

export default client;
