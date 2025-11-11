import api from './api';

// Fetch all quizzes
export const getAllQuizzes = async () => {
  const res = await api.get('/quiz/all');
  return res.data;
};

// Get quiz by ID
export const getQuizById = async (id) => {
  const res = await api.get(`/quiz/${id}`);
  return res.data;
};

// Create quiz
export const createQuiz = async (quizData) => {
  const res = await api.post('/quiz/create', quizData);
  return res.data;
};

// Update quiz
export const updateQuiz = async (id, quizData) => {
  const res = await api.put(`/quiz/update/${id}`, quizData);
  return res.data;
};

// Delete quiz
export const deleteQuiz = async (id) => {
  const res = await api.delete(`/quiz/delete/${id}`);
  return res.data;
};
