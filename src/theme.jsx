import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const KEY = 'pic-theme';
const ThemeContext = createContext(null);

// Varsayılan: koyu tema
const initial = () => {
  try {
    const s = window.localStorage.getItem(KEY);
    if (s === 'light' || s === 'dark') return s;
  } catch { /* yoksay */ }
  return 'dark';
};

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(initial);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);
  const setTheme = useCallback((th) => {
    setThemeState(th);
    try { window.localStorage.setItem(KEY, th); } catch { /* yoksay */ }
  }, []);
  const toggle = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme]);
  return <ThemeContext.Provider value={{ theme, setTheme, toggle }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
