import React, { useState } from 'react';
import './AptitudeQuiz.css';

// Complete CBSE Class 10–level questions
const questions = [
  // Science
  {
    id: 'science_1',
    category: 'Science',
    question: 'Which gas is evolved when zinc reacts with dilute HCl?',
    options: ['Oxygen', 'Hydrogen', 'Carbon dioxide', 'Nitrogen'],
  },
  {
    id: 'science_2',
    category: 'Science',
    question: 'The image formed by a plane mirror is:',
    options: [
      'Real, inverted, and smaller',
      'Virtual, erect, and same size',
      'Real, erect, and same size',
      'Virtual, inverted, and magnified',
    ],
  },
  {
    id: 'science_3',
    category: 'Science',
    question: 'Which part of the brain controls balance and coordination?',
    options: ['Cerebrum', 'Cerebellum', 'Medulla', 'Hypothalamus'],
  },
  {
    id: 'science_4',
    category: 'Science',
    question: 'Which of the following is a renewable source of energy?',
    options: ['Coal', 'Petroleum', 'Solar', 'Natural Gas'],
  },
  {
    id: 'science_5',
    category: 'Science',
    question: 'Which element is a noble gas?',
    options: ['Oxygen', 'Nitrogen', 'Helium', 'Chlorine'],
  },

  // Mathematics
  {
    id: 'math_1',
    category: 'Mathematics',
    question: 'What is the value of (x + 3)(x − 3)?',
    options: ['x² − 9', 'x² + 9', 'x² − 6x + 9', 'x² + 6x + 9'],
  },
  {
    id: 'math_2',
    category: 'Mathematics',
    question: 'The distance-time graph of a body moving with uniform speed is a:',
    options: [
      'Straight line parallel to the time axis',
      'Straight line passing through origin',
      'Parabola',
      'Hyperbola',
    ],
  },
  {
    id: 'math_3',
    category: 'Mathematics',
    question: 'The sum of angles in a triangle is:',
    options: ['90°', '180°', '360°', '270°'],
  },
  {
    id: 'math_4',
    category: 'Mathematics',
    question: 'The HCF of 12 and 18 is:',
    options: ['2', '3', '6', '12'],
  },
  {
    id: 'math_5',
    category: 'Mathematics',
    question: 'The value of √144 is:',
    options: ['12', '14', '16', '18'],
  },

  // Arts
  {
    id: 'arts_1',
    category: 'Arts',
    question: 'Who wrote "Romeo and Juliet"?',
    options: ['William Wordsworth', 'William Shakespeare', 'Charles Dickens', 'Jane Austen'],
  },
  {
    id: 'arts_2',
    category: 'Arts',
    question: 'Which of these is a famous painting by Leonardo da Vinci?',
    options: ['Starry Night', 'Mona Lisa', 'The Scream', 'The Persistence of Memory'],
  },
  {
    id: 'arts_3',
    category: 'Arts',
    question: 'Which Indian classical dance form originates from Tamil Nadu?',
    options: ['Kathak', 'Bharatanatyam', 'Odissi', 'Kuchipudi'],
  },
  {
    id: 'arts_4',
    category: 'Arts',
    question: 'Which instrument is a string instrument?',
    options: ['Flute', 'Tabla', 'Sitar', 'Drum'],
  },
  {
    id: 'arts_5',
    category: 'Arts',
    question: 'Which art movement is Pablo Picasso associated with?',
    options: ['Cubism', 'Impressionism', 'Realism', 'Surrealism'],
  },

  // Commerce
  {
    id: 'commerce_1',
    category: 'Commerce',
    question: 'What does GST stand for?',
    options: ['General Sales Tax', 'Goods and Services Tax', 'Global Sales Tax', 'Goods Service Tariff'],
  },
  {
    id: 'commerce_2',
    category: 'Commerce',
    question: 'Which account is credited when cash is received?',
    options: ['Cash Account', 'Bank Account', 'Capital Account', 'Revenue Account'],
  },
  {
    id: 'commerce_3',
    category: 'Commerce',
    question: 'Which of these is a financial statement?',
    options: ['Balance Sheet', 'Diary', 'Invoice', 'Ledger Book'],
  },
  {
    id: 'commerce_4',
    category: 'Commerce',
    question: 'Profit = Revenue − ?',
    options: ['Expenses', 'Assets', 'Liabilities', 'Capital'],
  },
  {
    id: 'commerce_5',
    category: 'Commerce',
    question: 'Which institution regulates banks in India?',
    options: ['SEBI', 'RBI', 'IRDAI', 'NABARD'],
  },
];

export function AptitudeQuiz({ onComplete, onBack }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentQ = questions[currentQuestion];

  const handleAnswer = (value) => {
    setAnswers({ ...answers, [currentQ.id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      if (onComplete) onComplete(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) setCurrentQuestion((prev) => prev - 1);
  };

  const isAnswered = answers[currentQ.id] !== undefined;

  return (
    <div className="quiz-container">
      <h1>Career Aptitude Quiz ({currentQ.category})</h1>

      <div className="question-card">
        <h2>{currentQ.question}</h2>
        <div className="options">
          {currentQ.options.map((opt, index) => (
            <label key={index} className="option-label">
              <input
                type="radio"
                name={currentQ.id}
                value={opt}
                checked={answers[currentQ.id] === opt}
                onChange={() => handleAnswer(opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      </div>

      <div className="navigation">
        <button onClick={handlePrevious} disabled={currentQuestion === 0}>
          Previous
        </button>
        <button onClick={handleNext} disabled={!isAnswered}>
          {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next'}
        </button>
      </div>

      <div className="progress">
        Question {currentQuestion + 1} of {questions.length}
      </div>
    </div>
  );
}
