import React, { useEffect, useState } from 'react';
import { getQuestionById, updateQuestion } from '../api/questionService';
import { useNavigate, useParams } from 'react-router-dom';

const UpdateQuestion = () => {
  const { id } = useParams();
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [quizId, setQuizId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const data = await getQuestionById(id);
        setQuestionText(data.questionText);
        setOptions(data.options || ['', '', '', '']);
        setCorrectAnswer(data.correctAnswer);
        setQuizId(data.quizId);
      } catch {
        alert('Failed to load question');
      }
    })();
  }, [id]);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updated = { questionText, options, correctAnswer, quizId };
    try {
      await updateQuestion(id, updated);
      navigate('/questions');
    } catch {
      alert('Failed to update question');
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto' }}>
      <h2>Update Question</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Question Text</label><br />
          <textarea
            rows={3}
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            required
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Options</label>
          {options.map((opt, i) => (
            <input
              key={i}
              type="text"
              value={opt}
              placeholder={`Option ${i + 1}`}
              onChange={(e) => handleOptionChange(i, e.target.value)}
              style={{ display: 'block', marginTop: 5 }}
              required
            />
          ))}
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Correct Answer</label><br />
          <input
            type="text"
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            required
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Quiz ID</label><br />
          <input
            type="text"
            value={quizId}
            onChange={(e) => setQuizId(e.target.value)}
            required
          />
        </div>
        <button type="submit" style={{ marginTop: 15 }}>Update</button>
      </form>
    </div>
  );
};

export default UpdateQuestion;
