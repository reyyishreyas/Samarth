import React, { useState } from 'react';
import SamarthApp from './components/samarthapp';
import SocialStoriesApp from './components/SocialStoriesapp';

type AppSelection = 'samarth' | 'stories' | null;

function App() {
  const [selectedApp, setSelectedApp] = useState<AppSelection>(null);

  const handleGoBack = () => setSelectedApp(null);

  if (selectedApp === 'samarth') {
    return <SamarthApp onGoBack={handleGoBack} />;
  }

  if (selectedApp === 'stories') {
    return <SocialStoriesApp onGoBack={handleGoBack} />;
  }

  return (
    <div style={styles.menuContainer}>
      <div style={styles.content}>
        <h1 style={styles.menuTitle}>Combined React Project</h1>
        <p style={styles.menuSubtitle}>Please select an application to launch.</p>
        <div style={styles.buttonGroup}>
          <button 
            style={styles.button} 
            onClick={() => setSelectedApp('samarth')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
            }}
          >
            🚀 Launch Samarth Focus Games
          </button>
          <button 
            style={styles.button} 
            onClick={() => setSelectedApp('stories')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
            }}
          >
            📚 Launch Social Stories App
          </button>
        </div>
      </div>
    </div>
  );
}

interface StyleMap {
  [key: string]: React.CSSProperties;
}

const styles: StyleMap = {
  menuContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    width: '100%',
    background: 'linear-gradient(135deg, #232526, #414345)',
    color: 'white',
    padding: '20px',
    boxSizing: 'border-box',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    maxWidth: '800px',
    width: '100%',
  },
  menuTitle: {
    fontSize: 'clamp(2rem, 5vw, 3rem)',
    fontWeight: 700,
    marginBottom: '1rem',
    textAlign: 'center',
  },
  menuSubtitle: {
    fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
    color: '#ccc',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  buttonGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    width: '100%',
    maxWidth: '400px',
  },
  button: {
    padding: '18px 30px',
    fontSize: '1.1rem',
    cursor: 'pointer',
    border: 'none',
    borderRadius: '12px',
    background: 'linear-gradient(45deg, #8b5cf6, #a855f7)',
    color: 'white',
    fontWeight: 600,
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    width: '100%',
    textAlign: 'center',
    fontFamily: 'inherit',
  },
};

export default App;