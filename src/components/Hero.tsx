import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <span className="sparkle tl">✨</span>
          <span className="sparkle tr">💖</span>
          <span className="sparkle bl">🌸</span>
          <span className="sparkle br">💫</span>
          <div className="profile-wrapper">
            <img src={`${import.meta.env.BASE_URL}Nika.png`} alt="Profile" className="profile-img" />
          </div>
          <span className="badge">✨ Portfolio ✨</span>
          <h1>Hok Nika</h1>
          <p className="subtitle">Student · Chinese Language & Literature · Development Economics</p>
          <div className="contact">
            <a href="tel:+85593440798" className="contact-item">
              <span>📞</span> (+855) 93 440 798
            </a>
            <a href="mailto:hoknika13@gmail.com" className="contact-item">
              <span>✉️</span> hoknika13@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
