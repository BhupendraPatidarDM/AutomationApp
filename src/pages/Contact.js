import React, { useState } from 'react';

/**
 * Contact Page
 * Contact form for testing
 */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div id="contact-page" data-testid="contact-page" className="page">
      <h1 id="contact-title" data-testid="contact-title">Contact Us</h1>
      
      <div id="contact-content" data-testid="contact-content">
        <p>Have questions or feedback? Send us a message!</p>
        
        <form 
          id="contact-form" 
          data-testid="contact-form" 
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label htmlFor="contact-name">Name:</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              data-testid="contact-name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">Email:</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              data-testid="contact-email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-subject">Subject:</label>
            <input
              type="text"
              id="contact-subject"
              name="subject"
              data-testid="contact-subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">Message:</label>
            <textarea
              id="contact-message"
              name="message"
              data-testid="contact-message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            id="contact-submit"
            data-testid="contact-submit"
          >
            Send Message
          </button>

          {submitted && (
            <div 
              id="contact-success" 
              data-testid="contact-success"
              className="success-message"
            >
              Message sent successfully!
            </div>
          )}
        </form>

        <div id="contact-info" data-testid="contact-info" style={{ marginTop: '30px' }}>
          <h2>Contact Information</h2>
          <p id="contact-address" data-testid="contact-address">
            <strong>Address:</strong> 123 Test Street, Automation City, AC 12345
          </p>
          <p id="contact-phone" data-testid="contact-phone">
            <strong>Phone:</strong> (555) 123-4567
          </p>
          <p id="contact-email-info" data-testid="contact-email-info">
            <strong>Email:</strong> info@automationtest.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
