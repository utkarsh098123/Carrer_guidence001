import React, { useState } from 'react';
import Home from './components/Home';
import { AptitudeQuiz } from './components/AptitudeQuiz';
import { Result } from './components/Result';

export default function App() {
  // Screens: 'home', 'quiz', 'result'
  const [screen, setScreen] = useState('home');
  const [userType, setUserType] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});

  const handleQuizComplete = (answers) => {
    setQuizAnswers(answers);
    setScreen('result'); // Show Result screen
  };

  const handleRestartQuiz = () => {
    setQuizAnswers({});
    setScreen('home'); // Go back to Home
  };

  return (
    <div>
      {screen === 'home' && (
        <Home
          userType={userType}
          setUserType={setUserType}
          onStartQuiz={() => setScreen('quiz')}
          onNavigate={(s) => alert(`Navigate to ${s}`)}
        />
      )}

      {screen === 'quiz' && (
        <AptitudeQuiz
          onBack={() => setScreen('home')}
          onComplete={handleQuizComplete}
        />
      )}

      {screen === 'result' && (
        <Result answers={quizAnswers} onRestart={handleRestartQuiz} />
      )}
    </div>
  );
}
