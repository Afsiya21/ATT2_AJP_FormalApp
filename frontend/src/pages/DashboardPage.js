import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutUser, getUserFromToken } from '../services/authService';

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = getUserFromToken();
    if (userData) {
      setUser(userData);
    }
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      {/* Navigation Bar */}
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="12" fill="url(#nav-grad)" />
            <path d="M12 20L18 26L28 14" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <defs>
              <linearGradient id="nav-grad" x1="0" y1="0" x2="40" y2="40">
                <stop stopColor="#6366f1" />
                <stop offset="1" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
          <span>MERN Auth</span>
        </div>
        <button onClick={handleLogout} className="logout-button">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
            <polyline points="16,17 21,12 16,7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </nav>


      <main className="dashboard-main">
        <div className="welcome-section">
          <div className="welcome-avatar">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <h1>
            Welcome, <span className="gradient-text">{user?.name || 'User'}</span>!
          </h1>
          <p className="welcome-subtitle">You've successfully authenticated. Here's your profile info.</p>
        </div>

        <div className="info-cards">
          <div className="info-card">
            <div className="info-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div className="info-card-content">
              <span className="info-label">Full Name</span>
              <span className="info-value">{user?.name || 'N/A'}</span>
            </div>
          </div>

          <div className="info-card">
            <div className="info-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div className="info-card-content">
              <span className="info-label">Email Address</span>
              <span className="info-value">{user?.email || 'N/A'}</span>
            </div>
          </div>

          <div className="info-card">
            <div className="info-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
            </div>
            <div className="info-card-content">
              <span className="info-label">User ID</span>
              <span className="info-value info-value-small">{user?.id || 'N/A'}</span>
            </div>
          </div>

          <div className="info-card">
            <div className="info-card-icon status-active">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22,4 12,14.01 9,11.01" />
              </svg>
            </div>
            <div className="info-card-content">
              <span className="info-label">Status</span>
              <span className="info-value">
                <span className="status-badge">Authenticated</span>
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
