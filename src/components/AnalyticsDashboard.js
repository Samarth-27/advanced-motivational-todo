import React from 'react';
import { useApp } from '../contexts/AppContext';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import '../styles/AnalyticsDashboard.css';

const AnalyticsDashboard = () => {
  const { tasks, totalCompleted, userLevel, totalXP, getNextLevelXP } = useApp();
  
  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const xpProgress = ((totalXP % 100) / 100) * 100;

  return (
    <div className="analytics-dashboard">
      <h3>📊 Statistics</h3>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h4>{totalCompleted}</h4>
            <p>Tasks Completed</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <h4>{tasks.filter(t => !t.completed).length}</h4>
            <p>Active Tasks</p>
          </div>
        </div>
      </div>

      <div className="progress-circle">
        <CircularProgressbar
          value={percentage}
          text={`${percentage}%`}
          styles={buildStyles({
            pathColor: '#6366f1',
            textColor: '#f1f5f9',
            trailColor: '#1e293b'
          })}
        />
        <p>Today's Progress</p>
      </div>

      <div className="xp-bar-container">
        <div className="xp-label">
          <span>Level {userLevel}</span>
          <span>{totalXP % 100} / {getNextLevelXP()}</span>
        </div>
        <div className="xp-bar">
          <div className="xp-fill" style={{ width: `${xpProgress}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
