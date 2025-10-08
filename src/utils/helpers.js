export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }
  return `${secs}s`;
};

export const isOverdue = (deadline) => {
  if (!deadline) return false;
  return new Date(deadline) < new Date();
};

export const getDaysUntilDeadline = (deadline) => {
  if (!deadline) return null;
  const days = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
  return days;
};

export const calculateXP = (priority, timeSpent) => {
  const baseXP = { high: 30, medium: 20, low: 10 };
  const timeBonus = Math.floor(timeSpent / 300); // Bonus XP per 5 minutes
  return baseXP[priority] + timeBonus;
};

export const getNextLevelXP = (level) => {
  return level * 100;
};

export const sortTasks = (tasks, sortBy = 'priority') => {
  const priorityOrder = { high: 3, medium: 2, low: 1 };
  
  return [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed - b.completed;
    }
    
    switch (sortBy) {
      case 'priority':
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'deadline':
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      case 'created':
        return new Date(b.createdAt) - new Date(a.createdAt);
      default:
        return 0;
    }
  });
};

export const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};