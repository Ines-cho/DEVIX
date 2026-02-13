import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import './WeekComplete.css';

const CONFETTI_COLORS = ['#FF6B35', '#F7931E', '#FDC830', '#4ECDC4', '#44A08D', '#7C3AED', '#2563EB'];

const WeekComplete = () => {
  const navigate = useNavigate();

  const confetti = useMemo(() => Array.from({ length: 24 }, (_, i) => ({
    id: i,
    left: `${(i * 4.2) % 100}%`,
    delay: `${(i * 0.12) % 2.5}s`,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    size: `${8 + (i % 5) * 2}px`,
  })), []);

  return (
    <div className="mobile-container week-complete-container">
      <div className="week-complete-content">
        <div className="confetti-container">
          {confetti.map(c => (
            <div key={c.id} className="confetti"
              style={{ left: c.left, animationDelay: c.delay, backgroundColor: c.color, width: c.size, height: c.size }} />
          ))}
        </div>

        <img src={logo} alt="Neural" className="week-logo" />

        <div className="trophy-celebration">
          <div className="trophy-large">🏆</div>
        </div>

        <div className="celebration-message">
          <h1 className="celebration-title">You finished the week!</h1>
          <p className="celebration-subtitle">
            Take a moment to rest and<br />celebrate your progress
          </p>
        </div>

        <div className="mini-calendar">
          <div className="calendar-row">
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
              <div key={day} className="mini-day">
                <span className="mini-day-label">{day}</span>
                <div className="mini-day-dot completed">
                  <span className="fire-small">🔥</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="continue-celebration" onClick={() => navigate('/calendar')}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default WeekComplete;
