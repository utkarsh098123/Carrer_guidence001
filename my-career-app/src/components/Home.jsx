import React from 'react';
import { GraduationCap, Users, Star, Award } from 'lucide-react';
import './Home.css';

export default function Home({ userType, setUserType, onStartQuiz, onNavigate }) {
  return (
    <div className="home-container">
      {/* Header */}
      <header className="header">
        <GraduationCap className="header-icon" />
        <h1 className="header-title">CareerPath</h1>
        <p className="header-subtitle">
          Discover your ideal career path with personalized guidance, college recommendations,
          and scholarship opportunities tailored for you.
        </p>
      </header>

      {/* User Type Selection */}
      <div className="user-selection">
        <div
          className={`user-card student ${userType === 'student' ? 'active' : ''}`}
          onClick={() => setUserType('student')}
        >
          <GraduationCap className="user-icon" />
          <h2>I am a Student</h2>
          <p>Get career guidance tailored to your interests and aptitude.</p>
        </div>

        <div
          className={`user-card parent ${userType === 'parent' ? 'active' : ''}`}
          onClick={() => setUserType('parent')}
        >
          <Users className="user-icon" />
          <h2>I am a Parent</h2>
          <p>Access resources and tips to support your child’s career journey.</p>
        </div>
      </div>

      {/* Action Buttons */}
      {userType && (
        <div className="action-buttons">
          <button className="button-primary" onClick={onStartQuiz}>
            Start Career Guidance
          </button>
          {userType === 'parent' && (
            <button className="button-outline" onClick={() => onNavigate('parental')}>
              Parental Awareness Resources
            </button>
          )}
        </div>
      )}

      {/* Quick Access Feature Cards */}
      <div className="feature-cards">
        <div className="feature-card" onClick={() => onNavigate('colleges')}>
          <Star className="feature-icon" />
          <h3>Find Colleges</h3>
          <p>Explore colleges, courses, and admission requirements in your area.</p>
        </div>

        <div className="feature-card" onClick={() => onNavigate('scholarships')}>
          <Award className="feature-icon" />
          <h3>Scholarships</h3>
          <p>Browse scholarships and government schemes to support your studies.</p>
        </div>

        <div className="feature-card" onClick={() => onNavigate('dashboard')}>
          <GraduationCap className="feature-icon" />
          <h3>My Progress</h3>
          <p>Track your career exploration journey and achievements.</p>
        </div>
      </div>
    </div>
  );
}
