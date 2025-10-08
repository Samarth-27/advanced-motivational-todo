import React from 'react';
import { useApp } from '../contexts/AppContext';
import { FaFilter } from 'react-icons/fa';

const PriorityFilter = () => {
  const { selectedPriority, setSelectedPriority } = useApp();

  return (
    <div className="priority-filter">
      <FaFilter />
      <select value={selectedPriority} onChange={(e) => setSelectedPriority(e.target.value)}>
        <option value="all">All Priorities</option>
        <option value="high">High Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="low">Low Priority</option>
      </select>
    </div>
  );
};

export default PriorityFilter;
