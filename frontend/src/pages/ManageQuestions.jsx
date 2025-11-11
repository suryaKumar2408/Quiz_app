import React, { useEffect, useState } from 'react';
import { getAllQuestions, deleteQuestion } from '../api/questionService';
import { useNavigate } from 'react-router-dom';

const ManageQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadQuestions = async () => {
    try {
      const data = await getAllQuestions();
      setQuestions(data);
    } catch (e) {
      setError('Failed to load questions');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    try {
      await deleteQuestion(id);
      loadQuestions();
    } catch {
      alert('Error deleting question');
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  return (
    <div>
      <h2>Manage Questions</h2>
      <button onClick={() => navigate('/question/create')}>Add New Question</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ marginTop: 15 }}>
        {questions.length === 0 ? (
          <p>No questions available</p>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {questions.map((q) => (
              <div key={q.id} style={{ border: '1px solid #ccc', padding: 10, borderRadius: 6 }}>
                <p><strong>Q:</strong> {q.questionText}</p>
                <p><strong>Options:</strong> {q.options?.join(', ')}</p>
                <p><strong>Correct Answer:</strong> {q.correctAnswer}</p>
                <p><strong>Quiz ID:</strong> {q.quizId}</p>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button onClick={() => navigate(`/question/update/${q.id}`)}>Edit</button>
                  <button onClick={() => handleDelete(q.id)} style={{ color: 'red' }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageQuestions;
