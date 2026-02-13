import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import RobotEncouragement from '../components/RobotEncouragement';
import logo from '../assets/images/logo.png';
import './AchievementDetail.css';

const achievementData = {
  'pill-reminder': {
    title: 'Earn "PILL REMINDER" Badge',
    icon: '💊', 
    bgColor: '#34C759',
    description: 'Take your medications on time every day',
    progress: { completed: 2, total: 2, percentage: 100 },
    lessons: { completed: 2, total: 3 },
    xp: { earned: 500, total: 500 },
    tasks: [
      { id: 1, name: 'Set up first reminder', completed: true, xp: 100 },
      { id: 2, name: 'Complete 7-day streak', completed: true, xp: 200 },
      { id: 3, name: 'Complete 30-day streak', completed: false, xp: 200 }
    ]
  },
  'activity': {
    title: 'Earn "PHYSICAL ACTIVITY" Badge',
    icon: '🏃', 
    bgColor: '#4A90E2',
    description: 'Stay active and exercise regularly',
    progress: { completed: 1, total: 3, percentage: 33 },
    lessons: { completed: 1, total: 5 },
    xp: { earned: 150, total: 500 },
    tasks: [
      { id: 1, name: 'Complete first workout', completed: true, xp: 150 },
      { id: 2, name: 'Exercise 3 times per week', completed: false, xp: 150 },
      { id: 3, name: 'Complete 30-minute session', completed: false, xp: 100 },
      { id: 4, name: 'Reach 10,000 steps', completed: false, xp: 50 },
      { id: 5, name: 'Complete monthly challenge', completed: false, xp: 50 }
    ]
  },
  'drinking-water': {
    title: 'Earn "DRINKING WATER" Badge',
    icon: '💧', 
    bgColor: '#5BA3F5',
    description: 'Stay hydrated throughout the day',
    progress: { completed: 2, total: 5, percentage: 40 },
    lessons: { completed: 2, total: 5 },
    xp: { earned: 200, total: 500 },
    tasks: [
      { id: 1, name: 'Drink 8 glasses in a day', completed: true, xp: 100 },
      { id: 2, name: 'Complete 7-day streak', completed: true, xp: 100 },
      { id: 3, name: 'Complete 14-day streak', completed: false, xp: 100 },
      { id: 4, name: 'Complete 21-day streak', completed: false, xp: 100 },
      { id: 5, name: 'Complete 30-day streak', completed: false, xp: 100 }
    ]
  },
  'magician': {
    title: 'Earn "MAGICIAN" Badge',
    icon: '🎩', 
    bgColor: '#AF52DE',
    description: 'Master your health habits like magic',
    progress: { completed: 0, total: 4, percentage: 0 },
    lessons: { completed: 0, total: 4 },
    xp: { earned: 0, total: 500 },
    tasks: [
      { id: 1, name: 'Complete all daily tasks for 7 days', completed: false, xp: 125 },
      { id: 2, name: 'Earn 3 different badges', completed: false, xp: 125 },
      { id: 3, name: 'Complete 100 tasks', completed: false, xp: 125 },
      { id: 4, name: 'Reach level 10', completed: false, xp: 125 }
    ]
  },
  'current-streak': {
    title: 'Earn "STREAK MASTER" Badge',
    icon: '🔥', 
    bgColor: '#FF9500',
    description: 'Build consistent healthy habits',
    progress: { completed: 1, total: 7, percentage: 14 },
    lessons: { completed: 1, total: 7 },
    xp: { earned: 100, total: 700 },
    tasks: [
      { id: 1, name: 'Complete 3-day streak', completed: true, xp: 100 },
      { id: 2, name: 'Complete 7-day streak', completed: false, xp: 100 },
      { id: 3, name: 'Complete 14-day streak', completed: false, xp: 100 },
      { id: 4, name: 'Complete 21-day streak', completed: false, xp: 100 },
      { id: 5, name: 'Complete 30-day streak', completed: false, xp: 100 },
      { id: 6, name: 'Complete 60-day streak', completed: false, xp: 100 },
      { id: 7, name: 'Complete 90-day streak', completed: false, xp: 100 }
    ]
  },
  'scholar': {
    title: 'Earn "SCHOLAR" Badge',
    icon: '🎓', 
    bgColor: '#FFD60A',
    description: 'Learn about health and wellness',
    progress: { completed: 0, total: 3, percentage: 0 },
    lessons: { completed: 0, total: 3 },
    xp: { earned: 0, total: 300 },
    tasks: [
      { id: 1, name: 'Complete first health lesson', completed: false, xp: 100 },
      { id: 2, name: 'Complete 5 lessons', completed: false, xp: 100 },
      { id: 3, name: 'Complete 10 lessons', completed: false, xp: 100 }
    ]
  },
};

const AchievementDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const data = achievementData[id] || achievementData['pill-reminder'];

  return (
    <div className="mobile-container">
      <div className="achievement-detail-header">
        <button className="back-button" onClick={() => navigate(-1)}>‹</button>
        <img src={logo} alt="Neural" className="achievements-logo" />
        <div style={{ width: '32px' }} />
      </div>

      <div className="achievement-detail-content">
        <div className="main-badge-section">
          <div className="main-badge" style={{ backgroundColor: data.bgColor }}>
            <span className="badge-icon">{data.icon}</span>
          </div>
          <h2 className="badge-title">{data.title}</h2>
          <p className="badge-description">{data.description}</p>

          <div className="progress-section">
            <div className="progress-item">
              <div className="progress-header">
                <span className="progress-label">Overall Progress</span>
                <span className="progress-value">{data.progress.completed}/{data.progress.total}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${data.progress.percentage}%`, backgroundColor: data.bgColor }}>
                  {data.progress.percentage >= 80 && <span className="checkmark">✓</span>}
                </div>
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-header">
                <span className="progress-label">Lessons Completed</span>
                <span className="progress-value">{data.lessons.completed}/{data.lessons.total}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill orange"
                  style={{ width: `${Math.round((data.lessons.completed / data.lessons.total) * 100)}%` }} />
              </div>
            </div>

            <div className="progress-item">
              <div className="progress-header">
                <span className="progress-label">XP Earned</span>
                <span className="progress-value">{data.xp.earned} / {data.xp.total} xp</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill yellow"
                  style={{ width: `${Math.round((data.xp.earned / data.xp.total) * 100)}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="tasks-section">
          <h3 className="tasks-title">Tasks to Complete</h3>
          <div className="tasks-list">
            {data.tasks.map((task, index) => (
              <div 
                key={task.id} 
                className={`task-item ${task.completed ? 'completed' : ''}`}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="task-checkbox">
                  {task.completed ? '✅' : '⭕'}
                </div>
                <div className="task-info">
                  <span className="task-name">{task.name}</span>
                  <span className="task-xp">+{task.xp} XP</span>
                </div>
                {task.completed && <div className="task-badge">Done!</div>}
              </div>
            ))}
          </div>
        </div>

        <div className="tips-card">
          <div className="tips-icon">💡</div>
          <div className="tips-content">
            <h4>Quick Tips</h4>
            <p>Complete tasks daily to maintain your progress and earn more XP!</p>
          </div>
        </div>
      </div>

      <RobotEncouragement 
        trigger="auto" 
        customMessage="🎯 You're making great progress! Keep it up!" 
      />
      <BottomNav />
    </div>
  );
};

export default AchievementDetail;
