import api from './api';

// Create result
export const createResult = async (resultData) => {
  const res = await api.post('/api/results', resultData);
  return res.data;
};

// Get all results
export const getAllResults = async () => {
  const res = await api.get('/api/results');
  return res.data;
};

// Get result by ID
export const getResultById = async (id) => {
  const res = await api.get(`/api/results/${id}`);
  return res.data;
};

// Get results by user ID
export const getResultsByUser = async (userId) => {
  const res = await api.get(`/api/results/user/${userId}`);
  return res.data;
};

// Get results by quiz ID
export const getResultsByQuiz = async (quizId) => {
  const res = await api.get(`/api/results/quiz/${quizId}`);
  return res.data;
};

// Update result
export const updateResult = async (id, data) => {
  const res = await api.put(`/api/results/${id}`, data);
  return res.data;
};

// Delete result
export const deleteResult = async (id) => {
  const res = await api.delete(`/api/results/${id}`);
  return res.data;
};
