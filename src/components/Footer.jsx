import React from 'react';
import { Link } from 'react-router-dom';
import PawIcon from './PawIcon.jsx';
import { CatTux, CatCalico, CatTortie, Cat, Dog, DogJack } from './Art.jsx';
import { useI18n } from '../i18n/index.jsx';
import MakerLogo from './MakerLogo.jsx';
import './Footer.css';

const Footer = () => {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="footer-pets" aria-hidden="true">
        <CatTux size={54} /><Dog size={58} /><DogJack size={58} /><CatCalico size={54} /><CatTortie size={50} />
      </div>
      <div className="footer-inner">
        <div className="footer-brand">
          <PawIcon size={22} /> <strong>Paws in Control</strong>
          <p>{t('footer.tagline')}</p>
        </div>
        <ul className="footer-links">
          <li><Link to="/">{t('nav.home')}</Link></li>
          <li><Link to="/ofis">{t('nav.office')}</Link></li>
          <li><Link to="/senaryolar">{t('nav.scenarios')}</Link></li>
          <li><Link to="/anayasa">{t('nav.constitution')}</Link></li>
          <li><Link to="/felsefe">{t('nav.philosophy')}</Link></li>
          <li><Link to="/docs">{t('nav.docs')}</Link></li>
          <li><Link to="/choose-your-office">{t('picker.look')}</Link></li>
          <li><a href="https://github.com/biktim/paws-in-control" target="_blank" rel="noreferrer">GitHub · 3D</a></li>
          <li><a href="https://github.com/biktim/paws-in-control-pixel" target="_blank" rel="noreferrer">GitHub · Pixel</a></li>
        </ul>
      </div>
      <p className="footer-maker">
        <MakerLogo size={24} /> {t('footer.madeBy')} <strong>Batur Bıktım</strong>
        <a href="https://www.linkedin.com/in/biktim/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
        </a>
      </p>
      <p className="footer-dedication"><span aria-hidden="true">🐾</span> {t('footer.dedication')}</p>
      <p className="footer-legal">{t('footer.legal')}</p>
      <p className="footer-copy">© {new Date().getFullYear()} {t('footer.rights')}</p>
    </footer>
  );
};

export default Footer;
