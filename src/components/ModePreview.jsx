import React from 'react';
import { useI18n } from '../i18n/index.jsx';
import FitBox from './FitBox.jsx';
import { PixelPerson, PixelCatSprite } from './PixelArt.jsx';

// Mini floor plan: same rooms, two different skins
const ROOMS = [
  ['#c79a62', 'M'], ['#2d4a44', 'P'], ['#6b5844', 'Y'], ['#8d6a4a', 'İ'],
  ['#373c44', 'S'], ['#8fbf6a', '☯'], ['#e4dfd3', 'K'], ['#7c4dff', 'O'],
];
const PEOPLE = [{ id: 'a', c: '#c2362f', name: '' }, { id: 'b', c: '#3fb7a4', name: '' }, { id: 'c', c: '#e0a030', name: '' }];

const Mini = ({ kind }) => (
  <div className={`mp-stage ${kind}`} aria-hidden="true">
    <div className="mp-plan">
      {ROOMS.map(([c, ch], i) => (
        <span key={i} className="mp-room" style={{ background: c }}>{ch}</span>
      ))}
    </div>
    {kind === 'px' && (
      <div className="mp-sprites">
        <PixelPerson p={PEOPLE[0]} size={14} /><PixelPerson p={PEOPLE[1]} size={14} /><PixelCatSprite size={16} />
      </div>
    )}
  </div>
);

// Small interface preview shown when hovering the PIXEL / 3D buttons
const ModePreview = ({ which }) => {
  const { t } = useI18n();
  const px = which === 'px';
  return (
    <div className={`mode-preview ${which}`} role="tooltip" id="mode-preview">
      <Mini kind={px ? 'px' : 'd3'} />
      <FitBox as="b" max={15} min={7} line className="mp-title left">{px ? t('picker.pxT') : t('picker.d3T')}</FitBox>
      <FitBox as="p" max={12} min={7} className="mp-desc left top">{px ? t('picker.pxD') : t('picker.d3D')}</FitBox>
    </div>
  );
};

export default ModePreview;
