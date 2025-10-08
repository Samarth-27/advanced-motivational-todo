import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { themes, applyTheme } from '../utils/themeOptions';
import { FaPalette } from 'react-icons/fa';
import '../styles/ThemeCustomizer.css';

const ThemeCustomizer = () => {
  const { currentTheme, setCurrentTheme } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const handleThemeChange = (themeName) => {
    setCurrentTheme(themeName);
    applyTheme(themeName);
    setIsOpen(false);
  };

  return (
    <div className="theme-customizer">
      <button className="theme-button" onClick={() => setIsOpen(!isOpen)}>
        <FaPalette /> Theme
      </button>

      {isOpen && (
        <div className="theme-dropdown">
          {Object.keys(themes).map(themeName => (
            <button
              key={themeName}
              className={`theme-option ${currentTheme === themeName ? 'active' : ''}`}
              onClick={() => handleThemeChange(themeName)}
            >
              <div 
                className="theme-preview" 
                style={{ backgroundColor: themes[themeName].primary }}
              ></div>
              <span>{themes[themeName].name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ThemeCustomizer;
