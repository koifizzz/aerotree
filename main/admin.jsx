import React, { useState } from 'react';
import aeroLogo from './aero-logo.svg';

// Demo login screen: it checks for non-empty fields but does not authenticate with a server.
export const AdminLogin = () => {
  const [burstKey, setBurstKey] = useState(0);
  const [burstActive, setBurstActive] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const hasCredentials = username.trim().length > 0 && password.trim().length > 0;

  const handleLogin = (event) => {
    event.preventDefault();
    if (hasCredentials) {
      // This is navigation only; production login should verify credentials through a backend.
      window.location.assign('/admin-dashboard.html');
    }
  };

  return (
    <main className="adminlogin">
      <a className="backButton" href="/">
        Back
      </a>
      <section className="content">
        <i className="welcome">Welcome</i>
        <h1 className="aeroTreeAdmin">Aero Tree Admin Login</h1>
        <form className="loginFields" onSubmit={handleLogin}>
          <input
            className="username"
            type="text"
            name="username"
            aria-label="Username"
            placeholder="Username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
          <input
            className="password"
            type="password"
            name="password"
            aria-label="Password"
            placeholder="Password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button className="loginButton" type="submit" disabled={!hasCredentials}>
            Login
          </button>
        </form>
      </section>
      <button
        className="logoButton"
        type="button"
        aria-label="Play Aero Tree logo particle animation"
        onClick={() => {
          setBurstKey((key) => key + 1);
          setBurstActive(true);
        }}
      >
        <img className="aeroLogo" src={aeroLogo} alt="" />
        <span
          key={burstKey}
          className={`particles ${burstActive ? 'particlesActive' : ''}`}
          onAnimationEnd={() => setBurstActive(false)}
          aria-hidden="true"
        >
          {Array.from({ length: 8 }, (_, index) => (
            <span className="particle" key={index} />
          ))}
        </span>
      </button>
      <div className="footer" />
    </main>
  );
};

export default AdminLogin;
