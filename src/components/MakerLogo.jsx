import React from 'react';

// Batur Bıktım — original monogram: the letter "B" + a paw print
const MakerLogo = ({ size = 40 }) => (
  <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label="Batur Bıktım">
    <circle cx="60" cy="60" r="56" fill="var(--surface)" stroke="var(--color-primary)" strokeWidth="4" />
    <path d="M32 30 V90 M32 30 H54 a15 15 0 0 1 0 30 H32 M32 60 H58 a15 15 0 0 1 0 30 H32"
      fill="none" stroke="var(--color-primary)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    <g fill="var(--color-secondary)">
      <circle cx="82" cy="40" r="4.5" /><circle cx="89" cy="33" r="4.5" /><circle cx="98" cy="33" r="4.5" /><circle cx="105" cy="41" r="4.5" />
      <ellipse cx="93" cy="50" rx="9" ry="7" />
    </g>
  </svg>
);

export default MakerLogo;
