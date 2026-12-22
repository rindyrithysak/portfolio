import React from 'react';

const Skills: React.FC = () => {
  const skills = [
    'Self-learning',
    'Patient and Persistent',
    'Communication',
    'Critical thinking',
    'Problem solving',
    'Time management',
    'Group working',
    'Responsibility',
  ];

  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <div key={i} className="skill-tag">{skill}</div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
