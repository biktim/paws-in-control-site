import React from 'react';

/* Özgün illüstrasyonlar (SVG): yin-yang, kedi, köpek, ikonlar, mini kat planı */

export const YinYang = ({ size = 120, dark = '#2b3a33', light = '#eaf2ee', className = '' }) => {
  const r = 50;
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r={r} fill={light} />
      <path d={`M50 0A50 50 0 0 0 50 100A25 25 0 0 1 50 50A25 25 0 0 0 50 0Z`} fill={dark} />
      <circle cx="50" cy="25" r="6" fill={light} />
      <circle cx="50" cy="75" r="6" fill={dark} />
      <circle cx="50" cy="50" r="49" fill="none" stroke={dark} strokeWidth="2" />
    </svg>
  );
};

/* --- Gerçekçi evcil hayvan illüstrasyonları (özgün, SVG; degrade, tüy dokusu, ışık-gölge) --- */
const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
const shade = (hex, amt) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (c) => (amt >= 0 ? c + (255 - c) * amt : c * (1 + amt));
  return `#${[r, g, b].map((c) => clamp(f(c)).toString(16).padStart(2, '0')).join('')}`;
};
const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const luma = (hex) => { const h = hex.replace('#', ''); const n = parseInt(h, 16); return (0.3 * ((n >> 16) & 255) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255)) / 255; };

const Fur = ({ cx, cy, rx, ry, count, len, color, seed, op = 0.35, w = 0.9, out = 0 }) => {
  const r = rng(seed);
  const items = [];
  for (let i = 0; i < count; i += 1) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r());
    const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
    const dir = Math.atan2(y - cy, x - cx) + (r() - 0.5) * 0.7;
    const l = len * (0.6 + r() * 0.8);
    items.push(<path key={i} d={`M${x.toFixed(1)} ${y.toFixed(1)} q${(Math.cos(dir) * l * 0.5 + out).toFixed(1)} ${(Math.sin(dir) * l * 0.5).toFixed(1)} ${(Math.cos(dir) * l).toFixed(1)} ${(Math.sin(dir) * l).toFixed(1)}`} />);
  }
  return <g fill="none" stroke={color} strokeOpacity={op} strokeWidth={w} strokeLinecap="round">{items}</g>;
};

export const CatReal = ({ fur = '#8a8f98', eye = '#9ee37d', size = 90, className = '', style }) => {
  const uid = React.useId().replace(/:/g, '');
  const dark = shade(fur, -0.38), mid = shade(fur, -0.16), light = shade(fur, 0.28), pale = shade(fur, 0.55);
  const pale_ = luma(fur) > 0.8;
  const stripe = pale_ ? shade(fur, -0.18) : shade(fur, -0.45);
  const iris = shade(eye, -0.1), irisDark = shade(eye, -0.55);
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id={`h${uid}`} cx="50%" cy="38%" r="68%"><stop offset="0" stopColor={light} /><stop offset=".55" stopColor={fur} /><stop offset="1" stopColor={dark} /></radialGradient>
        <radialGradient id={`b${uid}`} cx="50%" cy="20%" r="80%"><stop offset="0" stopColor={fur} /><stop offset="1" stopColor={dark} /></radialGradient>
        <radialGradient id={`e${uid}`} cx="50%" cy="45%" r="60%"><stop offset="0" stopColor={shade(eye, 0.5)} /><stop offset=".55" stopColor={iris} /><stop offset="1" stopColor={irisDark} /></radialGradient>
        <radialGradient id={`m${uid}`} cx="50%" cy="40%" r="60%"><stop offset="0" stopColor={pale} /><stop offset="1" stopColor={light} /></radialGradient>
        <linearGradient id={`n${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2a3b2" /><stop offset="1" stopColor="#c76a82" /></linearGradient>
        <linearGradient id={`f${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient><mask id={`k${uid}`} maskUnits="userSpaceOnUse" x="0" y="80" width="120" height="40"><rect x="0" y="80" width="120" height="40" fill={`url(#f${uid})`} /></mask><clipPath id={`c${uid}`}><path d="M60 22C36 22 18 40 18 64c0 20 18 34 42 34s42-14 42-34C102 40 84 22 60 22Z" /></clipPath>
      </defs>
      {/* gövde / göğüs */}
      <g mask={`url(#k${uid})`}>
      <path d="M26 118c0-18 12-30 34-30s34 12 34 30Z" fill={`url(#b${uid})`} />
      <Fur cx={60} cy={108} rx={28} ry={12} count={40} len={6} color={dark} seed={7} op={0.4} />
      <path d="M48 92c4 8 20 8 24 0-2 10-6 16-12 16s-10-6-12-16Z" fill={pale} opacity=".55" />
      </g>
      {/* kulaklar */}
      <g>
        <path d="M20 54C14 36 16 18 22 10c3-2 6-1 9 1l18 15c-12 4-22 14-29 28Z" fill={`url(#h${uid})`} />
        <path d="M100 54c6-18 4-36-2-44-3-2-6-1-9 1L71 26c12 4 22 14 29 28Z" fill={`url(#h${uid})`} />
        <path d="M25 46c-3-11-3-21 0-28l13 11c-6 4-10 10-13 17Z" fill="#e7a0ae" />
        <path d="M95 46c3-11 3-21 0-28L82 29c6 4 10 10 13 17Z" fill="#e7a0ae" />
        <path d="M25 46c-3-11-3-21 0-28l5 4c-3 8-3 16-3 26Z" fill="#b8667a" opacity=".5" />
        <path d="M95 46c3-11 3-21 0-28l-5 4c3 8 3 16 3 26Z" fill="#b8667a" opacity=".5" />
        <Fur cx={27} cy={40} rx={6} ry={9} count={9} len={5} color={pale} seed={3} op={0.8} w={0.8} />
        <Fur cx={93} cy={40} rx={6} ry={9} count={9} len={5} color={pale} seed={5} op={0.8} w={0.8} />
      </g>
      {/* kafa */}
      <path d="M60 22C36 22 18 40 18 64c0 20 18 34 42 34s42-14 42-34C102 40 84 22 60 22Z" fill={`url(#h${uid})`} />
      <g clipPath={`url(#c${uid})`}>
        <Fur cx={60} cy={62} rx={42} ry={40} count={220} len={7} color={dark} seed={11} op={0.28} />
        <Fur cx={60} cy={58} rx={40} ry={36} count={160} len={6} color={pale} seed={13} op={0.3} />
        {/* alın şeritleri (tekir deseni) */}
        <g fill="none" stroke={stripe} strokeOpacity={pale_ ? 0.25 : 0.55} strokeWidth="3" strokeLinecap="round">
          <path d="M60 24v14M52 26l3 12M68 26l-3 12" />
          <path d="M20 58h11M21 66l10-1M100 58H89M99 66l-10-1" />
        </g>
        {/* yanak tüyü */}
        <path d="M18 70l10 4-9 3 10 3-8 5" fill="none" stroke={light} strokeOpacity=".7" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M102 70l-10 4 9 3-10 3 8 5" fill="none" stroke={light} strokeOpacity=".7" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      {/* ağız bölgesi */}
      <ellipse cx="49" cy="78" rx="14" ry="11" fill={`url(#m${uid})`} />
      <ellipse cx="71" cy="78" rx="14" ry="11" fill={`url(#m${uid})`} />
      <ellipse cx="60" cy="90" rx="11" ry="7" fill={pale} opacity=".85" />
      <Fur cx={60} cy={80} rx={24} ry={12} count={50} len={3} color={mid} seed={21} op={0.35} w={0.7} />
      {/* gözler */}
      {[[40, 1], [80, -1]].map(([x, s]) => (
        <g key={x}>
          <path d={`M${x - 13 * s} ${57 + 1}C${x - 7 * s} ${46} ${x + 6 * s} ${45} ${x + 14 * s} ${56}C${x + 7 * s} ${68} ${x - 6 * s} ${68} ${x - 13 * s} ${58}Z`} fill="#0d0d0d" opacity=".5" transform="translate(0 1)" />
          <path d={`M${x - 13 * s} 57C${x - 7 * s} 46 ${x + 6 * s} 45 ${x + 14 * s} 56C${x + 7 * s} 67 ${x - 6 * s} 67 ${x - 13 * s} 57Z`} fill={`url(#e${uid})`} />
          <ellipse cx={x + 1 * s} cy="57" rx="2.8" ry="8" fill="#050505" />
          <path d={`M${x - 13 * s} 57C${x - 7 * s} 46 ${x + 6 * s} 45 ${x + 14 * s} 56`} fill="none" stroke="#0a0a0a" strokeWidth="2.4" strokeLinecap="round" />
          <path d={`M${x - 13 * s} 57l-3 1.5`} stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx={x - 3 * s} cy="53" rx="3.2" ry="2.4" fill="#fff" opacity=".92" />
          <circle cx={x + 5 * s} cy="61" r="1.3" fill="#fff" opacity=".7" />
        </g>
      ))}
      {/* burun ve ağız */}
      <path d="M53 71h14c1 0 1.6 1 1 2l-6.4 7c-.4.5-1.2.5-1.6 0L52 73c-.6-1 0-2 1-2Z" fill={`url(#n${uid})`} />
      <path d="M56 72.4h8" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M60 80v5M60 85c-3 4-9 4-12 1M60 85c3 4 9 4 12 1" fill="none" stroke="#3a2a2a" strokeWidth="1.5" strokeLinecap="round" opacity=".8" />
      {/* bıyıklar */}
      <g fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth=".9" strokeLinecap="round">
        <path d="M44 78C30 74 18 74 6 77M44 82C30 82 18 85 8 90M45 74C33 68 22 66 12 66" />
        <path d="M76 78c14-4 26-4 38-1M76 82c14 0 26 3 36 8M75 74c12-6 23-8 33-8" />
      </g>
      <g fill="none" stroke="#000" strokeOpacity=".18" strokeWidth=".9" strokeLinecap="round">
        <path d="M44 79C30 75 18 75 6 78M76 79c14-4 26-4 38-1" />
      </g>
      {/* hafif göz altı gölgesi */}
      <path d="M26 64c4 8 10 12 18 12M94 64c-4 8-10 12-18 12" fill="none" stroke={dark} strokeOpacity=".18" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

export const DogReal = ({ fur = '#c9a27a', ear = '#7a5638', size = 90, className = '', style }) => {
  const uid = React.useId().replace(/:/g, '');
  const dark = shade(fur, -0.4), light = shade(fur, 0.3), pale = shade('#f3e6d4', 0), earL = shade(ear, 0.18), earD = shade(ear, -0.35);
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id={`h${uid}`} cx="50%" cy="35%" r="70%"><stop offset="0" stopColor={light} /><stop offset=".55" stopColor={fur} /><stop offset="1" stopColor={dark} /></radialGradient>
        <linearGradient id={`ea${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={earL} /><stop offset=".6" stopColor={ear} /><stop offset="1" stopColor={earD} /></linearGradient>
        <radialGradient id={`s${uid}`} cx="50%" cy="30%" r="75%"><stop offset="0" stopColor="#fff6e8" /><stop offset=".6" stopColor={pale} /><stop offset="1" stopColor={shade('#f3e6d4', -0.22)} /></radialGradient>
        <radialGradient id={`e${uid}`} cx="45%" cy="40%" r="65%"><stop offset="0" stopColor="#8a5a34" /><stop offset=".6" stopColor="#4a2b14" /><stop offset="1" stopColor="#1a0d05" /></radialGradient>
        <radialGradient id={`n${uid}`} cx="40%" cy="30%" r="70%"><stop offset="0" stopColor="#5b5b5f" /><stop offset=".4" stopColor="#1d1d20" /><stop offset="1" stopColor="#050505" /></radialGradient>
        <linearGradient id={`f${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient><mask id={`k${uid}`} maskUnits="userSpaceOnUse" x="0" y="80" width="120" height="40"><rect x="0" y="80" width="120" height="40" fill={`url(#f${uid})`} /></mask><linearGradient id={`t${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f08a98" /><stop offset="1" stopColor="#d4566b" /></linearGradient>
      </defs>
      {/* göğüs tüyü */}
      <g mask={`url(#k${uid})`}>
      <path d="M24 118c0-18 14-30 36-30s36 12 36 30Z" fill={`url(#h${uid})`} />
      <Fur cx={60} cy={108} rx={30} ry={12} count={50} len={7} color={dark} seed={4} op={0.4} />
      <path d="M46 92c4 10 24 10 28 0-1 10-7 18-14 18s-13-8-14-18Z" fill={pale} opacity=".8" />
      </g>
      {/* arka kulak katmanı */}
      <path d="M26 30C10 34 4 62 12 88c3 6 10 8 15 4 8-8 10-28 8-48Z" fill={`url(#ea${uid})`} />
      <path d="M94 30c16 4 22 32 14 58-3 6-10 8-15 4-8-8-10-28-8-48Z" fill={`url(#ea${uid})`} />
      <Fur cx={20} cy={62} rx={8} ry={24} count={34} len={8} color={earD} seed={9} op={0.55} w={1} />
      <Fur cx={100} cy={62} rx={8} ry={24} count={34} len={8} color={earD} seed={12} op={0.55} w={1} />
      <Fur cx={19} cy={52} rx={6} ry={16} count={16} len={6} color={earL} seed={15} op={0.5} w={0.9} />
      <Fur cx={101} cy={52} rx={6} ry={16} count={16} len={6} color={earL} seed={17} op={0.5} w={0.9} />
      {/* kafa */}
      <path d="M60 18C38 18 24 34 24 58c0 22 16 38 36 38s36-16 36-38c0-24-14-40-36-40Z" fill={`url(#h${uid})`} />
      <Fur cx={60} cy={56} rx={36} ry={36} count={230} len={7} color={dark} seed={19} op={0.28} />
      <Fur cx={60} cy={44} rx={30} ry={24} count={150} len={6} color={light} seed={23} op={0.32} />
      {/* alın çizgisi / stop */}
      <path d="M60 24v22" stroke={shade(fur, 0.35)} strokeOpacity=".45" strokeWidth="5" strokeLinecap="round" />
      {/* burun-ağız uzantısı */}
      <path d="M38 70c0-12 10-18 22-18s22 6 22 18c0 14-8 28-22 28S38 84 38 70Z" fill={`url(#s${uid})`} />
      <Fur cx={60} cy={78} rx={20} ry={16} count={60} len={3} color={shade('#f3e6d4', -0.3)} seed={27} op={0.35} w={0.7} />
      {/* kaşlar (nokta) */}
      <circle cx="40" cy="40" r="1.6" fill={dark} opacity=".55" /><circle cx="80" cy="40" r="1.6" fill={dark} opacity=".55" />
      {/* gözler */}
      {[42, 78].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="50" rx="7.2" ry="6.6" fill="#1b0f08" opacity=".35" transform="translate(0 1)" />
          <ellipse cx={x} cy="50" rx="6.6" ry="6.4" fill="#f4ede3" />
          <circle cx={x} cy="50.4" r="5" fill={`url(#e${uid})`} />
          <circle cx={x} cy="50.4" r="2.4" fill="#050302" />
          <ellipse cx={x - 1.8} cy="48" rx="1.8" ry="1.5" fill="#fff" />
          <circle cx={x + 2} cy="52.6" r=".8" fill="#fff" opacity=".7" />
          <path d={`M${x - 7.4} 48.6C${x - 3} 43 ${x + 3} 43 ${x + 7.4} 48.6`} fill="none" stroke={dark} strokeOpacity=".85" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ))}
      {/* burun */}
      <path d="M50 66c0-3 4-5 10-5s10 2 10 5c0 4-5 8-10 8s-10-4-10-8Z" fill={`url(#n${uid})`} />
      <ellipse cx="56" cy="64" rx="3.8" ry="1.6" fill="#fff" opacity=".45" />
      <path d="M55 69.6c.6 1 1.6 1.2 2.4.6M65 69.6c-.6 1-1.6 1.2-2.4.6" fill="none" stroke="#000" strokeOpacity=".6" strokeWidth="1.1" strokeLinecap="round" />
      {/* ağız, dil */}
      <path d="M60 74v6" stroke="#2a1a14" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M46 80c4 5 10 5 14 0 4 5 10 5 14 0" fill="none" stroke="#2a1a14" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M52 82c0 10 4 14 8 14s8-4 8-14c-4 2-12 2-16 0Z" fill={`url(#t${uid})`} />
      <path d="M60 83v10" stroke="#b03c52" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
      <path d="M54.5 85c1-1 3-1.2 4-.6" stroke="#fff" strokeOpacity=".4" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      {/* bıyık noktaları */}
      <g fill={dark} opacity=".4"><circle cx="48" cy="74" r=".9" /><circle cx="52" cy="76" r=".9" /><circle cx="72" cy="74" r=".9" /><circle cx="68" cy="76" r=".9" /></g>
    </svg>
  );
};

/* --- Animasyon filmi tarzı (özgün karakterler): iri parlak gözler, yumuşak hatlar, sevimli oranlar --- */
const toonEye = (uid, x, s, iris, r = 1) => (
  <g key={x}>
    <ellipse cx={x} cy="60" rx={14 * r} ry={17 * r} fill="#fff" />
    <ellipse cx={x + 1 * s} cy="62" rx={11 * r} ry={14 * r} fill={`url(#i${uid})`} />
    <ellipse cx={x + 1 * s} cy="63" rx={6 * r} ry={8.5 * r} fill="#0a0a12" />
    <ellipse cx={x - 3 * s} cy="55" rx={4.6 * r} ry={5.4 * r} fill="#fff" />
    <circle cx={x + 5 * s} cy="68" r={2.3 * r} fill="#fff" opacity=".85" />
    <path d={`M${x - 14 * r * s} 56c3-9 ${25 * s * r} -10 ${28 * s * r} 0`} fill="none" stroke="#14141f" strokeWidth="3" strokeLinecap="round" />
    <path d={`M${x + 13 * r * s} 55l${4 * s} -3M${x + 12 * r * s} 59l${5 * s} -1`} stroke="#14141f" strokeWidth="2" strokeLinecap="round" />
  </g>
);

export const CatToon = ({ fur = '#8a8f98', eye = '#6fd16a', size = 90, className = '', style, tux = false, calico = false, collar = null, tortie = false, chubby = false }) => {
  const uid = React.useId().replace(/:/g, '');
  const dark = shade(fur, -0.32), light = shade(fur, 0.3), pale = tux ? '#f7f7f4' : tortie ? '#f0c58f' : shade(fur, 0.62);
  const bib = tux ? '#f7f7f4' : tortie ? '#fbf6ee' : pale;
  const line = shade(fur, -0.55);
  const pal = luma(fur) > 0.8 || tux || calico || tortie;
  return (
    <svg className={className} style={style} width={chubby ? size * 1.16 : size} height={size} viewBox="0 0 120 120" preserveAspectRatio={chubby ? "none" : undefined} aria-hidden="true">
      <defs>
        <radialGradient id={`h${uid}`} cx="50%" cy="30%" r="75%"><stop offset="0" stopColor={light} /><stop offset=".6" stopColor={fur} /><stop offset="1" stopColor={dark} /></radialGradient>
        <radialGradient id={`i${uid}`} cx="45%" cy="30%" r="80%"><stop offset="0" stopColor={shade(eye, 0.55)} /><stop offset=".5" stopColor={eye} /><stop offset="1" stopColor={shade(eye, -0.5)} /></radialGradient>
        <radialGradient id={`m${uid}`} cx="50%" cy="40%" r="60%"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor={pale} /></radialGradient>
        <linearGradient id={`f${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
        <clipPath id={`cl${uid}`}><path d="M60 18C28 18 8 38 8 66c0 22 22 36 52 36s52-14 52-36c0-28-20-48-52-48Z" /></clipPath><mask id={`k${uid}`} maskUnits="userSpaceOnUse" x="0" y="80" width="120" height="40"><rect x="0" y="80" width="120" height="40" fill={`url(#f${uid})`} /></mask>
      </defs>
      <g mask={`url(#k${uid})`}>
        <path d="M30 120c0-20 12-30 30-30s30 10 30 30Z" fill={`url(#h${uid})`} stroke={line} strokeOpacity=".35" strokeWidth="1.5" />
        <path d={tux || tortie ? "M42 94c6 8 30 8 36 0 0 12-6 24-18 24s-18-12-18-24Z" : "M48 96c4 8 20 8 24 0 0 10-4 18-12 18s-12-8-12-18Z"} fill={bib} opacity={tux || tortie ? 1 : 0.8} />
        {tortie && <ellipse cx="34" cy="108" rx="9" ry="12" fill="#d9822b" opacity=".95" />}
        {tortie && <ellipse cx="88" cy="110" rx="8" ry="12" fill="#1f1611" opacity=".95" />}
        {calico && <ellipse cx="40" cy="108" rx="14" ry="10" fill="#e8923a" opacity=".9" />}
        {calico && <ellipse cx="84" cy="112" rx="12" ry="9" fill="#4a3426" opacity=".9" />}
      </g>
      {collar && <path d="M40 94c12 9 28 9 40 0" fill="none" stroke={collar} strokeWidth="5" strokeLinecap="round" />}
      {/* kulaklar */}
      <path d="M16 56C8 36 10 14 20 6c3-2 6-1 9 1l22 16C34 28 22 40 16 56Z" fill={`url(#h${uid})`} stroke={line} strokeOpacity=".4" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M104 56c8-20 6-42-4-50-3-2-6-1-9 1L69 23c17 5 29 17 35 33Z" fill={`url(#h${uid})`} stroke={line} strokeOpacity=".4" strokeWidth="1.6" strokeLinejoin="round" />
      {calico && <path d="M16 56C8 36 10 14 20 6c3-2 6-1 9 1l22 16C34 28 22 40 16 56Z" fill="#e8923a" opacity=".95" />}
      {calico && <path d="M104 56c8-20 6-42-4-50-3-2-6-1-9 1L69 23c17 5 29 17 35 33Z" fill="#4a3426" opacity=".95" />}
      {tortie && <path d="M16 56C8 36 10 14 20 6c3-2 6-1 9 1l22 16C34 28 22 40 16 56Z" fill="#d9822b" opacity=".95" />}
      <path d="M21 46c-3-12-2-24 3-32l15 12c-8 4-14 11-18 20Z" fill="#f4a8b8" />
      <path d="M99 46c3-12 2-24-3-32L81 26c8 4 14 11 18 20Z" fill="#f4a8b8" />
      {/* kafa */}
      <path d="M60 18C28 18 8 38 8 66c0 22 22 36 52 36s52-14 52-36c0-28-20-48-52-48Z" fill={`url(#h${uid})`} stroke={line} strokeOpacity=".4" strokeWidth="1.8" />
      {/* smokin deseni: beyaz alev, beyaz çene ve göğüs */}
      {tux && <path d="M60 50C57 60 55 68 52 78h16c-3-10-5-18-8-28Z" fill="#f7f7f4" />}
      {calico && (
        <g clipPath={`url(#cl${uid})`}>
          <path d="M6 70C4 40 26 14 56 16L58 22C50 38 38 46 26 50C16 54 10 62 6 70Z" fill="#e8923a" />
          <path d="M114 70c2-30-20-56-50-54l-2 6c8 14 20 22 32 26 10 4 16 12 20 22Z" fill="#4a3426" />
          <path d="M52 18h16c-1 8-3 13-8 18-5-5-7-10-8-18Z" fill="#e8923a" />
          <path d="M96 84c8-4 14-2 18 4l-4 12c-6-2-12-6-14-16Z" fill="#e8923a" opacity=".9" />
        </g>
      )}
      {tortie && (
        <g clipPath={`url(#cl${uid})`}>
          <path d="M52 18h16c-1 12-4 24-8 38-4-14-7-26-8-38Z" fill="#d9822b" />
          <path d="M6 76C6 60 16 52 30 58C36 72 28 90 10 90Z" fill="#d9822b" />
          <path d="M114 74c0-14-10-22-24-16-4 14 2 30 20 32Z" fill="#c26a1f" opacity=".85" />
          <path d="M12 44C20 28 36 20 46 20C42 32 32 42 18 48Z" fill="#d9822b" opacity=".9" />
        </g>
      )}
      {/* alın deseni */}
      {!pal && <g fill="none" stroke={shade(fur, -0.5)} strokeOpacity=".55" strokeWidth="3.4" strokeLinecap="round"><path d="M60 22v13M50 24l3 11M70 24l-3 11" /><path d="M10 62h9M12 72l8-2M110 62h-9M108 72l-8-2" /></g>}
      {/* yanak ve ağız bölgesi */}
      <ellipse cx="46" cy="84" rx="17" ry="12" fill={`url(#m${uid})`} />
      <ellipse cx="74" cy="84" rx="17" ry="12" fill={`url(#m${uid})`} />
      <ellipse cx="22" cy="80" rx="9" ry="5.5" fill="#ff8aa0" opacity=".4" />
      <ellipse cx="98" cy="80" rx="9" ry="5.5" fill="#ff8aa0" opacity=".4" />
      {/* gözler */}
      {toonEye(uid, 37, 1, eye, 1.1)}
      {toonEye(uid, 83, -1, eye, 1.1)}
      {/* burun, ağız */}
      <path d="M54 76h12c1.4 0 2 1.2 1.2 2.3l-5.2 6c-.6.7-1.6.7-2.2 0l-5.2-6C52 77.2 52.6 76 54 76Z" fill="#f08aa2" stroke="#c4607a" strokeWidth="1" />
      <ellipse cx="58.5" cy="77.5" rx="2.4" ry="1" fill="#fff" opacity=".7" />
      <path d="M60 85v3M60 88c-2.500 3-7 3-9 .5M60 88c2.500 3 7 3 9 .5" fill="none" stroke="#4a3038" strokeWidth="1.8" strokeLinecap="round" />
      <g fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="1.1" strokeLinecap="round"><path d="M38 84C26 81 16 81 6 84M38 88C28 89 18 92 10 97" /><path d="M82 84c12-3 22-3 32 0M82 88c10 1 20 4 28 9" /></g>
    </svg>
  );
};

export const CatTux = (props) => <CatToon tux fur="#1b1b22" eye="#c8d247" {...props} />;

export const CatCalico = (props) => <CatToon calico fur="#f6f1ea" eye="#9bbd78" collar="#e0566f" {...props} />;

export const CatTortie = (props) => <CatToon tortie fur="#2f231b" eye="#c3cc5a" {...props} />;

export const DogToon = ({ fur = '#d6a56d', ear = '#8a5530', size = 90, className = '', style }) => {
  const uid = React.useId().replace(/:/g, '');
  const dark = shade(fur, -0.32), light = shade(fur, 0.32), earD = shade(ear, -0.3), earL = shade(ear, 0.2);
  const line = shade(ear, -0.55);
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id={`h${uid}`} cx="50%" cy="30%" r="75%"><stop offset="0" stopColor={light} /><stop offset=".6" stopColor={fur} /><stop offset="1" stopColor={dark} /></radialGradient>
        <linearGradient id={`ea${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={earL} /><stop offset=".6" stopColor={ear} /><stop offset="1" stopColor={earD} /></linearGradient>
        <radialGradient id={`s${uid}`} cx="50%" cy="25%" r="80%"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f0dcc0" /></radialGradient>
        <radialGradient id={`i${uid}`} cx="45%" cy="30%" r="80%"><stop offset="0" stopColor="#c58a52" /><stop offset=".5" stopColor="#6b3d1c" /><stop offset="1" stopColor="#2a1408" /></radialGradient>
        <radialGradient id={`n${uid}`} cx="40%" cy="25%" r="75%"><stop offset="0" stopColor="#6a6a72" /><stop offset=".35" stopColor="#202026" /><stop offset="1" stopColor="#050505" /></radialGradient>
        <linearGradient id={`t${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8fa3" /><stop offset="1" stopColor="#e0566f" /></linearGradient>
        <linearGradient id={`f${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
        <mask id={`k${uid}`} maskUnits="userSpaceOnUse" x="0" y="80" width="120" height="40"><rect x="0" y="80" width="120" height="40" fill={`url(#f${uid})`} /></mask>
      </defs>
      <g mask={`url(#k${uid})`}>
        <path d="M28 120c0-20 14-30 32-30s32 10 32 30Z" fill={`url(#h${uid})`} stroke={line} strokeOpacity=".3" strokeWidth="1.5" />
        <path d="M46 96c4 9 24 9 28 0 0 10-5 18-14 18s-14-8-14-18Z" fill="#fff4e0" opacity=".9" />
        <path d="M44 92c3 6 9 8 16 8s13-2 16-8" fill="none" stroke="#c0392b" strokeWidth="5" strokeLinecap="round" opacity=".9" />
      </g>
      {/* kulaklar */}
      <path d="M26 24C8 26-2 54 6 84c3 8 12 10 18 4 8-9 10-34 8-58Z" fill={`url(#ea${uid})`} stroke={line} strokeOpacity=".5" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M94 24c18 2 28 30 20 60-3 8-12 10-18 4-8-9-10-34-8-58Z" fill={`url(#ea${uid})`} stroke={line} strokeOpacity=".5" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M22 40c-6 14-6 30-2 42" fill="none" stroke={earL} strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
      <path d="M98 40c6 14 6 30 2 42" fill="none" stroke={earL} strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
      {/* kafa */}
      <path d="M60 14C30 14 14 34 14 62c0 24 20 40 46 40s46-16 46-40c0-28-16-48-46-48Z" fill={`url(#h${uid})`} stroke={line} strokeOpacity=".4" strokeWidth="1.8" />
      <path d="M60 18v22" stroke={light} strokeOpacity=".6" strokeWidth="6" strokeLinecap="round" />
      {/* ağız bölgesi */}
      <path d="M32 78c0-14 12-22 28-22s28 8 28 22c0 14-10 26-28 26S32 92 32 78Z" fill={`url(#s${uid})`} stroke={line} strokeOpacity=".2" strokeWidth="1.2" />
      <ellipse cx="22" cy="78" rx="8" ry="5" fill="#ff8aa0" opacity=".38" />
      <ellipse cx="98" cy="78" rx="8" ry="5" fill="#ff8aa0" opacity=".38" />
      {/* kaşlar */}
      <path d="M26 40c4-4 10-4 14-2M94 40c-4-4-10-4-14-2" fill="none" stroke={dark} strokeWidth="3.2" strokeLinecap="round" />
      {/* gözler */}
      {toonEye(uid, 40, 1, '#6b3d1c', 0.82)}
      {toonEye(uid, 80, -1, '#6b3d1c', 0.82)}
      {/* burun */}
      <path d="M48 68c0-5 5-8 12-8s12 3 12 8c0 5-6 9-12 9s-12-4-12-9Z" fill={`url(#n${uid})`} />
      <ellipse cx="54" cy="65" rx="4.8" ry="2" fill="#fff" opacity=".55" />
      {/* ağız, dil */}
      <path d="M60 77v6" stroke="#2a1a14" strokeWidth="2" strokeLinecap="round" />
      <path d="M44 83c5 6 12 6 16 0 4 6 11 6 16 0" fill="none" stroke="#2a1a14" strokeWidth="2" strokeLinecap="round" />
      <path d="M52 86c0 11 4 16 8 16s8-5 8-16c-5 2-11 2-16 0Z" fill={`url(#t${uid})`} stroke="#b03c52" strokeWidth="1" />
      <path d="M60 87v11" stroke="#b03c52" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
    </svg>
  );
};

export const Cat = CatToon;

export const DogFrench = ({ size = 90, className = '', style, collar = '#d8433f' }) => {
  const uid = React.useId().replace(/:/g, '');
  const fur = '#1d1d22', light = shade(fur, 0.34), dark = shade(fur, -0.4);
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id={`h${uid}`} cx="50%" cy="28%" r="75%"><stop offset="0" stopColor={light} /><stop offset=".6" stopColor={fur} /><stop offset="1" stopColor={dark} /></radialGradient>
        <radialGradient id={`w${uid}`} cx="50%" cy="30%" r="80%"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#dcdcd6" /></radialGradient>
        <radialGradient id={`i${uid}`} cx="45%" cy="30%" r="80%"><stop offset="0" stopColor="#9a6a42" /><stop offset=".5" stopColor="#4a2a14" /><stop offset="1" stopColor="#1a0e06" /></radialGradient>
        <radialGradient id={`n${uid}`} cx="40%" cy="25%" r="75%"><stop offset="0" stopColor="#6a6a72" /><stop offset=".35" stopColor="#202026" /><stop offset="1" stopColor="#050505" /></radialGradient>
        <linearGradient id={`f${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
        <mask id={`k${uid}`} maskUnits="userSpaceOnUse" x="0" y="80" width="120" height="40"><rect x="0" y="80" width="120" height="40" fill={`url(#f${uid})`} /></mask>
        <clipPath id={`c${uid}`}><path d="M60 30C32 30 14 46 14 68c0 22 18 34 46 34s46-12 46-34c0-22-18-38-46-38Z" /></clipPath>
      </defs>
      <g mask={`url(#k${uid})`}>
        <path d="M24 120c0-22 14-32 36-32s36 10 36 32Z" fill={`url(#w${uid})`} stroke={fur} strokeOpacity=".5" strokeWidth="1.5" />
        <path d="M70 92c10 2 20 10 22 28H76Z" fill={fur} opacity=".9" />
        <path d="M38 98c12 8 32 8 44 0" fill="none" stroke={collar} strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* yarasa kulaklar */}
      <path d="M30 56C12 40 10 12 20 4c8-3 20 12 30 34Z" fill={`url(#h${uid})`} stroke={dark} strokeOpacity=".6" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M90 56c18-16 20-44 10-52-8-3-20 12-30 34Z" fill={`url(#h${uid})`} stroke={dark} strokeOpacity=".6" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M27 46c-8-12-8-28-4-34 6 2 14 12 20 26-5 2-12 4-16 8Z" fill="#f2b5bd" />
      <path d="M93 46c8-12 8-28 4-34-6 2-14 12-20 26 5 2 12 4 16 8Z" fill="#f2b5bd" />
      <path d="M27 46c-6-10-8-22-5-32l3 2c-2 10 0 20 4 26Z" fill="#c9788a" opacity=".5" />
      {/* kafa */}
      <path d="M60 30C32 30 14 46 14 68c0 22 18 34 46 34s46-12 46-34c0-22-18-38-46-38Z" fill={`url(#h${uid})`} stroke={dark} strokeOpacity=".6" strokeWidth="1.8" />
      <g clipPath={`url(#c${uid})`}>
        {/* beyaz alev */}
        <path d="M60 30C56 44 55 58 52 76h16c-3-18-4-32-8-46Z" fill={`url(#w${uid})`} />
        {/* beyaz çene / yanak */}
        <path d="M30 86c6-10 20-12 30-12s24 2 30 12c-4 16-16 22-30 22s-26-6-30-22Z" fill={`url(#w${uid})`} />
        <path d="M14 88c6-8 14-8 20 0-2 10-10 14-20 10Z" fill={`url(#w${uid})`} opacity=".9" />
      </g>
      {/* alın kırışıklıkları */}
      <path d="M32 46c6-4 12-4 18-1M70 45c6-3 12-3 18 1" fill="none" stroke={light} strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
      {/* gözler */}
      {toonEye(uid, 38, 1, '#4a2a14', 0.78)}
      {toonEye(uid, 82, -1, '#4a2a14', 0.78)}
      {/* burun */}
      <path d="M46 72c0-5 6-8 14-8s14 3 14 8c0 5-6 9-14 9s-14-4-14-9Z" fill={`url(#n${uid})`} />
      <ellipse cx="54" cy="69" rx="5.5" ry="2" fill="#fff" opacity=".55" />
      <path d="M55 74c.8 1 2 1.2 3 .6M65 74c-.8 1-2 1.2-3 .6" fill="none" stroke="#000" strokeOpacity=".7" strokeWidth="1.2" strokeLinecap="round" />
      {/* ağız ve sarkık dudaklar */}
      <path d="M60 81v6" stroke="#15151a" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 86c4 8 14 9 20 1 6 8 16 7 20-1" fill="none" stroke="#15151a" strokeWidth="2" strokeLinecap="round" />
      <path d="M52 90c0 7 3 10 8 10s8-3 8-10c-4 2-12 2-16 0Z" fill="#ef8aa0" stroke="#c4607a" strokeWidth="1" />
      <path d="M60 91v8" stroke="#c4607a" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
    </svg>
  );
};

export const Dog = DogFrench;

export const DogJack = ({ size = 90, className = '', style, collar = '#2f86c9' }) => {
  const uid = React.useId().replace(/:/g, '');
  const tan = '#c9783a', tanL = shade(tan, 0.3), tanD = shade(tan, -0.4);
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id={`h${uid}`} cx="50%" cy="28%" r="75%"><stop offset="0" stopColor="#fff" /><stop offset=".65" stopColor="#f6f1ea" /><stop offset="1" stopColor="#cfc8bd" /></radialGradient>
        <radialGradient id={`t${uid}`} cx="40%" cy="25%" r="85%"><stop offset="0" stopColor={tanL} /><stop offset=".6" stopColor={tan} /><stop offset="1" stopColor={tanD} /></radialGradient>
        <radialGradient id={`i${uid}`} cx="45%" cy="30%" r="80%"><stop offset="0" stopColor="#a8703e" /><stop offset=".5" stopColor="#5a3216" /><stop offset="1" stopColor="#1e0f06" /></radialGradient>
        <radialGradient id={`n${uid}`} cx="40%" cy="25%" r="75%"><stop offset="0" stopColor="#6a6a72" /><stop offset=".35" stopColor="#202026" /><stop offset="1" stopColor="#050505" /></radialGradient>
        <linearGradient id={`f${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
        <mask id={`k${uid}`} maskUnits="userSpaceOnUse" x="0" y="80" width="120" height="40"><rect x="0" y="80" width="120" height="40" fill={`url(#f${uid})`} /></mask>
        <clipPath id={`c${uid}`}><path d="M60 26C34 26 20 44 22 66c2 22 18 34 38 34s36-12 38-34C100 44 86 26 60 26Z" /></clipPath>
      </defs>
      <g mask={`url(#k${uid})`}>
        <path d="M26 120c0-22 12-32 34-32s34 10 34 32Z" fill={`url(#h${uid})`} stroke="#8d857a" strokeOpacity=".5" strokeWidth="1.5" />
        <path d="M80 96c8 2 14 10 15 24H82Z" fill={`url(#t${uid})`} opacity=".95" />
        <path d="M38 96c12 8 32 8 44 0" fill="none" stroke={collar} strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* düğme kulaklar */}
      <path d="M32 30C20 32 8 48 12 66c14-2 30-14 36-30-4-6-10-8-16-6Z" fill={`url(#t${uid})`} stroke={tanD} strokeOpacity=".6" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M88 30c12 2 24 18 20 36-14-2-30-14-36-30 4-6 10-8 16-6Z" fill={`url(#t${uid})`} stroke={tanD} strokeOpacity=".6" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M30 38c-8 4-12 14-12 22 8-2 14-8 18-16Z" fill={tanD} opacity=".35" />
      <path d="M90 38c8 4 12 14 12 22-8-2-14-8-18-16Z" fill={tanD} opacity=".35" />
      {/* kafa */}
      <path d="M60 26C34 26 20 44 22 66c2 22 18 34 38 34s36-12 38-34C100 44 86 26 60 26Z" fill={`url(#h${uid})`} stroke="#8d857a" strokeOpacity=".5" strokeWidth="1.8" />
      <g clipPath={`url(#c${uid})`}>
        <path d="M16 28L54 22C54 38 50 54 44 64C34 70 24 70 16 66Z" fill={`url(#t${uid})`} />
        <path d="M104 28L66 22C66 38 70 54 76 64C86 70 96 70 104 66Z" fill={`url(#t${uid})`} />
        <path d="M58 22h4c0 20 1 34 4 50h-12c3-16 4-30 4-50Z" fill="#fff" opacity=".0" />
      </g>
      {/* beyaz alev dolgusu */}
      <path d="M57 26h6c0 16 2 32 6 52H51c4-20 6-36 6-52Z" fill="#fff" />
      <ellipse cx="60" cy="86" rx="19" ry="14" fill="#fff" opacity=".9" />
      {/* gözler */}
      {toonEye(uid, 40, 1, '#5a3216', 0.8)}
      {toonEye(uid, 80, -1, '#5a3216', 0.8)}
      <ellipse cx="33" cy="42" rx="3.4" ry="2" fill={tanD} opacity=".6" /><ellipse cx="87" cy="42" rx="3.4" ry="2" fill={tanD} opacity=".6" />
      {/* burun */}
      <path d="M50 74c0-4 4-6 10-6s10 2 10 6c0 4-4 8-10 8s-10-4-10-8Z" fill={`url(#n${uid})`} />
      <ellipse cx="56" cy="71.5" rx="4" ry="1.6" fill="#fff" opacity=".55" />
      {/* ağız, dil */}
      <path d="M60 82v5" stroke="#2a1a14" strokeWidth="2" strokeLinecap="round" />
      <path d="M44 88c4 6 12 6 16-1 4 7 12 7 16 1" fill="none" stroke="#2a1a14" strokeWidth="2" strokeLinecap="round" />
      <path d="M62 90c8 0 14 6 12 14-2 6-10 6-12-1 0-4-1-8 0-13Z" fill="#ff8fa3" stroke="#c4607a" strokeWidth="1" />
      <path d="M68 94v8" stroke="#c4607a" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
    </svg>
  );
};

export const Paw = ({ size = 40, color = 'currentColor', className = '', style }) => (
  <svg className={className} style={style} width={size} height={size} viewBox="0 0 64 64" fill={color} aria-hidden="true">
    <ellipse cx="14" cy="28" rx="7" ry="9" transform="rotate(-20 14 28)" />
    <ellipse cx="26" cy="16" rx="7" ry="10" transform="rotate(-8 26 16)" />
    <ellipse cx="40" cy="16" rx="7" ry="10" transform="rotate(8 40 16)" />
    <ellipse cx="52" cy="28" rx="7" ry="9" transform="rotate(20 52 28)" />
    <path d="M32 30c-9 0-18 9-18 17 0 6 5 9 10 9 3 0 5-1 8-1s5 1 8 1c5 0 10-3 10-9 0-8-9-17-18-17z" />
  </svg>
);

/* Özellik ikonları */
export const ShieldArt = ({ size = 84 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
    <defs><linearGradient id="gShield" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5fd38a" /><stop offset="1" stopColor="#2e9e6a" /></linearGradient></defs>
    <path d="M48 8 L82 20 V46 C82 66 68 80 48 88 C28 80 14 66 14 46 V20 Z" fill="url(#gShield)" />
    <path d="M48 8 L82 20 V46 C82 66 68 80 48 88 Z" fill="#fff" opacity=".12" />
    <path d="M34 48 L44 58 L64 36" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const PuzzleArt = ({ size = 84 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
    <defs><linearGradient id="gPuz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffbe6b" /><stop offset="1" stopColor="#f08400" /></linearGradient></defs>
    <path d="M20 28 H40 a8 8 0 1 1 16 0 H76 V48 a8 8 0 1 0 0 16 V76 H56 a8 8 0 1 0 -16 0 H20 V64 a8 8 0 1 0 0 -16 Z" fill="url(#gPuz)" />
    <path d="M20 28 H40 a8 8 0 1 1 16 0 H76 V40 H20 Z" fill="#fff" opacity=".15" />
  </svg>
);
export const SnakeArt = ({ size = 84 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
    <defs><linearGradient id="gSn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4f9dff" /><stop offset="1" stopColor="#ffd24d" /></linearGradient></defs>
    <path d="M70 22 C70 12 52 10 44 16 C30 26 40 40 52 42 C66 44 74 54 66 68 C58 80 34 82 26 72" fill="none" stroke="url(#gSn)" strokeWidth="14" strokeLinecap="round" />
    <circle cx="72" cy="26" r="2.6" fill="#0c1a2b" />
    <path d="M78 30 l8 4 l-8 3" fill="#ef4444" />
  </svg>
);
export const MapArt = ({ size = 84 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
    <circle cx="48" cy="48" r="40" fill="#e9e3d4" />
    <path d="M48 8 A40 40 0 0 0 48 88 A20 20 0 0 1 48 48 A20 20 0 0 0 48 8Z" fill="#2b3a33" />
    <circle cx="48" cy="28" r="5" fill="#e9e3d4" /><circle cx="48" cy="68" r="5" fill="#2b3a33" />
    <g fill="#ffd24d" stroke="#141414" strokeWidth="1.5"><rect x="42" y="2" width="12" height="10" rx="2" /><rect x="6" y="42" width="10" height="12" rx="2" /><rect x="80" y="42" width="10" height="12" rx="2" /><rect x="42" y="84" width="12" height="10" rx="2" /></g>
  </svg>
);
export const ScrollArt = ({ size = 84 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
    <rect x="22" y="14" width="52" height="68" rx="6" fill="#f4ead2" stroke="#c79a62" strokeWidth="3" />
    <rect x="14" y="10" width="68" height="10" rx="5" fill="#c79a62" /><rect x="14" y="76" width="68" height="10" rx="5" fill="#c79a62" />
    <g stroke="#9a7340" strokeWidth="3" strokeLinecap="round"><path d="M32 32 H64 M32 42 H64 M32 52 H56" /></g>
    <circle cx="60" cy="64" r="7" fill="#d84a4a" /><path d="M56 70 L54 80 L60 76 L66 80 L64 70" fill="#d84a4a" />
  </svg>
);

/* Mini kat planı (dekoratif) */
export const MiniPlan = ({ size = 260 }) => {
  const cells = [
    [4, 0, '#c79a62'], [2, 1, '#35504c'], [3, 1, '#5a4f42'], [4, 1, '#6b5a45'], [5, 1, '#d6d3cc'], [6, 1, '#d6d3cc'],
    [1, 2, '#1b1f24'], [2, 2, '#c79a62'], [3, 2, '#8d8a84'], [4, 2, '#8d8a84'], [5, 2, '#8d8a84'], [6, 2, '#f5c6d8'], [7, 2, '#e7dcb8'],
    [1, 3, '#3b4656'], [2, 3, '#22252b'], [6, 3, '#f4f1ea'], [7, 3, '#1f1d2b'],
    [0, 4, '#3a2226'], [1, 4, '#111a2b'], [2, 4, '#2a2e36'], [6, 4, '#efe6f7'], [7, 4, '#9ca3af'], [8, 4, '#c4b5fd'],
    [1, 5, '#4a5568'], [2, 5, '#1b2a40'], [6, 5, '#6b4a32'], [7, 5, '#b9d3e6'],
    [1, 6, '#15301f'], [2, 6, '#ece7dd'], [3, 6, '#ece7dd'], [4, 6, '#ece7dd'], [6, 6, '#e9c9b8'], [7, 6, '#db2777'],
    [2, 7, '#9a6b42'], [3, 7, '#cbd5e1'], [4, 7, '#ece9e3'], [5, 7, '#cfe3c6'], [6, 7, '#8a5a44'], [4, 8, '#f1efea'],
  ];
  const u = 10;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="49" fill="#ece7dc" stroke="#141414" strokeWidth="1.2" />
      <path d="M50 1 A49 49 0 0 0 50 99 L50 1Z" fill="#3a3f48" />
      {cells.map(([c, r, f], i) => (
        <rect key={i} x={5 + c * u + 0.6} y={5 + r * u + 0.6} width={u - 1.2} height={u - 1.2} rx="1" fill={f} stroke="#141414" strokeWidth=".5" />
      ))}
      <circle cx="50" cy="50" r="9" fill="#8fbf6a" stroke="#2f6b34" strokeWidth=".8" />
      <circle cx="50" cy="50" r="5" fill="#efe9dc" /><path d="M50 45 A5 5 0 0 0 50 55 A2.5 2.5 0 0 1 50 50 A2.5 2.5 0 0 0 50 45Z" fill="#2b2f36" />
    </svg>
  );
};

/* Hero sahnesi: mandala, yörüngede patiler, kediler ve köpek */
export const HeroArt = () => (
  <div className="hero-art" aria-hidden="true">
    <div className="hero-glow" />
    <div className="hero-orbit">
      <svg viewBox="0 0 400 400" className="hero-ring">
        <circle cx="200" cy="200" r="190" fill="none" stroke="var(--color-primary)" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="4 8" />
        <circle cx="200" cy="200" r="160" fill="none" stroke="var(--color-secondary)" strokeOpacity=".3" strokeWidth="1" />
      </svg>
      <Paw className="orbit-paw p1" size={34} color="var(--color-primary)" />
      <Paw className="orbit-paw p2" size={26} color="var(--color-secondary)" />
      <Paw className="orbit-paw p3" size={30} color="var(--color-primary)" />
    </div>
    <MiniPlan size={300} />
    <div className="hero-pets">
      <CatTux className="pet pet-a" size={92} />
      <Dog className="pet pet-b" size={96} />
      <CatCalico className="pet pet-c" size={88} />
      <CatTortie className="pet pet-d" size={80} />
    </div>
    <span className="spark s1">✨</span><span className="spark s2">🛡️</span><span className="spark s3">🧩</span><span className="spark s4">☯</span>
  </div>
);
