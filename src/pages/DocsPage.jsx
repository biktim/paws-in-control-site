import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldArt, PuzzleArt, SnakeArt, ScrollArt } from '../components/Art.jsx';
import { useI18n } from '../i18n/index.jsx';
import { getDocs, hasPack } from '../content/index.js';
import './Pages.css';

const ARTS = { giris: ScrollArt, 'sizinti-kalkani': ShieldArt, 'plugin-mimarisi': PuzzleArt, 'python-cekirdek': SnakeArt };
const EMOJI = { 'nasil-calisir': '🧭', 'cift-onay': '✍️', alarmlar: '🚨', kayitlar: '🔏', sss: '❓' };

const Block = ({ b }) => {
  const [kind, a, c] = b;
  if (kind === 'p') return <p>{a}</p>;
  if (kind === 'ul') return <ul>{a.map((x, i) => <li key={i}>{x}</li>)}</ul>;
  if (kind === 'ol') return <ol>{a.map((x, i) => <li key={i}>{x}</li>)}</ol>;
  if (kind === 'note') return <p className="docs-note">💡 {a}</p>;
  if (kind === 'q') return <div className="docs-q"><h3>{a}</h3><p>{c}</p></div>;
  return null;
};

const DocsPage = () => {
  const { t, lang } = useI18n();
  useEffect(() => { document.title = `${t('nav.docs')} — Paws in Control`; }, [t]);
  const secs = getDocs(lang);
  const layers = t('layerNames');
  return (
    <div className="page-container docs-layout">
      <aside className="docs-toc">
        <strong>{t('docs.toc')}</strong>
        <ul>{secs.map((s) => (<li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>))}</ul>
      </aside>
      <div className="docs-content">
        <h1>{t('docs.title')}</h1>
        {!hasPack(lang) && <p className="const-meta">ℹ️ {t('docs.notice')}</p>}
        {secs.map((s) => {
          const Art = ARTS[s.id];
          return (
            <section key={s.id} id={s.id} className="docs-sec">
              <div className="docs-art">{Art ? <Art size={64} /> : <span className="docs-emoji" aria-hidden="true">{EMOJI[s.id]}</span>}</div>
              <div className="docs-body">
                <h2>{s.title}</h2>
                {s.blocks.map((b, i) => <Block b={b} key={i} />)}
              </div>
            </section>
          );
        })}
        <h2>{t('docs.flowTitle')}</h2>
        <p>{t('docs.flowText')}</p>
        <ol className="flow">
          {layers.map((n, i) => (<li key={i}><span>{['🚪','✍️','🛡️','⛓️','👁️','🐈','🪤','🔏'][i]}</span>{n}</li>))}
        </ol>
        <p className="docs-links">
          <Link to="/ofis#katmanlar">{t('nav.office')} →</Link>
          <Link to="/senaryolar">{t('nav.scenarios')} →</Link>
          <a href="https://github.com/biktim/paws-in-control" target="_blank" rel="noreferrer">GitHub · 3D ↗</a>
          <a href="https://github.com/biktim/paws-in-control-pixel" target="_blank" rel="noreferrer">GitHub · Pixel ↗</a>
        </p>
      </div>
    </div>
  );
};
export default DocsPage;
