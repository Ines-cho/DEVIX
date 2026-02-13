import React, { useState, useEffect, useCallback } from 'react';
import './RobotEncouragement.css';

const MESSAGES = [
  { text: "💪 Keep it up! You're doing great!", emoji: "🤖" },
  { text: "⭐ Remember your meds today!", emoji: "🤖" },
  { text: "🔥 Streak on fire! Don't stop now!", emoji: "🤖" },
  { text: "✅ One pill at a time — you got this!", emoji: "🤖" },
  { text: "🌟 Your health is your superpower!", emoji: "🤖" },
  { text: "🎯 Consistency is the key to wellness!", emoji: "🤖" },
  { text: "💊 Time for your meds? I'll remind you!", emoji: "🤖" },
  { text: "🏆 Champions take their meds every day!", emoji: "🤖" },
  { text: "❤️ Taking care of yourself is brave!", emoji: "🤖" },
  { text: "🚀 Another day, another win for your health!", emoji: "🤖" },
];

// Get a message based on time of day for relevance
const getContextMessage = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 9) return "🌅 Good morning! Start your day with your meds!";
  if (hour >= 9 && hour < 12) return "☀️ Morning check — did you take your pills?";
  if (hour >= 12 && hour < 14) return "🌞 Lunch time! Some meds go well with meals.";
  if (hour >= 14 && hour < 18) return "⏰ Afternoon reminder — stay on track!";
  if (hour >= 18 && hour < 21) return "🌆 Evening — don't forget your night meds!";
  return "🌙 Before bed — did you complete today's meds?";
};

const RobotEncouragement = ({ trigger = 'auto', customMessage = null }) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [animating, setAnimating] = useState(false);

  const showMessage = useCallback((msg) => {
    setMessage(msg || getContextMessage());
    setVisible(true);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 600);
    setTimeout(() => {
      setVisible(false);
    }, 4500);
  }, []);

  useEffect(() => {
    if (trigger === 'auto') {
      // Show after 2s on mount
      const initial = setTimeout(() => {
        showMessage(customMessage);
      }, 2000);
      // Then every 45s show a random message
      const interval = setInterval(() => {
        const random = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
        showMessage(random.text);
      }, 45000);
      return () => { clearTimeout(initial); clearInterval(interval); };
    }
  }, [trigger, customMessage, showMessage]);

  // Expose show method via trigger prop for manual calls
  useEffect(() => {
    if (trigger === 'manual' && customMessage) {
      showMessage(customMessage);
    }
  }, [trigger, customMessage, showMessage]);

  if (!visible) return null;

  return (
    <div className={`robot-bubble ${animating ? 'robot-enter' : ''}`}>
      <div className="robot-avatar">
        <span className="robot-face">🤖</span>
        <div className="robot-glow" />
      </div>
      <div className="robot-message">
        <p>{message}</p>
        <button className="robot-close" onClick={() => setVisible(false)}>✕</button>
      </div>
    </div>
  );
};

// Hook for triggering robot from anywhere
export const useRobot = () => {
  const [robotMsg, setRobotMsg] = useState(null);

  const encourage = useCallback((msg) => {
    setRobotMsg(null);
    setTimeout(() => setRobotMsg(msg || MESSAGES[Math.floor(Math.random() * MESSAGES.length)].text), 50);
  }, []);

  return { robotMsg, encourage };
};

export default RobotEncouragement;
