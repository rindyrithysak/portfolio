import React from 'react';

const Education: React.FC = () => {
  const education = [
    {
      period: '2024 – Present',
      degree: 'Chinese Language and Literature',
      school: 'Institute of Foreign Language University (IFL)',
    },
    {
      period: '2024 – Present',
      degree: 'Development Economics',
      school: 'National University',
    },
    {
      period: '2019 – 2022',
      degree: 'English, Grade 11 completed',
      school: 'SIS International School',
    },
    {
      period: '2014 – 2023',
      degree: 'Chinese, Grade 9 completed',
      school: 'Tuan Fa School',
    },
    {
      period: '2012 – 2024',
      degree: 'Primary, Secondary and High School',
      school: 'Tirk Laork School',
    },
  ];

  return (
    <section className="section" id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="timeline">
          {education.map((edu, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-content">
                <span className="period">{edu.period}</span>
                <h3>{edu.degree}</h3>
                <p>{edu.school}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
