import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import RobotEncouragement from '../components/RobotEncouragement';
import logo from '../assets/images/logo.png';
import './LogicPuzzle.css';

const ITEM_TYPES = [
  { type: 'cloud', emoji: '☁️' },
  { type: 'bolt', emoji: '⚡' },
  { type: 'fire', emoji: '🔥' },
  { type: 'water', emoji: '💧' },
];

const TARGET_COMBOS = 4;

const generateGrid = () =>
  ITEM_TYPES.flatMap(t => [0,1,2].map(i => ({
    id: `${t.type}-${i}-${Math.random().toString(36).slice(2)}`,
    type: t.type,
    emoji: t.emoji,
  }))).sort(() => Math.random() - 0.5);

const LogicPuzzle = () => {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [level] = useState(1);
  const [grid, setGrid] = useState(() => generateGrid());
  const [selected, setSelected] = useState([]);
  const [combos, setCombos] = useState(0);
  const [flash, setFlash] = useState(null);
  const [robotMsg, setRobotMsg] = useState(null);
  const combosRef = useRef(0);

  const handleItemClick = useCallback((item) => {
    setSelected(prev => {
      if (prev.find(s => s.id === item.id)) return prev.filter(s => s.id !== item.id);
      if (prev.length >= 3) return prev;
      const newSel = [...prev, item];

      if (newSel.length === 3) {
        const allSame = newSel.every(i => i.type === newSel[0].type);
        if (allSame) {
          const nextCombos = combosRef.current + 1;
          combosRef.current = nextCombos;
          setFlash('success');
          setScore(s => s + 150);
          setCombos(nextCombos);
          if (nextCombos >= TARGET_COMBOS) {
            setTimeout(() => navigate('/level-complete'), 700);
          }
          setTimeout(() => {
            setGrid(g => g.filter(i => !newSel.find(s => s.id === i.id)));
            setFlash(null);
            if (nextCombos === 1) setRobotMsg('🎉 First combo! Keep matching!');
            else if (nextCombos === 2) setRobotMsg('🔥 Two combos! You\'re on fire!');
            else if (nextCombos === 3) setRobotMsg('⚡ Almost there! One more!');
          }, 500);
          return [];
        } else {
          setFlash('fail');
          setTimeout(() => setFlash(null), 600);
          return [];
        }
      }
      return newSel;
    });
  }, [navigate]);

  useEffect(() => {
    if (grid.length < 4 && combosRef.current < TARGET_COMBOS) {
      setTimeout(() => setGrid(generateGrid()), 400);
    }
  }, [grid]);

  const progressPct = Math.round((combos / TARGET_COMBOS) * 100);

  return (
    <div className="mobile-container puzzle-container">
      <div className="puzzle-header">
        <button className="back-button" onClick={() => navigate(-1)}>‹</button>
        <img src={logo} alt="Neural" className="puzzle-logo" />
        <div style={{ width: '32px' }} />
      </div>

      <div className="puzzle-content">
        <div className="puzzle-info">
          <div className="info-badge">
            <span className="info-label">Level {level}</span>
            <span className="info-icon">🎯</span>
          </div>
          <div className="info-badge score">
            <span className="info-icon">⭐</span>
            <span className="info-label">{score}</span>
          </div>
        </div>

        <div className="puzzle-progress-bar">
          <div className="puzzle-progress-fill" style={{ width: `${progressPct}%` }} />
          <span className="puzzle-progress-text">{combos}/{TARGET_COMBOS} combos</span>
        </div>

        <div className={`puzzle-grid ${flash === 'success' ? 'flash-success' : flash === 'fail' ? 'flash-fail' : ''}`}>
          {grid.map((item, index) => (
            <div key={item.id}
              className={`puzzle-item ${selected.find(s => s.id === item.id) ? 'selected' : ''}`}
              style={{ animationDelay: `${index * 0.04}s` }}
              onClick={() => handleItemClick(item)}>
              <span className="puzzle-emoji">{item.emoji}</span>
            </div>
          ))}
        </div>

        <div className="puzzle-hint">
          <p>Select 3 matching symbols to score!</p>
          <div className="selected-preview">
            {[0, 1, 2].map(i => (
              <div key={i} className={`preview-slot ${selected[i] ? 'filled' : ''}`}>
                {selected[i] ? selected[i].emoji : '?'}
              </div>
            ))}
          </div>
        </div>

        <div className="puzzle-targets">
          {ITEM_TYPES.map((item) => (
            <div key={item.type} className="target-item">
              <div className="target-circle">
                <span className="target-emoji">{item.emoji}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {robotMsg && (
        <RobotEncouragement trigger="manual" customMessage={robotMsg} key={robotMsg} />
      )}
      <BottomNav />
    </div>
  );
};

export default LogicPuzzle;
