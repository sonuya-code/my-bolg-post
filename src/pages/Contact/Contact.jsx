import React, { useState } from 'react';
import '../Pages.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Contact Us</h1>
        <p className="page-subtitle">We'd love to hear from you!</p>
      </div>

      <div className="contact-container">
        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info">
            <h2 className="section-title">Get in Touch</h2>
            <p className="contact-description">
              Have questions about TaskFlow? Need help with your account? 
              Our team is here to help you succeed.
            </p>
            
            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon">📧</div>
                <div>
                  <h3>Email</h3>
                  <p>support@taskflow.com</p>
                  <p className="method-note">Typically replies within 24 hours</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="method-icon">💬</div>
                <div>
                  <h3>Live Chat</h3>
                  <p>Available 9AM-6PM EST</p>
                  <p className="method-note">Look for the chat icon in the bottom right</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="method-icon">📱</div>
                <div>
                  <h3>Phone</h3>
                  <p>+1 (555) 123-4567</p>
                  <p className="method-note">Mon-Fri, 9AM-5PM EST</p>
                </div>
              </div>
            </div>
            
            <div className="office-info">
              <h3>Our Office</h3>
              <p>123 Productivity Street</p>
              <p>San Francisco, CA 94107</p>
              <p>United States</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container">
            <h2 className="section-title">Send us a Message</h2>
            
            {submitStatus === 'success' && (
              <div className="success-message">
                ✅ Thank you! Your message has been sent. We'll get back to you soon.
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="Your name"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="How can we help you?"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="form-textarea"
                  placeholder="Tell us about your inquiry..."
                />
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Is TaskFlow free to use?</h3>
              <p>Yes! TaskFlow offers a free plan with all essential features. We also have premium plans for teams and advanced features.</p>
            </div>
            <div className="faq-item">
              <h3>Can I export my data?</h3>
              <p>Absolutely. You can export all your tasks and data in JSON or CSV format at any time.</p>
            </div>
            <div className="faq-item">
              <h3>Is my data secure?</h3>
              <p>Yes, we use industry-standard encryption and security practices to protect your data.</p>
            </div>
            <div className="faq-item">
              <h3>Do you offer team accounts?</h3>
              <p>Yes! We have special pricing and features for teams. Contact our sales team for custom plans.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;



