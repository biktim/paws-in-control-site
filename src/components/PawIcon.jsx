import React from 'react';
import { useMode } from '../mode.jsx';
import { PixelPaw } from './PixelArt.jsx';

// Simple, original paw icon (inline SVG).
const PawIcon = ({ size = 24, color = 'currentColor' }) => {
  const { mode } = useMode();
  if (mode === 'px' && color === 'currentColor') return <PixelPaw size={size} />;
  return (
  <svg width={size} height={size} viewBox="0 0 64 64" fill={color} aria-hidden="true">
    <ellipse cx="14" cy="28" rx="7" ry="9" transform="rotate(-20 14 28)" />
    <ellipse cx="26" cy="16" rx="7" ry="10" transform="rotate(-8 26 16)" />
    <ellipse cx="40" cy="16" rx="7" ry="10" transform="rotate(8 40 16)" />
    <ellipse cx="52" cy="28" rx="7" ry="9" transform="rotate(20 52 28)" />
    <path d="M32 30c-9 0-18 9-18 17 0 6 5 9 10 9 3 0 5-1 8-1s5 1 8 1c5 0 10-3 10-9 0-8-9-17-18-17z" />
  </svg>
  );
};

export default PawIcon;
