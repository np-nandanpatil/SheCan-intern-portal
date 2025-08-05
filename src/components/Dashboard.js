import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getRewards } from '../firebase/firestore';
import './Dashboard.css';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [rewards, setRewards] = useState([]);

  // Use donationsRaised instead of amountRaised
  const amountRaised = currentUser.donationsRaised || 0;

  useEffect(() => {
    if (currentUser) {
      const userRewards = getRewards(amountRaised);
      setRewards(userRewards);
    }
  }, [currentUser, amountRaised]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  if (!currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="user-info">
          <div>
            <h1>Welcome, {currentUser.name}!</h1>
            <p className="user-email">{currentUser.email}</p>
          </div>
        </div>
        <button onClick={logout} className="logout-button">
          Logout
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="stats-card">
          <h2>Your Fundraising Stats</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">{formatCurrency(amountRaised)}</div>
              <div className="stat-label">Total Raised</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{currentUser.referralCode}</div>
              <div className="stat-label">Referral Code</div>
            </div>
          </div>
        </div>

        <div className="rewards-card">
          <h2>Your Rewards</h2>
          <div className="rewards-grid">
            {rewards.map((reward) => (
              <div
                key={reward.id}
                className={`reward-item ${reward.unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="reward-icon">{reward.icon}</div>
                <div className="reward-info">
                  <h3>{reward.name}</h3>
                  <p>{reward.description}</p>
                </div>
                <div className="reward-status">
                  {reward.unlocked ? '✓ Unlocked' : '🔒 Locked'}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="progress-card">
          <h2>Progress to Next Reward</h2>
          <div className="progress-info">
            {(() => {
              const nextReward = rewards.find(r => !r.unlocked);
              if (!nextReward) {
                return <p>🎉 Congratulations! You've unlocked all rewards!</p>;
              }
              
                             const progress = (amountRaised / nextReward.threshold) * 100;
               const remaining = nextReward.threshold - amountRaised;
              
              return (
                <>
                  <p>Next: {nextReward.name}</p>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>
                                     <p className="progress-text">
                     {formatCurrency(amountRaised)} / {formatCurrency(nextReward.threshold)}
                    {remaining > 0 && (
                      <span className="remaining">
                        (${remaining} more needed)
                      </span>
                    )}
                  </p>
                </>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 