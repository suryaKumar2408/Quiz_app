import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getResultById } from '../api/resultService';

const ResultPage = () => {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const data = await getResultById(id);
        setResult(data);
      } catch {
        setError('Failed to load result');
      }
    })();
  }, [id]);

  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!result) return <div>Loading result...</div>;

  return (
    <div style={{ maxWidth: 500, margin: '40px auto' }}>
      <h2>Result Details</h2>
      <p><strong>Result ID:</strong> {result.id}</p>
      <p><strong>Quiz ID:</strong> {result.quizId}</p>
      <p><strong>User ID:</strong> {result.userId}</p>
      <p><strong>Score:</strong> {result.score}</p>
    </div>
  );
};

export default ResultPage;
