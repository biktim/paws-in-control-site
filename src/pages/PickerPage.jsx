import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/index.jsx';
import { useMode } from '../mode.jsx';
import FitBox from '../components/FitBox.jsx';
import { PixelCat, SmoothCat } from '../components/PixelArt.jsx';
import './PickerPage.css';

const PickerPage = () => {
  const { t } = useI18n();
  const { mode, setMode } = useMode();
  const nav = useNavigate();
  useEffect(() => { document.title = `${t('picker.look')} — Paws in Control`; }, [t]);
  const go = (m) => { setMode(m); nav('/ofis'); };
  const chips = (k) => t(k);
  const Card = ({ id, title, desc, cc, cta, recommended }) => (
    <article className={`pick-card ${id}${mode === id ? ' current' : ''}`}>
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
      <div className="pick-hero" aria-hidden="true">
        <div className="half px"><span className="tag">8-BIT</span></div>
        <div className="half d3"><span className="tag">3D</span></div>
        <div className="pick-cat"><span className="cp"><PixelCat size={200} /></span><span className="cs"><SmoothCat size={200} /></span></div>
      </div>
      <div className="pick-cards">
        <Card id="px" title={t('picker.pxT')} desc={t('picker.pxD')} cc="picker.pxC" cta={t('picker.pxCta')} recommended />
        <Card id="3d" title={t('picker.d3T')} desc={t('picker.d3D')} cc="picker.d3C" cta={t('picker.d3Cta')} />
      </div>
      <p className="pick-note">{t('picker.remember')}</p>
    </div>
  );
};

export default PickerPage;
