import React from 'react';

const Reference: React.FC = () => {
  return (
    <section className="section" id="reference">
      <div className="container">
        <h2 className="section-title">Reference</h2>
        <div className="reference-card">
          <h3>Ms. SROU SOREIRATH</h3>
          <p>Deputy Director of Department</p>
          <p>National Institute of Statistics</p>
          <p>Ministry of Planning</p>
          <div className="reference-contact">
            <a href="tel:+85510900931" className="contact-item">
              <span>📞</span> (+855) 10 900 931
            </a>
            <a href="mailto:srousoreirath@gmail.com" className="contact-item">
              <span>✉️</span> srousoreirath@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reference;
