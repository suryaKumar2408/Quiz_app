import React, { useEffect, useState } from 'react';
import { getAllQuizzes, deleteQuiz } from '../api/quizService';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadQuizzes = async () => {
    try {
      const data = await getAllQuizzes();
      setQuizzes(data);
    } catch (err) {
      setError('Failed to load quizzes');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this quiz?')) return;
    try {
      await deleteQuiz(id);
      loadQuizzes();
    } catch (err) {
      alert('Error deleting quiz');
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  if (loading) return <div>Loading quizzes...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div>
      <h2>All Quizzes</h2>
      <button onClick={() => navigate('/quiz/create')} style={{ marginBottom: 15 }}>Create New Quiz</button>

      {quizzes.length === 0 ? (
        <p>No quizzes available</p>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {quizzes.map((quiz) => (
            <div key={quiz.id} style={{ border: '1px solid #ccc', padding: 12, borderRadius: 8 }}>
              <h3>{quiz.title}</h3>
              <p>{quiz.description}</p>
              <div style={{ display: 'flex', gap: 10 }}>
                <Link to={`/quiz/${quiz.id}`}>
                  <button>View</button>
                </Link>
                <button onClick={() => navigate(`/quiz/update/${quiz.id}`)}>Edit</button>
                <button onClick={() => handleDelete(quiz.id)} style={{ color: 'red' }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
