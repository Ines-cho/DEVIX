import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';
import logo from '../assets/images/logo.png';

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', confirmPassword: ''
  });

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
    // Store pending user for verification flow
    localStorage.setItem('devix_pending_user', JSON.stringify({
      name: formData.fullName, email: formData.email
    }));
    navigate('/email-verification');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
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
            <h1>Sign up</h1>
            <h3>Create your account to get started</h3>
          </div>
          {error && <div className="auth-error">{error}</div>}
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="fullName" placeholder="Type your full name"
              value={formData.fullName} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="Type your email address"
              value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="password-input-wrapper">
              <input type={showPassword ? 'text' : 'password'} name="password"
                placeholder="Type your password" value={formData.password}
                onChange={handleChange} required />
              <button type="button" className="toggle-password-btn"
                onClick={() => setShowPassword(!showPassword)}>
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <div className="password-input-wrapper">
              <input type={showConfirm ? 'text' : 'password'} name="confirmPassword"
                placeholder="Confirm your password" value={formData.confirmPassword}
                onChange={handleChange} required />
              <button type="button" className="toggle-password-btn"
                onClick={() => setShowConfirm(!showConfirm)}>
                <EyeIcon open={showConfirm} />
              </button>
            </div>
          </div>
          <button type="submit" className="submit-button">SIGN UP</button>
        </form>
        <div className="auth-footer">
          <span>Already have an account?</span>
          <button onClick={() => navigate('/login')}>SIGN IN</button>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
