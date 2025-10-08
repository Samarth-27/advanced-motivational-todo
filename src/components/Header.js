import React from 'react';
import { useApp } from '../contexts/AppContext';
import { FaRocket, FaStar, FaBolt, FaFire, FaBars, FaSearch } from 'react-icons/fa';
import '../styles/Header.css';

const Header = () => {
  const { userLevel, totalXP, streak, sidebarOpen, setSidebarOpen, searchQuery, setSearchQuery, getNextLevelXP } = useApp();

  const xpProgress = (totalXP % 100) / 100 * 100;

  return (
    <header className="app-header">
      <div className="header-left">
        <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
          <FaBars />
        </button>
        <h1 className="app-logo">
          <FaRocket className="logo-icon" />
          <span className="logo-text">TaskMaster Pro</span>
        </h1>
      </div>

      <div className="header-center">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="header-right">
        <div className="user-stats-header">
          <div className="stat-item">
            <FaStar className="stat-icon" />
            <div className="stat-content">
              <span className="stat-label">Level</span>
              <span className="stat-value">{userLevel}</span>
            </div>
          </div>

          <div className="stat-item">
            <FaBolt className="stat-icon" />
            <div className="stat-content">
              <span className="stat-label">XP</span>
              <span className="stat-value">{totalXP}</span>
            </div>
            <div className="xp-progress-bar">
              <div className="xp-progress-fill" style={{ width: `${xpProgress}%` }}></div>
            </div>
          </div>

          <div className="stat-item">
            <FaFire className="stat-icon fire" />
            <div className="stat-content">
              <span className="stat-label">Streak</span>
              <span className="stat-value">{streak}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
