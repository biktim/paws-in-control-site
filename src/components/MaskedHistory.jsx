import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';

// Keeps the address bar on "/" while the in-app router moves between pages.
// Each in-app push adds a browser history entry (also "/"), so the browser Back/Forward buttons still walk through the pages.
const MaskedHistory = () => {
  const loc = useLocation();
  const type = useNavigationType();
  const navigate = useNavigate();
  const depth = useRef(0);

  useEffect(() => {
    try { window.history.replaceState({ d: 0 }, '', '/'); } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try {
      if (type === 'PUSH') { depth.current += 1; window.history.pushState({ d: depth.current }, '', '/'); }
      else if (type === 'REPLACE') window.history.replaceState({ d: depth.current }, '', '/');
    } catch { /* ignore */ }
  }, [loc, type]);

  useEffect(() => {
    const onPop = (e) => {
      const d = (e.state && e.state.d) || 0;
      const delta = d - depth.current;
      if (delta !== 0) { depth.current = d; navigate(delta); }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [navigate]);

  return null;
};

export default MaskedHistory;
