import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

// UI mode: 'px' (Pixel, default) or '3d'. Only the skin changes; layout and text stay the same.
const KEY = 'pic-version';
const ModeContext = createContext(null);

export const readMode = () => {
  try { return window.localStorage.getItem(KEY) === '3d' ? '3d' : 'px'; } catch { return 'px'; }
};

export const ModeProvider = ({ children }) => {
  const [mode, setModeState] = useState(readMode);
  useEffect(() => { document.documentElement.dataset.mode = mode; }, [mode]);
  const setMode = useCallback((m) => {
    const v = m === '3d' ? '3d' : 'px';
    setModeState(v);
    try { window.localStorage.setItem(KEY, v); } catch { /* ignore */ }
  }, []);
  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>;
};

export const useMode = () => useContext(ModeContext);
