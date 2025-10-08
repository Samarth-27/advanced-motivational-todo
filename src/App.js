import React, { useEffect } from 'react';
import { useApp } from './contexts/AppContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import TaskCard from './components/TaskCard';
import AddTaskForm from './components/AddTaskForm';
import KanbanBoard from './components/KanbanBoard';
import CalendarView from './components/CalendarView';
import TimelineView from './components/TimelineView';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import PomodoroTimer from './components/PomodoroTimer';
import MotivationalQuotes from './components/MotivationalQuotes';
import AchievementBadges from './components/AchievementBadges';
import ThemeCustomizer from './components/ThemeCustomizer';
import PriorityFilter from './components/PriorityFilter';
import Confetti from 'react-confetti';
import { applyTheme } from './utils/themeOptions';
import { sortTasks } from './utils/helpers';
import './styles/App.css';
import './styles/animations.css';

const App = () => {
  const { 
    currentView, 
    showCelebration, 
    currentTheme,
    getFilteredTasks,
    recentAchievement,
    sidebarOpen
  } = useApp();

  useEffect(() => {
    applyTheme(currentTheme);
  }, [currentTheme]);

  const filteredTasks = getFilteredTasks();

  const renderView = () => {
    switch (currentView) {
      case 'kanban':
        return <KanbanBoard tasks={filteredTasks} />;
      case 'calendar':
        return <CalendarView tasks={filteredTasks} />;
      case 'timeline':
        return <TimelineView tasks={filteredTasks} />;
      default:
        return (
          <div className="list-view">
            <div className="tasks-grid">
              {sortTasks(filteredTasks).map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
              {filteredTasks.length === 0 && (
                <div className="empty-state">
                  <div className="empty-icon">📋</div>
                  <h3>No tasks found</h3>
                  <p>Create your first task to get started!</p>
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="app-container">
      {showCelebration && <Confetti numberOfPieces={200} recycle={false} />}
      
      {recentAchievement && (
        <div className="achievement-popup">
          <span className="achievement-icon">{recentAchievement.icon}</span>
          <div className="achievement-content">
            <h4>Achievement Unlocked!</h4>
            <p>{recentAchievement.name}</p>
          </div>
        </div>
      )}

      <Header />
      
      <div className="app-body">
        <Sidebar />
        
        <main className={`main-content ${!sidebarOpen ? 'sidebar-closed' : ''}`}>
          <div className="content-header">
            <AddTaskForm />
            <div className="content-actions">
              <PriorityFilter />
              <ThemeCustomizer />
            </div>
          </div>

          <div className="content-grid">
            <div className="main-view">
              {renderView()}
            </div>

            <div className="right-panel">
              <MotivationalQuotes />
              <PomodoroTimer />
              <AnalyticsDashboard />
              <AchievementBadges />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
