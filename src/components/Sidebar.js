import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { FaList, FaTh, FaCalendar, FaChartLine, FaPlus, FaFolder, FaTrash, FaCog } from 'react-icons/fa';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const { 
    sidebarOpen, 
    currentView, 
    setCurrentView, 
    projects, 
    selectedProject, 
    setSelectedProject,
    addProject,
    deleteProject,
    tasks
  } = useApp();

  const [showAddProject, setShowAddProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectColor, setNewProjectColor] = useState('#6366f1');

  const views = [
    { id: 'list', icon: <FaList />, label: 'List View' },
    { id: 'kanban', icon: <FaTh />, label: 'Kanban Board' },
    { id: 'calendar', icon: <FaCalendar />, label: 'Calendar' },
    { id: 'timeline', icon: <FaChartLine />, label: 'Timeline' }
  ];

  const handleAddProject = () => {
    if (newProjectName.trim()) {
      addProject({
        name: newProjectName,
        color: newProjectColor,
        description: ''
      });
      setNewProjectName('');
      setShowAddProject(false);
    }
  };

  const getProjectTaskCount = (projectId) => {
    return tasks.filter(t => t.projectId === projectId && !t.completed).length;
  };

  if (!sidebarOpen) {
    return null;
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h3 className="sidebar-title">Views</h3>
        <div className="view-buttons">
          {views.map(view => (
            <button
              key={view.id}
              className={`view-button ${currentView === view.id ? 'active' : ''}`}
              onClick={() => setCurrentView(view.id)}
            >
              <span className="view-icon">{view.icon}</span>
              <span className="view-label">{view.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <div className="section-header">
          <h3 className="sidebar-title">Projects</h3>
          <button className="icon-button" onClick={() => setShowAddProject(!showAddProject)}>
            <FaPlus />
          </button>
        </div>

        {showAddProject && (
          <div className="add-project-form">
            <input
              type="text"
              placeholder="Project name"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddProject()}
            />
            <input
              type="color"
              value={newProjectColor}
              onChange={(e) => setNewProjectColor(e.target.value)}
            />
            <button onClick={handleAddProject}>Add</button>
          </div>
        )}

        <div className="projects-list">
          <button
            className={`project-item ${selectedProject === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedProject('all')}
          >
            <FaFolder className="project-icon" style={{ color: '#6366f1' }} />
            <span className="project-name">All Tasks</span>
            <span className="project-count">{tasks.filter(t => !t.completed).length}</span>
          </button>

          {projects.map(project => (
            <div key={project.id} className="project-item-container">
              <button
                className={`project-item ${selectedProject === project.id ? 'active' : ''}`}
                onClick={() => setSelectedProject(project.id)}
              >
                <FaFolder className="project-icon" style={{ color: project.color }} />
                <span className="project-name">{project.name}</span>
                <span className="project-count">{getProjectTaskCount(project.id)}</span>
              </button>
              <button
                className="delete-project-btn"
                onClick={() => deleteProject(project.id)}
                title="Delete project"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <button className="settings-button">
          <FaCog /> Settings
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;