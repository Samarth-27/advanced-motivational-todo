import React from 'react';
import '../styles/TimelineView.css';

const TimelineView = ({ tasks }) => {
  const sortedTasks = [...tasks].sort((a, b) => {
    if (!a.deadline) return 1;
    if (!b.deadline) return -1;
    return new Date(a.deadline) - new Date(b.deadline);
  });

  return (
    <div className="timeline-view">
      <h2>Timeline View</h2>
      <div className="timeline">
        {sortedTasks.map(task => (
          <div key={task.id} className="timeline-item">
            <div className={`timeline-marker priority-${task.priority}`}></div>
            <div className="timeline-content">
              <h4>{task.title}</h4>
              <p>{task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimelineView;
