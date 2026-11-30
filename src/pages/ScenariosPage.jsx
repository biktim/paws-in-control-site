import React, { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/index.jsx';
import { SCENARIOS } from '../data/scenariosText.js';
import { getScn, hasPack } from '../content/index.js';
import './ScenariosPage.css';

const LAYER_ICONS = ['🚪', '✍️', '🛡️', '⛓️', '👁️', '🐈', '🪤', '🔏'];
const LEVEL_KEY = { y: 'yellow', o: 'orange', r: 'red' };

const ScenariosPage = () => {
  const { t, lang } = useI18n();
  useEffect(() => { document.title = `${t('nav.scenarios')} — Paws in Control`; }, [t]);
  const [layer, setLayer] = useState(0);
  const names = t('layerNames');
  const list = useMemo(() => SCENARIOS.filter((s) => !layer || s.layers.includes(layer)), [layer]);

  return (
    <div className="scn">
      <header className="scn-hero">
        <h1>{t('scn.title')}</h1>
        <p>{t('scn.sub')}</p>
        {!hasPack(lang) && <p className="const-meta">ℹ️ {t('scn.notice')}</p>}
      </header>

      <div className="scn-filter" role="group" aria-label={t('scn.filter')}>
        <button type="button" className={layer === 0 ? 'on' : ''} onClick={() => setLayer(0)}>{t('scn.all')} · 20</button>
        {names.map((n, i) => (
          <button type="button" key={i} className={layer === i + 1 ? 'on' : ''} onClick={() => setLayer(i + 1)}>
            <span aria-hidden="true">{LAYER_ICONS[i]}</span> {n}
          </button>
        ))}
      </div>

      <div className="scn-grid">
        {list.map((s) => {
          const x = getScn(lang, s);
          return (
            <article className={`scn-card lv-${s.level}`} key={s.id}>
              <div className="scn-top">
                <span className="scn-num">{String(s.id).padStart(2, '0')}</span>
                <span className="scn-who">{s.who}</span>
                <span className={`alp ${s.level} scn-lv`}>{t(`home.${LEVEL_KEY[s.level]}`)}</span>
              </div>
              <h2>{x.title}</h2>
              <p><b>{t('scn.tries')}:</b> {x.tries}</p>
              <p><b>{t('scn.caught')}:</b> {x.caught}</p>
              <div className="scn-foot">
                <div className="scn-layers">
                  {s.layers.map((n) => (
                    <Link key={n} to="/ofis#katmanlar" title={names[n - 1]}><span aria-hidden="true">{LAYER_ICONS[n - 1]}</span> {names[n - 1]}</Link>
                  ))}
                </div>
                <span className="scn-stamp">{t('scn.stamp')}</span>
              </div>
            </article>
          );
        })}
      </div>
      <p className="scn-disc">{t('scn.disc')}</p>
    </div>
  );
};

export default ScenariosPage;
