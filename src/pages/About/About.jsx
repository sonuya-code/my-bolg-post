import React from 'react';
import '../Pages.css';

const About = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">About TaskFlow</h1>
        <p className="page-subtitle">Simplifying task management since 2024</p>
      </div>
      
      <div className="content-section">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">Our Mission</h2>
            <p className="paragraph">
              At TaskFlow, we believe that productivity shouldn't be complicated. Our mission is to provide 
              a simple, intuitive, and powerful task management solution that helps individuals and teams 
              focus on what truly matters.
            </p>
            
            <h2 className="section-title">Our Story</h2>
            <p className="paragraph">
              Started as a side project by a group of developers who were frustrated with existing 
              overly-complicated task managers, TaskFlow was born out of necessity. We wanted something 
              that just works - no unnecessary features, no steep learning curve.
            </p>
            
            <h2 className="section-title">What Makes Us Different</h2>
            <div className="differentiators">
              <div className="differentiator">
                <span className="differentiator-icon">🎯</span>
                <div>
                  <h4>Focus on Simplicity</h4>
                  <p>We strip away complexity to give you only what you need.</p>
                </div>
              </div>
              <div className="differentiator">
                <span className="differentiator-icon">💖</span>
                <div>
                  <h4>User-Centric Design</h4>
                  <p>Every feature is designed with real user feedback.</p>
                </div>
              </div>
              <div className="differentiator">
                <span className="differentiator-icon">🔓</span>
                <div>
                  <h4>No Vendor Lock-in</h4>
                  <p>Export your data anytime, in standard formats.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-placeholder">
              <div className="placeholder-content">
                <span className="placeholder-icon">📊</span>
                <p>Visualizing Productivity</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="team-section">
        <h2 className="section-title">Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <div className="member-avatar">👨‍💻</div>
            <h3 className="member-name">Alex Chen</h3>
            <p className="member-role">Founder & CEO</p>
          </div>
          <div className="team-member">
            <div className="member-avatar">👩‍🎨</div>
            <h3 className="member-name">Maya Patel</h3>
            <p className="member-role">UI/UX Designer</p>
          </div>
          <div className="team-member">
            <div className="member-avatar">👨‍🔬</div>
            <h3 className="member-name">David Kim</h3>
            <p className="member-role">Lead Developer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
