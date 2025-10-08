import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { FaPlus, FaCheck } from 'react-icons/fa';

const SubtaskList = ({ taskId, subtasks }) => {
  const { addSubtask, toggleSubtask } = useApp();
  const [newSubtask, setNewSubtask] = useState('');
  const [showInput, setShowInput] = useState(false);

  const handleAdd = () => {
    if (newSubtask.trim()) {
      addSubtask(taskId, newSubtask);
      setNewSubtask('');
      setShowInput(false);
    }
  };

  return (
    <div className="subtask-list">
      {subtasks.map(subtask => (
        <div key={subtask.id} className="subtask-item">
          <button
            className={`subtask-checkbox ${subtask.completed ? 'checked' : ''}`}
            onClick={() => toggleSubtask(taskId, subtask.id)}
          >
            {subtask.completed && <FaCheck />}
          </button>
          <span className={subtask.completed ? 'completed' : ''}>{subtask.title}</span>
        </div>
      ))}

      {showInput ? (
        <div className="subtask-input">
          <input
            type="text"
            placeholder="New subtask"
            value={newSubtask}
            onChange={(e) => setNewSubtask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
            autoFocus
          />
          <button onClick={handleAdd}>Add</button>
        </div>
      ) : (
        <button className="add-subtask-button" onClick={() => setShowInput(true)}>
          <FaPlus /> Add Subtask
        </button>
      )}
    </div>
  );
};

export default SubtaskList;
