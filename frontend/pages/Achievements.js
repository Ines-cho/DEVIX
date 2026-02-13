import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import RobotEncouragement from '../components/RobotEncouragement';
import logo from '../assets/images/logo.png';
import './Achievements.css';

const achievements = [
  { 
    id: 'activity', 
    title: 'Physical Activity', 
    subtitle: 'Complete your first course', 
    icon: '🏃', 
    bgColor: '#4A90E2',
    progress: 33,
    completed: 1,
    total: 3
  },
  { 
    id: 'pill-reminder', 
    title: 'Pill Reminder', 
    subtitle: 'Complete quest', 
    icon: '💊', 
    bgColor: '#34C759',
    progress: 100,
    completed: 2,
    total: 2
  },
  { 
    id: 'drinking-water', 
    title: 'Drinking Water', 
    subtitle: 'Complete quest', 
    icon: '💧', 
    bgColor: '#5BA3F5',
    progress: 40,
    completed: 2,
    total: 5
  },
  { 
    id: 'magician', 
    title: 'Magician Badge', 
    subtitle: 'Complete quest', 
    icon: '🎩', 
    bgColor: '#AF52DE',
    progress: 0,
    completed: 0,
    total: 4
  },
  { 
    id: 'current-streak', 
    title: 'Current Streak', 
    subtitle: 'Complete quest', 
    icon: '🔥', 
    bgColor: '#FF9500',
    progress: 14,
    completed: 1,
    total: 7
  },
  { 
    id: 'scholar', 
    title: 'Scholar Badge', 
    subtitle: 'Enter your first course', 
    icon: '🎓', 
    bgColor: '#FFD60A',
    progress: 0,
    completed: 0,
    total: 3
  },
];

const Achievements = () => {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div className="achievements-header">
        <button className="back-button" onClick={() => navigate(-1)}>‹</button>
        <img src={logo} alt="Neural" className="achievements-logo" />
        <div style={{ width: '32px' }} />
      </div>

      <div className="achievements-hero">
        <h1 className="achievements-title">Achievements</h1>
        <p className="achievements-subtitle">Complete quests to earn badges!</p>
      </div>

      <div className="achievements-content">
        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <div 
              key={achievement.id} 
              className="achievement-card"
              style={{ animationDelay: `${index * 0.08}s` }}
              onClick={() => navigate(`/achievements/${achievement.id}`)}
            >
              <div className="achievement-icon" style={{ backgroundColor: achievement.bgColor }}>
                <span className="icon-emoji">{achievement.icon}</span>
              </div>
              <div className="achievement-info">
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-subtitle">{achievement.subtitle}</p>
                <div className="achievement-progress-mini">
                  <div className="progress-bar-mini">
                    <div 
                      className="progress-fill-mini" 
                      style={{ 
                        width: `${achievement.progress}%`,
                        backgroundColor: achievement.bgColor 
                      }}
                    />
                  </div>
                  <span className="progress-text-mini">
                    {achievement.completed}/{achievement.total}
                  </span>
                </div>
              </div>
              <div className="achievement-arrow">›</div>
            </div>
          ))}
        </div>

        <div className="info-card">
          <div className="info-icon">💡</div>
          <div className="info-text">
            <h3>How to earn badges?</h3>
            <p>Complete daily tasks and maintain your streaks to unlock achievements!</p>
          </div>
        </div>
      </div>

      <RobotEncouragement 
        trigger="auto" 
        customMessage="🏆 Complete achievements to level up your health journey!" 
      />
      <BottomNav />
    </div>
  );
};

export default Achievements;
