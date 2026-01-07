import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { name } = portfolioData.personal;

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-text">
          <p>Designed & Built by <span className="footer-name">{name}</span></p>
          <p className="footer-year">© {currentYear} All rights reserved.</p>
        </div>
        <div className="footer-decoration">
          <div className="footer-line"></div>
          <div className="footer-dot"></div>
          <div className="footer-line"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

