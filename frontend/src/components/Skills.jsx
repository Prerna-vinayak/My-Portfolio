import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <span className="section-number">02.</span>
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="section-line"></div>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">{skill.icon}</span>
              <h3 className="skill-name">{skill.name}</h3>
            </div>
            <div className="skill-bar-container">
              <div 
                className="skill-bar"
                style={{ width: `${skill.level}%` }}
              >
                <span className="skill-percentage">{skill.level}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="skills-tags">
        <h3 className="tags-title">Technologies I Work With</h3>
        <div className="tags-container">
          {skills.map((skill, index) => (
            <span key={index} className="skill-tag">
              {skill.icon} {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

