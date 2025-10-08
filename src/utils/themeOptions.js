export const themes = {
  default: {
    name: 'Midnight Blue',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    background: '#0f172a',
    surface: '#1e293b',
    text: '#f1f5f9',
    accent: '#ec4899'
  },
  ocean: {
    name: 'Ocean Breeze',
    primary: '#0ea5e9',
    secondary: '#06b6d4',
    background: '#082f49',
    surface: '#0c4a6e',
    text: '#e0f2fe',
    accent: '#22d3ee'
  },
  sunset: {
    name: 'Sunset Glow',
    primary: '#f97316',
    secondary: '#fb923c',
    background: '#431407',
    surface: '#7c2d12',
    text: '#ffedd5',
    accent: '#fbbf24'
  },
  forest: {
    name: 'Forest Green',
    primary: '#10b981',
    secondary: '#34d399',
    background: '#064e3b',
    surface: '#065f46',
    text: '#d1fae5',
    accent: '#6ee7b7'
  },
  royal: {
    name: 'Royal Purple',
    primary: '#9333ea',
    secondary: '#a855f7',
    background: '#3b0764',
    surface: '#581c87',
    text: '#f3e8ff',
    accent: '#c084fc'
  },
  crimson: {
    name: 'Crimson Red',
    primary: '#dc2626',
    secondary: '#ef4444',
    background: '#450a0a',
    surface: '#7f1d1d',
    text: '#fee2e2',
    accent: '#f87171'
  }
};

export const applyTheme = (themeName) => {
  const theme = themes[themeName] || themes.default;
  
  Object.keys(theme).forEach(key => {
    if (key !== 'name') {
      document.documentElement.style.setProperty(`--color-${key}`, theme[key]);
    }
  });
  
  localStorage.setItem('selected-theme', themeName);
};