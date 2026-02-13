import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';
import logo from '../assets/images/logo.png';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Store reset email for flow
    localStorage.setItem('devix_reset_email', email);
    setSent(true);
    setTimeout(() => navigate('/reset-password'), 2000);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo"><img src={logo} alt="Devix Logo" /></div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-header">
            <h1>Forgot Password?</h1>
            <h3>Enter your email to receive a reset code</h3>
          </div>
          {sent && (
            <div style={{ background: 'rgba(76,175,80,0.1)', border: '1px solid rgba(76,175,80,0.3)',
              color: '#4CAF50', padding: '12px 16px', borderRadius: '10px', marginBottom: '16px',
              textAlign: 'center', fontSize: '14px' }}>
              ✅ Reset code sent! Redirecting...
            </div>
          )}
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="Type your email address"
              value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <button type="submit" className="submit-button" disabled={sent}>
            {sent ? 'Sent!' : 'SEND RESET CODE'}
          </button>
        </form>
        <div className="auth-footer">
          <span>Remember your password?</span>
          <button onClick={() => navigate('/login')}>SIGN IN</button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
