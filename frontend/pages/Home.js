import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useMedicine } from '../context/MedicineContext';
import BottomNav from '../components/BottomNav';
import RobotEncouragement from '../components/RobotEncouragement';
import PageHeader from '../components/PageHeader';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { medicines, deleteMedicine } = useMedicine();
  const [activeMenu, setActiveMenu] = useState(null);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getCurrentDate = () =>
    new Date().toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });

  const formatTime = (time) => {
    if (!time) return '';
    const [h, m] = time.split(':').map(Number);
    return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
  };

  const toggleMenu = (id, e) => {
    e.stopPropagation();
    setActiveMenu(activeMenu === id ? null : id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this medicine?')) {
      deleteMedicine(id);
      setActiveMenu(null);
    }
  };

  useEffect(() => {
    const close = () => setActiveMenu(null);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  const todayCount = medicines.filter(m => m.frequency === 'Every day' || m.frequency === 'As needed').length;

  return (
    <div className="app-container">
      <PageHeader
        title="PILL REMINDER"
        subtitle={`${getGreeting()}, ${user?.name || 'User'}! · ${getCurrentDate()}`}
      >
        <div className="header-stats">
          <div className="stat-chip">
            <span className="stat-num">{medicines.length}</span>
            <span className="stat-lbl">Total</span>
          </div>
          <div className="stat-chip">
            <span className="stat-num">{todayCount}</span>
            <span className="stat-lbl">Today</span>
          </div>
          <button className="header-game-btn" onClick={() => navigate('/achievements')}>
            🏆 Achievements
          </button>
        </div>
      </PageHeader>

      <div className="medicine-list">
        <button className="add-btn" onClick={() => navigate('/add-medicine')}>
          <span>+</span> Add Medicine
        </button>

        {medicines.length === 0 && (
          <div className="empty-home">
            <span>💊</span>
            <p>No medicines added yet</p>
            <small>Tap "Add Medicine" to get started</small>
          </div>
        )}

        {medicines.map((med) => (
          <div key={med.id} className="medicine-card">
            <div className="medicine-header">
              <div className="medicine-icon" style={{ background: med.color }}>{med.icon}</div>
              <div className="medicine-info">
                <div className="medicine-name">{med.name}</div>
                <div className="medicine-dose">{med.dose}</div>
              </div>
            </div>
            <div className="medicine-schedule">
              <span className="schedule-item">⏰ {formatTime(med.time)}</span>
              <span className="schedule-item">📅 {med.frequency}</span>
            </div>
            <div className="medicine-actions">
              <button className="menu-btn" onClick={(e) => toggleMenu(med.id, e)}>⋯</button>
              {activeMenu === med.id && (
                <div className="menu-dropdown show" onClick={(e) => e.stopPropagation()}>
                  <button className="menu-item" onClick={() => { navigate(`/add-medicine?id=${med.id}`); setActiveMenu(null); }}>
                    ✏️ Edit
                  </button>
                  <button className="menu-item delete" onClick={() => handleDelete(med.id)}>
                    🗑️ Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <RobotEncouragement trigger="auto" />
      <BottomNav />
    </div>
  );
};

export default Home;
