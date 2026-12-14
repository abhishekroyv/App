import { useState } from 'react';

import './App.css'; // 2. Added CSS import (adjust filename if yours is named differently)

const API_URL = 'http://localhost:5000';

function App() {
  const [view, setView] = useState('login'); // 'login', 'register', or 'home'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedInUser, setLoggedInUser] = useState('');
  const [message, setMessage] = useState('');
  

    const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');

      setMessage(data.message);
      setView('login');
      setPassword('');
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      setLoggedInUser(data.username);
      setView('home');
      setUsername('');
      setPassword('');
    } catch (err) {
      setMessage(err.message);
    }
  };


  const handleLogout = () => {
    setLoggedInUser('');
    setView('login');
    setMessage('Logged out successfully.');
  };

  // --- HOME PAGE ---
  if (view === 'home') {
    return (
      <div className='container'>
        <h1>Welcome, {loggedInUser}!</h1>
        <p>You have successfully logged into the application.</p>
        <button onClick={handleLogout} className='button'>Logout</button>
      </div>
    );
  }

  // --- LOGIN & REGISTER PAGES ---
  return (
    <div className='container'>
      <h2>{view === 'login' ? 'Login' : 'Register'}</h2>
      {message && <p style={{ color: 'blue' }}>{message}</p>}

      <form onSubmit={view === 'login' ? handleLogin : handleRegister} className='form'>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className='input'
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className='input'
        />
        <button type="submit" className='button'>
          {view === 'login' ? 'Login' : 'Register'}
        </button>
      </form>

      <p>
        {view === 'login' ? "Don't have an account? " : 'Already have an account? '}
        <button
          type="button"
          onClick={() => {
            setView(view === 'login' ? 'register' : 'login');
            setMessage('');
          }}
          className='linkButton'
        >
          {view === 'login' ? 'Register here' : 'Login here'}
        </button>
      </p>
    </div>
  );
}

export default App;
