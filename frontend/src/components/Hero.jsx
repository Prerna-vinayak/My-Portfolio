import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  const { name, title, bio } = portfolioData.personal;

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-greeting">
            <span className="greeting-text">Hello, I'm</span>
            <div className="animated-line"></div>
          </div>
          
          <h1 className="hero-name">
            <span className="name-gradient">{name}</span>
          </h1>
          
          <h2 className="hero-title">
            <span className="title-text">{title}</span>
            <span className="cursor-blink">|</span>
          </h2>
          
          <p className="hero-bio">{bio}</p>
          
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
            </a>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-content">💻</div>
          </div>
          <div className="floating-card card-2">
            <div className="card-content">🚀</div>
          </div>
          <div className="floating-card card-3">
            <div className="card-content">✨</div>
          </div>
          <div className="hero-avatar">
            <div className="avatar-glow"></div>
            <div className="avatar-image">
              <span>👤</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;

