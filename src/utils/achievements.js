export const achievements = [
  { id: 'first_task', name: 'First Steps', description: 'Complete your first task', icon: '🎯', xpRequired: 0, unlocked: false },
  { id: 'task_5', name: 'Getting Started', description: 'Complete 5 tasks', icon: '🚀', xpRequired: 50, unlocked: false },
  { id: 'task_25', name: 'Productive', description: 'Complete 25 tasks', icon: '⭐', xpRequired: 250, unlocked: false },
  { id: 'task_50', name: 'Task Master', description: 'Complete 50 tasks', icon: '👑', xpRequired: 500, unlocked: false },
  { id: 'task_100', name: 'Legend', description: 'Complete 100 tasks', icon: '🏆', xpRequired: 1000, unlocked: false },
  { id: 'streak_3', name: 'Building Habits', description: '3-day streak', icon: '🔥', xpRequired: 0, unlocked: false },
  { id: 'streak_7', name: 'Week Warrior', description: '7-day streak', icon: '💪', xpRequired: 0, unlocked: false },
  { id: 'streak_30', name: 'Monthly Master', description: '30-day streak', icon: '🎖️', xpRequired: 0, unlocked: false },
  { id: 'level_5', name: 'Rising Star', description: 'Reach level 5', icon: '⚡', xpRequired: 500, unlocked: false },
  { id: 'level_10', name: 'Power User', description: 'Reach level 10', icon: '💎', xpRequired: 1000, unlocked: false },
  { id: 'high_priority_10', name: 'Urgent Master', description: 'Complete 10 high priority tasks', icon: '🎪', xpRequired: 300, unlocked: false },
  { id: 'project_3', name: 'Project Manager', description: 'Complete 3 projects', icon: '📊', xpRequired: 200, unlocked: false }
];

export const checkAchievements = (stats) => {
  const unlockedAchievements = [];
  
  achievements.forEach(achievement => {
    if (!achievement.unlocked) {
      let shouldUnlock = false;
      
      if (achievement.id.startsWith('task_')) {
        const required = parseInt(achievement.id.split('_')[1]);
        shouldUnlock = stats.totalCompleted >= required;
      } else if (achievement.id.startsWith('streak_')) {
        const required = parseInt(achievement.id.split('_')[1]);
        shouldUnlock = stats.streak >= required;
      } else if (achievement.id.startsWith('level_')) {
        const required = parseInt(achievement.id.split('_')[1]);
        shouldUnlock = stats.level >= required;
      } else if (achievement.id === 'first_task') {
        shouldUnlock = stats.totalCompleted >= 1;
      } else if (achievement.id === 'high_priority_10') {
        shouldUnlock = stats.highPriorityCompleted >= 10;
      } else if (achievement.id === 'project_3') {
        shouldUnlock = stats.projectsCompleted >= 3;
      }
      
      if (shouldUnlock) {
        unlockedAchievements.push({ ...achievement, unlocked: true });
      }
    }
  });
  
  return unlockedAchievements;
};