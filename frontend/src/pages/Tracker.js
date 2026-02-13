import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMedicine } from '../context/MedicineContext';
import BottomNav from '../components/BottomNav';
import RobotEncouragement from '../components/RobotEncouragement';
import PageHeader from '../components/PageHeader';
import './Tracker.css';

const Tracker = () => {
  const navigate = useNavigate();
  const { medicines, getTrackerForDate, toggleMedicineTaken } = useMedicine();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [takenMedicines, setTakenMedicines] = useState({});
  const [robotMsg, setRobotMsg] = useState(null);

  useEffect(() => {
    setTakenMedicines(getTrackerForDate(selectedDate));
  }, [selectedDate, medicines]);

  const handleToggle = (medicineId) => {
    const updated = toggleMedicineTaken(medicineId, selectedDate);
    setTakenMedicines({ ...updated });
    const taken = Object.values(updated).filter(Boolean).length;
    if (taken === medicines.length && medicines.length > 0) {
      setRobotMsg("🎉 Amazing! You took ALL your medicines today!");
    } else if (taken > 0 && taken % 3 === 0) {
      setRobotMsg(`✅ ${taken} down, keep going!`);
    }
  };

  const takenCount = Object.values(takenMedicines).filter(Boolean).length;
  const total = medicines.length;
  const percentage = total > 0 ? Math.round((takenCount / total) * 100) : 0;

  const isToday = selectedDate.toDateString() === new Date().toDateString();
  const isFutureDate = (date) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    return date >= tomorrow;
  };

  const formatDate = (date) => date.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });

  const formatTime = (time) => {
    if (!time) return '';
    const [h, m] = time.split(':').map(Number);
    return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
  };

  const changeDate = (delta) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + delta);
    if (!isFutureDate(newDate)) setSelectedDate(newDate);
  };

  const progressColor = percentage === 100 ? '#4CAF50' : percentage >= 50 ? '#FF9500' : '#2563EB';

  return (
    <div className="app-container">
      <PageHeader title="TRACKER" subtitle="Monitor your medication intake" />

      <div className="tracker-content">
        <div className="progress-card">
          <div className="progress-header">
            <h3>
              {isToday ? "Today's Progress" : formatDate(selectedDate)}
            </h3>
            <span className="progress-percentage" style={{ color: progressColor }}>{percentage}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${percentage}%`, background: `linear-gradient(90deg, ${progressColor}, ${progressColor}dd)` }} />
          </div>
          <p className="progress-text">{takenCount} of {total} medicines taken</p>
        </div>

        <div className="date-selector">
          <button className="date-nav-btn" onClick={() => changeDate(-1)}>←</button>
          <span className="selected-date">{formatDate(selectedDate)}</span>
          <button className="date-nav-btn" onClick={() => changeDate(1)}
            disabled={isFutureDate(new Date(selectedDate.getTime() + 86400000))}>→</button>
        </div>

        <div className="medicine-tracker-list">
          <h3>Medications</h3>
          {medicines.length === 0 ? (
            <div className="empty-state">
              <p>No medicines added yet</p>
              <button className="add-medicine-btn" onClick={() => navigate('/add-medicine')}>
                + Add Medicine
              </button>
            </div>
          ) : (
            medicines.map((med) => (
              <div key={med.id}
                className={`tracker-medicine-card ${takenMedicines[med.id] ? 'taken' : ''}`}
                onClick={() => handleToggle(med.id)}>
                <div className="tracker-medicine-info">
                  <div className="medicine-icon" style={{ background: med.color }}>{med.icon}</div>
                  <div>
                    <div className="medicine-name">{med.name}</div>
                    <div className="medicine-time">⏰ {formatTime(med.time)} · {med.dose}</div>
                  </div>
                </div>
                <div className={`checkbox ${takenMedicines[med.id] ? 'checked' : ''}`}>
                  {takenMedicines[med.id] && <span>✓</span>}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {robotMsg && (
        <RobotEncouragement trigger="manual" customMessage={robotMsg} key={robotMsg} />
      )}
      <BottomNav />
    </div>
  );
};

export default Tracker;
