import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  const { email, github, linkedin, twitter } = portfolioData.personal;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In the future, this can be connected to a backend API
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    { name: 'GitHub', url: github, icon: '📱' },
    { name: 'LinkedIn', url: linkedin, icon: '💼' },
    { name: 'Twitter', url: twitter, icon: '🐦' },
    { name: 'Email', url: `mailto:${email}`, icon: '✉️' }
  ];

  return (
    <section id="contact" className="contact">
      <div className="section-header">
        <span className="section-number">04.</span>
        <h2 className="section-title">Get In Touch</h2>
        <div className="section-line"></div>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h3 className="contact-subtitle">Let's Connect</h3>
          <p className="contact-description">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <a href={`mailto:${email}`} className="contact-link">{email}</a>
            </div>
          </div>

          <div className="social-links">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label={social.name}
              >
                <span className="social-icon">{social.icon}</span>
                <span className="social-name">{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="form-textarea"
              rows="6"
              required
            ></textarea>
          </div>

          <button type="submit" className="form-submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;

