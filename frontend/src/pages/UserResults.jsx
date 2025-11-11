import React, { useEffect, useState } from 'react';
import { getResultsByUser } from '../api/resultService';

const UserResults = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const userId = user.id; // adjust if your AuthResponse includes userId
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!userId) {
      setError('User ID not found in local storage');
      return;
    }
    (async () => {
      try {
        const data = await getResultsByUser(userId);
        setResults(data);
      } catch {
        setError('Failed to fetch results');
      }
    })();
  }, [userId]);

  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div>
      <h2>Your Quiz Results</h2>
      {results.length === 0 ? (
        <p>No results yet.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Quiz ID</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.id}>
                <td>{r.quizId}</td>
                <td>{r.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UserResults;
