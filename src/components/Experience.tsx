import React from 'react';

const Experience: React.FC = () => {
  const experience = [
    {
      role: 'Chinese Teacher',
      duration: '1 year',
      description: 'Taught Chinese language to students.',
    },
    {
      role: 'Khmer Teacher for Chinese Speakers',
      duration: '2 months',
      description: 'Taught Chinese people to learn Khmer.',
    },
    {
      role: 'Spring Internship Program',
      duration: '1 month',
      description: 'Completed a one-month spring internship program.',
    },
  ];

  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-list">
          {experience.map((exp, i) => (
            <div key={i} className="experience-item">
              <h3>{exp.role}</h3>
              <span className="duration">{exp.duration}</span>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
