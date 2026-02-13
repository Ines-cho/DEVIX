import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMedicine } from '../context/MedicineContext';
import BottomNav from '../components/BottomNav';
import RobotEncouragement from '../components/RobotEncouragement';
import PageHeader from '../components/PageHeader';
import './Overview.css';

const Overview = () => {
  const navigate = useNavigate();
  const { medicines, getTrackerForDate, getAdherenceRate } = useMedicine();
  const [weekOffset, setWeekOffset] = useState(0);

  const stats = useMemo(() => ({
    totalMedicines: medicines.length,
    dailyMedicines: medicines.filter(m => m.frequency === 'Every day').length,
    weeklyMedicines: medicines.filter(m => m.frequency === 'Every week').length,
    adherenceRate: getAdherenceRate(),
  }), [medicines]);

  const getUpcoming = () => {
    const now = new Date();
    const cur = now.getHours() * 60 + now.getMinutes();
    return medicines
      .filter(m => m.time && (m.time.split(':').map(Number).reduce((h, m, i) => i === 0 ? h * 60 + m : h + m, 0) > cur))
      .sort((a, b) => {
        const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
        return toMin(a.time) - toMin(b.time);
      })
      .slice(0, 3);
  };

  const getWeekData = () => {
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() - today.getDay() + weekOffset * 7);
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((lbl, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const tracker = getTrackerForDate(d);
      const taken = Object.values(tracker).filter(Boolean).length;
      return { label: lbl, pct: medicines.length > 0 ? Math.round((taken / medicines.length) * 100) : 0, isFuture: d > today };
    });
  };

  const formatTime = (t) => {
    if (!t) return '';
    const [h, m] = t.split(':').map(Number);
    return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
  };

  const upcoming = getUpcoming();
  const weekData = getWeekData();
  const adherenceMsg = stats.adherenceRate >= 80 ? '🎉 Great adherence! You\'re on track!' :
    stats.adherenceRate >= 50 ? '💪 You\'re doing well, keep it up!' :
    '⚠️ Let\'s improve your adherence together!';

  return (
    <div className="app-container">
      <PageHeader title="OVERVIEW" subtitle="Your medication statistics" />

      <div className="overview-content">
        <div className="stats-grid">
          {[
            { icon: '💊', bg: '#E8D7FF', value: stats.totalMedicines, label: 'Total' },
            { icon: '📅', bg: '#D7F0FF', value: stats.dailyMedicines, label: 'Daily' },
            { icon: '📊', bg: '#FFE8E8', value: stats.weeklyMedicines, label: 'Weekly' },
            { icon: '✅', bg: '#D7FFE8', value: `${stats.adherenceRate}%`, label: 'Adherence' },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-icon" style={{ background: s.bg }}>{s.icon}</div>
              <div className="stat-info">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="adherence-message" onClick={() => navigate('/calendar')}>
          <span>{adherenceMsg}</span>
          <span className="adherence-arrow">→</span>
        </div>

        <div className="upcoming-section">
          <h3>Upcoming Medications</h3>
          {upcoming.length > 0 ? (
            <div className="upcoming-list">
              {upcoming.map((med) => (
                <div key={med.id} className="upcoming-card">
                  <div className="upcoming-time">
                    <span className="time-label">⏰</span>
                    <span className="time-value">{formatTime(med.time)}</span>
                  </div>
                  <div className="upcoming-medicine">
                    <div className="medicine-icon" style={{ background: med.color }}>{med.icon}</div>
                    <div>
                      <div className="medicine-name">{med.name}</div>
                      <div className="medicine-dose">{med.dose}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-upcoming"><p>🎉 No upcoming medications today!</p></div>
          )}
        </div>

        <div className="weekly-overview">
          <div className="weekly-header">
            <h3>This Week</h3>
            <div className="week-nav">
              <button onClick={() => setWeekOffset(w => w - 1)}>←</button>
              <button onClick={() => setWeekOffset(0)} disabled={weekOffset === 0}>Today</button>
              <button onClick={() => setWeekOffset(w => w + 1)} disabled={weekOffset >= 0}>→</button>
            </div>
          </div>
          <div className="week-days">
            {weekData.map((day) => (
              <div key={day.label} className="day-column">
                <span className="day-label">{day.label}</span>
                <div className="day-bar">
                  {!day.isFuture && day.pct > 0 && (
                    <div className="day-fill" style={{ height: `${day.pct}%` }} />
                  )}
                </div>
                <span className="day-pct">{day.isFuture ? '–' : `${day.pct}%`}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <RobotEncouragement trigger="auto" />
      <BottomNav />
    </div>
  );
};

export default Overview;
