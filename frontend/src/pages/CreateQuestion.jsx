import React, { useState } from 'react';
import { createQuestion } from '../api/questionService';
import { useNavigate } from 'react-router-dom';

const CreateQuestion = () => {
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [quizId, setQuizId] = useState('');
  const navigate = useNavigate();

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const questionData = { questionText, options, correctAnswer, quizId };
    try {
      await createQuestion(questionData);
      navigate('/questions');
    } catch {
      alert('Failed to create question');
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto' }}>
      <h2>Create Question</h2>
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
              placeholder={`Option ${i + 1}`}
              value={opt}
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
        <button type="submit" style={{ marginTop: 15 }}>Create</button>
      </form>
    </div>
  );
};

export default CreateQuestion;
