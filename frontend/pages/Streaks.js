import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import RobotEncouragement from '../components/RobotEncouragement';
import logo from '../assets/images/logo.png';
import './Streaks.css';

const STREAK_DATA = {
  beginner: { title: 'The First Stage', subtitle: 'Beginner stage', color: '#5BA3F5', gradient: 'linear-gradient(135deg, #5BA3F5, #4A90E2)', emoji: '🎯' },
  elementary: { title: 'The Second Stage', subtitle: 'Elementary stage', color: '#FF9500', gradient: 'linear-gradient(135deg, #FFB340, #FF9500)', emoji: '⭐' },
  intermediate: { title: 'The Third Stage', subtitle: 'Intermediate stage', color: '#34C759', gradient: 'linear-gradient(135deg, #5DD685, #34C759)', emoji: '🚀' },
  pre_intermediate: { title: 'The Fourth Stage', subtitle: 'Pre-intermediate stage', color: '#FF2D92', gradient: 'linear-gradient(135deg, #FF2D92, #D61876)', emoji: '💎' },
  first_stage: { title: 'Advanced Stage', subtitle: 'Frequency stage', color: '#AF52DE', gradient: 'linear-gradient(135deg, #C670E8, #AF52DE)', emoji: '🔮' },
};

const STAGE_ORDER = ['beginner', 'elementary', 'intermediate', 'pre_intermediate', 'first_stage'];

const Streaks = () => {
  const navigate = useNavigate();
  const { type } = useParams();
  const currentData = STREAK_DATA[type] || STREAK_DATA.beginner;
  const completedStr = localStorage.getItem(`devix_streak_${type}`);
  const completedLevels = completedStr ? JSON.parse(completedStr) : [];

  const levels = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    locked: i > 0 && !completedLevels.includes(i),
    completed: completedLevels.includes(i + 1),
  }));

  const nextStage = STAGE_ORDER[STAGE_ORDER.indexOf(type) + 1];

  return (
    <div className="mobile-container">
      <div className="streak-header">
        <button className="back-button" onClick={() => navigate(-1)}>‹</button>
        <img src={logo} alt="Neural" style={{ height: '22px' }} />
        <div style={{ width: '32px' }} />
      </div>

      <div className="streak-content">
        <div className="streak-banner" style={{ background: currentData.gradient }}>
          <div className="banner-emoji">{currentData.emoji}</div>
          <div className="banner-text">
            <h2 className="banner-title">{currentData.title}</h2>
            <p className="banner-subtitle">{currentData.subtitle}</p>
          </div>
          <div className="banner-progress">
            <span className="banner-progress-text">{completedLevels.length}/10</span>
            <span className="banner-progress-label">done</span>
          </div>
        </div>

        <div className="levels-grid">
          {levels.map((level, index) => (
            <div key={level.id}
              className={`level-node ${level.locked ? 'locked' : ''} ${level.completed ? 'completed' : ''}`}
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => !level.locked && navigate('/logic-puzzle')}>
              <div className="level-circle" style={!level.locked ? { borderColor: currentData.color } : {}}>
                {level.locked ? <span className="lock-icon">🔒</span>
                  : level.completed ? <span style={{ color: currentData.color, fontSize: '22px' }}>✓</span>
                  : <span className="level-number" style={{ color: currentData.color }}>{level.id}</span>}
              </div>
            </div>
          ))}
        </div>

        {nextStage && (
          <div className="next-stage-banner" onClick={() => navigate(`/streaks/${nextStage}`)}>
            <span>{STREAK_DATA[nextStage]?.emoji} Next: {STREAK_DATA[nextStage]?.subtitle}</span>
            <span>→</span>
          </div>
        )}

        <button className="start-button" style={{ backgroundColor: currentData.color }}
          onClick={() => navigate('/logic-puzzle')}>
          <span className="start-icon">▶</span>
          <span className="start-text">START</span>
        </button>
      </div>

      <RobotEncouragement trigger="auto" customMessage={`${currentData.emoji} Let's conquer ${currentData.subtitle}!`} />
      <BottomNav />
    </div>
  );
};

export default Streaks;
