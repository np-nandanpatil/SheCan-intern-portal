import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <Link to="/dashboard">She Can Intern Portal</Link>
        </div>
        
        <div className="nav-links">
          <Link 
            to="/dashboard" 
            className={location.pathname === '/dashboard' ? 'active' : ''}
          >
            Dashboard
          </Link>
          <Link 
            to="/leaderboard" 
            className={location.pathname === '/leaderboard' ? 'active' : ''}
          >
            Leaderboard
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation; 