import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

export default function Landing() {
  const [tab, setTab] = useState('signin');
  const [signIn, setSignIn] = useState({ email: '', password: '' });
  const [signUp, setSignUp] = useState({ firstName: '', lastName: '', email: '', password: '', confirm: '' });
  const navigate = useNavigate();

  function handleSignInChange(e) {
    const { name, value } = e.target;
    setSignIn(f => ({ ...f, [name]: value }));
  }
  function handleSignUpChange(e) {
    const { name, value } = e.target;
    setSignUp(f => ({ ...f, [name]: value }));
  }
  function handleSignIn(e) {
    e.preventDefault();
    navigate('/');
  }
  function handleSignUp(e) {
    e.preventDefault();
    navigate('/');
  }

  return (
    <div className="landing-page">
      <div className="landing-left">
        <div className="landing-logo">⚡ KATALYST</div>
        <div className="landing-title">AI-Powered Test Automation</div>
        <div className="landing-desc">Simple. Collaborative. Powerful.<br />
          <span style={{ color: '#fff', fontWeight: 400, fontSize: '1.1em' }}>
            <ul style={{ margin: '1em 0 0 1.2em', color: '#e0e7ff', fontWeight: 400, fontSize: '1em' }}>
              <li>Automate web testing with AI</li>
              <li>Collaborate with your team</li>
              <li>Track results and analytics</li>
            </ul>
          </span>
        </div>
      </div>
      <div className="landing-right">
        <div className="landing-tabs">
          <button className={tab === 'signin' ? 'active' : ''} onClick={() => setTab('signin')}>Sign In</button>
          <button className={tab === 'signup' ? 'active' : ''} onClick={() => setTab('signup')}>Sign Up</button>
        </div>
        {tab === 'signin' ? (
          <form className="landing-form" onSubmit={handleSignIn}>
            <div className="landing-form-title">Welcome Back</div>
            <label>Email Address *</label>
            <input name="email" type="email" value={signIn.email} onChange={handleSignInChange} required placeholder="john.doe@company.com" />
            <label>Password *</label>
            <input name="password" type="password" value={signIn.password} onChange={handleSignInChange} required />
            <button className="landing-btn" type="submit">Sign In</button>
          </form>
        ) : (
          <form className="landing-form" onSubmit={handleSignUp}>
            <div className="landing-form-title">Create Account</div>
            <div className="landing-form-row">
              <input name="firstName" value={signUp.firstName} onChange={handleSignUpChange} required placeholder="First Name" />
              <input name="lastName" value={signUp.lastName} onChange={handleSignUpChange} required placeholder="Last Name" />
            </div>
            <label>Email Address *</label>
            <input name="email" type="email" value={signUp.email} onChange={handleSignUpChange} required placeholder="john.doe@company.com" />
            <label>Password *</label>
            <input name="password" type="password" value={signUp.password} onChange={handleSignUpChange} required minLength={8} />
            <label>Confirm Password *</label>
            <input name="confirm" type="password" value={signUp.confirm} onChange={handleSignUpChange} required minLength={8} />
            <button className="landing-btn" type="submit">Create Account</button>
          </form>
        )}
      </div>
    </div>
  );
}
