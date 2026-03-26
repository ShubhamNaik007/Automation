import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function SignUp() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirm: '', agree: false });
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
        <div className="auth-desc">Join thousands of QA teams<br /><span>automating tests with AI</span></div>
      </div>
      <div className="auth-form-container">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-title">Create Account</div>
          <div className="auth-form-sub">Start automating your tests today</div>
          <div className="auth-form-row">
            <div style={{ flex: 1, marginRight: 8 }}>
              <label>First Name *</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} required />
            </div>
            <div style={{ flex: 1 }}>
              <label>Last Name *</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} required />
            </div>
          </div>
          <label>Email Address *</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john.doe@company.com" />
          <label>Password *</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} required minLength={8} />
          <label>Confirm Password *</label>
          <input name="confirm" type="password" value={form.confirm} onChange={handleChange} required minLength={8} />
          <div className="auth-form-row">
            <label><input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} required /> I agree to the <span className="auth-link">Terms</span> and <span className="auth-link">Privacy Policy</span></label>
          </div>
          <button className="auth-btn" type="submit">Create Account</button>
          <div className="auth-form-footer">
            Already have an account? <span className="auth-link" onClick={() => navigate('/login')}>Sign In</span>
          </div>
        </form>
      </div>
    </div>
  );
}
