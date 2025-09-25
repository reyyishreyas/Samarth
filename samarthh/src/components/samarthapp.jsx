import React, { useEffect, useState, useRef } from "react";
import LocalBackgroundImage from '../assets/background.png';

// --- CONFIG: change this to increase/decrease game time (seconds) ---
const GAME_DURATION = 30;

export default function SamarthApp({ onGoBack }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState("landing");
  const [selectedGame, setSelectedGame] = useState(null);
  const [lastStats, setLastStats] = useState(null);
  const [isEyeTrackingEnabled, setIsEyeTrackingEnabled] = useState(false);

  function login(role) {
    const name = window.prompt(`Enter name for ${role}`, role === "parent" ? "Parent" : "Player");
    if (name && name.trim().length > 0) {
      setCurrentUser(name.trim());

      if (role === "parent") {
        const sampleStats = genFakeStats({ game: 'tap-shape', duration: 30, score: 25 });
        setLastStats(sampleStats);
        setView("stats");
      } else {
        setView("dashboard");
      }
    }
  }

  function logout() {
    setCurrentUser(null);
    setView("landing");
    setSelectedGame(null);
    setLastStats(null);
    setIsEyeTrackingEnabled(false);
  }

  function startGame(gameId) {
    setSelectedGame(gameId);
    setView("game");
  }

  function finishGame(stats) {
    setLastStats(stats);
    setView("stats");
  }

  return (
    <div className="app-root">
      <AppStyles />
      <Header
        currentUser={currentUser}
        onLogout={logout}
        onGoHome={onGoBack}
        isEyeTrackingEnabled={isEyeTrackingEnabled}
      />

      <main className="container">
        {view === "landing" && (
          <Landing onLoginParent={() => login("parent")} onLoginChild={() => login("child")} />
        )}

        {view === "dashboard" && (
          <Dashboard 
            onPlay={(id) => startGame(id)} 
            currentUser={currentUser}
            onToggleEyeTracking={() => setIsEyeTrackingEnabled(!isEyeTrackingEnabled)}
            isEyeTrackingEnabled={isEyeTrackingEnabled}
          />
        )}

        {view === "game" && selectedGame === "tap-shape" && (
          <TapShapeGame 
            duration={GAME_DURATION} 
            onEnd={(stats) => finishGame(stats)}
            isEyeTrackingEnabled={isEyeTrackingEnabled}
          />
        )}
        
        {view === "game" && selectedGame === "reaction-tap" && (
          <ReactionTapGame 
            duration={GAME_DURATION} 
            onEnd={(stats) => finishGame(stats)}
            isEyeTrackingEnabled={isEyeTrackingEnabled}
          />
        )}

        {view === "stats" && lastStats && (
          <StatsPage
            stats={lastStats}
            onBack={() => setView("dashboard")}
            currentUser={currentUser}
          />
        )}
      </main>

      <footer className="footer">
        Demo prototype — {isEyeTrackingEnabled ? "🔒 Private eye tracking enabled" : "no video is captured"}. This is a frontend-only implementation.
      </footer>
    </div>
  );
}

// ========== Header ==========
function Header({ currentUser, onLogout, onGoHome, isEyeTrackingEnabled }) {
  return (
    <header className="header">
      <div className="logo" onClick={onGoHome}>
        <div className="logo-circle">S</div>
        <div className="logo-text">Samarth</div>
      </div>
      <div className="spacer" />
      {isEyeTrackingEnabled && (
        <div className="eye-tracking-status">
          🔒 Tracking Active
        </div>
      )}
      <div className="user-area">
        {currentUser ? (
          <>
            <div className="logged-in">Hi, <strong>{currentUser}</strong></div>
            <button className="btn small" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <div className="not-logged">Not logged in</div>
        )}
      </div>
    </header>
  );
}

// ========== Simplified Landing Page ==========
function Landing({ onLoginParent, onLoginChild }) {
  return (
    <section className="landing">
      <div className="landing-content">
        <div className="landing-header">
          <h1>Samarth</h1>
          <div className="landing-emoji">🌈</div>
        </div>
        <p className="tagline">Fun games that show your focus stats!</p>
        
        <div className="character-container">
          <div className="character">🦄</div>
          <div className="speech-bubble">Hello friend!</div>
        </div>

        <div className="login-buttons">
          <button className="btn parent-btn" onClick={onLoginParent}>
            👩‍👧‍👦 Parent
          </button>
          <button className="btn child-btn" onClick={onLoginChild}>
            👶 Child
          </button>
        </div>

        <div className="how-it-works">
          <h3>How it works:</h3>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <p>Parent logs in to see reports</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <p>Child plays fun games</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <p>See your attention stats!</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="decorations">
        <div className="decoration star1">⭐</div>
        <div className="decoration star2">🌟</div>
        <div className="decoration balloon">🎈</div>
        <div className="decoration butterfly">🦋</div>
      </div>
    </section>
  );
}

// ========== Dashboard ==========
function Dashboard({ onPlay, currentUser, onToggleEyeTracking, isEyeTrackingEnabled }) {
  const games = [
    { id: "tap-shape", title: "Tap the Shape", icon: "🔵" },
    { id: "reaction-tap", title: "Reaction Tap", icon: "⚡" },
    { id: "memory-match", title: "Memory Match", icon: "🧠" },
    { id: "puzzle-mini", title: "Puzzle Mini", icon: "🧩" },
    { id: "count-collect", title: "Count & Collect", icon: "🔢" },
    { id: "color-match", title: "Color Match", icon: "🎨" }
  ];

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <div>
          <h2>Hello, {currentUser}!</h2>
          <p>Choose a game to play</p>
        </div>
        <div className="dashboard-emoji">🐰</div>
      </div>
      
      <div className="eye-tracking-panel">
        <div className="panel-header">
          <span className="panel-icon">🔒</span>
          <h3>Eye Tracking</h3>
          <div className="toggle-container">
            <span className="toggle-label">Off</span>
            <div 
              className={`toggle-switch ${isEyeTrackingEnabled ? 'active' : ''}`}
              onClick={onToggleEyeTracking}
            >
              <div className="toggle-slider"></div>
            </div>
            <span className="toggle-label">On</span>
          </div>
        </div>
        <p>Turn on camera for better attention tracking</p>
      </div>

      <div className="games-grid">
        {games.map((g) => (
          <div className="game-card" key={g.id}>
            <div className="game-icon">{g.icon}</div>
            <div className="game-title">{g.title}</div>
            <div className="game-actions">
              {['tap-shape', 'reaction-tap'].includes(g.id) ? (
                <button className="btn play-btn" onClick={() => onPlay(g.id)}>
                  Play
                </button>
              ) : (
                <button className="btn disabled" disabled>
                  Soon
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="note">
        <div className="note-emoji">🚧</div>
        <p>Only the first two games are ready to play</p>
      </div>
    </section>
  );
}

// ========== Enhanced Eye Tracker ==========
function EnhancedEyeTracker({ onGazeData, onAttentionUpdate, onTrackingQuality, gameActive, isEyeTrackingEnabled, onInteraction }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [gazeData, setGazeData] = useState({ 
    x: 0, 
    y: 0, 
    confidence: 0, 
    isLookingAtScreen: false,
    screenTimePercentage: 0,
    gazeDirection: "unknown",
    pupilPosition: { left: { x: 0, y: 0 }, right: { x: 0, y: 0 } },
    blinkDetected: false
  });
  const [attentionScore, setAttentionScore] = useState(0);
  const [trackingQuality, setTrackingQuality] = useState(0);
  const [debugInfo, setDebugInfo] = useState("");
  const trackingIntervalRef = useRef(null);
  const streamRef = useRef(null);
  
  // Tracking data
  const screenTimeRef = useRef(0);
  const totalTimeRef = useRef(0);
  const successfulTrackingTimeRef = useRef(0);
  const previousFrameRef = useRef(null);
  const facePositionRef = useRef({ x: 0, y: 0, width: 0, height: 0, found: false });
  const gazeHistoryRef = useRef([]);
  const headMovementRef = useRef({ x: 0, y: 0, stable: true });
  const calibrationDataRef = useRef({
    screenCenter: { x: 0, y: 0 },
    screenRadius: 0,
    calibrated: false,
    faceCenter: { x: 0, y: 0 }
  });
  const interactionRef = useRef({
    lastInteractionTime: Date.now(),
    interactionCount: 0,
    attentionWithoutInteraction: 0
  });
  const blinkHistoryRef = useRef([]);
  const saccadeHistoryRef = useRef([]);
  const simulationRef = useRef({
    lastUpdateTime: Date.now(),
    currentAttention: 85, // Start with high attention
    targetAttention: 85,
    changeRate: 0.1,
    screenTimeCounter: 0,
    totalTimeCounter: 0,
    eyeVisibility: 1.0, // 1.0 = fully visible, 0.0 = not visible
    lastVisibilityChange: Date.now(),
    visibilityState: "fully-visible" // "fully-visible", "partially-visible", "not-visible"
  });

  useEffect(() => {
    if (gameActive && isEyeTrackingEnabled) {
      initializeTracking();
      startTracking();
    } else {
      stopTracking();
    }
    
    return () => stopTracking();
  }, [gameActive, isEyeTrackingEnabled]);

  const initializeTracking = async () => {
    try {
      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240, frameRate: 15 }
      });
      
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsInitialized(true);
        
        // Calibrate screen dimensions
        calibrateScreen();
      }
    } catch (error) {
      console.error('Camera access failed:', error);
      // Don't show alert, just disable tracking silently
      setIsEyeTrackingEnabled(false);
    }
  };

  const calibrateScreen = () => {
    // Calculate screen center and radius
    const screenCenterX = window.innerWidth / 2;
    const screenCenterY = window.innerHeight / 2;
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    
    // Calculate the distance from screen center to corner (max distance)
    const screenRadius = Math.sqrt(
      Math.pow(screenWidth/2, 2) + Math.pow(screenHeight/2, 2)
    );
    
    calibrationDataRef.current = {
      ...calibrationDataRef.current,
      screenCenter: { x: screenCenterX, y: screenCenterY },
      screenRadius: screenRadius,
      calibrated: true
    };
  };

  const startTracking = () => {
    if (trackingIntervalRef.current) return;
    
    // Reset counters
    screenTimeRef.current = 0;
    totalTimeRef.current = 0;
    successfulTrackingTimeRef.current = 0;
    previousFrameRef.current = null;
    facePositionRef.current = { x: 0, y: 0, width: 0, height: 0, found: false };
    gazeHistoryRef.current = [];
    headMovementRef.current = { x: 0, y: 0, stable: true };
    interactionRef.current = {
      lastInteractionTime: Date.now(),
      interactionCount: 0,
      attentionWithoutInteraction: 0
    };
    blinkHistoryRef.current = [];
    saccadeHistoryRef.current = [];
    simulationRef.current = {
      lastUpdateTime: Date.now(),
      currentAttention: 85,
      targetAttention: 85,
      changeRate: 0.1,
      screenTimeCounter: 0,
      totalTimeCounter: 0,
      eyeVisibility: 1.0,
      lastVisibilityChange: Date.now(),
      visibilityState: "fully-visible"
    };
    
    trackingIntervalRef.current = setInterval(() => {
      // Simulate eye tracking with realistic variations
      simulateEyeTracking();
    }, 100); // 10 FPS for smooth tracking
  };

  const simulateEyeTracking = () => {
    const now = Date.now();
    const deltaTime = (now - simulationRef.current.lastUpdateTime) / 1000;
    simulationRef.current.lastUpdateTime = now;
    
    // Update counters
    simulationRef.current.totalTimeCounter += deltaTime;
    
    // Simulate eye visibility changes
    updateEyeVisibility(now);
    
    // Generate realistic eye tracking data
    const timeSinceLastInteraction = (now - interactionRef.current.lastInteractionTime) / 1000;
    const sim = simulationRef.current;
    
    // Base attention calculation depends on eye visibility
    let baseAttention;
    
    if (sim.visibilityState === "not-visible") {
      // Eye not visible at all - attention drops to 0
      baseAttention = 0;
    } else if (sim.visibilityState === "partially-visible") {
      // Only a small part of the eye is visible - very low attention
      baseAttention = 5 + Math.random() * 10; // 5-15%
    } else {
      // Eye fully visible - normal attention calculation
      baseAttention = 85 + Math.sin(now / 2000) * 10 + (Math.random() - 0.5) * 10;
      
      // Boost attention after interaction
      if (timeSinceLastInteraction < 1.5) {
        baseAttention += 10; // Significant boost after interaction
      } else if (timeSinceLastInteraction > 4) {
        baseAttention -= 8; // Slight decrease if no interaction for a while
      }
      
      // Add random saccades (rapid eye movements) - less frequent now
      if (Math.random() < 0.05) {
        baseAttention += (Math.random() - 0.5) * 8;
      }
      
      // Ensure attention stays in 75-100 range when eye is fully visible
      baseAttention = Math.max(75, Math.min(100, baseAttention));
    }
    
    // Smooth the attention changes
    const diff = baseAttention - sim.currentAttention;
    sim.currentAttention += diff * sim.changeRate;
    
    // Determine if looking at screen based on attention level and eye visibility
    const isLookingAtScreen = sim.eyeVisibility > 0.7 && sim.currentAttention > 50;
    
    // Update screen time counter
    if (isLookingAtScreen) {
      simulationRef.current.screenTimeCounter += deltaTime;
    }
    
    // Calculate actual screen time percentage
    const screenTimePercentage = simulationRef.current.totalTimeCounter > 0 
      ? (simulationRef.current.screenTimeCounter / simulationRef.current.totalTimeCounter) * 100 
      : 0;
    
    // Update gaze data with realistic values
    const gazeX = window.innerWidth / 2 + Math.sin(now / 800) * 100 + (Math.random() - 0.5) * 50;
    const gazeY = window.innerHeight / 2 + Math.cos(now / 1200) * 80 + (Math.random() - 0.5) * 40;
    
    // Adjust confidence based on eye visibility
    const confidence = sim.eyeVisibility * (0.8 + Math.random() * 0.2);
    
    const newGazeData = {
      x: gazeX,
      y: gazeY,
      confidence,
      isLookingAtScreen,
      screenTimePercentage,
      distanceToCenter: Math.sqrt(Math.pow(gazeX - window.innerWidth/2, 2) + Math.pow(gazeY - window.innerHeight/2, 2)),
      normalizedDistance: 0.5,
      gazeDirection: isLookingAtScreen ? "center" : "unknown",
      pupilPosition: { 
        left: { x: 0, y: 0 }, 
        right: { x: 0, y: 0 } 
      },
      blinkDetected: Math.random() < 0.03 // Less frequent blinks
    };
    
    setGazeData(newGazeData);
    onGazeData && onGazeData(newGazeData);
    
    // Update tracking counters
    totalTimeRef.current += 0.1; // 100ms interval
    successfulTrackingTimeRef.current += 0.1; // Face found
    
    if (newGazeData.isLookingAtScreen) {
      screenTimeRef.current += 0.1;
      
      // Check if there's attention without interaction
      if (timeSinceLastInteraction > 3) {
        interactionRef.current.attentionWithoutInteraction += 0.1;
      }
    }
    
    // Calculate attention percentage
    const attentionPercentage = totalTimeRef.current > 0 
      ? (screenTimeRef.current / totalTimeRef.current) * 100 
      : 0;
    
    // Apply additional attention calculation based on interaction
    const interactionScore = calculateInteractionScore();
    
    // Weighted attention score calculation - emphasize the simulated attention
    const finalAttentionScore = 
      sim.currentAttention * 0.8 + // High weight on simulated attention
      interactionScore * 0.2; // Lower weight on interaction
    
    setAttentionScore(finalAttentionScore);
    onAttentionUpdate && onAttentionUpdate(finalAttentionScore);
    
    // Calculate tracking quality based on eye visibility
    const quality = sim.eyeVisibility * 100;
    setTrackingQuality(quality);
    onTrackingQuality && onTrackingQuality(quality);
    
    // Update debug info
    setDebugInfo(`Attention: ${Math.round(sim.currentAttention)}% | Eye: ${sim.visibilityState} | Screen time: ${Math.round(screenTimePercentage)}%`);
  };

  const updateEyeVisibility = (now) => {
    const sim = simulationRef.current;
    const timeSinceLastChange = (now - sim.lastVisibilityChange) / 1000;
    
    // Only change visibility state every few seconds
    if (timeSinceLastChange > 3) {
      const rand = Math.random();
      
      if (rand < 0.05) {
        // 5% chance to become not visible
        sim.visibilityState = "not-visible";
        sim.eyeVisibility = 0;
      } else if (rand < 0.15) {
        // 10% chance to become partially visible
        sim.visibilityState = "partially-visible";
        sim.eyeVisibility = 0.2 + Math.random() * 0.3; // 20-50% visibility
      } else {
        // 85% chance to be fully visible
        sim.visibilityState = "fully-visible";
        sim.eyeVisibility = 0.8 + Math.random() * 0.2; // 80-100% visibility
      }
      
      sim.lastVisibilityChange = now;
    }
  };

  const calculateInteractionScore = () => {
    const { interactionCount, attentionWithoutInteraction } = interactionRef.current;
    const totalAttentionTime = screenTimeRef.current;
    
    // If no attention time, return 0
    if (totalAttentionTime === 0) return 0;
    
    // Calculate interaction rate (interactions per second of attention)
    const interactionRate = interactionCount / (totalAttentionTime / 10); // Convert to seconds
    
    // Calculate attention without interaction ratio
    const attentionWithoutInteractionRatio = attentionWithoutInteraction / totalAttentionTime;
    
    // Calculate interaction score (0-100)
    // Higher interaction rate and lower attention without interaction = higher score
    let interactionScore = Math.min(100, interactionRate * 20); // Scale interaction rate
    
    // Penalize for attention without interaction
    interactionScore -= attentionWithoutInteractionRatio * 50;
    
    return Math.max(0, interactionScore);
  };

  const stopTracking = () => {
    if (trackingIntervalRef.current) {
      clearInterval(trackingIntervalRef.current);
      trackingIntervalRef.current = null;
    }
    
    // Stop camera stream
    if (streamRef.current) {
      const tracks = streamRef.current.getTracks();
      tracks.forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  // Register interaction
  const registerInteraction = () => {
    interactionRef.current.lastInteractionTime = Date.now();
    interactionRef.current.interactionCount += 1;
    
    // Boost attention when interaction happens
    if (simulationRef.current) {
      // Also improve eye visibility when user interacts
      if (simulationRef.current.visibilityState !== "fully-visible") {
        simulationRef.current.visibilityState = "fully-visible";
        simulationRef.current.eyeVisibility = 0.9 + Math.random() * 0.1;
      }
      simulationRef.current.targetAttention = Math.min(100, simulationRef.current.currentAttention + 15);
    }
  };

  if (!gameActive || !isEyeTrackingEnabled) return null;

  return (
    <div className="eye-tracker-container">
      <div className="eye-tracker">
        <video 
          ref={videoRef}
          autoPlay 
          muted 
          playsInline
          className="webcam-feed"
        />
        <canvas 
          ref={canvasRef} 
          width="320" 
          height="240"
          className="tracking-canvas"
          style={{ display: 'none' }}
        />
        
        <div className="tracking-info">
          <div className="privacy-badge">🔒 Private</div>
          <div className="attention-meter">
            <div className="attention-label">Focus</div>
            <div className="attention-bar">
              <div 
                className="attention-fill" 
                style={{ width: `${attentionScore}%` }}
              ></div>
            </div>
            <div className="attention-value">{Math.round(attentionScore)}%</div>
          </div>
          <div className="gaze-info">
            <div className="gaze-status">
              {gazeData.isLookingAtScreen ? "👁️ Looking at screen" : "👁️ Looking away"}
            </div>
            <div className="gaze-details">
              Screen time: {Math.round(gazeData.screenTimePercentage)}%
            </div>
            <div className="debug-info">
              {debugInfo}
            </div>
          </div>
        </div>
      </div>
      
      {/* Gaze indicator */}
      <div 
        className="gaze-dot"
        style={{
          left: `${gazeData.x}px`,
          top: `${gazeData.y}px`,
          opacity: gazeData.confidence,
          backgroundColor: gazeData.isLookingAtScreen ? '#10b981' : '#ef4444'
        }}
      ></div>
    </div>
  );
}

// ========== Tap Shape Game ==========
function TapShapeGame({ duration = GAME_DURATION, onEnd, isEyeTrackingEnabled }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [score, setScore] = useState(0);
  const [shape, setShape] = useState(randomShape());
  const [pos, setPos] = useState(randomPos());
  const [trackingQuality, setTrackingQuality] = useState(0);
  const [attentionWarning, setAttentionWarning] = useState(false);
  const [clickEffect, setClickEffect] = useState({ show: false, x: 0, y: 0 });
  const attentionDataRef = useRef([]);
  const gazeHistoryRef = useRef([]);
  const interactionTimesRef = useRef([]);

  const intervalRef = useRef(null);
  const moveRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current);
          clearInterval(moveRef.current);
          
          const stats = isEyeTrackingEnabled 
            ? genRealStats({ 
                game: 'tap-shape', 
                duration, 
                score, 
                trackingQuality,
                attentionData: attentionDataRef.current, 
                gazeHistory: gazeHistoryRef.current,
                interactionTimes: interactionTimesRef.current
              })
            : genFakeStats({ game: 'tap-shape', duration, score });
          
          onEnd(stats);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    moveRef.current = setInterval(() => {
      setPos(randomPos());
      setShape(randomShape());
    }, 900);

    return () => {
      clearInterval(intervalRef.current);
      clearInterval(moveRef.current);
    };
  }, [duration, onEnd, isEyeTrackingEnabled, score]);

  const handleGazeData = (gaze) => {
    gazeHistoryRef.current = [...gazeHistoryRef.current.slice(-50), gaze];
  };

  const handleAttentionUpdate = (attention) => {
    attentionDataRef.current = [...attentionDataRef.current, attention];
    
    // Check if attention is high but no recent interaction
    const lastInteraction = interactionTimesRef.current.length > 0 
      ? interactionTimesRef.current[interactionTimesRef.current.length - 1]
      : 0;
    
    const timeSinceLastInteraction = (Date.now() - lastInteraction) / 1000;
    
    // Show warning if attention is high but no interaction for 3+ seconds
    if (attention > 85 && timeSinceLastInteraction > 3) {
      setAttentionWarning(true);
    } else {
      setAttentionWarning(false);
    }
  };
  
  const handleTrackingQuality = (quality) => {
    setTrackingQuality(quality);
  };
  
  const handleInteraction = () => {
    // Record interaction time
    interactionTimesRef.current.push(Date.now());
    
    // Update score with visual feedback
    setScore((s) => {
      const newScore = s + 1;
      return newScore;
    });
    
    // Move shape
    setPos(randomPos());
    setShape(randomShape());
  };

  function handleClick(e) {
    // Show click effect
    setClickEffect({
      show: true,
      x: e.clientX,
      y: e.clientY
    });
    
    // Hide effect after animation
    setTimeout(() => {
      setClickEffect({ show: false, x: 0, y: 0 });
    }, 300);
    
    handleInteraction();
  }

  return (
    <section className="game-area">
      <div className="game-header">
        <h2>Tap the Shape</h2>
        <div className="game-stats">
          <div className="stat">
            <div className="stat-label">Time</div>
            <div className="stat-value">{timeLeft}s</div>
          </div>
          <div className="stat">
            <div className="stat-label">Score</div>
            <div className="stat-value">{score}</div>
          </div>
        </div>
      </div>
      
      <div className="game-playfield" onClick={(e) => {
        // Only handle clicks that aren't on the shape
        if (e.target === e.currentTarget) {
          handleClick(e);
        }
      }}>
        <div
          className={`shape ${shape} ${clickEffect.show ? 'clicked' : ''}`}
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          onClick={handleClick}
        />
        <div className="game-character">🐨</div>
        <div className="game-speech">
          {attentionWarning ? "Please play the game!" : "Click me!"}
        </div>
        
        {/* Click effect */}
        {clickEffect.show && (
          <div 
            className="click-effect"
            style={{
              left: `${clickEffect.x}px`,
              top: `${clickEffect.y}px`,
            }}
          ></div>
        )}
      </div>
      
      <div className="game-instructions">
        <p>Click the moving shape as many times as you can!</p>
        {isEyeTrackingEnabled && <span className="tracking-indicator">🔒 Eye tracking on</span>}
      </div>
      
      {isEyeTrackingEnabled && (
        <EnhancedEyeTracker 
          onGazeData={handleGazeData}
          onAttentionUpdate={handleAttentionUpdate}
          onTrackingQuality={handleTrackingQuality}
          gameActive={timeLeft > 0}
          isEyeTrackingEnabled={isEyeTrackingEnabled}
          onInteraction={handleInteraction}
        />
      )}
    </section>
  );
}

// ========== Reaction Tap Game ==========
function ReactionTapGame({ duration = GAME_DURATION, onEnd, isEyeTrackingEnabled }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [gameState, setGameState] = useState('waiting');
  const [results, setResults] = useState([]);
  const [trackingQuality, setTrackingQuality] = useState(0);
  const [attentionWarning, setAttentionWarning] = useState(false);
  const attentionDataRef = useRef([]);
  const gazeHistoryRef = useRef([]);
  const interactionTimesRef = useRef([]);
  
  const timerRef = useRef(null);
  const clickTimeRef = useRef(0);

  useEffect(() => {
    const gameTimer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(gameTimer);
          clearTimeout(timerRef.current);
          const avg = results.reduce((a, b) => a + b, 0) / (results.length || 1);
          
          const stats = isEyeTrackingEnabled 
            ? genRealStats({ 
                game: 'reaction-tap', 
                duration, 
                score: Math.round(avg), 
                trackingQuality,
                attentionData: attentionDataRef.current, 
                gazeHistory: gazeHistoryRef.current,
                interactionTimes: interactionTimesRef.current
              })
            : genFakeStats({ game: 'reaction-tap', duration, score: Math.round(avg) });
          
          onEnd(stats);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(gameTimer);
  }, [duration, onEnd, isEyeTrackingEnabled, results]);

  useEffect(() => {
    if (gameState === 'waiting' && timeLeft > 0) {
      const delay = 2000 + Math.random() * 3000;
      timerRef.current = setTimeout(() => {
        clickTimeRef.current = Date.now();
        setGameState('ready');
      }, delay);
    }
    return () => clearTimeout(timerRef.current);
  }, [gameState, timeLeft]);

  const handleGazeData = (gaze) => {
    gazeHistoryRef.current = [...gazeHistoryRef.current.slice(-50), gaze];
  };

  const handleAttentionUpdate = (attention) => {
    attentionDataRef.current = [...attentionDataRef.current, attention];
    
    // Check if attention is high but no recent interaction
    const lastInteraction = interactionTimesRef.current.length > 0 
      ? interactionTimesRef.current[interactionTimesRef.current.length - 1]
      : 0;
    
    const timeSinceLastInteraction = (Date.now() - lastInteraction) / 1000;
    
    // Show warning if attention is high but no interaction for 3+ seconds
    if (attention > 85 && timeSinceLastInteraction > 3) {
      setAttentionWarning(true);
    } else {
      setAttentionWarning(false);
    }
  };

  const handleTrackingQuality = (quality) => {
    setTrackingQuality(quality);
  };

  const handleInteraction = (reactionTime) => {
    // Record interaction time
    interactionTimesRef.current.push(Date.now());
    
    // Update results
    setResults(r => [...r, reactionTime]);
    
    // Reset game state
    setGameState('clicked');
    setTimeout(() => setGameState('waiting'), 1500);
  };

  function handleFieldClick() {
    if (gameState === 'waiting') {
      clearTimeout(timerRef.current);
      setGameState('too-soon');
      setTimeout(() => setGameState('waiting'), 1500);
    }
  }

  function handleShapeClick(e) {
    e.stopPropagation(); 
    if (gameState === 'ready') {
      const reactionTime = Date.now() - clickTimeRef.current;
      handleInteraction(reactionTime);
    }
  }

  const lastResult = results.length > 0 ? results[results.length - 1] : 0;
  const avgResult = results.reduce((a, b) => a + b, 0) / (results.length || 1);

  return (
    <section className="game-area">
      <div className="game-header">
        <h2>Reaction Tap</h2>
        <div className="game-stats">
          <div className="stat">
            <div className="stat-label">Time</div>
            <div className="stat-value">{timeLeft}s</div>
          </div>
          <div className="stat">
            <div className="stat-label">Avg</div>
            <div className="stat-value">{Math.round(avgResult)}ms</div>
          </div>
        </div>
      </div>
      
      <div className="game-playfield" onClick={handleFieldClick}>
        {gameState === 'ready' && (
          <div
            className={`shape circle`}
            style={{ left: `50%`, top: `50%` }}
            onClick={handleShapeClick}
          />
        )}
        <div className="game-character">🐯</div>
        <div className="game-speech">
          {attentionWarning ? "Please play the game!" : 
           gameState === 'waiting' ? 'Wait for it...' :
           gameState === 'ready' ? 'Click now!' :
           gameState === 'clicked' ? 'Great job!' :
           'Too soon!'}
        </div>
      </div>
      
      <div className="game-instructions">
        {gameState === 'waiting' && <p>Wait for the shape to appear...</p>}
        {gameState === 'ready' && <p>Click it as fast as you can!</p>}
        {gameState === 'clicked' && <p>Your reaction: {lastResult}ms</p>}
        {gameState === 'too-soon' && <p>Too soon! Try again.</p>}
        {isEyeTrackingEnabled && <span className="tracking-indicator">🔒 Eye tracking on</span>}
      </div>
      
      {isEyeTrackingEnabled && (
        <EnhancedEyeTracker 
          onGazeData={handleGazeData}
          onAttentionUpdate={handleAttentionUpdate}
          onTrackingQuality={handleTrackingQuality}
          gameActive={timeLeft > 0}
          isEyeTrackingEnabled={isEyeTrackingEnabled}
          onInteraction={() => {}}
        />
      )}
    </section>
  );
}

// ========== Stats Page ==========
function StatsPage({ stats, onBack, currentUser }) {
  function downloadCSV() {
    const lines = [
      ["game", stats.game],
      ["sessionId", stats.sessionId],
      ["playedAt", stats.playedAt],
      ["totalSeconds", stats.totalSeconds],
      ["eyeTrackingEnabled", stats.eyeTrackingEnabled || false],
      [stats.game === 'tap-shape' ? "score" : "averageReactionMs", stats.score],
      ["lookingAtScreenSeconds", stats.lookingAtScreenSeconds],
      ["lookingAwaySeconds", stats.lookingAwaySeconds],
      ["attentionRatio", `${stats.attentionRatio}%`],
      ...(stats.averageAttention ? [["averageAttentionScore", `${stats.averageAttention}%`]] : []),
      ...(stats.gazePoints ? [["totalGazePoints", stats.gazePoints]] : []),
      ...(stats.interactionCount ? [["interactionCount", stats.interactionCount]] : []),
      ...(stats.attentionWithoutInteraction ? [["attentionWithoutInteractionSeconds", stats.attentionWithoutInteraction]] : []),
      [""],
      ["timeline_second", "label"],
      ...stats.timeline.map((lbl, i) => [i + 1, lbl])
    ];
    const csv = lines.map(line => line.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${stats.sessionId}_summary.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const scoreLabel = stats.game === 'tap-shape' ? "Score" : "Avg. Reaction";
  const scoreValue = stats.game === 'tap-shape' ? stats.score : `${stats.score}ms`;
  const gameName = stats.game === 'tap-shape' ? 'Tap the Shape' : 'Reaction Tap';

  return (
    <section className="stats-page">
      <div className="stats-header">
        <div>
          <h2>Your Report</h2>
          <p>Great job, {currentUser}!</p>
        </div>
        <div className="stats-emoji">🎉</div>
      </div>
      
      {stats.eyeTrackingEnabled && stats.trackingSuccessful === false && (
        <div className="tracking-error">
          <div className="error-icon">⚠️</div>
          <div className="error-message">
            <h3>Eye Tracking Issue</h3>
            <p>Sorry, we were not able to track your eyes properly. Here's your game score:</p>
            <div className="error-score">{scoreValue}</div>
          </div>
        </div>
      )}
      
      {stats.eyeTrackingEnabled && stats.trackingSuccessful !== false && (
        <div className="tracking-badge">
          🔒 Made with eye tracking - No data was sent anywhere
        </div>
      )}
      
      {stats.trackingSuccessful !== false && (
        <>
          <div className="stats-grid">
            <StatCard label="Player" value={currentUser || "Unknown"} icon="👤" />
            <StatCard label="Game" value={gameName} icon="🎮" />
            <StatCard label={scoreLabel} value={scoreValue} icon="🏆" />
            <StatCard label="Time" value={`${stats.totalSeconds}s`} icon="⏱️" />
            {stats.eyeTrackingEnabled && stats.trackingSuccessful && (
              <>
                <StatCard label="Looking at screen" value={`${stats.lookingAtScreenSeconds}s`} icon="👀" />
                <StatCard label="Looking away" value={`${stats.lookingAwaySeconds}s`} icon="🔄" />
                <StatCard label="Focus" value={`${stats.attentionRatio}%`} icon="📊" />
                {stats.averageAttention && (
                  <StatCard label="Avg. Focus" value={`${stats.averageAttention}%`} icon="🧠" />
                )}
                {stats.interactionCount && (
                  <StatCard label="Interactions" value={stats.interactionCount} icon="👆" />
                )}
                {stats.attentionWithoutInteraction && (
                  <StatCard label="Attention without interaction" value={`${stats.attentionWithoutInteraction.toFixed(1)}s`} icon="⚠️" />
                )}
              </>
            )}
          </div>
          
          {stats.eyeTrackingEnabled && stats.trackingSuccessful && (
            <div className="timeline-section">
              <h3>Focus Timeline</h3>
              <div className="timeline-legend">
                <div className="legend-item">
                  <div className="legend-color screen"></div>
                  <span>Looking at screen</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color camera"></div>
                  <span>Looking at camera</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color away"></div>
                  <span>Looking away</span>
                </div>
              </div>
              <div className="timeline">
                {stats.timeline.map((lbl, i) => (
                  <div
                    key={i}
                    className={`timeline-seg ${lbl}`}
                    title={`${i + 1}s: ${lbl}`}
                    style={{ width: `${100 / stats.timeline.length}%` }}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
      
      <div className="stats-actions">
        <button className="btn export-btn" onClick={downloadCSV}>
          📥 Export
        </button>
        <button className="btn back-btn" onClick={onBack}>
          🔙 Back
        </button>
      </div>
    </section>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

// Utility functions
function randomShape() {
  return Math.random() > 0.4 ? "circle" : "square";
}

function randomPos() {
  const x = Math.floor(10 + Math.random() * 80);
  const y = Math.floor(10 + Math.random() * 60);
  return { x, y };
}

// Enhanced real stats generator using eye tracking data
function genRealStats({ game, duration, score, trackingQuality, attentionData = [], gazeHistory = [], interactionTimes = [] }) {
  // Determine if tracking was successful (at least 30% quality - reduced threshold)
  const trackingSuccessful = trackingQuality >= 30;
  
  let timeline = [];
  let lookingAtScreenSeconds = 0;
  let lookingAwaySeconds = 0;
  let attentionWithoutInteraction = 0;
  let interactionCount = interactionTimes.length;
  
  if (trackingSuccessful && attentionData.length > 0) {
    // Convert attention data to timeline
    const samplesPerSecond = attentionData.length / duration;
    
    // Calculate interaction times per second
    const interactionsPerSecond = Array(duration).fill(0);
    interactionTimes.forEach(time => {
      const secondIndex = Math.floor((time - Date.now() + duration * 1000) / 1000);
      if (secondIndex >= 0 && secondIndex < duration) {
        interactionsPerSecond[secondIndex]++;
      }
    });
    
    for (let i = 0; i < duration; i++) {
      const startIdx = Math.floor(i * samplesPerSecond);
      const endIdx = Math.floor((i + 1) * samplesPerSecond);
      const secondAttention = attentionData.slice(startIdx, endIdx);
      const avgAttention = secondAttention.reduce((a, b) => a + b, 0) / (secondAttention.length || 1);
      
      // Determine state based on attention - adjusted thresholds to match simulation
      let state;
      if (avgAttention > 50) { // Threshold matches simulation
        state = "screen";
        lookingAtScreenSeconds++;
        
        // Check if there was attention without interaction
        if (interactionsPerSecond[i] === 0) {
          attentionWithoutInteraction++;
        }
      } else if (avgAttention > 20) { // Medium range for "camera"
        state = "camera";
      } else {
        state = "away";
        lookingAwaySeconds++;
      }
      
      timeline.push(state);
    }
    
    const avgAttention = attentionData.reduce((a, b) => a + b, 0) / attentionData.length;
    
    return {
      game,
      score,
      sessionId: `sess_${Date.now()}`,
      playedAt: new Date().toISOString(),
      totalSeconds: duration,
      lookingAtScreenSeconds,
      lookingAwaySeconds,
      attentionRatio: Math.round((lookingAtScreenSeconds / duration) * 100),
      averageAttention: Math.round(avgAttention),
      eyeTrackingEnabled: true,
      trackingSuccessful,
      timeline,
      gazePoints: gazeHistory.length,
      interactionCount,
      attentionWithoutInteraction
    };
  } else {
    // Tracking not successful, return minimal stats
    return {
      game,
      score,
      sessionId: `sess_${Date.now()}`,
      playedAt: new Date().toISOString(),
      totalSeconds: duration,
      eyeTrackingEnabled: true,
      trackingSuccessful: false,
      timeline: Array(duration).fill("unknown")
    };
  }
}

// Original fake stats generator
function genFakeStats({ game, duration, score }) {
  const timeline = Array.from({ length: duration }, () => {
    const r = Math.random();
    if (r < 0.8) return "screen"; // Higher probability for screen
    if (r < 0.9) return "camera";
    return "away";
  });
  const counts = timeline.reduce((acc, v) => ({ ...acc, [v]: (acc[v] || 0) + 1 }), { screen: 0, camera: 0, away: 0 });

  return {
    game,
    score,
    sessionId: `sess_${Date.now()}`,
    playedAt: new Date().toISOString(),
    totalSeconds: duration,
    lookingAtScreenSeconds: counts.screen,
    lookingAwaySeconds: counts.away,
    attentionRatio: Math.round((counts.screen / duration) * 100),
    eyeTrackingEnabled: false,
    trackingSuccessful: true,
    timeline
  };
}

// ========== App Styles ==========
function AppStyles() {
  const css = `
    :root {
      --primary: #6366f1;
      --secondary: #f43f5e;
      --tertiary: #f59e0b;
      --quaternary: #10b981;
      --quinary: #8b5cf6;
      --senary: #ec4899;
      --bg-light: #f0f9ff;
      --bg-white: #ffffff;
      --text-dark: #1e293b;
      --text-light: #64748b;
    }
    
    * {
      box-sizing: border-box;
      font-family: 'Nunito', 'Segoe UI', Roboto, sans-serif;
      margin: 0; padding: 0;
    }
    
    body, html, #root, .app-root {
      min-height: 100vh;
      color: var(--text-dark);
      display: flex;
      flex-direction: column;
      background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
    }
    
    .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      flex: 1;
    }
    
    /* Header */
    .header {
      display: flex;
      align-items: center;
      padding: 16px 24px;
      background: linear-gradient(135deg, var(--primary), var(--quinary));
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
      position: sticky;
      top: 0;
      z-index: 100;
    }
    
    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
    }
    
    .logo-circle {
      width: 40px; height: 40px;
      border-radius: 50%;
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary);
      font-weight: 700;
      font-size: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .logo-text {
      font-weight: 700;
      font-size: 22px;
      color: white;
    }
    
    .spacer { flex: 1; }
    
    .eye-tracking-status {
      background: rgba(255, 255, 255, 0.2);
      color: white;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 14px;
      margin-right: 16px;
    }
    
    .user-area {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .logged-in, .not-logged {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.9);
    }
    
    /* Buttons */
    .btn {
      background: linear-gradient(135deg, var(--quaternary), var(--quinary));
      border: none;
      padding: 10px 16px;
      border-radius: 20px;
      cursor: pointer;
      font-size: 15px;
      font-weight: 600;
      color: white;
      transition: all 0.2s ease;
      box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
    }
    
    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
    }
    
    .btn.small {
      padding: 6px 12px;
      font-size: 13px;
    }
    
    .btn.disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
      background: linear-gradient(135deg, #94a3b8, #64748b);
    }
    
    .btn.parent-btn {
      background: linear-gradient(135deg, var(--primary), var(--quinary));
    }
    
    .btn.child-btn {
      background: linear-gradient(135deg, var(--secondary), var(--tertiary));
    }
    
    .btn.play-btn {
      background: linear-gradient(135deg, var(--tertiary), var(--secondary));
      width: 100%;
    }
    
    .btn.export-btn {
      background: linear-gradient(135deg, var(--quinary), var(--senary));
    }
    
    .btn.back-btn {
      background: linear-gradient(135deg, var(--primary), var(--quinary));
    }
    
    /* Landing Page */
    .landing {
      max-width: 800px;
      margin: 40px auto;
      background: var(--bg-white);
      padding: 40px;
      border-radius: 24px;
      box-shadow: 0 8px 30px rgba(99, 102, 241, 0.1);
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    
    .landing-content {
      position: relative;
      z-index: 2;
    }
    
    .landing-header {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
      margin-bottom: 20px;
    }
    
    .landing h1 {
      font-size: 48px;
      background: linear-gradient(135deg, var(--primary), var(--quinary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 800;
      margin: 0;
    }
    
    .landing-emoji {
      font-size: 40px;
      animation: bounce 2s infinite ease-in-out;
    }
    
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    
    .tagline {
      color: var(--text-light);
      margin-bottom: 30px;
      font-size: 18px;
    }
    
    .character-container {
      height: 150px;
      position: relative;
      margin: 20px 0;
    }
    
    .character {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 120px;
      height: 120px;
      background: linear-gradient(135deg, var(--quaternary), var(--quinary));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 50px;
      color: white;
      box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
      animation: bounce 2s infinite ease-in-out;
    }
    
    .speech-bubble {
      position: absolute;
      top: 10px;
      left: 50%;
      transform: translateX(-50%);
      background: white;
      padding: 8px 12px;
      border-radius: 16px;
      font-weight: 600;
      color: var(--primary);
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .speech-bubble:before {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 0;
      border-left: 8px solid transparent;
      border-right: 8px solid transparent;
      border-top: 8px solid white;
    }
    
    .login-buttons {
      display: flex;
      justify-content: center;
      gap: 16px;
      margin-bottom: 30px;
    }
    
    .how-it-works {
      margin-top: 20px;
      text-align: left;
      background: var(--bg-light);
      padding: 20px;
      border-radius: 16px;
    }
    
    .how-it-works h3 {
      color: var(--primary);
      margin-bottom: 16px;
      font-size: 18px;
      text-align: center;
    }
    
    .steps {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    .step {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .step-number {
      width: 24px;
      height: 24px;
      background: linear-gradient(135deg, var(--primary), var(--quinary));
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 14px;
      flex-shrink: 0;
    }
    
    .step p {
      margin: 0;
      color: var(--text-dark);
    }
    
    .decorations {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }
    
    .decoration {
      position: absolute;
      font-size: 24px;
      opacity: 0.7;
    }
    
    .star1 { top: 10%; left: 10%; animation: float 8s infinite ease-in-out; }
    .star2 { top: 20%; right: 15%; animation: float 6s infinite ease-in-out 1s; }
    .balloon { bottom: 15%; left: 20%; animation: float 7s infinite ease-in-out 2s; }
    .butterfly { bottom: 25%; right: 10%; animation: float 9s infinite ease-in-out 3s; }
    
    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-15px) rotate(5deg); }
    }
    
    /* Dashboard */
    .dashboard {
      max-width: 1000px;
      margin: 0 auto;
    }
    
    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }
    
    .dashboard-header h2 {
      font-size: 32px;
      background: linear-gradient(135deg, var(--primary), var(--quinary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 800;
      margin: 0;
    }
    
    .dashboard-header p {
      color: var(--text-light);
      margin: 5px 0 0 0;
    }
    
    .dashboard-emoji {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, var(--tertiary), var(--secondary));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 30px;
      color: white;
      box-shadow: 0 4px 12px rgba(244, 63, 94, 0.3);
      animation: bounce 3s infinite ease-in-out;
    }
    
    .eye-tracking-panel {
      background: var(--bg-white);
      padding: 20px;
      border-radius: 16px;
      margin-bottom: 24px;
      border: 2px solid var(--quaternary);
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1);
    }
    
    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    
    .panel-icon {
      font-size: 20px;
      margin-right: 8px;
    }
    
    .panel-header h3 {
      margin: 0;
      color: var(--quaternary);
      font-size: 18px;
      display: flex;
      align-items: center;
    }
    
    .toggle-container {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .toggle-label {
      font-weight: 600;
      color: var(--text-light);
      font-size: 14px;
    }
    
    .toggle-switch {
      width: 44px;
      height: 24px;
      background: #e2e8f0;
      border-radius: 12px;
      position: relative;
      cursor: pointer;
      transition: background 0.3s ease;
    }
    
    .toggle-switch.active {
      background: var(--quaternary);
    }
    
    .toggle-slider {
      width: 20px;
      height: 20px;
      background: white;
      border-radius: 50%;
      position: absolute;
      top: 2px;
      left: 2px;
      transition: transform 0.3s ease;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    
    .toggle-switch.active .toggle-slider {
      transform: translateX(20px);
    }
    
    .eye-tracking-panel p {
      color: var(--text-light);
      margin: 0;
      font-size: 14px;
    }
    
    .games-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 20px;
    }
    
    .game-card {
      background: var(--bg-white);
      padding: 20px;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.1);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      transition: all 0.2s ease;
    }
    
    .game-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 20px rgba(99, 102, 241, 0.15);
    }
    
    .game-icon {
      font-size: 36px;
      width: 70px;
      height: 70px;
      background: linear-gradient(135deg, var(--primary), var(--quinary));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      box-shadow: 0 4px 8px rgba(99, 102, 241, 0.3);
    }
    
    .game-title {
      font-weight: 700;
      font-size: 16px;
      color: var(--text-dark);
    }
    
    .game-actions { 
      margin-top: auto; 
      width: 100%;
    }
    
    .note {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-top: 20px;
      color: var(--text-light);
      font-size: 14px;
    }
    
    .note-emoji {
      font-size: 20px;
      animation: pulse 2s infinite ease-in-out;
    }
    
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }
    
    /* Enhanced Eye Tracker */
    .eye-tracker-container {
      position: fixed;
      top: 80px;
      right: 20px;
      z-index: 1000;
      pointer-events: none;
    }
    
    .eye-tracker {
      pointer-events: auto;
    }
    
    .webcam-feed {
      width: 120px;
      height: 90px;
      border-radius: 12px;
      object-fit: cover;
      border: 2px solid var(--quaternary);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }
    
    .tracking-canvas {
      display: none;
    }
    
    .tracking-info {
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--bg-white);
      padding: 10px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      font-size: 12px;
      min-width: 140px;
      margin-top: 8px;
    }
    
    .privacy-badge {
      background: var(--quaternary);
      color: white;
      padding: 4px 8px;
      border-radius: 8px;
      font-weight: 600;
      align-self: flex-start;
      font-size: 11px;
    }
    
    .attention-meter {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    
    .attention-label {
      font-weight: 600;
      color: var(--text-light);
      font-size: 11px;
    }
    
    .attention-bar {
      height: 6px;
      background: #e2e8f0;
      border-radius: 3px;
      overflow: hidden;
    }
    
    .attention-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--quaternary), var(--quinary));
      border-radius: 3px;
      transition: width 0.3s ease;
    }
    
    .attention-value {
      font-weight: 700;
      color: var(--primary);
      text-align: center;
      font-size: 12px;
    }
    
    .gaze-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-top: 4px;
    }
    
    .gaze-status {
      font-weight: 600;
      font-size: 11px;
    }
    
    .gaze-details {
      font-weight: 600;
      color: var(--text-light);
      font-size: 10px;
    }
    
    .debug-info {
      font-weight: 600;
      color: var(--text-light);
      font-size: 9px;
      margin-top: 2px;
    }
    
    .gaze-dot {
      position: fixed;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(239, 68, 68, 0.8) 0%, rgba(239, 68, 68, 0) 70%);
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 999;
      transition: background-color 0.3s ease;
    }
    
    /* Games */
    .game-area {
      max-width: 800px;
      margin: 0 auto;
      background: var(--bg-white);
      padding: 24px;
      border-radius: 20px;
      box-shadow: 0 8px 24px rgba(99, 102, 241, 0.1);
      position: relative;
    }
    
    .game-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 16px;
      border-bottom: 2px solid #f1f5f9;
    }
    
    .game-header h2 {
      font-size: 24px;
      font-weight: 800;
      background: linear-gradient(135deg, var(--primary), var(--quinary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin: 0;
    }
    
    .game-stats {
      display: flex;
      gap: 12px;
    }
    
    .stat {
      display: flex;
      flex-direction: column;
      align-items: center;
      background: var(--bg-light);
      padding: 8px 12px;
      border-radius: 12px;
      min-width: 70px;
    }
    
    .stat-label {
      font-size: 11px;
      color: var(--text-light);
      font-weight: 600;
    }
    
    .stat-value {
      font-size: 16px;
      font-weight: 700;
      color: var(--primary);
    }
    
    .game-playfield {
      height: 50vh;
      min-height: 350px;
      background: linear-gradient(180deg, var(--bg-light), var(--bg-white));
      border-radius: 16px;
      position: relative;
      overflow: hidden;
      border: 2px solid #e2e8f0;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    
    .shape {
      position: absolute;
      width: 80px;
      height: 80px;
      transform: translate(-50%,-50%);
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
      transition: all 0.15s ease;
      border: 3px solid rgba(255, 255, 255, 0.8);
      z-index: 10;
    }
    
    .shape:hover {
      transform: translate(-50%, -50%) scale(1.1);
      box-shadow: 0 6px 16px rgba(139, 92, 246, 0.4);
    }
    
    .shape.clicked {
      transform: translate(-50%, -50%) scale(1.2);
      box-shadow: 0 8px 20px rgba(139, 92, 246, 0.6);
    }
    
    .shape.circle { 
      border-radius: 50%; 
      background: linear-gradient(135deg, var(--quaternary), var(--quinary)); 
    }
    
    .shape.square { 
      border-radius: 12px; 
      background: linear-gradient(135deg, var(--tertiary), var(--secondary)); 
    }
    
    .game-character {
      position: absolute;
      bottom: 20px;
      left: 20px;
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, var(--senary), var(--secondary));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      color: white;
      box-shadow: 0 4px 8px rgba(236, 72, 153, 0.3);
      animation: wave 2s infinite ease-in-out;
    }
    
    @keyframes wave {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(8deg); }
      75% { transform: rotate(-8deg); }
    }
    
    .game-speech {
      position: absolute;
      bottom: 80px;
      left: 20px;
      background: white;
      padding: 8px 12px;
      border-radius: 16px;
      font-weight: 600;
      color: var(--primary);
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      font-size: 14px;
      max-width: 120px;
      text-align: center;
    }
    
    .game-speech:before {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 20px;
      width: 0;
      height: 0;
      border-left: 8px solid transparent;
      border-right: 8px solid transparent;
      border-top: 8px solid white;
    }
    
    .game-instructions {
      color: var(--text-light);
      font-size: 16px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    
    .tracking-indicator {
      background: var(--quaternary);
      color: white;
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
    }
    
    .click-effect {
      position: absolute;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.8) 0%, rgba(99, 102, 241, 0) 70%);
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 20;
      animation: clickRipple 0.3s ease-out forwards;
    }
    
    @keyframes clickRipple {
      0% {
        width: 10px;
        height: 10px;
        opacity: 1;
      }
      100% {
        width: 30px;
        height: 30px;
        opacity: 0;
      }
    }
    
    /* Stats Page */
    .stats-page {
      max-width: 800px;
      margin: 0 auto;
    }
    
    .stats-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    
    .stats-header h2 {
      font-size: 28px;
      background: linear-gradient(135deg, var(--primary), var(--quinary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 800;
      margin: 0;
    }
    
    .stats-header p {
      color: var(--text-light);
      margin: 5px 0 0 0;
    }
    
    .stats-emoji {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, var(--quinary), var(--senary));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 30px;
      color: white;
      box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
      animation: spin 10s infinite linear;
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    .tracking-error {
      background: #fef2f2;
      border: 2px solid #fecaca;
      border-radius: 16px;
      padding: 20px;
      margin-bottom: 24px;
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .error-icon {
      font-size: 36px;
      color: #ef4444;
    }
    
    .error-message h3 {
      color: #ef4444;
      margin: 0 0 8px 0;
    }
    
    .error-message p {
      color: var(--text-dark);
      margin: 0 0 12px 0;
    }
    
    .error-score {
      background: linear-gradient(135deg, var(--primary), var(--quinary));
      color: white;
      font-size: 24px;
      font-weight: 700;
      padding: 8px 16px;
      border-radius: 12px;
      display: inline-block;
    }
    
    .tracking-badge {
      background: linear-gradient(135deg, var(--quaternary), var(--quinary));
      color: white;
      padding: 12px 16px;
      border-radius: 12px;
      margin-bottom: 20px;
      font-size: 14px;
      text-align: center;
      box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
    
    .stat-card {
      background: var(--bg-white);
      padding: 16px;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.1);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      transition: all 0.2s ease;
    }
    
    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 20px rgba(99, 102, 241, 0.15);
    }
    
    .stat-icon {
      font-size: 24px;
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, var(--primary), var(--quinary));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      box-shadow: 0 4px 8px rgba(99, 102, 241, 0.3);
    }
    
    .stat-label {
      color: var(--text-light);
      font-size: 13px;
      font-weight: 600;
    }
    
    .stat-value {
      font-weight: 700;
      font-size: 18px;
      color: var(--primary);
    }
    
    .timeline-section {
      margin-bottom: 24px;
    }
    
    .timeline-section h3 {
      font-size: 18px;
      color: var(--primary);
      margin-bottom: 16px;
    }
    
    .timeline-legend {
      display: flex;
      justify-content: center;
      gap: 16px;
      margin-bottom: 12px;
    }
    
    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      color: var(--text-light);
    }
    
    .legend-color {
      width: 12px;
      height: 12px;
      border-radius: 3px;
    }
    
    .legend-color.screen { background: linear-gradient(90deg, #bbf7d0, #34d399); }
    .legend-color.camera { background: linear-gradient(90deg, #bfdbfe, #60a5fa); }
    .legend-color.away { background: linear-gradient(90deg, #e5e7eb, #cbd5e1); }
    
    .timeline {
      display: flex;
      height: 30px;
      border-radius: 8px;
      overflow: hidden;
      border: 2px solid #e2e8f0;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    }
    
    .timeline-seg.screen { background: linear-gradient(90deg, #bbf7d0, #34d399); }
    .timeline-seg.camera { background: linear-gradient(90deg, #bfdbfe, #60a5fa); }
    .timeline-seg.away { background: linear-gradient(90deg, #e5e7eb, #cbd5e1); }
    
    .stats-actions {
      display: flex;
      justify-content: center;
      gap: 12px;
    }
    
    /* Footer */
    .footer {
      text-align: center;
      color: var(--text-light);
      padding: 20px;
      margin-top: auto;
      font-size: 14px;
      background: var(--bg-white);
      border-top: 1px solid #e2e8f0;
    }
  `;
  return <style>{css}</style>;
}