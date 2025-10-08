import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { FaFolder, FaPlus, FaEdit, FaTrash, FaCheck, FaTimes, FaChartBar } from 'react-icons/fa';
import '../styles/ProjectManager.css';

const ProjectManager = () => {
  const { 
    projects, 
    addProject, 
    updateProject, 
    deleteProject, 
    completeProject,
    tasks 
  } = useApp();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: '#6366f1'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingId) {
      updateProject(editingId, formData);
      setEditingId(null);
    } else {
      addProject(formData);
    }

    setFormData({ name: '', description: '', color: '#6366f1' });
    setShowAddForm(false);
  };

  const handleEdit = (project) => {
    setEditingId(project.id);
    setFormData({
      name: project.name,
      description: project.description || '',
      color: project.color
    });
    setShowAddForm(true);
  };

  const handleCancel = () => {
    setFormData({ name: '', description: '', color: '#6366f1' });
    setEditingId(null);
    setShowAddForm(false);
  };

  const getProjectStats = (projectId) => {
    const projectTasks = tasks.filter(t => t.projectId === projectId);
    const completed = projectTasks.filter(t => t.completed).length;
    const total = projectTasks.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { completed, total, percentage };
  };

  const handleCompleteProject = (projectId) => {
    const stats = getProjectStats(projectId);
    if (stats.percentage === 100) {
      completeProject(projectId);
    } else {
      alert('Please complete all tasks before marking the project as complete!');
    }
  };

  return (
    <div className="project-manager">
      <div className="project-manager-header">
        <h2>
          <FaFolder /> Project Manager
        </h2>
        <button 
          className="add-project-btn"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          <FaPlus /> {showAddForm ? 'Cancel' : 'New Project'}
        </button>
      </div>

      {showAddForm && (
        <form className="project-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Project Name *</label>
            <input
              type="text"
              placeholder="Enter project name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Project description (optional)"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>Project Color</label>
            <div className="color-picker-row">
              <input
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              />
              <span className="color-value">{formData.color}</span>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={handleCancel} className="btn-cancel">
              <FaTimes /> Cancel
            </button>
            <button type="submit" className="btn-submit">
              <FaCheck /> {editingId ? 'Update' : 'Create'} Project
            </button>
          </div>
        </form>
      )}

      <div className="projects-grid">
        {projects.length === 0 ? (
          <div className="empty-projects">
            <FaFolder className="empty-icon" />
            <h3>No Projects Yet</h3>
            <p>Create your first project to organize your tasks</p>
          </div>
        ) : (
          projects.map(project => {
            const stats = getProjectStats(project.id);
            return (
              <div 
                key={project.id} 
                className={`project-card ${project.completed ? 'completed' : ''}`}
                style={{ borderLeftColor: project.color }}
              >
                <div className="project-card-header">
                  <div className="project-icon" style={{ backgroundColor: project.color }}>
                    <FaFolder />
                  </div>
                  <div className="project-info">
                    <h3>{project.name}</h3>
                    {project.description && (
                      <p className="project-description">{project.description}</p>
                    )}
                  </div>
                </div>

                <div className="project-stats">
                  <div className="stat-row">
                    <FaChartBar className="stat-icon" />
                    <div className="stat-info">
                      <span className="stat-label">Progress</span>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ 
                            width: `${stats.percentage}%`,
                            backgroundColor: project.color 
                          }}
                        />
                      </div>
                      <span className="stat-value">
                        {stats.completed} / {stats.total} tasks ({stats.percentage}%)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="project-actions">
                  <button 
                    className="btn-icon edit"
                    onClick={() => handleEdit(project)}
                    title="Edit Project"
                  >
                    <FaEdit />
                  </button>

                  {!project.completed && stats.percentage === 100 && stats.total > 0 && (
                    <button 
                      className="btn-icon complete"
                      onClick={() => handleCompleteProject(project.id)}
                      title="Complete Project"
                    >
                      <FaCheck />
                    </button>
                  )}

                  <button 
                    className="btn-icon delete"
                    onClick={() => {
                      if (window.confirm(`Delete project "${project.name}"? All associated tasks will also be deleted.`)) {
                        deleteProject(project.id);
                      }
                    }}
                    title="Delete Project"
                  >
                    <FaTrash />
                  </button>
                </div>

                {project.completed && (
                  <div className="completed-badge">
                    <FaCheck /> Completed
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ProjectManager;