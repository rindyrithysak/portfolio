import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Languages from './components/Languages';
import Experience from './components/Experience';
import Reference from './components/Reference';
import './index.css';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setIsMobileOpen(false);

  return (
    <div className="app">
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#" className="logo" onClick={closeMobile}>
            HN
          </a>
          <button className="mobile-menu-btn" onClick={() => setIsMobileOpen(!isMobileOpen)}>
            ☰
          </button>
          <ul className={`nav-links ${isMobileOpen ? 'open' : ''}`} onClick={closeMobile}>
            <li><a href="#education" onClick={closeMobile}>Education</a></li>
            <li><a href="#skills" onClick={closeMobile}>Skills</a></li>
            <li><a href="#languages" onClick={closeMobile}>Languages</a></li>
            <li><a href="#experience" onClick={closeMobile}>Experience</a></li>
            <li><a href="#reference" onClick={closeMobile}>Reference</a></li>
          </ul>
        </div>
      </nav>

      <Hero />
      <Education />
      <Skills />
      <Languages />
      <Experience />
      <Reference />

      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Hok Nika. Built with React.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
