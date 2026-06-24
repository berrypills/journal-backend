const API_URL = 'http://localhost:3000/api';

export const api = {
  login: async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },

  getSchedule: async (userId: number, token: string) => {
    const res = await fetch(`${API_URL}/schedule/student/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  },
};