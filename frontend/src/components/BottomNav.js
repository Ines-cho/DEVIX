import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './BottomNav.css';

const HomeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const TrackerIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
  </svg>
);

const OverviewIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"></line>
    <line x1="12" y1="20" x2="12" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="14"></line>
  </svg>
);

const AccountIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const navItems = [
  { path: '/home', icon: HomeIcon, label: 'Home' },
  { path: '/tracker', icon: TrackerIcon, label: 'Tracker' },
  { path: '/overview', icon: OverviewIcon, label: 'Stats' },
  { path: '/account', icon: AccountIcon, label: 'Account' },
];

const PUZZLE_PATHS = [
  '/logic-puzzle', '/streaks', '/achievements', '/calendar',
  '/level-complete', '/week-complete'
];

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isPuzzleActive = PUZZLE_PATHS.some(p => location.pathname.startsWith(p));

  return (
    <nav className="bottom-nav">
      {/* First 2 items */}
      {navItems.slice(0, 2).map((item) => {
        const active = location.pathname === item.path;
        const Icon = item.icon;
        return (
          <button key={item.path}
            className={`nav-item ${active ? 'active' : ''}`}
            onClick={() => navigate(item.path)}>
            <div className="nav-icon"><Icon /></div>
            <div className="nav-label">{item.label}</div>
          </button>
        );
      })}

      {/* Center Puzzle FAB */}
      <button
        className={`nav-puzzle-btn ${isPuzzleActive ? 'active' : ''}`}
        onClick={() => navigate('/achievements')}
        title="Games & Achievements"
      >
        <span className="nav-puzzle-icon">🎮</span>
        <span className="nav-puzzle-glow" />
      </button>

      {/* Last 2 items */}
      {navItems.slice(2).map((item) => {
        const active = location.pathname === item.path;
        const Icon = item.icon;
        return (
          <button key={item.path}
            className={`nav-item ${active ? 'active' : ''}`}
            onClick={() => navigate(item.path)}>
            <div className="nav-icon"><Icon /></div>
            <div className="nav-label">{item.label}</div>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
