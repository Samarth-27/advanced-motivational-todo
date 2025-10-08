import React from 'react';
import { formatDate } from '../utils/helpers';
import '../styles/CalendarView.css';

const CalendarView = ({ tasks }) => {
  const tasksWithDeadlines = tasks.filter(t => t.deadline);

  return (
    <div className="calendar-view">
      <h2>Calendar View</h2>
      <div className="calendar-tasks">
        {tasksWithDeadlines.map(task => (
          <div key={task.id} className="calendar-task-item">
            <div className="task-date">{formatDate(task.deadline)}</div>
            <div className="task-info">
              <h4>{task.title}</h4>
              <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarView;
