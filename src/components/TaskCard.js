import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import SubtaskList from './SubtaskList';
import { FaTrash, FaPlay, FaPause, FaClock, FaFlag, FaCheck, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { formatTime, formatDate, isOverdue, getDaysUntilDeadline } from '../utils/helpers';
import '../styles/TaskCard.css';

const TaskCard = ({ task }) => {
  const { toggleTask, deleteTask, updateTask, setPomodoroTask, setPomodoroActive } = useApp();
  const [isRunning, setIsRunning] = useState(false);
  const [timeSpent, setTimeSpent] = useState(task.timeSpent || 0);
  const [showSubtasks, setShowSubtasks] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTimeSpent(prev => {
          const newTime = prev + 1;
          updateTask(task.id, { timeSpent: newTime });
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, task.id, updateTask]);

  const handleToggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const handleStartPomodoro = () => {
    setPomodoroTask(task);
    setPomodoroActive(true);
  };

  const priorityColors = {
    high: '#ef4444',
    medium: '#f97316',
    low: '#10b981'
  };

  const overdue = isOverdue(task.deadline);
  const daysUntil = getDaysUntilDeadline(task.deadline);

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''} priority-${task.priority}`}>
      <div className="task-card-header">
        <button 
          className={`task-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={() => toggleTask(task.id)}
        >
          {task.completed && <FaCheck />}
        </button>
        
        <div className="task-main-content" onClick={() => setIsExpanded(!isExpanded)}>
          <h3 className="task-title">{task.title}</h3>
          {task.description && isExpanded && (
            <p className="task-description">{task.description}</p>
          )}
        </div>

        <button className="expand-button" onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
        </button>
      </div>

      <div className="task-card-body">
        <div className="task-meta">
          <span className="task-priority" style={{ backgroundColor: priorityColors[task.priority] }}>
            <FaFlag /> {task.priority}
          </span>
          
          {task.deadline && (
            <span className={`task-deadline ${overdue ? 'overdue' : ''}`}>
              <FaClock /> {formatDate(task.deadline)}
              {daysUntil !== null && !overdue && daysUntil <= 3 && (
                <span className="deadline-warning"> ({daysUntil}d left)</span>
              )}
              {overdue && <span className="overdue-label"> OVERDUE</span>}
            </span>
          )}
        </div>

        {isExpanded && (
          <>
            <div className="task-time">
              <span className="time-spent">
                <FaClock /> Time: {formatTime(timeSpent)}
              </span>
              <div className="task-actions">
                <button className="timer-button" onClick={handleToggleTimer}>
                  {isRunning ? <FaPause /> : <FaPlay />}
                </button>
                <button className="pomodoro-button" onClick={handleStartPomodoro}>
                  🍅 Pomodoro
                </button>
              </div>
            </div>

            {task.tags && task.tags.length > 0 && (
              <div className="task-tags">
                {task.tags.map((tag, index) => (
                  <span key={index} className="task-tag">{tag}</span>
                ))}
              </div>
            )}

            <SubtaskList taskId={task.id} subtasks={task.subtasks || []} />
          </>
        )}
      </div>

      <div className="task-card-footer">
        <button className="delete-button" onClick={() => deleteTask(task.id)}>
          <FaTrash /> Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
