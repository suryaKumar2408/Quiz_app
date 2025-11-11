import api from './api';

// Create a question
export const createQuestion = async (questionData) => {
  const res = await api.post('/question/create', questionData);
  return res.data;
};

// Get all questions
export const getAllQuestions = async () => {
  const res = await api.get('/question/all');
  return res.data;
};

// Get question by ID
export const getQuestionById = async (id) => {
  const res = await api.get(`/question/${id}`);
  return res.data;
};

// Update question
export const updateQuestion = async (id, data) => {
  const res = await api.put(`/question/update/${id}`, data);
  return res.data;
};

// Delete question
export const deleteQuestion = async (id) => {
  const res = await api.delete(`/question/delete/${id}`);
  return res.data;
};
