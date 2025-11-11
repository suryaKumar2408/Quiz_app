import api from './api';

// Register new user
export const register = async (userData) => {
  // userData: { name, email, password, role }
  const res = await api.post('/auth/register', userData);
  return res.data; // string: "User registered successfully"
};

// Login user and get JWT
export const login = async (credentials) => {
  // credentials: { email, password }
  const res = await api.post('/auth/login', credentials);
  // expected: { token: "<jwt>" }
  return res.data;
};

// Store and remove token helpers
export const saveToken = (token) => {
  localStorage.setItem('token', token);
};

export const getToken = () => localStorage.getItem('token');

export const logout = () => {
  localStorage.removeItem('token');
};
