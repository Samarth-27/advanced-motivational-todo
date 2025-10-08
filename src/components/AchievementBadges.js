import React from 'react';
import { useApp } from '../contexts/AppContext';

const AchievementBadges = () => {
  const { userAchievements } = useApp();
  const unlocked = userAchievements.filter(a => a.unlocked);

  return (
    <div className="achievement-badges">
      <h3>🏆 Achievements</h3>
      <div className="badges-grid">
        {unlocked.slice(0, 6).map(achievement => (
          <div key={achievement.id} className="badge" title={achievement.description}>
            <span className="badge-icon">{achievement.icon}</span>
            <span className="badge-name">{achievement.name}</span>
          </div>
        ))}
      </div>
      <p className="badge-count">{unlocked.length} / {userAchievements.length} Unlocked</p>
    </div>
  );
};

export default AchievementBadges;
