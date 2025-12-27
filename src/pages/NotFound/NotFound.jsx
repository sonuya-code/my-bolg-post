

import React from 'react';
import { Link } from 'react-router-dom';
import './Pages.css';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="not-found-header">
          <div className="error-code">
            <span className="digit">4</span>
            <span className="digit zero">
              <div className="zero-inner">0</div>
            </span>
            <span className="digit">4</span>
          </div>
          <h1 className="not-found-title">Page Not Found</h1>
          <p className="not-found-subtitle">
            Oops! The page you're looking for seems to have wandered off.
          </p>
        </div>

        <div className="not-found-illustration">
          <div className="space-scene">
            <div className="planet"></div>
            <div className="astronaut">
              <div className="helmet"></div>
              <div className="body"></div>
              <div className="left-arm"></div>
              <div className="right-arm"></div>
              <div className="left-leg"></div>
              <div className="right-leg"></div>
            </div>
            <div className="floating-todo">
              <div className="todo-paper">
                <div className="todo-line"></div>
                <div className="todo-line short"></div>
                <div className="todo-checkbox"></div>
              </div>
            </div>
            <div className="stars">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="star" style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`
                }}></div>
              ))}
            </div>
          </div>
        </div>

        <div className="not-found-message">
          <p>
            It looks like the page you're trying to reach doesn't exist, 
            or you might have typed the wrong URL.
          </p>
          <p className="error-tip">
            💡 <strong>Tip:</strong> Check if you've completed the task or if it's still in your todo list!
          </p>
        </div>

        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            🏠 Back to Home
          </Link>
          <Link to="/todo" className="btn btn-secondary">
            📝 Go to Todo List
          </Link>
          <button 
            onClick={() => window.history.back()} 
            className="btn btn-outline"
          >
            ↩️ Go Back
          </button>
        </div>

        <div className="search-suggestion">
          <h3>Can't find what you're looking for?</h3>
          <p>Try one of these helpful links instead:</p>
          <div className="helpful-links">
            <Link to="/about" className="help-link">
              <span className="link-icon">ℹ️</span>
              About TaskFlow
            </Link>
            <Link to="/contact" className="help-link">
              <span className="link-icon">📧</span>
              Contact Support
            </Link>
            <Link to="/signin" className="help-link">
              <span className="link-icon">🔐</span>
              Sign In
            </Link>
            <Link to="/signup" className="help-link">
              <span className="link-icon">✨</span>
              Create Account
            </Link>
          </div>
        </div>

        <div className="fun-fact">
          <div className="fact-icon">💡</div>
          <p>
            <strong>Did you know?</strong> The average person has 150 tasks in their todo list 
            but completes only 40% of them. Make sure to check off your tasks in TaskFlow!
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
