import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMedicine } from '../context/MedicineContext';
import BottomNav from '../components/BottomNav';
import RobotEncouragement from '../components/RobotEncouragement';
import logo from '../assets/images/logo.png';
import './Calendar.css';

const Calendar = () => {
  const navigate = useNavigate();
  const { getTrackerForDate, medicines } = useMedicine();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const today = new Date();

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, month, day);
      const tracker = getTrackerForDate(d);
      const taken = Object.values(tracker).filter(Boolean).length;
      const hasStreak = medicines.length > 0 && taken > 0;
      const isToday = d.toDateString() === today.toDateString();
      const isFuture = d > today;
      days.push({ day, hasStreak, isToday, isFuture });
    }
    return days;
  };

  const currentStreak = useMemo(() => {
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const tracker = getTrackerForDate(d);
      const taken = Object.values(tracker).filter(Boolean).length;
      if (medicines.length > 0 && taken > 0) streak++;
      else if (i > 0) break;
    }
    return streak;
  }, [medicines]);

  const changeMonth = (delta) => {
    const n = new Date(currentMonth);
    n.setMonth(n.getMonth() + delta);
    setCurrentMonth(n);
  };

  const days = getDaysInMonth();
  const monthName = currentMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' });

  const streakMsg = currentStreak > 7 ? `🔥 ${currentStreak} day streak! You're unstoppable!`
    : currentStreak > 0 ? `Keep going! ${currentStreak} day streak!`
    : '💊 Start taking your meds to build a streak!';

  return (
    <div className="mobile-container">
      <div className="calendar-header">
        <button className="back-button" onClick={() => navigate(-1)}>‹</button>
        <img src={logo} alt="Neural" style={{ height: '22px' }} />
        <div style={{ width: '32px' }} />
      </div>

      <div className="calendar-content">
        <div className="streak-info">
          <div className="streak-count">
            <span className="streak-number">{currentStreak} DAYS</span>
            <span className="fire-icon">🔥</span>
          </div>
          <p className="streak-text">your current streak</p>
        </div>

        <div className="month-navigation">
          <button className="month-arrow" onClick={() => changeMonth(-1)}>‹</button>
          <h2 className="month-title">{monthName}</h2>
          <button className="month-arrow" onClick={() => changeMonth(1)}>›</button>
        </div>

        <div className="calendar-grid">
          {daysOfWeek.map(day => (
            <div key={day} className="day-header">{day}</div>
          ))}
          {days.map((dayData, index) => (
            <div key={index} className={`calendar-day ${dayData ? 'active' : 'empty'} ${dayData?.isToday ? 'today' : ''}`}>
              {dayData && (
                <>
                  <span className="day-number">{dayData.day}</span>
                  {dayData.hasStreak && !dayData.isFuture && <div className="day-streak">🔥</div>}
                </>
              )}
            </div>
          ))}
        </div>

        <button className="continue-button" onClick={() => navigate('/streaks/beginner')}>
          Continue
        </button>
      </div>

      <RobotEncouragement trigger="auto" customMessage={streakMsg} />
      <BottomNav />
    </div>
  );
};

export default Calendar;
