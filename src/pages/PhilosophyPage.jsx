import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { YinYang } from '../components/Art.jsx';
import { useI18n } from '../i18n/index.jsx';
import './Pages.css';

const ICONS = ['🤝', '🌿', '🔒', '🎯'];

const PhilosophyPage = () => {
  const { t } = useI18n();
  useEffect(() => { document.title = `${t('nav.philosophy')} — Paws in Control`; }, [t]);
  const ps = t('phil.p');
  return (
    <div className="page-container">
      <div className="page-hero">
        <span className="artbox"><YinYang size={110} dark="#2b3a33" light="#eaf2ee" className="spin" /></span>
        <div>
          <h1>{t('phil.title')}</h1>
          <p>{t('phil.intro')}</p>
        </div>
      </div>
      <h2>{t('phil.principlesTitle')}</h2>
      <div className="principle-grid">
        {ps.map(([title, text], i) => (
          <div className="principle-card" key={title}>
            <span className="principle-ico" aria-hidden="true">{ICONS[i]}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 20 }}>{t('phil.techText')} <Link to="/docs">{t('phil.techLink')}</Link>.</p>
    </div>
  );
};
export default PhilosophyPage;
