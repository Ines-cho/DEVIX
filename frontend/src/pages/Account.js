import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BottomNav from '../components/BottomNav';
import RobotEncouragement from '../components/RobotEncouragement';
import PageHeader from '../components/PageHeader';
import './Account.css';

const Account = () => {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || 'User');

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/login');
    }
  };

  const handleSaveEdit = () => {
    if (editName.trim()) updateUser({ name: editName.trim() });
    setIsEditing(false);
  };

  const settingsOptions = [
    { icon: '🏆', label: 'Achievements', action: () => navigate('/achievements') },
    { icon: '🎮', label: 'Play Puzzle Game', action: () => navigate('/achievements') },
    { icon: '📅', label: 'Streak Calendar', action: () => navigate('/calendar') },
    { icon: '🔔', label: 'Notifications', action: () => alert('Notifications settings coming soon!') },
    { icon: '🌙', label: 'Dark Mode', action: () => alert('Dark mode coming soon!') },
    { icon: '🔐', label: 'Privacy & Security', action: () => alert('Privacy settings coming soon!') },
    { icon: '❓', label: 'Help & Support', action: () => alert('Help coming soon!') },
    { icon: 'ℹ️', label: 'About Neural', action: () => alert('Neural Devix v1.0.0 – Your Smart Pill Reminder') },
  ];

  const initials = (user?.name || 'U').charAt(0).toUpperCase();

  return (
    <div className="app-container">
      <PageHeader title="ACCOUNT" subtitle="Manage your profile and settings" />

      <div className="account-content">
        <div className="profile-card">
          <div className="profile-avatar">
            <span>{initials}</span>
          </div>
          <div className="profile-info">
            {isEditing ? (
              <input className="profile-edit-input" value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()} autoFocus />
            ) : (
              <h2>{user?.name || 'User'}</h2>
            )}
            <p>{user?.email || 'user@example.com'}</p>
          </div>
          <button className="edit-profile-btn"
            onClick={isEditing ? handleSaveEdit : () => { setEditName(user?.name || 'User'); setIsEditing(true); }}>
            {isEditing ? 'Save' : 'Edit'}
          </button>
        </div>

        <div className="settings-section">
          <h3>Settings</h3>
          <div className="settings-list">
            {settingsOptions.map((option, index) => (
              <button key={index} className="setting-item" onClick={option.action}>
                <div className="setting-icon">{option.icon}</div>
                <span className="setting-label">{option.label}</span>
                <span className="setting-arrow">›</span>
              </button>
            ))}
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <span>🚪</span> Logout
        </button>
      </div>

      <RobotEncouragement trigger="auto"
        customMessage="👋 Need help navigating? Use the menu below!" />
      <BottomNav />
    </div>
  );
};

export default Account;
