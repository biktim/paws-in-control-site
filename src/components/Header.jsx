import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import PawIcon from './PawIcon.jsx';
import { useI18n, LANGS, Flag } from '../i18n/index.jsx';
import { useTheme } from '../theme.jsx';
import { useMode } from '../mode.jsx';
import ModePreview from './ModePreview.jsx';
import './Header.css';

const Header = () => {
  const { lang, setLang, t } = useI18n();
  const { theme, toggle } = useTheme();
  const { mode, setMode } = useMode();
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef(null);
  const cur = LANGS.find((l) => l.code === lang) || LANGS[0];

  useEffect(() => {
    // Two thresholds (hysteresis): shrinking changes the header height and shifts the page by a few px,
    // so a single threshold made it flip back and forth while scrolling slowly near it.
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((was) => (was ? y > 8 : y > 72));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <header className={`site-bar${scrolled ? ' small' : ''}`}>
    <nav className="site-header">
      <Link className="site-logo" to="/">
        <PawIcon size={26} /> Paws in Control
      </Link>
      <ul className="site-nav">
        <li><NavLink to="/ofis">{t('nav.office')}</NavLink></li>
        <li><NavLink to="/senaryolar">{t('nav.scenarios')}</NavLink></li>
        <li><NavLink to="/anayasa">{t('nav.constitution')}</NavLink></li>
        <li><NavLink to="/felsefe">{t('nav.philosophy')}</NavLink></li>
        <li><NavLink to="/docs">{t('nav.docs')}</NavLink></li>
      </ul>
      <div className="site-tools">
        <div className="mode-wrap" onMouseLeave={() => setPeek(null)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPeek(null); }}>
          <div className="mode-switch" role="group" aria-label={t('picker.look')}>
            <button type="button" aria-pressed={mode === 'px'} aria-describedby={peek ? 'mode-preview' : undefined}
              onMouseEnter={() => setPeek('px')} onFocus={() => setPeek('px')} onClick={() => setMode('px')}>PIXEL</button>
            <button type="button" aria-pressed={mode === '3d'} aria-describedby={peek ? 'mode-preview' : undefined}
              onMouseEnter={() => setPeek('3d')} onFocus={() => setPeek('3d')} onClick={() => setMode('3d')}>3D</button>
          </div>
          {peek && <ModePreview which={peek} />}
        </div>
        <div className="lang-menu" ref={ref}>
          <button
            type="button"
            className="tool-btn"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-label={t('nav.language')}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true">🌐</span> <Flag cc={cur.cc} /> <span className="lang-code">{cur.code.toUpperCase()}</span> <span aria-hidden="true">▾</span>
          </button>
          {open && (
            <ul className="lang-list" role="listbox" aria-label={t('nav.language')}>
              {LANGS.map((l) => (
                <li key={l.code} role="option" aria-selected={l.code === lang}>
                  <button
                    type="button"
                    className={l.code === lang ? 'on' : ''}
                    onClick={() => { setLang(l.code); setOpen(false); }}
                  >
                    <Flag cc={l.cc} /> {l.native}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <a className="tool-btn theme-btn gh-btn" href="https://github.com/biktim/paws-in-control" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
          <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
        </a>
        <button
          type="button"
          className="tool-btn theme-btn"
          onClick={toggle}
          aria-label={theme === 'dark' ? t('nav.toLight') : t('nav.toDark')}
          title={theme === 'dark' ? t('nav.toLight') : t('nav.toDark')}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
    </header>
  );
};

export default Header;
