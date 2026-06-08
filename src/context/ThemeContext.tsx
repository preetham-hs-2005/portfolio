import React, { createContext, useContext, useEffect, useState } from 'react';

type ThemeMode = 'normal' | 'f1';

interface ThemeContextType {
  mode: ThemeMode;
  toggleF1Mode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme-mode') as ThemeMode) || 'normal';
    }
    return 'normal';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('theme-normal', 'theme-f1');
    root.classList.add(`theme-${mode}`);
    localStorage.setItem('theme-mode', mode);
  }, [mode]);

  const toggleF1Mode = () => {
    setMode((prev) => (prev === 'normal' ? 'f1' : 'normal'));
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleF1Mode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
