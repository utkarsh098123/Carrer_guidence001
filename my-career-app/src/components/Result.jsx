import React from 'react';
import './Result.css'

// Define correct answers
const correctAnswers = {
  // Science
  science_1: 'Hydrogen',
  science_2: 'Virtual, erect, and same size',
  science_3: 'Cerebellum',
  science_4: 'Solar',
  science_5: 'Helium',

  // Mathematics
  math_1: 'x² − 9',
  math_2: 'Straight line passing through origin',
  math_3: '180°',
  math_4: '6',
  math_5: '12',

  // Arts
  arts_1: 'William Shakespeare',
  arts_2: 'Mona Lisa',
  arts_3: 'Bharatanatyam',
  arts_4: 'Sitar',
  arts_5: 'Cubism',

  // Commerce
  commerce_1: 'Goods and Services Tax',
  commerce_2: 'Cash Account',
  commerce_3: 'Balance Sheet',
  commerce_4: 'Expenses',
  commerce_5: 'RBI',
};

export function Result({ answers, onRestart }) {
  // Initialize category counters
  const categories = {
    Science: 0,
    Mathematics: 0,
    Arts: 0,
    Commerce: 0,
  };

  // Count correct answers per category
  Object.keys(answers).forEach((qId) => {
    const userAnswer = answers[qId];
    const correct = correctAnswers[qId];
    if (userAnswer === correct) {
      if (qId.startsWith('science')) categories.Science += 1;
      else if (qId.startsWith('math')) categories.Mathematics += 1;
      else if (qId.startsWith('arts')) categories.Arts += 1;
      else if (qId.startsWith('commerce')) categories.Commerce += 1;
    }
  });

  // Determine suggested stream based on max correct answers
  const suggestedStream = Object.keys(categories).reduce((a, b) =>
    categories[a] >= categories[b] ? a : b
  );

  // Calculate total correct answers
  const totalCorrect = Object.values(categories).reduce((a, b) => a + b, 0);

  return (
    <div className="result-container">
      <h1>Your Quiz Result</h1>
      <p>
        You answered <strong>{totalCorrect}</strong> out of <strong>{Object.keys(correctAnswers).length}</strong> questions correctly.
      </p>

      <div className="category-score">
        {Object.entries(categories).map(([cat, score]) => (
          <p key={cat}>
            <strong>{cat}:</strong> {score} correct
          </p>
        ))}
      </div>

      <div className="suggestion">
        <h2>Suggested Stream:</h2>
        <p>{suggestedStream}</p>
      </div>

      <button onClick={onRestart} className="restart-btn">
        Restart Quiz
      </button>
    </div>
  );
}
