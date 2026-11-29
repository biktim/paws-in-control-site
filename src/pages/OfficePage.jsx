import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/index.jsx';
import { Dog, DogJack, CatTux, CatTortie, CatCalico } from '../components/Art.jsx';
import { useMode } from '../mode.jsx';
import { PixelPerson, PixelCatSprite, PixelTree } from '../components/PixelArt.jsx';
import office from '../data/office.json';
import { TEXT } from '../data/officeText.js';
import { getOffice } from '../content/index.js';
import './OfficePage.css';

const { PEOPLE, ROOMS, PEOPLE_EN, ROOMS_EN, SKILL_EN, CATS, CATS_EN, GROUPS } = office;
const PP = Object.fromEntries(PEOPLE.map((p) => [p.id, p]));
const RM = Object.fromEntries(ROOMS.map((r) => [r.id, r]));

const FLOORS = {
  'url(#plk)': 'repeating-linear-gradient(0deg,#c79a62 0 14px,#a77d4a 14px 15px)',
  'url(#chk)': 'conic-gradient(#2a2724 25%,#f4f1ea 0 50%,#2a2724 0 75%,#f4f1ea 0) 0 0/22px 22px',
  'url(#neo)': 'linear-gradient(#7c4dff55 1px,transparent 1px) 0 0/14px 14px,linear-gradient(90deg,#7c4dff55 1px,transparent 1px) 0 0/14px 14px,#1f1d2b',
  'url(#soil)': '#6b4a32',
  'url(#stone)': 'repeating-linear-gradient(0deg,#8d8a84 0 18px,#77746d 18px 19px)',
};
// Trees on the green ring outside the plan (a gap is left at the south entrance)
const TREES = (() => {
  const out = [];
  const n = 36;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI;
    const deg = (i / n) * 360;
    if (deg > 80 && deg < 100) continue;           // entrance
    const r = 47.4 + ((i * 7) % 3) * 0.35;
    out.push({
      x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a),
      s: 3.4 + ((i * 5) % 4) * 0.45, t: i % 4, k: (i * 3) % 5,
    });
  }
  return out;
})();
const CANOPY = ['#5f7f55', '#6a8a5c', '#56754f', '#728f60'];

const KIND_ICON = { garden: '☯', canteen: '🍵', crisis: '🚨', portal: '🌀', cats: '🐈', balcony: '🌿', foyer: '🚪', makam: '🏛', lib: '📚', party: '🎉' };

// L: 'tr' | 'en' | language pack object ({people, rooms, skill, cats})
const pf = (p, k, L) => {
  if (L && typeof L === 'object') {
    const o = L.people?.[p.id]?.[k];
    if (o != null) return o;
    return PEOPLE_EN[p.id]?.[k] != null ? PEOPLE_EN[p.id][k] : p[k];
  }
  return L === 'en' && PEOPLE_EN[p.id]?.[k] != null ? PEOPLE_EN[p.id][k] : p[k];
};
const rf = (r, k, L) => {
  if (L && typeof L === 'object') {
    const o = (r.skill ? L.skill : L.rooms?.[r.id])?.[k];
    if (o != null) return o;
  } else if (L !== 'en') return r[k];
  const e = r.skill ? SKILL_EN : ROOMS_EN[r.id];
  return e?.[k] != null ? e[k] : r[k];
};
const cf = (c, k, L) => {
  if (L && typeof L === 'object') {
    const o = L.cats?.[c.name]?.[k];
    if (o != null) return o;
    return CATS_EN[c.name]?.[k] != null ? CATS_EN[c.name][k] : c[k];
  }
  return L === 'en' && CATS_EN[c.name]?.[k] != null ? CATS_EN[c.name][k] : c[k];
};

const place = (r) => {
  if (r.zone) {
    const [r0, r1, c0, c1] = r.zone;
    return { gridRow: `${r0 + 2} / ${r1 + 3}`, gridColumn: `${c0 + 2} / ${c1 + 3}` };
  }
  return { gridRow: r.cell[0] + 2, gridColumn: r.cell[1] + 2 };
};

const Badge = ({ p, size = 28 }) => {
  const { mode } = useMode();
  if (mode === 'px') {
    return (
      <span className="badge pxb" style={size ? { width: size, height: size } : undefined} title={p.name}>
        <PixelPerson p={p} size={size || 40} />
      </span>
    );
  }
  return (
    <span className="badge" style={{ background: p.c, width: size, height: size, fontSize: size * (p.ini.length > 1 ? 0.36 : 0.46) }} title={p.name}>
      {p.ini}
    </span>
  );
};

const PET_ART = {
  max: <Dog size={64} />,
  duke: <DogJack size={64} />,
  kediler: (<span className="trio"><CatTux size={46} /><CatTortie size={46} /><CatCalico size={46} /></span>),
};

const PersonCard = ({ p, lang, t }) => (
  <section className="who">
    <div className="pp">
      {PET_ART[p.id] ? <span className="pp-art" aria-hidden="true">{PET_ART[p.id]}</span> : <Badge p={p} size={52} />}
      <div>
        <b>{p.star ? '★ ' : ''}{pf(p, 'name', lang)}</b>
        <span>{pf(p, 'title', lang)}</span>
      </div>
    </div>
    <p>{pf(p, 'does', lang)}</p>
    <dl>
      <dt>{t.ui.source}</dt><dd>{pf(p, 'src', lang)}</dd>
      {p.pair && (<><dt>{t.ui.pair}</dt><dd>{pf(p, 'pair', lang)}</dd></>)}
      {p.zaaf && (<><dt>{t.ui.weak}</dt><dd>{pf(p, 'zaaf', lang)}</dd></>)}
      <dt>{t.ui.net}</dt><dd>{p.net ? <span className="on">{t.ui.on}</span> : t.ui.off}</dd>
      {p.approve && (<><dt>{t.ui.note}</dt><dd>{pf(p, 'approve', lang)}</dd></>)}
      <dt>{t.ui.folder}</dt><dd>{p.folder === '—' ? '—' : <code>{p.folder}</code>}</dd>
      <dt>{t.ui.agent}</dt>
      <dd>{p.agent ? <code>{pf(p, 'agent', lang)}</code> : p.g === 'kor' ? t.ui.animal : <span className="soon">{t.ui.notyet}</span>}</dd>
    </dl>
  </section>
);

const OfficePage = () => {
  const { mode } = useMode();
  const { lang: gl, t: tr } = useI18n();
  const pack = getOffice(gl);
  const base0 = gl === 'tr' ? 'tr' : 'en';
  const lang = pack || base0;
  const [sel, setSel] = useState(() => {
    const h = window.location.hash.slice(1);
    return RM[h] ? h : 'lobi';
  });
  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');
  const planRef = useRef(null);
  const base = TEXT[base0];
  const ov = (k, d) => { const v = tr(k); return v === k ? d : v; };
  const t = gl === 'tr' || gl === 'en' ? base : {
    ...base,
    figs: base.figs.map(([n], i) => [n, tr('office.figs')[i] ?? base.figs[i][1]]),
    search: tr('office.search'), none: tr('office.none'), cols: tr('office.cols'), groups: tr('office.groups'),
    teamTitle: tr('office.teamTitle'), officeRulesTitle: tr('office.officeRulesTitle'), alarmsTitle: tr('office.alarmsTitle'),
    layersTitle: tr('office.layersTitle'), planLabel: tr('office.planLabel'),
    ui: { ...base.ui, ...tr('office.ui') },
    ...(pack ? { ...pack.text, ui: { ...base.ui, ...tr('office.ui'), ...pack.text.ui } } : {}),
  };
  const constLink = tr('office.constLink');
  const notice = gl === 'tr' || gl === 'en' || pack ? null : tr('office.fallbackNotice');

  useEffect(() => {
    document.title = `${tr('nav.office')} — Paws in Control`;
  }, [gl]); // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (id, from) => {
    if (!RM[id]) return;
    setSel(id);
    try { window.history.replaceState(null, '', '#' + id); } catch { /* ignore */ }
    if (from === 'table' && planRef.current) planRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const q = query.trim().toLocaleLowerCase(gl);
  const matches = (p) => {
    if (group === 'star' ? !p.star : group !== 'all' && p.g !== group) return false;
    if (!q) return true;
    const en = PEOPLE_EN[p.id] || {};
    const re = ROOMS_EN[p.room] || {};
    return [p.name, p.title, p.src, p.one, p.does, RM[p.room].name, en.name, en.title, en.src, en.one, en.does, re.name,
      pf(p, 'title', lang), pf(p, 'src', lang), pf(p, 'one', lang), pf(p, 'does', lang), rf(RM[p.room], 'name', lang)]
      .filter(Boolean).join(' ').toLocaleLowerCase(gl).includes(q);
  };
  const list = useMemo(() => PEOPLE.filter(matches), [group, q, gl]); // eslint-disable-line react-hooks/exhaustive-deps
  const hit = useMemo(() => new Set(list.map((p) => p.room)), [list]);
  const filtering = group !== 'all' || q;
  const room = RM[sel] || RM.lobi;

  return (
    <div className="office">
      <header className="office-head">
        <div>
          <h1>{gl === 'tr' || gl === 'en' ? t.title : tr('nav.office')}</h1>
          <p className="lede">{t.lede}</p>
          {notice && <p className="notice">ℹ️ {notice}</p>}
        </div>
        <ul className="figs">
          {t.figs.map(([n, l]) => (<li key={l}><b>{n}</b><span>{l}</span></li>))}
        </ul>
      </header>

      <div className="stage" ref={planRef}>
        <div>
          <div className="plan-ground">
            <div className="plan-trees" aria-hidden="true">
              {TREES.map((tr, i) => (
                mode === 'px' ? (
                  <span key={i} className="tree pxtree" style={{ left: `${tr.x}%`, top: `${tr.y}%`, width: `${tr.s}%` }}><PixelTree canopy={CANOPY[tr.t]} /></span>
                ) : (
                <svg key={i} className="tree" viewBox="0 0 20 24" style={{ left: `${tr.x}%`, top: `${tr.y}%`, width: `${tr.s}%` }}>
                  <ellipse cx="10" cy="21.5" rx="7" ry="2" fill="rgba(0,0,0,.22)" />
                  <rect x="9" y="14" width="2" height="7.5" rx="1" fill="#6b5844" />
                  <circle cx="10" cy="9" r="8" fill={CANOPY[tr.t]} />
                  <circle cx="7" cy="7" r="3.6" fill="rgba(255,255,255,.09)" />
                  {tr.k === 0 && <circle cx="14" cy="6.5" r="1.3" fill="#d9a7b5" />}
                  {tr.k === 3 && <circle cx="6" cy="11" r="1.2" fill="#d9a7b5" />}
                </svg>
                )
              ))}
            </div>
          <div className="plan" role="group" aria-label={t.planLabel}>
            <div className="plan-yy" aria-hidden="true" />
            <div className="plan-grid">
              {ROOMS.filter((r) => !r.secret).map((r) => {
                const dim = filtering && !hit.has(r.id);
                const people = (r.people || []).map((id) => PP[id]);
                return (
                  <button
                    key={r.id}
                    type="button"
                    className={`room${r.dark ? ' dark' : ''}${sel === r.id ? ' on' : ''}${dim ? ' dim' : ''}${r.skill ? ' skill' : ''}${r.kind === 'garden' ? ' garden' : ''}`}
                    style={{ ...place(r), background: sel === r.id ? undefined : FLOORS[r.floor] || r.floor }}
                    onClick={() => choose(r.id, 'plan')}
                    aria-pressed={sel === r.id}
                    aria-label={rf(r, 'name', lang)}
                  >
                    <span className="rt">{r.skill ? t.ui.skill : r.kind === 'garden' ? '' : rf(r, 't', lang)}</span>
                    {r.skill && <span className="rplus">＋</span>}
                    {KIND_ICON[r.kind] && !r.people && <span className="ricon">{KIND_ICON[r.kind]}</span>}
                    {people.length > 0 && (
                      <span className="rpeople">
                        {people.map((p) => (<Badge key={p.id} p={p} size={0} />))}
                      </span>
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                className={`secret${sel === 'gizli-oda' ? ' on' : ''}`}
                style={{ gridRow: 8, gridColumn: 7 }}
                onClick={() => choose('gizli-oda', 'plan')}
                aria-label={rf(RM['gizli-oda'], 'name', lang)}
                title={rf(RM['gizli-oda'], 'name', lang)}
              >🔒</button>
            </div>
            <div className="cat-ring" aria-hidden="true">
              {CATS.map((c, i) => (<span key={c.name} className="cat" style={{ animationDelay: `${-i * 6}s`, filter: `drop-shadow(0 0 0 ${c.c})` }}>{mode === 'px' ? <PixelCatSprite color={c.c} size={26} /> : '🐈'}</span>))}
            </div>
            <div className="plan-entry">▲ {t.ui.entrance}</div>
          </div>
          </div>
          <p className="hint">{t.hint}</p>
        </div>

        <aside id="card" aria-live="polite">
          <h2>{rf(room, 'name', lang)}</h2>
          <p className="rd">{rf(room, 'desc', lang)}</p>
          {room.secret && (
            <dl>
              <dt>{t.ui.how}</dt><dd>{t.ui.secretHow}</dd>
              <dt>{t.ui.records}</dt><dd>{t.ui.vault}, <code>Arsiv/.kasa/</code></dd>
            </dl>
          )}
          {room.skill && <p><code>/paws-in-control:yeni-agent &lt;{t.ui.skillCmd}&gt;</code></p>}
          {(room.kind === 'cats') && (
            <ul className="cats">
              {CATS.map((c) => (
                <li key={c.name}><span className="sw" style={{ background: c.c }} /><span><b>{c.name}</b>, {cf(c, 'note', lang)}. {cf(c, 'guard', lang)}</span></li>
              ))}
            </ul>
          )}
          {room.kind === 'garden' && <p className="rd">{t.ui.garden}</p>}
          {room.kind === 'crisis' && <p className="rd">{t.ui.crisis}</p>}
          {room.kind === 'wick' && [PP.max, PP.duke].map((p) => <PersonCard key={p.id} p={p} lang={lang} t={t} />)}
          {room.kind === 'cats' && <PersonCard p={PP.kediler} lang={lang} t={t} />}
          {(room.people || []).map((id) => <PersonCard key={id} p={PP[id]} lang={lang} t={t} />)}
        </aside>
      </div>

      <div className="rules">
        {t.rules.map(([h, p]) => (<div key={h}><b>{h}</b><p>{p}</p></div>))}
      </div>

      <div className="split">
        <section aria-labelledby="kurallar">
          <h2 id="kurallar">{t.officeRulesTitle}</h2>
          <ol className="ol">
            {t.officeRules.map((r, i) => (<li key={i}>{r}</li>))}
          </ol>
          <p className="note">{t.constNote} <Link to="/anayasa">{constLink}</Link></p>
        </section>
        <section aria-labelledby="alarmlar">
          <h2 id="alarmlar">{t.alarmsTitle}</h2>
          <ul className="al">
            {t.alarms.map(([color, h, p]) => (
              <li key={h}><span className="dot" style={{ background: color }} /><div><b>{h}</b><p>{p}</p></div></li>
            ))}
          </ul>
          <p className="note">{t.alarmNote}</p>
        </section>
      </div>

      <section className="layers" aria-labelledby="katmanlar">
        <h2 id="katmanlar">{t.layersTitle}</h2>
        <ol className="lay">
          {t.layers.map(([h, p]) => (<li key={h}><b>{h}</b><span>{p}</span></li>))}
        </ol>
      </section>

      <section id="rehber" className="team" aria-labelledby="ekip">
        <h2 id="ekip">{t.teamTitle}</h2>
        <div className="tools">
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search} autoComplete="off" />
          <div className="chips">
            {GROUPS.map(([id]) => (
              <button key={id} type="button" className="chip" aria-pressed={group === id} onClick={() => setGroup(id)}>{t.groups[id]}</button>
            ))}
          </div>
        </div>
        <div className="scroll">
          <table className="stack">
            <thead><tr>{t.cols.map((c) => (<th key={c}>{c}</th>))}</tr></thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.id} tabIndex={0} className={p.room === sel ? 'cur' : ''}
                  onClick={() => choose(p.room, 'table')}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(p.room, 'table'); } }}>
                  <td className="nm" data-l={t.cols[0]}>{p.star ? '★ ' : ''}{pf(p, 'name', lang)}<span className="src">{pf(p, 'src', lang)}</span></td>
                  <td data-l={t.cols[1]}>{pf(p, 'title', lang)}</td>
                  <td data-l={t.cols[2]}>{rf(RM[p.room], 'name', lang)}</td>
                  <td data-l={t.cols[3]}>{p.net ? <span className="on">{t.ui.on}</span> : t.ui.off}</td>
                  <td data-l={t.cols[4]}>{pf(p, 'one', lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {list.length === 0 && <p className="empty">{t.none}</p>}
      </section>

      <p className="office-foot">{t.footer}</p>
      <p className="office-foot legal">{tr('footer.legal')}</p>
    </div>
  );
};

export default OfficePage;
