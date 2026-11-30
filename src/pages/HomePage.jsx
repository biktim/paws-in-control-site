import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { HeroArt, ShieldArt, PuzzleArt, SnakeArt, MiniPlan, ScrollArt, Cat, CatTux, CatCalico, CatTortie } from '../components/Art.jsx';
import { useI18n } from '../i18n/index.jsx';
import office from '../data/office.json';
import Gallery from '../components/Gallery.jsx';
import { useMode } from '../mode.jsx';
import { PixelCat, SmoothCat } from '../components/PixelArt.jsx';
import './HomePage.css';

const LAYER_ICONS = ['🚪', '✍️', '🛡️', '⛓️', '👁️', '🐈', '🪤', '🔏'];
// 3 cats + 2 dogs count as characters too: PEOPLE has one entry for the cats, plus Max and Duke
const PEOPLE = office.PEOPLE;

const HomePage = () => {
  const navigate = useNavigate();
  const { t } = useI18n();
  useEffect(() => { document.title = 'Paws in Control'; }, [t]);
  const { mode } = useMode();
  const layers = t('layerNames');
  const reel = [...PEOPLE, ...PEOPLE];

  return (
    <div className="homepage-container">
      <header className="hero-section">
        <div className="hero-copy">
          <h1>{t('home.title')}</h1>
          <p>{t('home.subtitle')}</p>
          <div className="cta-buttons">
            <button className="btn-primary" onClick={() => navigate('/docs')}>{t('home.cta1')}</button>
            <button className="btn-secondary" onClick={() => navigate('/felsefe')}>{t('home.cta2')}</button>
            <a className="btn-secondary gh-link" href="https://github.com/biktim/paws-in-control" target="_blank" rel="noreferrer"><svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a>
          </div>
        </div>
        <HeroArt />
      </header>

      <section className="stats-row" aria-label="stats">
        {[[office.PEOPLE.length + 2, t('home.statChars'), '🐾', '/ofis#rehber'], [office.ROOMS.length, t('home.statRooms'), '🏠', '/ofis'], [8, t('home.statLayers'), '🛡️', '/ofis#katmanlar'], [20, t('home.statArticles'), '📜', '/anayasa']].map(([n, l, i, to]) => (
          <Link className="stat" to={to} key={l}><span className="stat-ico" aria-hidden="true">{i}</span><b>{n}</b><span>{l}</span></Link>
        ))}
      </section>

      <section className="home-pick" aria-labelledby="home-pick-h">
        <div className="hp-art" aria-hidden="true">
          <span className="hp-half hp-px"><PixelCat size={150} /></span>
          <span className="hp-half hp-3d"><SmoothCat size={150} /></span>
        </div>
        <div className="hp-copy">
          <span className="hp-kicker">{t('picker.kicker')}</span>
          <h2 id="home-pick-h">{t('picker.title')}</h2>
          <p>{t('picker.sub')}</p>
          <div className="hp-btns">
            <Link className={`hp-btn px${mode === 'px' ? ' cur' : ''}`} to="/pixel">{t('picker.pxT')} <small>{t('picker.rec')}</small></Link>
            <Link className={`hp-btn d3${mode === '3d' ? ' cur' : ''}`} to="/3d">{t('picker.d3T')}</Link>
            <Link className="hp-more" to="/choose-your-office">{t('picker.look')} →</Link>
          </div>
        </div>
      </section>

      <section className="philosophy-section">
        <div className="mission-cats" aria-hidden="true"><CatTux size={64} /><CatCalico size={64} /></div>
        <h2>{t('home.missionTitle')}</h2>
        <p className="philosophy-text">{t('home.missionText')}</p>
      </section>

      <section className="cats-section">
        <h2>{t('home.cats.title')}</h2>
        <p className="sec-sub">{t('home.cats.text')}</p>
        <div className="cats-grid">
          {[1, 0, 2].map((c, i) => (
            <article className="cat-card" key={c} tabIndex={0}>
              <div className="cat-card-art">{[<CatTux key="1" chubby size={130} />, <CatCalico key="2" size={130} />, <CatTortie key="3" size={130} />][c]}</div>
              <span className="cat-num">{i + 1}</span>
              <h3>{t('home.cats.name')[i]}</h3>
              <span className="cat-sex">{c === 0 ? '♂' : '♀'} {t('home.cats.sex')[c]}</span>
              <b>{t('home.cats.head')[c]}</b>
              <p className="tip" role="tooltip">{t('home.cats.desc')[c]}</p>
            </article>
          ))}
        </div>
        <p className="cats-note">{t('home.cats.note')}</p>
      </section>

      <section className="features-section">
        <h2>{t('home.featuresTitle')}</h2>
        <div className="feature-grid">
          {[[ShieldArt, 'f1', 'sizinti-kalkani'], [PuzzleArt, 'f2', 'plugin-mimarisi'], [SnakeArt, 'f3', 'python-cekirdek']].map(([Art, k, id]) => (
            <div className="feature-card" key={k}>
              <div className="feature-art"><Art /></div>
              <h3>{t(`home.${k}t`)}</h3>
              <p>{t(`home.${k}d`)}</p>
              <Link className="feature-link" to={`/docs#${id}`}>{t('home.details')}</Link>
            </div>
          ))}
        </div>
      </section>

      <Gallery />

      <section className="explore-section">
        <h2>{t('home.exploreTitle')}</h2>
        <div className="explore-grid">
          <Link className="explore-card" to="/ofis">
            <div className="explore-art"><MiniPlan size={150} /></div>
            <h3>{t('home.oTitle')}</h3><p>{t('home.oText')}</p><span className="feature-link">{t('home.oCta')}</span>
          </Link>
          <Link className="explore-card" to="/anayasa">
            <div className="explore-art"><ScrollArt size={150} /></div>
            <h3>{t('home.cTitle')}</h3><p>{t('home.cText')}</p><span className="feature-link">{t('home.cCta')}</span>
          </Link>
        </div>
      </section>

      <section className="cast-section">
        <h2>{t('home.castTitle')}</h2>
        <p className="sec-sub">{t('home.castText')}</p>
        <div className="reel" aria-hidden="true">
          <div className="reel-track">
            {reel.map((p, i) => (
              <span className="reel-badge" key={i} style={{ '--c': p.c }} title={p.short}>
                <i>{p.ini}</i><em>{p.short}</em>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="layers-section">
        <h2>{t('home.layersTitle')}</h2>
        <p className="sec-sub">{t('home.layersText')}</p>
        <div className="layer-grid">
          {layers.map((n, i) => (
            <div className="layer-card" key={i} tabIndex={0} aria-describedby={`tip-l${i}`}>
              <span className="layer-ico" aria-hidden="true">{LAYER_ICONS[i]}</span>
              <b>{n}</b>
              <span className="tip" role="tooltip" id={`tip-l${i}`}>{t('home.tipLayers')[i]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="alarm-section">
        <h2>{t('home.alarmsTitle')}</h2>
        <p className="sec-sub">{t('home.alarmsText')}</p>
        <div className="traffic" aria-hidden="true">
          <span className="lamp y" /><span className="lamp o" /><span className="lamp r" />
        </div>
        <div className="alarm-labels">
          <span className="alp y" tabIndex={0} aria-describedby="tip-a0">{t('home.yellow')}<span className="tip" role="tooltip" id="tip-a0">{t('home.tipAlarms')[0]}</span></span>
          <span className="alp o" tabIndex={0} aria-describedby="tip-a1">{t('home.orange')}<span className="tip" role="tooltip" id="tip-a1">{t('home.tipAlarms')[1]}</span></span>
          <span className="alp r" tabIndex={0} aria-describedby="tip-a2">{t('home.red')}<span className="tip" role="tooltip" id="tip-a2">{t('home.tipAlarms')[2]}</span></span>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
