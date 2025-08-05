import React, { useState, useEffect } from 'react';
import { getAllInterns } from '../firebase/firestore';
import './Leaderboard.css';

const Leaderboard = () => {
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterns = async () => {
      try {
        const data = await getAllInterns();
        setInterns(data);
      } catch (error) {
        console.error('Error fetching interns:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInterns();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const getRankIcon = (index) => {
    switch (index) {
      case 0:
        return '🥇';
      case 1:
        return '🥈';
      case 2:
        return '🥉';
      default:
        return `#${index + 1}`;
    }
  };

  if (loading) {
    return (
      <div className="leaderboard-container">
        <div className="loading">Loading leaderboard...</div>
      </div>
    );
  }

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-header">
        <h1>Fundraising Leaderboard</h1>
        <p>See how you rank among your fellow interns</p>
      </div>

      <div className="leaderboard-table">
        <div className="table-header">
          <div className="rank-header">Rank</div>
          <div className="intern-header">Intern</div>
          <div className="referral-header">Referral Code</div>
          <div className="amount-header">Amount Raised</div>
        </div>

        {interns.map((intern, index) => (
          <div key={intern.id} className="leaderboard-row">
            <div className="rank-cell">
              <span className="rank-icon">{getRankIcon(index)}</span>
            </div>
                            <div className="intern-cell">
                  <div className="intern-info">
                    <h3>{intern.name}</h3>
                    <p>{intern.email}</p>
                  </div>
                </div>
            <div className="referral-cell">
              <code>{intern.referralCode}</code>
            </div>
                         <div className="amount-cell">
               <span className="amount-value">{formatCurrency(intern.donationsRaised || 0)}</span>
             </div>
          </div>
        ))}
      </div>

      <div className="leaderboard-stats">
        <div className="stat-card">
          <h3>Total Participants</h3>
          <p>{interns.length}</p>
        </div>
                 <div className="stat-card">
           <h3>Total Raised</h3>
           <p>{formatCurrency(interns.reduce((sum, intern) => sum + (intern.donationsRaised || 0), 0))}</p>
         </div>
         <div className="stat-card">
           <h3>Average per Intern</h3>
           <p>{formatCurrency(interns.reduce((sum, intern) => sum + (intern.donationsRaised || 0), 0) / interns.length)}</p>
         </div>
      </div>
    </div>
  );
};

export default Leaderboard; 