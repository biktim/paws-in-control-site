import React from 'react';
import { Link } from 'react-router-dom';
import { CatTux, Cat, Paw } from '../components/Art.jsx';
import { useI18n } from '../i18n/index.jsx';

const NotFoundPage = () => {
  const { t } = useI18n();
  return (
    <div className="page-container" style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8 }} aria-hidden="true">
        <Paw size={28} color="var(--color-secondary)" /><Paw size={22} color="var(--color-secondary)" /><CatTux size={120} />
      </div>
      <h1>{t('nf.title')}</h1>
      <p>{t('nf.text')}</p>
      <Link to="/">{t('nf.back')}</Link>
    </div>
  );
};
export default NotFoundPage;
