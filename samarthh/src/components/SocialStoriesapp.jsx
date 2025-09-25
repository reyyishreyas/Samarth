import React, { useState } from 'react';
import BackgroundImage from '../assets/background.png';

// A small component to inject our hover styles directly into the document head.
const GlobalStyles = () => (
  <style>{`
    .interactive-button:hover {
      transform: scale(1.05);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    }
  `}</style>
);


// Main App Component
export default function SocialStoriesApp({ onGoBack }) {
  const [currentView, setCurrentView] = useState('landing');
  const [stories, setStories] = useState([]);
  const [newStoryName, setNewStoryName] = useState('');
  const [newStoryText, setNewStoryText] = useState('');

  const handleStorySubmit = (e) => {
    e.preventDefault();
    if (!newStoryName || !newStoryText) {
      alert('Please provide a title and a story.');
      return;
    }
    const newStory = {
      id: Date.now(),
      name: newStoryName,
      story: newStoryText,
    };
    setStories([...stories, newStory]);
    setNewStoryName('');
    setNewStoryText('');
    alert('Story added successfully!');
    setCurrentView('dashboard');
  };

  // --- RENDER FUNCTIONS ---
  const renderLandingPage = () => (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to Social Stories</h1>
      <p style={styles.subtitle}>Create and share your visual stories.</p>
      <button
        style={styles.button}
        className="interactive-button"
        onClick={() => setCurrentView('dashboard')}
      >
        Get a social story
      </button>
       <button // MODIFIED: Added a button to go back to the main menu
        style={{...styles.button, ...styles.backButton}}
        className="interactive-button"
        onClick={onGoBack}>
          Back to Main Menu
        </button>
    </div>
  );

  const renderDashboard = () => (
    <div style={styles.container}>
      <h1 style={styles.title}>Dashboard</h1>
      <div style={styles.buttonGroup}>
        <button
          style={styles.button}
          className="interactive-button"
          onClick={() => setCurrentView('editFile')}
        >
          Edit a file
        </button>
        <button
          style={styles.button}
          className="interactive-button"
          onClick={() => setCurrentView('addFile')}
        >
          Add a file
        </button>
        <button
          style={styles.buttonDisabled}
          disabled
          title="This feature is under construction."
        >
          Add a folder
        </button>
      </div>
      <button
        style={{...styles.button, ...styles.backButton}}
        className="interactive-button"
        onClick={() => setCurrentView('landing')}>
        Back to Home
      </button>
    </div>
  );

  const renderAddFile = () => (
    <div style={styles.container}>
      <h1 style={styles.title}>Add a New Story</h1>
      <form onSubmit={handleStorySubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label htmlFor="storyTitle" style={styles.label}>Story Title</label>
          <input
            id="storyTitle"
            type="text"
            value={newStoryName}
            onChange={(e) => setNewStoryName(e.target.value)}
            style={styles.input}
            placeholder="e.g., A walk in the park"
          />
        </div>
        <div style={styles.formGroup}>
          <label htmlFor="storyText" style={styles.label}>Write your story</label>
          <textarea
            id="storyText"
            value={newStoryText}
            onChange={(e) => setNewStoryText(e.target.value)}
            style={styles.textarea}
            rows="6"
            placeholder="Once upon a time..."
          />
        </div>
        <div style={styles.formGroup}>
          <button type="submit" style={styles.button} className="interactive-button">Save Story</button>
          <button
            type="button"
            style={{...styles.buttonDisabled, marginLeft: '10px'}}
            disabled
            title="This feature is under construction."
          >
            Speak
          </button>
        </div>
      </form>
      <button
        style={{...styles.button, ...styles.backButton}}
        className="interactive-button"
        onClick={() => setCurrentView('dashboard')}>
        Back to Dashboard
      </button>
    </div>
  );

  const renderEditFile = () => (
    <div style={styles.container}>
      <h1 style={styles.title}>Your Stories</h1>
      {stories.length === 0 ? (
        <p>You haven't added any stories yet. Click "Add a file" to get started.</p>
      ) : (
        <div style={styles.storyList}>
          {stories.map(story => (
            <div key={story.id} style={styles.storyCard}>
              <div style={styles.storyContent}>
                <h3 style={styles.storyTitle}>{story.name}</h3>
                <p style={styles.storyText}>{story.story}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      <button
        style={{...styles.button, ...styles.backButton}}
        className="interactive-button"
        onClick={() => setCurrentView('dashboard')}>
        Back to Dashboard
      </button>
    </div>
  );

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard': return renderDashboard();
      case 'addFile': return renderAddFile();
      case 'editFile': return renderEditFile();
      case 'landing': default: return renderLandingPage();
    }
  };

  return (
    <div style={styles.app}>
      <GlobalStyles />
      {renderCurrentView()}
    </div>
  );
}

const styles = {
  app: {
    backgroundImage: `url(${BackgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    fontFamily: "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    color: '#333',
    padding: '20px',
  },
  container: {
    boxSizing: 'border-box',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    padding: '40px 50px',
    borderRadius: '15px',
    border: '1px solid rgba(255, 255, 255, 0.18)',
    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
    textAlign: 'center',
    width: '90%',
    maxWidth: '1600px',
    margin: 'auto',
  },
  title: {
    fontSize: '2.5rem',
    color: '#1a73e8',
    marginBottom: '10px',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#5f6368',
    marginBottom: '40px',
  },
  button: {
    backgroundColor: '#1a73e8',
    color: 'white',
    border: 'none',
    padding: '16px 32px',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    margin: '10px 0',
    width: '80%',
    maxWidth: '450px',
    transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
  },
  buttonDisabled: {
    backgroundColor: '#e0e0e0',
    color: '#9e9e9e',
    border: 'none',
    padding: '16px 32px',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'not-allowed',
    margin: '10px 0',
    width: '80%',
    maxWidth: '350px',
  },
  buttonGroup: {
    margin: '20px 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
  },
  backButton: {
    backgroundColor: '#6c757d',
    marginTop: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    textAlign: 'left',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#3c4043',
    fontSize: '1rem',
  },
  input: {
    boxSizing: 'border-box',
    width: '100%',
    padding: '12px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  textarea: {
    boxSizing: 'border-box',
    width: '100%',
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    resize: 'vertical',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  storyList: {
    marginTop: '20px',
    textAlign: 'left',
  },
  storyCard: {
    backgroundColor: 'rgba(248, 249, 250, 0.85)',
    border: '1px solid rgba(233, 236, 239, 0.5)',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '15px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  storyContent: {
    flex: 1,
  },
  storyTitle: {
    margin: '0 0 8px 0',
    color: '#1a73e8',
    fontSize: '1.4rem',
  },
  storyText: {
    margin: 0,
    color: '#5f6368',
    lineHeight: '1.5',
  },
};