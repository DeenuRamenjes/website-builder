const API_URL = 'http://localhost:5000/api';

const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
};

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        if (response.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        const error = await response.json();
        throw new Error(error.message || 'Something went wrong');
    }
    return response.json();
};

export const api = {
    // Auth
    login: async (email: string, password: string) => {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ email, password })
        });
        const data = await handleResponse(res);
        localStorage.setItem('token', data.token);
        return data;
    },
    register: async (name: string, email: string, password: string) => {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ name, email, password })
        });
        const data = await handleResponse(res);
        localStorage.setItem('token', data.token);
        return data;
    },
    getMe: async () => {
        const res = await fetch(`${API_URL}/auth/me`, {
            headers: getHeaders()
        });
        return handleResponse(res);
    },

    // Websites
    getWebsites: async () => {
        const res = await fetch(`${API_URL}/websites`, {
            headers: getHeaders()
        });
        return handleResponse(res);
    },
    createWebsite: async (name: string, slug: string) => {
        const res = await fetch(`${API_URL}/websites`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ name, slug })
        });
        return handleResponse(res);
    },
    deleteWebsite: async (id: string) => {
        const res = await fetch(`${API_URL}/websites/${id}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        return handleResponse(res);
    },

    // Pages
    getPages: async (websiteId: string) => {
        console.log('api.getPages called with websiteId:', websiteId);
        const res = await fetch(`${API_URL}/pages/${websiteId}`, {
            headers: getHeaders()
        });
        console.log('api.getPages response status:', res.status);
        return handleResponse(res);
    },
    createPage: async (websiteId: string, name: string, slug: string) => {
        const res = await fetch(`${API_URL}/pages/${websiteId}`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ name, slug })
        });
        return handleResponse(res);
    },
    updatePage: async (id: string, updates: any) => {
        console.log('api.updatePage called with id:', id, 'updates keys:', Object.keys(updates));
        const res = await fetch(`${API_URL}/pages/${id}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(updates)
        });
        console.log('api.updatePage response status:', res.status);
        return handleResponse(res);
    },
    deletePage: async (id: string) => {
        const res = await fetch(`${API_URL}/pages/${id}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        return handleResponse(res);
    }
};
