import React, { useEffect, useState } from 'react';
import { getQuizById, updateQuiz } from '../api/quizService';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateQuiz = () => {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const data = await getQuizById(id);
        setTitle(data.title);
        setDescription(data.description);
      } catch {
        setError('Failed to load quiz');
      }
    })();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateQuiz(id, { title, description });
      navigate('/dashboard');
    } catch {
      setError('Failed to update quiz');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto' }}>
      <h2>Update Quiz</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label><br />
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Description</label><br />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
        </div>
        <div style={{ marginTop: 15 }}>
          <button type="submit">Update</button>
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
    </div>
  );
};

export default UpdateQuiz;
