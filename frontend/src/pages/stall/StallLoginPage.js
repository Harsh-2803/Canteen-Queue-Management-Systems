import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './StallLoginPage.css';

function StallLoginPage() {
  const navigate = useNavigate();
  const [stallId, setStallId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // Simple authentication (In production, use proper backend authentication)
    if (stallId && password) {
      // Store stall info in localStorage
      localStorage.setItem('stallId', stallId);
      localStorage.setItem('isStallAuthenticated', 'true');
      navigate('/stall/dashboard');
    } else {
      setError('Please enter stall ID and password');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🍽️ Stall Login</h1>
          <p>Access your stall dashboard</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Stall ID</label>
            <select
              value={stallId}
              onChange={(e) => setStallId(e.target.value)}
              required
            >
              <option value="">Select your stall</option>
              <option value="1">South Indian Stall</option>
              <option value="2">North Indian Stall</option>
              <option value="3">Beverages & Snacks</option>
            </select>
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="error">{error}</div>}

          <button type="submit" className="btn btn-primary btn-block">
            Login to Dashboard
          </button>
        </form>

        <div className="login-footer">
          <p>Demo credentials: Any stall ID with any password</p>
        </div>
      </div>
    </div>
  );
}

export default StallLoginPage;
