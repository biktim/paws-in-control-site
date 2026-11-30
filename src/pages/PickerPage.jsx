import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/index.jsx';
import { useMode } from '../mode.jsx';
import FitBox from '../components/FitBox.jsx';
import { PixelCat, SmoothCat } from '../components/PixelArt.jsx';
import './PickerPage.css';

// One shared blink clock so both halves of the split cat close their eyes on the same frame.
// State lives here, so only the hero re-renders on a blink (never the cards below).
const Hero = ({ heroRef, focus, go }) => {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let t1; let t2; let t3; let alive = true;
    const close = () => { setBlink(true); t2 = setTimeout(() => setBlink(false), 180); };
    const loop = () => {
      t1 = setTimeout(() => {
        if (!alive) return;
        close();
        if (Math.random() < 0.2) t3 = setTimeout(close, 320);
        loop();
      }, 2800 + Math.random() * 3200);
    };
    loop();
    return () => { alive = false; clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);
  const side = (id) => ({ onMouseEnter: () => focus(id), onMouseLeave: () => focus(null), onClick: () => go(id) });
  return (
    <div className="pick-hero" ref={heroRef} aria-hidden="true">
      <div className="half px" {...side('px')}><span className="tag">8-BIT</span><span className="pk-cat"><PixelCat size={200} blink={blink} /></span></div>
      <div className="half d3" {...side('3d')}><span className="tag">3D</span><span className="pk-cat"><SmoothCat size={200} blink={blink} /></span></div>
    </div>
  );
};

const PickerPage = () => {
  const { t } = useI18n();
  const { mode, setMode } = useMode();
  const nav = useNavigate();
  useEffect(() => { document.title = `${t('picker.look')} — Paws in Control`; }, [t]);
  const go = (m) => { setMode(m); nav('/ofis'); };
  // Hovering a card or a half slides the divider toward that side (CSS reads data-focus). No React state, so nothing re-renders.
  const heroRef = useRef(null);
  const focus = (m) => { const el = heroRef.current; if (!el) return; if (m) el.dataset.focus = m; else delete el.dataset.focus; };
  const chips = (k) => t(k);
  const card = ({ id, title, desc, cc, cta, recommended }) => (
    <article className={`pick-card ${id}${mode === id ? ' current' : ''}`}
      onMouseEnter={() => focus(id)} onMouseLeave={() => focus(null)} onFocus={() => focus(id)} onBlur={() => focus(null)}>
      <div className="pick-top">
        <FitBox as="h2" max={20} min={10} line className="pick-title left">{title}</FitBox>
        <FitBox max={12} min={7} line className="pick-rec" aria-hidden={!recommended}>{recommended ? t('picker.rec') : ''}</FitBox>
      </div>
      <FitBox as="p" max={15} min={9} className="pick-desc left top">{desc}</FitBox>
      <FitBox max={12} min={7} line className="pick-chips left">
        <span className="chips-in">{chips(cc).map((c) => <span key={c} className="pick-chip">{c}</span>)}</span>
      </FitBox>
      <button type="button" className="pick-cta" onClick={() => go(id)}>
        <FitBox max={15} min={8} line className="pick-cta-t">{cta} &gt;</FitBox>
      </button>
    </article>
  );
  return (
    <div className="picker">
      <FitBox max={13} min={8} line className="pick-kicker">{`* ${t('picker.kicker')} *`}</FitBox>
      <FitBox as="h1" max={40} min={14} className="pick-h1">{t('picker.title')}</FitBox>
      <FitBox as="p" max={16} min={10} className="pick-sub">{t('picker.sub')}</FitBox>
      <Hero heroRef={heroRef} focus={focus} go={go} />
      <div className="pick-cards">
        {card({ id: 'px', title: t('picker.pxT'), desc: t('picker.pxD'), cc: 'picker.pxC', cta: t('picker.pxCta'), recommended: true })}
        {card({ id: '3d', title: t('picker.d3T'), desc: t('picker.d3D'), cc: 'picker.d3C', cta: t('picker.d3Cta') })}
      </div>
      <p className="pick-note">{t('picker.remember')}</p>
    </div>
  );
};

export default PickerPage;
