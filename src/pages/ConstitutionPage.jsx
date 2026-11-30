import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import docEn from '../data/constitution.en.json';
import { getConst, hasPack } from '../content/index.js';
import { useI18n } from '../i18n/index.jsx';
import { ScrollArt, YinYang } from '../components/Art.jsx';
import './ConstitutionPage.css';

// Converts **bold** markers into <strong>
const Inline = ({ text }) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((t, i) =>
    t.startsWith('**') ? <strong key={i}>{t.slice(2, -2)}</strong> : <React.Fragment key={i}>{t}</React.Fragment>
  );

const flat = (b) => (b.type === 'table' ? [...b.head, ...b.rows.flat()].join(' ') : [b.title, b.body, b.text].filter(Boolean).join(' '));

const ConstitutionPage = () => {
  const loc = useLocation();
  const { lang, t } = useI18n();
  const doc = useMemo(() => getConst(lang), [lang]);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(docEn.sections[0].id);
  const [copied, setCopied] = useState(null);
  const q = query.trim().toLocaleLowerCase(lang);
  const total = useMemo(() => doc.sections.flatMap((s) => s.blocks).filter((b) => b.type === 'article').length, [doc]);

  useEffect(() => { document.title = `${t('const.title')} — Paws in Control`; }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  // Active section: highlighted in the TOC
  useEffect(() => {
    const els = doc.sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!('IntersectionObserver' in window) || !els.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-20% 0px -70% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [q, doc]);

  // Anchor links such as #madde-5
  useEffect(() => {
    const h = loc.hash.slice(1);
    if (h) setTimeout(() => document.getElementById(h)?.scrollIntoView({ block: 'center' }), 50);
  }, []);

  const copy = async (n) => {
    const url = `${window.location.origin}/anayasa#madde-${n}`;
    try { await navigator.clipboard.writeText(url); setCopied(n); setTimeout(() => setCopied(null), 1600); } catch { /* clipboard unavailable */ }
  };

  const sections = doc.sections
    .map((s) => ({ ...s, blocks: s.blocks.filter((b) => !q || flat(b).toLocaleLowerCase(lang).includes(q)) }))
    .filter((s) => s.blocks.length);
  const found = sections.flatMap((s) => s.blocks).filter((b) => b.type === 'article').length;

  return (
    <div className="const">
      <header className="const-hero">
        <div className="const-art" aria-hidden="true"><ScrollArt size={84} /><YinYang size={84} dark="#2b3a33" light="#eaf2ee" className="spin" /></div>
        <p className="const-kicker">{t('const.kicker')} — {doc.date}</p>
        <h1>{t('const.title')}</h1>
        <p className="const-intro">{doc.intro}</p>
        <blockquote className="const-motto">{t('const.motto')}</blockquote>
        {!hasPack(lang) && <p className="const-meta">ℹ️ {t('const.notice')}</p>}
        <p className="const-meta">{t('const.meta', { n: total })} <Link to="/ofis">{t('const.office')}</Link></p>
      </header>

      <div className="const-body">
        <nav className="const-toc" aria-label={t('docs.toc')}>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('const.searchPh')} aria-label={t('const.searchPh')} />
          {q && <p className="const-count">{t('const.found', { n: found })}</p>}
          <ol>
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'cur' : ''}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="const-text">
          {sections.length === 0 && <p className="const-empty">{t('const.none')}</p>}
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="const-sec">
              <h2>{s.title}</h2>
              {s.blocks.map((b, i) => {
                if (b.type === 'article') {
                  return (
                    <div key={b.n} id={`madde-${b.n}`} className="art">
                      <span className="art-n">{b.n}</span>
                      <div>
                        <h3>{b.title}</h3>
                        <p><Inline text={b.body} /></p>
                        <button type="button" className="art-link" onClick={() => copy(b.n)}>{copied === b.n ? t('const.copied') : t('const.copy')}</button>
                      </div>
                    </div>
                  );
                }
                if (b.type === 'h3') return <h3 key={i} className="sub">{b.text}</h3>;
                if (b.type === 'table') {
                  return (
                    <div key={i} className="const-scroll">
                      <table className="const-table">
                        <thead><tr>{b.head.map((h) => (<th key={h}>{h}</th>))}</tr></thead>
                        <tbody>
                          {b.rows.map((r, ri) => (
                            <tr key={ri}>{r.map((c, ci) => (<td key={ci} data-l={b.head[ci]}>{c}</td>))}</tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                return <p key={i} className="const-p"><Inline text={b.text} /></p>;
              })}
            </section>
          ))}
          {!q && <p className="const-closing">{doc.closing}</p>}
        </article>
      </div>
    </div>
  );
};

export default ConstitutionPage;
