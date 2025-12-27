import React from 'react';
import '../Pages.css';
import { Link } from 'react-router-dom';
const Home = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Welcome to TaskFlow</h1>
        <p className="page-subtitle">Your ultimate productivity companion</p>
      </div>
      
      <div className="features-section">
        <h2 className="section-title">Why Choose TaskFlow?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3 className="feature-title">Fast & Simple</h3>
            <p className="feature-desc">Quickly add, edit, and organize your tasks with our intuitive interface.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3 className="feature-title">Secure & Private</h3>
            <p className="feature-desc">Your data is encrypted and only accessible to you. We value your privacy.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3 className="feature-title">Cross-Platform</h3>
            <p className="feature-desc">Access your tasks from any device, anywhere, anytime.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3 className="feature-title">Real-time Sync</h3>
            <p className="feature-desc">Changes sync instantly across all your devices.</p>
          </div>
        </div>
      </div>
      
      <div className="cta-section">
        <h2 className="section-title">Ready to Boost Your Productivity?</h2>
        <p className="cta-text">Join thousands of users who have transformed their workflow with TaskFlow.</p>
        <div className="cta-buttons">
          <Link to="/signup" className="btn btn-primary">Get Started Free</Link>
        </div>
      </div>
      
      <div className="stats-section">
        <div className="stat-item">
          <div className="stat-number">10,000+</div>
          <div className="stat-label">Active Users</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">500,000+</div>
          <div className="stat-label">Tasks Completed</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">99.9%</div>
          <div className="stat-label">Uptime</div>
        </div>
      </div>
    </div>
  );
};

export default Home;