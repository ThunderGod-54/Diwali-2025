// src/App.jsx
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './App.css';

function App() {
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [diyas, setDiyas] = useState([]);
  const { t, i18n } = useTranslation();

  const handleCelebrateClick = () => {
    setIsCelebrating(true);
  };

  useEffect(() => {
    if (isCelebrating) {
      createFloatingDiyas();
      const interval = setInterval(() => {
        addNewDiyaBatch();
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [isCelebrating]);

  const createFloatingDiyas = () => {
    const initialDiyas = Array.from({ length: 8 }, (_, i) => createDiya(i));
    setDiyas(initialDiyas);
  };

  const addNewDiyaBatch = () => {
    const newDiyas = Array.from({ length: 3 }, (_, i) => 
      createDiya(Date.now() + i)
    );
    setDiyas(prev => [...prev.slice(-20), ...newDiyas]);
  };

  const createDiya = (id) => {
    const left = Math.random() * 100;
    const delay = Math.random() * 3;
    const duration = 8 + Math.random() * 4;
    const size = 25 + Math.random() * 35;
    const swing = Math.random() * 40 - 20;
    
    return {
      id: `diya-${id}`,
      left: `${left}%`,
      delay: `${delay}s`,
      duration: `${duration}s`,
      size: `${size}px`,
      swing: `${swing}px`
    };
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className={`app-container ${isCelebrating ? 'celebrating' : ''}`}>
      
      {/* Language Switcher - Top Right */}
      <div className="language-switcher">
        <button onClick={() => changeLanguage('en')}>EN</button>
        <button onClick={() => changeLanguage('hi')}>हिं</button>
        <button onClick={() => changeLanguage('mr')}>मर</button>
        <button onClick={() => changeLanguage('kn')}>ಕನ</button>
      </div>

      {/* Floating Diyas Container */}
      <div className="diyas-container">
        {diyas.map((diya, index) => (
          <div
            key={diya.id}
            className="floating-diaya"
            style={{
              left: diya.left,
              animationDelay: diya.delay,
              animationDuration: diya.duration,
              '--diya-size': diya.size,
              '--swing-distance': diya.swing,
              '--diya-index': index
            }}
          >
            <div className="floating-flame"></div>
            <div className="floating-glow"></div>
          </div>
        ))}
      </div>

      {/* Ambient Light Effects */}
      <div className="ambient-lights">
        <div className="light-spot spot-1"></div>
        <div className="light-spot spot-2"></div>
        <div className="light-spot spot-3"></div>
      </div>

      {/* Main Content Container */}
      <div className="content-wrapper">
        {/* Greeting Card */}
        <div className={`card ${isCelebrating ? 'visible' : ''}`}>
          <div className="card-background"></div>
          <div className="card-content">
            <div className="main-diaya">
              <div className="main-flame"></div>
              <div className="main-glow"></div>
            </div>
            <h1 className="greeting-title">{t('title')}</h1>
            <p className="wishes">{t('wishes')}</p>
            <p className="signature" style={{ whiteSpace: 'pre-line' }}>{t('signature')}</p>
          </div>
        </div>

        {/* Footer */}
        {isCelebrating && <Footer t={t} />}
      </div>

      {/* Celebrate Button */}
      {!isCelebrating && (
        <div className="button-container">
          <button className="celebrate-button" onClick={handleCelebrateClick}>
            {t('button')}
          </button>
        </div>
      )}
    </div>
  );
}

// Footer Component
const Footer = ({ t }) => {
  return (
    <footer className="diwali-footer">
      <div className="footer-content">
        <div className="footer-header">
          <h2>{t('footerTitle')}</h2>
          <p>{t('footerSubtitle')}</p>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-copyright">
          <p>{t('copyright')}</p>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-wishes">
          <p className="wish-main">{t('wishMain')}</p>
        </div>

        <div className="social-links">
          <a 
            href="https://github.com/ThunderGod-54" 
            className="social-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="social-icon-wrapper">
              <img 
                src="https://e7.pngegg.com/pngimages/646/324/png-clipart-github-computer-icons-github-logo-monochrome-thumbnail.png" 
                alt="GitHub" 
                className="social-icon"
              />
            </div>
            <span>{t('github')}</span>
          </a>
          
          <a 
            href="https://www.linkedin.com/in/rishabh-r-kinnal-101955369?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
            className="social-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="social-icon-wrapper">
              <img 
                src="https://e7.pngegg.com/pngimages/1022/657/png-clipart-linked-in-logo-social-media-individual-social-network-linkedin-linked-in-blue-angle-thumbnail.png" 
                alt="LinkedIn" 
                className="social-icon"
              />
            </div>
            <span>{t('linkedin')}</span>
          </a>
          
          <a 
            href="mailto:kinnalrish315@gmail.com" 
            className="social-link"
          >
            <div className="social-icon-wrapper">
              <div className="email-icon">✉️</div>
            </div>
            <span>{t('email')}</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default App;