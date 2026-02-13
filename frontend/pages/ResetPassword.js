import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';
import logo from '../assets/images/logo.png';

const ResetPassword = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setSuccess(true);
    localStorage.removeItem('devix_reset_email');
    setTimeout(() => navigate('/login'), 2000);
  };

  const EyeIcon = ({ open }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      {open
        ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></>
        : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></>
      }
    </svg>
  );

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo"><img src={logo} alt="Devix Logo" /></div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-header">
            <h1>Reset Password</h1>
            <h3>Enter your new password</h3>
          </div>
          {error && <div className="auth-error">{error}</div>}
          {success && (
            <div style={{ background: 'rgba(76,175,80,0.1)', border: '1px solid rgba(76,175,80,0.3)',
              color: '#4CAF50', padding: '12px 16px', borderRadius: '10px', marginBottom: '16px',
              textAlign: 'center', fontSize: '14px' }}>
              ✅ Password reset! Redirecting to login...
            </div>
          )}
          <div className="form-group">
            <label>New Password</label>
            <div className="password-input-wrapper">
              <input type={showPassword ? 'text' : 'password'} name="password"
                placeholder="Type your new password" value={formData.password}
                onChange={(e) => setFormData(p => ({ ...p, password: e.target.value }))} required />
              <button type="button" className="toggle-password-btn"
                onClick={() => setShowPassword(!showPassword)}>
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </div>
          <div className="form-group">
            <label>Confirm New Password</label>
            <div className="password-input-wrapper">
              <input type={showConfirm ? 'text' : 'password'} name="confirmPassword"
                placeholder="Confirm your new password" value={formData.confirmPassword}
                onChange={(e) => setFormData(p => ({ ...p, confirmPassword: e.target.value }))} required />
              <button type="button" className="toggle-password-btn"
                onClick={() => setShowConfirm(!showConfirm)}>
                <EyeIcon open={showConfirm} />
              </button>
            </div>
          </div>
          <button type="submit" className="submit-button" disabled={success}>
            {success ? 'Done!' : 'RESET PASSWORD'}
          </button>
        </form>
        <div className="auth-footer">
          <span>Back to</span>
          <button onClick={() => navigate('/login')}>SIGN IN</button>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
