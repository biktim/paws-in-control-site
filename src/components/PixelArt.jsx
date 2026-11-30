import React, { useEffect, useRef } from 'react';

/* ---------- 16x16 pixel paw (hand-drawn mask + outline/shading) ---------- */
const PAW = [
  '................', '....###..###....', '...####..####...', '...####..####...', '...####..####...', '....###..###....',
  '.##..........##.', '###..........###', '###..######..###', '.##.########.##.', '...##########...', '..############..',
  '..############..', '..############..', '...####..####...', '....##....##....',
];
const pawAt = (x, y) => x >= 0 && y >= 0 && x < 16 && y < 16 && PAW[y][x] === '#';
const pawPixels = (() => {
  const out = [];
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    if (!pawAt(x, y)) continue;
    const edge = !pawAt(x - 1, y) || !pawAt(x + 1, y) || !pawAt(x, y - 1) || !pawAt(x, y + 1);
    let c = '#4fd68a';
    if (edge) c = '#2b9a5e';
    else if ((pawAt(x - 1, y) && !pawAt(x - 2, y)) || (pawAt(x, y - 1) && !pawAt(x, y - 2))) c = '#b4f7cf';
    else if ((pawAt(x + 1, y) && !pawAt(x + 2, y)) || (pawAt(x, y + 1) && !pawAt(x, y + 2))) c = '#37b574';
    out.push([x, y, c]);
  }
  return out;
})();

export const PixelPaw = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
    {pawPixels.map(([x, y, c]) => <rect key={x + '-' + y} x={x} y={y} width="1" height="1" fill={c} />)}
  </svg>
);

/* ---------- 40x40 pixel cat (flat 8-bit rendering of the same shapes as the smooth SVG cat) ---------- */
const N = 40, K = 32 / N;
const inEll = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
const sgn = (p, a, b) => (p[0] - b[0]) * (a[1] - b[1]) - (a[0] - b[0]) * (p[1] - b[1]);
const inTri = (x, y, a, b, c) => { const p = [x, y], d1 = sgn(p, a, b), d2 = sgn(p, b, c), d3 = sgn(p, c, a); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); };
const dSeg = (x, y, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1]; let t = ((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy); t = Math.max(0, Math.min(1, t)); return Math.hypot(x - (a[0] + t * vx), y - (a[1] + t * vy)); };
const mir = (p) => [32 - p[0], p[1]];
const EAR = [[4, 15], [5, 3], [14, 9]], EARI = [[7, 12.5], [7.2, 6.2], [11.5, 10]];
const EAR_R = EAR.map(mir), EARI_R = EARI.map(mir);
const WHISK = [[[8, 22.5], [0, 21]], [[8, 24], [0, 25]], [[24, 22.5], [32, 21]], [[24, 24], [32, 25]]];
const MOUTH = [[[16, 22.2], [16, 23.4]], [[16, 23.4], [14.3, 24.4]], [[16, 23.4], [17.7, 24.4]]];
const EYES = [10.5, 21.5];
const sil = (x, y) => inEll(x, y, 16, 19, 12, 10) || inTri(x, y, ...EAR) || inTri(x, y, ...EAR_R);

function colorAt(x, y, blink) {
  for (const [a, b] of WHISK) if (dSeg(x, y, a, b) < 0.55) return '#dfe8e3';
  if (!sil(x, y)) return null;
  const edge = !sil(x + K, y) || !sil(x - K, y) || !sil(x, y + K) || !sil(x, y - K);
  if (edge) return '#0c1114';
  for (const ex of EYES) {
    if (inEll(x, y, ex, 17.5, 3.2, 3.4)) {
      if (blink) return Math.abs(y - 18) < 0.9 ? '#0c1114' : '#2d343a';
      if (inEll(x, y, ex - 0.9, 16.4, 0.95, 0.95)) return '#ffffff';
      if (inEll(x, y, ex, 17.5, 1.2, 2.6)) return '#0c1114';
      if (!inEll(x, y, ex, 17.5, 2.5, 2.7)) return '#0c1114';
      return y > 18.2 ? '#6fb226' : '#a6dc3c';
    }
  }
  if (inTri(x, y, [15, 20.8], [17, 20.8], [16, 22.2])) return '#f29aa8';
  for (const [a, b] of MOUTH) if (dSeg(x, y, a, b) < 0.5) return '#0c1114';
  if (inTri(x, y, ...EARI) || inTri(x, y, ...EARI_R)) return '#e8899c';
  const white = inEll(x, y, 16, 16, 1.7, 5.5) || inEll(x, y, 12.5, 23.5, 4, 3) || inEll(x, y, 19.5, 23.5, 4, 3) || inEll(x, y, 16, 21.8, 3, 2) || inEll(x, y, 16, 26, 4.5, 3);
  if (white) return '#f2f5f3';
  if (inEll(x, y, 11.5, 13, 4.5, 2.2)) return '#3b454d';
  if (y > 25.5) return '#232a2f';
  return '#2d343a';
}

// `blink` (optional): when given, the parent drives the blinking so several cats can close their eyes on the same frame.
export const PixelCat = ({ size = 220, className = '', blink }) => {
  const ref = useRef(null);
  const paintRef = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    paintRef.current = (b) => {
      ctx.clearRect(0, 0, N, N);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const c = colorAt((i + 0.5) * K, (j + 0.5) * K, b);
        if (c) { ctx.fillStyle = c; ctx.fillRect(i, j, 1, 1); }
      }
    };
    paintRef.current(false);
    if (blink !== undefined || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let t1; let t2;
    const loop = () => { t1 = setTimeout(() => { paintRef.current(true); t2 = setTimeout(() => { paintRef.current(false); loop(); }, 180); }, 2800 + Math.random() * 3200); };
    loop();
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [blink === undefined]);
  useEffect(() => { if (blink !== undefined && paintRef.current) paintRef.current(blink); }, [blink]);
  return <canvas ref={ref} className={`pixcat ${className}`} width={N} height={N} style={{ width: size, height: size, imageRendering: 'pixelated' }} aria-hidden="true" />;
};

/* ---------- smooth ("3D") cat ---------- */
export const SmoothCat = ({ size = 220, blink = false }) => (
  <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className={blink ? 'blinking' : undefined}>
    <defs>
      <radialGradient id="sc-fur" cx=".35" cy=".28" r=".85"><stop offset="0" stopColor="#5a666f" /><stop offset=".45" stopColor="#2f363c" /><stop offset="1" stopColor="#14181b" /></radialGradient>
      <radialGradient id="sc-wht" cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#c9d3d0" /></radialGradient>
      <radialGradient id="sc-iris" cx=".4" cy=".35" r=".75"><stop offset="0" stopColor="#e9f9a0" /><stop offset=".55" stopColor="#8fcf36" /><stop offset="1" stopColor="#2f6f1c" /></radialGradient>
      <linearGradient id="sc-ear" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6aab8" /><stop offset="1" stopColor="#c9667a" /></linearGradient>
      <filter id="sc-soft" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1" stdDeviation=".7" floodColor="#000" floodOpacity=".55" /></filter>
    </defs>
    <g filter="url(#sc-soft)">
      <polygon points="4,15 5,3 14,9" fill="url(#sc-fur)" stroke="#262d32" strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points="28,15 27,3 18,9" fill="url(#sc-fur)" stroke="#262d32" strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points="7,12.5 7.2,6.2 11.5,10" fill="url(#sc-ear)" stroke="#d7788b" strokeWidth=".6" strokeLinejoin="round" />
      <polygon points="25,12.5 24.8,6.2 20.5,10" fill="url(#sc-ear)" stroke="#d7788b" strokeWidth=".6" strokeLinejoin="round" />
      <ellipse cx="16" cy="19" rx="12" ry="10" fill="url(#sc-fur)" />
      <ellipse cx="16" cy="16" rx="1.7" ry="5.5" fill="url(#sc-wht)" />
      <ellipse cx="12.5" cy="23.5" rx="4" ry="3" fill="url(#sc-wht)" />
      <ellipse cx="19.5" cy="23.5" rx="4" ry="3" fill="url(#sc-wht)" />
      <ellipse cx="16" cy="21.8" rx="3" ry="2" fill="url(#sc-wht)" />
      <ellipse cx="16" cy="26" rx="4.5" ry="3" fill="url(#sc-wht)" />
      {[10.5, 21.5].map((x) => (
        <g key={x} className="sc-eye">
          <ellipse cx={x} cy="17.5" rx="3.2" ry="3.4" fill="url(#sc-iris)" stroke="#0c1114" strokeWidth=".5" />
          <ellipse cx={x} cy="17.5" rx="1.2" ry="2.6" fill="#0c1114" />
          <circle cx={x - 0.9} cy="16.4" r=".9" fill="#fff" />
        </g>
      ))}
      <polygon points="15,20.8 17,20.8 16,22.2" fill="#f29aa8" stroke="#f29aa8" strokeWidth=".5" strokeLinejoin="round" />
      <path d="M16 22.2 V23.4 M16 23.4 Q15.2 24.6 14.3 24.4 M16 23.4 Q16.8 24.6 17.7 24.4" stroke="#2b2f33" strokeWidth=".35" fill="none" strokeLinecap="round" />
      <g stroke="#dfe8e3" strokeWidth=".3" strokeLinecap="round">
        <line x1="8" y1="22.5" x2="0.5" y2="21" /><line x1="8" y1="24" x2="0.5" y2="25" />
        <line x1="24" y1="22.5" x2="31.5" y2="21" /><line x1="24" y1="24" x2="31.5" y2="25" />
      </g>
    </g>
  </svg>
);

/* ---------- tiny sprites for the /ofis floor plan (pixel mode) ---------- */
const SKINS = ['#f1c9a5', '#e0ac82', '#c58c63', '#8d5a3c'];
const HAIRS = ['#2b2118', '#5a3a22', '#a8703a', '#1b1b1f', '#c9c2b4'];
const hashStr = (s) => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };

// 8x10 person: hair, face, shirt (person's own colour), legs; 1px dark outline from the shape
export const PixelPerson = ({ p, size = 28 }) => {
  const h = hashStr(p.id);
  const skin = SKINS[h % SKINS.length], hair = HAIRS[(h >> 3) % HAIRS.length];
  const shirt = p.c || '#4fd68a';
  const px = [
    [2, 0, hair], [3, 0, hair], [4, 0, hair], [5, 0, hair],
    [2, 1, hair], [3, 1, skin], [4, 1, skin], [5, 1, hair],
    [2, 2, skin], [3, 2, '#14181b'], [4, 2, '#14181b'], [5, 2, skin],
    [3, 3, skin], [4, 3, skin],
    [1, 4, shirt], [2, 4, shirt], [3, 4, shirt], [4, 4, shirt], [5, 4, shirt], [6, 4, shirt],
    [1, 5, skin], [2, 5, shirt], [3, 5, shirt], [4, 5, shirt], [5, 5, shirt], [6, 5, skin],
    [2, 6, shirt], [3, 6, shirt], [4, 6, shirt], [5, 6, shirt],
    [2, 7, '#2a3140'], [3, 7, '#2a3140'], [4, 7, '#2a3140'], [5, 7, '#2a3140'],
    [2, 8, '#2a3140'], [5, 8, '#2a3140'],
    [2, 9, '#14181b'], [5, 9, '#14181b'],
  ];
  return (
    <svg className="pxperson" width={size} height={Math.round(size * 1.25)} viewBox="0 0 8 10" shapeRendering="crispEdges" role="img" aria-label={p.name}>
      <title>{p.name}</title>
      {px.map(([x, y, c], i) => <rect key={i} x={x} y={y} width="1" height="1" fill={c} />)}
    </svg>
  );
};

// Smooth ("3D" skin) character figure: same skin / hair / shirt picks as PixelPerson, so a person looks like the same person in both modes.
export const SmoothPerson = ({ p, size = 28 }) => {
  const h = hashStr(p.id);
  const skin = SKINS[h % SKINS.length], hair = HAIRS[(h >> 3) % HAIRS.length];
  const shirt = p.c || '#4fd68a';
  const style = (h >> 6) % 3;      // 0 short, 1 longer sides, 2 top knot
  const glasses = (h >> 9) % 4 === 0;
  return (
    <svg className="d3person" width={size} height={Math.round(size * 1.25)} viewBox="0 0 32 40" role="img" aria-label={p.name}>
      <title>{p.name}</title>
      <ellipse cx="16" cy="37.6" rx="10.5" ry="2" fill="#000" opacity=".28" />
      <path d="M3.5 37 C3.5 28 8.5 24.2 16 24.2 C23.5 24.2 28.5 28 28.5 37 Z" fill={shirt} stroke="rgba(0,0,0,.35)" strokeWidth=".9" strokeLinejoin="round" />
      <path d="M8 29 C10 26.6 12.6 25.6 16 25.6 C19.4 25.6 22 26.6 24 29 C21.6 27.8 19 27.4 16 27.4 C13 27.4 10.4 27.8 8 29 Z" fill="#fff" opacity=".22" />
      <rect x="13.6" y="20.6" width="4.8" height="5" rx="2" fill={skin} />
      {style === 1 && <path d="M7 15 C7 8 11 5 16 5 C21 5 25 8 25 15 L25.5 23 L21 22 L11 22 L6.5 23 Z" fill={hair} stroke="rgba(0,0,0,.35)" strokeWidth=".8" strokeLinejoin="round" />}
      {style === 2 && <circle cx="16" cy="4.6" r="3" fill={hair} stroke="rgba(0,0,0,.35)" strokeWidth=".8" />}
      <ellipse cx="16" cy="15.4" rx="8" ry="8.4" fill={skin} stroke="rgba(0,0,0,.3)" strokeWidth=".9" />
      <path d={style === 1 ? 'M8.2 14 C9 9.6 12 8 16 8 C20 8 23 9.6 23.8 14 C21 12 11 12 8.2 14 Z' : 'M7.8 14.6 C7.6 9 11 6.6 16 6.6 C21 6.6 24.4 9 24.2 14.6 C22 11.4 18.6 10.6 16 10.6 C13.4 10.6 10 11.4 7.8 14.6 Z'} fill={hair} stroke="rgba(0,0,0,.3)" strokeWidth=".7" strokeLinejoin="round" />
      <ellipse cx="12.6" cy="16.2" rx="1.1" ry="1.5" fill="#14181b" />
      <ellipse cx="19.4" cy="16.2" rx="1.1" ry="1.5" fill="#14181b" />
      <circle cx="12.2" cy="15.6" r=".4" fill="#fff" /><circle cx="19" cy="15.6" r=".4" fill="#fff" />
      <path d="M13.6 20 Q16 21.8 18.4 20" stroke="#6b3a2c" strokeWidth=".9" fill="none" strokeLinecap="round" />
      <ellipse cx="10.4" cy="19" rx="1.5" ry="1" fill="#e8798a" opacity=".35" /><ellipse cx="21.6" cy="19" rx="1.5" ry="1" fill="#e8798a" opacity=".35" />
      {glasses && <g fill="none" stroke="#14181b" strokeWidth=".8"><circle cx="12.6" cy="16.2" r="2.6" /><circle cx="19.4" cy="16.2" r="2.6" /><path d="M15.2 16.2 H16.8" /></g>}
    </svg>
  );
};

// 10x8 sitting/walking cat sprite
export const PixelCatSprite = ({ color = '#2d343a', size = 28 }) => {
  const rows = [
    '#..#......', '####......', '#oo#....#.', '.####..##.', '.#######..', '.#######..', '.#.#.#.#..', '.#.#.#.#..',
  ];
  const px = [];
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') px.push([x, y, ch === 'o' ? '#a6dc3c' : color]); }));
  return (
    <svg className="pxcatsprite" width={size} height={Math.round(size * 0.8)} viewBox="0 0 10 8" shapeRendering="crispEdges" aria-hidden="true">
      {px.map(([x, y, c], i) => <rect key={i} x={x} y={y} width="1" height="1" fill={c} />)}
    </svg>
  );
};

// 7x9 tree for the garden ring
export const PixelTree = ({ canopy = '#5f7f55' }) => {
  const rows = [
    '..ooo..', '.ooooo.', 'ooooooo', 'ooooooo', '.ooooo.', '..ooo..', '...t...', '...t...', '...t...',
  ];
  const px = [];
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') px.push([x, y, ch === 't' ? '#6b5844' : canopy]); }));
  return (
    <svg viewBox="0 0 7 9" shapeRendering="crispEdges" width="100%" aria-hidden="true">
      {px.map(([x, y, c], i) => <rect key={i} x={x} y={y} width="1" height="1" fill={c} />)}
    </svg>
  );
};
