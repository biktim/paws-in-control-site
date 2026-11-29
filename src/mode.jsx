import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

// UI mode: 'px' (Pixel, default) or '3d'. Only the skin changes; layout and text stay the same.
const KEY = 'pic-version';
const ModeContext = createContext(null);

export const readMode = () => {
  try { return window.localStorage.getItem(KEY) === '3d' ? '3d' : 'px'; } catch { return 'px'; }
};

// First-visit check: true when the visitor has never chosen a mode in this browser.
// If storage is unavailable (private mode etc.) the choice could not be remembered, so never prompt.
export const hasChosenMode = () => {
  try { return window.localStorage.getItem(KEY) !== null; } catch { return true; }
};

// The picker is offered at most once per browser session, so a visitor who skips it
// (e.g. via the Home link) is not sent back to it again.
const SEEN_KEY = 'pic-picker-seen';
export const shouldOfferPicker = () => {
  try {
    if (hasChosenMode() || window.sessionStorage.getItem(SEEN_KEY)) return false;
    window.sessionStorage.setItem(SEEN_KEY, '1');
    return true;
  } catch { return false; }
};

export const ModeProvider = ({ children }) => {
  const [mode, setModeState] = useState(readMode);
  useEffect(() => { document.documentElement.dataset.mode = mode; }, [mode]);
  const setMode = useCallback((m) => {
    const v = m === '3d' ? '3d' : 'px';
    // Swap the skin in one clean step: suspend CSS transitions for two frames so nothing animates half-way.
    const root = document.documentElement;
    root.classList.add('mode-swap');
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('mode-swap')));
    setModeState(v);
    try { window.localStorage.setItem(KEY, v); } catch { /* ignore */ }
  }, []);
  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>;
};

export const useMode = () => useContext(ModeContext);
