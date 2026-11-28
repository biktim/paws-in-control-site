import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/index.jsx';
import './BackLink.css';

const BackLink = () => {
  const { t } = useI18n();
  return (
    <div className="back-wrap">
      <Link to="/" className="back-link"><span aria-hidden="true">←</span> {t('nav.back')}</Link>
    </div>
  );
};

export default BackLink;
