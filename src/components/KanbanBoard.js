import React from 'react';
import { useApp } from '../contexts/AppContext';
import TaskCard from './TaskCard';
import '../styles/KanbanBoard.css';

const KanbanBoard = ({ tasks }) => {
  const columns = [
    { id: 'todo', title: 'To Do', tasks: tasks.filter(t => !t.completed && !t.status) },
    { id: 'in-progress', title: 'In Progress', tasks: tasks.filter(t => !t.completed && t.status === 'in-progress') },
    { id: 'completed', title: 'Completed', tasks: tasks.filter(t => t.completed) }
  ];

  return (
    <div className="kanban-board">
      {columns.map(column => (
        <div key={column.id} className="kanban-column">
          <div className="column-header">
            <h3>{column.title}</h3>
            <span className="task-count">{column.tasks.length}</span>
          </div>
          <div className="column-content">
            {column.tasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
