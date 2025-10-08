import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { FaPlus, FaTimes } from 'react-icons/fa';
import '../styles/AddTaskForm.css';

const AddTaskForm = () => {
  const { addTask, projects, selectedProject } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    deadline: '',
    projectId: selectedProject !== 'all' ? selectedProject : '',
    tags: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const taskData = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    };

    addTask(taskData);
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      deadline: '',
      projectId: selectedProject !== 'all' ? selectedProject : '',
      tags: ''
    });
    setIsOpen(false);
  };

  return (
    <div className="add-task-form">
      {!isOpen ? (
        <button className="add-task-button" onClick={() => setIsOpen(true)}>
          <FaPlus /> Add New Task
        </button>
      ) : (
        <form className="task-form" onSubmit={handleSubmit}>
          <div className="form-header">
            <h3>Create New Task</h3>
            <button type="button" className="close-button" onClick={() => setIsOpen(false)}>
              <FaTimes />
            </button>
          </div>

          <div className="form-body">
            <input
              type="text"
              placeholder="Task title *"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              autoFocus
            />

            <textarea
              placeholder="Description (optional)"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
            />

            <div className="form-row">
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>

              <input
                type="datetime-local"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              />
            </div>

            <div className="form-row">
              <select
                value={formData.projectId}
                onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
              >
                <option value="">No Project</option>
                {projects.map(project => (
                  <option key={project.id} value={project.id}>{project.name}</option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Tags (comma-separated)"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              />
            </div>
          </div>

          <div className="form-footer">
            <button type="button" onClick={() => setIsOpen(false)}>Cancel</button>
            <button type="submit" className="submit-button">Create Task</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AddTaskForm;
