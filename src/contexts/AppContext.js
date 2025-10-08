import React, { createContext, useContext, useState, useEffect } from 'react';
import { calculateXP, getNextLevelXP, generateId } from '../utils/helpers';
import { checkAchievements, achievements } from '../utils/achievements';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Core State
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [currentView, setCurrentView] = useState('list'); // list, kanban, calendar, timeline
  const [selectedProject, setSelectedProject] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // User Stats
  const [userLevel, setUserLevel] = useState(1);
  const [totalXP, setTotalXP] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalCompleted, setTotalCompleted] = useState(0);
  const [highPriorityCompleted, setHighPriorityCompleted] = useState(0);
  const [projectsCompleted, setProjectsCompleted] = useState(0);

  // Achievements & Gamification
  const [userAchievements, setUserAchievements] = useState(achievements);
  const [showCelebration, setShowCelebration] = useState(false);
  const [recentAchievement, setRecentAchievement] = useState(null);

  // Theme & Preferences
  const [currentTheme, setCurrentTheme] = useState('default');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Pomodoro Timer
  const [pomodoroActive, setPomodoroActive] = useState(false);
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60); // 25 minutes
  const [pomodoroTask, setPomodoroTask] = useState(null);

  // Load data from localStorage
  useEffect(() => {
    const loadData = () => {
      try {
        const savedTasks = JSON.parse(localStorage.getItem('adv-todo-tasks') || '[]');
        const savedProjects = JSON.parse(localStorage.getItem('adv-todo-projects') || '[]');
        const savedXP = parseInt(localStorage.getItem('adv-todo-xp') || '0');
        const savedLevel = parseInt(localStorage.getItem('adv-todo-level') || '1');
        const savedStreak = parseInt(localStorage.getItem('adv-todo-streak') || '0');
        const savedCompleted = parseInt(localStorage.getItem('adv-todo-completed') || '0');
        const savedHighPriority = parseInt(localStorage.getItem('adv-todo-high-priority') || '0');
        const savedProjectsCompleted = parseInt(localStorage.getItem('adv-todo-projects-completed') || '0');
        const savedTheme = localStorage.getItem('adv-todo-theme') || 'default';
        const savedAchievements = JSON.parse(localStorage.getItem('adv-todo-achievements') || JSON.stringify(achievements));

        setTasks(savedTasks);
        setProjects(savedProjects);
        setTotalXP(savedXP);
        setUserLevel(savedLevel);
        setStreak(savedStreak);
        setTotalCompleted(savedCompleted);
        setHighPriorityCompleted(savedHighPriority);
        setProjectsCompleted(savedProjectsCompleted);
        setCurrentTheme(savedTheme);
        setUserAchievements(savedAchievements);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('adv-todo-tasks', JSON.stringify(tasks));
    localStorage.setItem('adv-todo-projects', JSON.stringify(projects));
    localStorage.setItem('adv-todo-xp', totalXP.toString());
    localStorage.setItem('adv-todo-level', userLevel.toString());
    localStorage.setItem('adv-todo-streak', streak.toString());
    localStorage.setItem('adv-todo-completed', totalCompleted.toString());
    localStorage.setItem('adv-todo-high-priority', highPriorityCompleted.toString());
    localStorage.setItem('adv-todo-projects-completed', projectsCompleted.toString());
    localStorage.setItem('adv-todo-theme', currentTheme);
    localStorage.setItem('adv-todo-achievements', JSON.stringify(userAchievements));
  }, [tasks, projects, totalXP, userLevel, streak, totalCompleted, highPriorityCompleted, projectsCompleted, currentTheme, userAchievements]);

  // Check for level up
  useEffect(() => {
    const newLevel = Math.floor(totalXP / 100) + 1;
    if (newLevel > userLevel) {
      setUserLevel(newLevel);
      triggerCelebration('Level Up!');
    }
  }, [totalXP, userLevel]);

  // Check for new achievements
  useEffect(() => {
    const stats = {
      totalCompleted,
      streak,
      level: userLevel,
      highPriorityCompleted,
      projectsCompleted
    };

    const newAchievements = checkAchievements(stats);

    if (newAchievements.length > 0) {
      const updatedAchievements = userAchievements.map(achievement => {
        const found = newAchievements.find(a => a.id === achievement.id);
        return found || achievement;
      });

      setUserAchievements(updatedAchievements);
      setRecentAchievement(newAchievements[0]);
      triggerCelebration(`Achievement Unlocked: ${newAchievements[0].name}`);
    }
  }, [totalCompleted, streak, userLevel, highPriorityCompleted, projectsCompleted]);

  const triggerCelebration = (message) => {
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 4000);
  };

  // Task Management
  const addTask = (taskData) => {
    const newTask = {
      id: generateId(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
      timeSpent: 0,
      isRunning: false,
      subtasks: []
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (taskId, updates) => {
    setTasks(tasks.map(task => task.id === taskId ? { ...task, ...updates } : task));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const toggleTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const completed = !task.completed;
    updateTask(taskId, { completed });

    if (completed && !task.completed) {
      const xpGain = calculateXP(task.priority, task.timeSpent);
      setTotalXP(prev => prev + xpGain);
      setTotalCompleted(prev => prev + 1);

      if (task.priority === 'high') {
        setHighPriorityCompleted(prev => prev + 1);
      }

      updateStreak();
      triggerCelebration(`+${xpGain} XP!`);
    }
  };

  const addSubtask = (taskId, subtaskTitle) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const newSubtask = {
      id: generateId(),
      title: subtaskTitle,
      completed: false
    };

    updateTask(taskId, {
      subtasks: [...(task.subtasks || []), newSubtask]
    });
  };

  const toggleSubtask = (taskId, subtaskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const updatedSubtasks = task.subtasks.map(st =>
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );

    updateTask(taskId, { subtasks: updatedSubtasks });
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    const lastCompletion = localStorage.getItem('last-completion-date');

    if (lastCompletion === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (lastCompletion === yesterday.toDateString()) {
      setStreak(prev => prev + 1);
    } else {
      setStreak(1);
    }

    localStorage.setItem('last-completion-date', today);
  };

  // Project Management
  const addProject = (projectData) => {
    const newProject = {
      id: generateId(),
      ...projectData,
      createdAt: new Date().toISOString(),
      completed: false
    };
    setProjects([...projects, newProject]);
  };

  const updateProject = (projectId, updates) => {
    setProjects(projects.map(p => p.id === projectId ? { ...p, ...updates } : p));
  };

  const deleteProject = (projectId) => {
    setProjects(projects.filter(p => p.id !== projectId));
    setTasks(tasks.filter(t => t.projectId !== projectId));
  };

  const completeProject = (projectId) => {
    updateProject(projectId, { completed: true });
    setProjectsCompleted(prev => prev + 1);
    triggerCelebration('Project Completed! +50 XP');
    setTotalXP(prev => prev + 50);
  };

  // Filtered Tasks
  const getFilteredTasks = () => {
    return tasks.filter(task => {
      const matchesProject = selectedProject === 'all' || task.projectId === selectedProject;
      const matchesPriority = selectedPriority === 'all' || task.priority === selectedPriority;
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesProject && matchesPriority && matchesSearch;
    });
  };

  const value = {
    // State
    tasks,
    projects,
    currentView,
    selectedProject,
    selectedPriority,
    searchQuery,
    userLevel,
    totalXP,
    streak,
    totalCompleted,
    highPriorityCompleted,
    projectsCompleted,
    userAchievements,
    showCelebration,
    recentAchievement,
    currentTheme,
    sidebarOpen,
    pomodoroActive,
    pomodoroTime,
    pomodoroTask,

    // Actions
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    addSubtask,
    toggleSubtask,
    addProject,
    updateProject,
    deleteProject,
    completeProject,
    setCurrentView,
    setSelectedProject,
    setSelectedPriority,
    setSearchQuery,
    setCurrentTheme,
    setSidebarOpen,
    setPomodoroActive,
    setPomodoroTime,
    setPomodoroTask,
    getFilteredTasks,
    getNextLevelXP: () => getNextLevelXP(userLevel),
    triggerCelebration
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};