import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';
import logo from '../assets/images/logo.png';

const EmailVerification = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [code, setCode] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const inputRefs = [useRef(), useRef(), useRef(), useRef()];

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    if (value.length > 1) value = value[0];
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    if (value && index < 3) inputRefs[index + 1].current.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (pasted.length === 4) {
      setCode(pasted.split(''));
      inputRefs[3].current.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const verificationCode = code.join('');
    if (verificationCode.length < 4) {
      setError('Please enter the 4-digit code.');
      return;
    }
    // Accept any 4-digit code for demo
    const pending = JSON.parse(localStorage.getItem('devix_pending_user') || '{}');
    login(pending.email ? pending : undefined);
    localStorage.removeItem('devix_pending_user');
    navigate('/home');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo"><img src={logo} alt="Devix Logo" /></div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-header">
            <h1>Email Verification</h1>
            <h3>Enter the 4-digit code sent to your email</h3>
          </div>
          {error && <div className="auth-error">{error}</div>}
          <div className="verification-inputs" onPaste={handlePaste}>
            {code.map((digit, index) => (
              <input key={index} ref={inputRefs[index]} type="text"
                maxLength="1" value={digit} inputMode="numeric"
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)} />
            ))}
          </div>
          <button type="submit" className="submit-button">VERIFY</button>
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <span style={{ color: 'var(--text-light)', fontSize: '14px' }}>Didn't receive the code? </span>
            <button type="button" style={{ background: 'none', border: 'none', color: 'var(--primary)',
              fontWeight: '600', cursor: 'pointer', fontSize: '14px' }}
              onClick={() => { setCode(['', '', '', '']); setError(''); inputRefs[0].current.focus(); }}>
              Resend
            </button>
          </div>
        </form>
        <div className="auth-footer">
          <span>Wrong account?</span>
          <button onClick={() => navigate('/signup')}>SIGN UP</button>
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;
