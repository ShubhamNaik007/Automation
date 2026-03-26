import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // No backend validation, just navigate to dashboard
    navigate('/');
  }

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <div className="auth-logo">⚡</div>
        <div className="auth-title">KATALYST</div>
        <div className="auth-desc">AI-Powered Test Automation<br /><span>Simple. Collaborative. Powerful.</span></div>
      </div>
      <div className="auth-form-container">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-title">Welcome Back</div>
          <div className="auth-form-sub">Sign in to your account to continue</div>
          <label>Email Address *</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john.doe@company.com" />
          <label>Password *</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
          <div className="auth-form-row">
            <label><input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} /> Remember me</label>
            <span className="auth-link" style={{ marginLeft: 'auto' }}>Forgot Password?</span>
          </div>
          <button className="auth-btn" type="submit">Sign In</button>
          <div className="auth-form-footer">
            Don’t have an account? <span className="auth-link" onClick={() => navigate('/signup')}>Sign Up</span>
          </div>
        </form>
      </div>
    </div>
  );
}
