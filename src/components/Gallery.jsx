import React, { useCallback, useEffect, useState } from 'react';
import { useI18n } from '../i18n/index.jsx';
import { useMode } from '../mode.jsx';
import './Gallery.css';

const SHOTS = ['mandala', 'overview', 'security', 'alarm', 'catcorner'];

const Gallery = () => {
  const { t } = useI18n();
  const { mode } = useMode();
  const caps = t('gallery.items');
  const [hover, setHover] = useState(null);   // hovered with the mouse
  const [open, setOpen] = useState(null);     // opened by click / tap

  const step = useCallback((d) => setOpen((i) => (i == null ? i : (i + d + SHOTS.length) % SHOTS.length)), []);
  useEffect(() => {
    if (open == null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, step]);

  return (
    <section className="gallery-section">
      <h2>{t('gallery.title')}</h2>
      <p className="sec-sub">{t('gallery.hint')}</p>
      <ul className="gallery-grid">
        {SHOTS.map((s, i) => (
          <li key={s} className={i === 0 ? 'wide' : ''}>
            <button
              type="button"
              className="shot"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              onClick={() => { setHover(null); setOpen(i); }}
              aria-label={caps[i]}
            >
              <img src={mode === 'px' ? `/img/px/${s}-thumb.png` : `/img/${s}-thumb.webp`} width="640" height="360" loading="lazy" alt="" />
              <span className="shot-cap">{caps[i]}</span>
            </button>
          </li>
        ))}
      </ul>

      {hover != null && open == null && (
        <div className="shot-peek" aria-hidden="true">
          <img src={mode === 'px' ? `/img/px/${SHOTS[hover]}.png` : `/img/${SHOTS[hover]}.webp`} width="1600" height="900" alt="" />
          <span>{caps[hover]}</span>
        </div>
      )}

      {open != null && (
        <div className="shot-lightbox" role="dialog" aria-modal="true" aria-label={caps[open]} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={mode === 'px' ? `/img/px/${SHOTS[open]}.png` : `/img/${SHOTS[open]}.webp`} width="1600" height="900" alt={caps[open]} />
            <figcaption>{caps[open]}</figcaption>
          </figure>
          <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="‹">‹</button>
          <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="›">›</button>
          <button type="button" className="lb-btn lb-close" onClick={() => setOpen(null)} aria-label="×">×</button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
