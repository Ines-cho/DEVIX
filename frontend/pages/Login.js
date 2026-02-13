import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';
import logo from '../assets/images/logo.png';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields.');
      return;
    }
    login({ name: formData.email.split('@')[0], email: formData.email });
    navigate('/home');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <img src={logo} alt="Devix Logo" />
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-header">
            <h1>Sign in</h1>
            <h3>Give credentials to sign in your account</h3>
          </div>
          {error && <div className="auth-error">{error}</div>}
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
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {showPassword
                    ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></>
                    : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></>
                  }
                </svg>
              </button>
            </div>
          </div>
          <div className="remember-forgot">
            <div className="remember-me">
              <label className="toggle">
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                <svg className="toggle-svg" width="43" height="40" viewBox="0 0 43 40" fill="none">
                  <rect className={`bg ${rememberMe ? 'checked' : ''}`} opacity="0.25" x="3.56787" y="10.2778"
                    width="35.6779" height="19.4444" rx="9.72222" fill="#1E252D" />
                  <ellipse className={`circle ${rememberMe ? 'checked' : ''}`}
                    cx={rememberMe ? '29.5' : '13.9796'} cy="19.9998" rx="8.32484" ry="7.77778" fill="white" />
                </svg>
              </label>
              <span>Remember me</span>
            </div>
            <button type="button" className="forgot-password" onClick={() => navigate('/forgot-password')}>
              Forgot password?
            </button>
          </div>
          <button type="submit" className="submit-button">SIGN IN</button>
        </form>
        <div className="auth-footer">
          <span>Don't have an account?</span>
          <button onClick={() => navigate('/signup')}>SIGN UP</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
