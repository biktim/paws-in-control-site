import React from 'react';

// SVG filters that turn smooth artwork into pixel art (used only by html[data-mode='px'] in skin.css).
// Each filter samples the picture on a grid of `n` px cells, keeps a limited palette, makes the edge hard and adds a one-cell dark outline.
const make = (id, n) => (
  <filter key={id} id={id} x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
    <feFlood x="1" y="1" width="1" height="1" />
    <feComposite width={n} height={n} />
    <feTile result="grid" />
    <feComposite in="SourceGraphic" in2="grid" operator="in" />
    <feMorphology operator="dilate" radius={n / 2} />
    <feComponentTransfer result="pix">
      <feFuncR type="discrete" tableValues="0 .2 .4 .6 .8 1" />
      <feFuncG type="discrete" tableValues="0 .2 .4 .6 .8 1" />
      <feFuncB type="discrete" tableValues="0 .2 .4 .6 .8 1" />
      <feFuncA type="discrete" tableValues="0 1" />
    </feComponentTransfer>
    <feMorphology in="pix" operator="dilate" radius={n} result="wide" />
    <feFlood floodColor="#0b0f0d" />
    <feComposite in2="wide" operator="in" result="outline" />
    <feMerge><feMergeNode in="outline" /><feMergeNode in="pix" /></feMerge>
  </filter>
);

const PixelFilters = () => (
  <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute', pointerEvents: 'none' }}>
    <defs>{make('pixelate-3', 3)}{make('pixelate-4', 4)}{make('pixelate-5', 5)}</defs>
  </svg>
);

export default PixelFilters;
