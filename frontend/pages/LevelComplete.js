import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import './LevelComplete.css';

const LevelComplete = () => {
  const navigate = useNavigate();
  const [starsAnimated, setStarsAnimated] = useState([false, false, false]);

  useEffect(() => {
    [0, 1, 2].forEach(i => {
      setTimeout(() => {
        setStarsAnimated(prev => { const n = [...prev]; n[i] = true; return n; });
      }, 300 + i * 220);
    });
  }, []);

  return (
    <div className="modal-overlay">
      <div className="modal-content level-complete">
        <img src={logo} alt="Neural" className="modal-logo" />

        <div className="trophy-container">
          <div className="trophy-glow" />
          <div className="trophy">🏆</div>
        </div>

        <h1 className="modal-title">Good Job!</h1>

        <div className="stars-container">
          {[0, 1, 2].map(i => (
            <div key={i} className={`star ${starsAnimated[i] ? 'animate' : ''}`}>⭐</div>
          ))}
        </div>

        <div className="modal-actions">
          <button className="modal-button secondary" onClick={() => navigate('/achievements')}>✕</button>
          <button className="modal-button primary" onClick={() => navigate('/streaks/beginner')}>Next →</button>
        </div>
      </div>
    </div>
  );
};

export default LevelComplete;
