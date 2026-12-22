import React from 'react';

const Languages: React.FC = () => {
  const languages = [
    { name: 'Khmer', level: 'Mother Tongue' },
    { name: 'English', level: 'Good' },
    { name: 'Chinese', level: 'Good' },
  ];

  return (
    <section className="section" id="languages">
      <div className="container">
        <h2 className="section-title">Languages</h2>
        <div className="languages-list">
          {languages.map((lang, i) => (
            <div key={i} className="language-item">
              <div className="language-info">
                <span className="language-name">{lang.name}</span>
                <span className="language-level">{lang.level}</span>
              </div>
              <div className="language-bar">
                <div
                  className="language-progress"
                  style={{ width: lang.level === 'Mother Tongue' ? '100%' : '80%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;
