import docTr from '../data/constitution.tr.json';
import docEn from '../data/constitution.en.json';
import { DOCS } from '../data/docsText.js';
import { applyConst } from './util.js';
import fr from './fr.js';
import es from './es.js';
import de from './de.js';
import zh from './zh.js';
import ru from './ru.js';
import pt from './pt.js';

// Her dil paketi: { const: [...186 metin], office: {...}, docs: [...], scn: {id: [başlık, girişim, yakalanma]} }
const PACK = { fr, es, de, zh, ru, pt };
const cache = {};

export const hasPack = (lang) => lang === 'tr' || lang === 'en' || Boolean(PACK[lang]);

export const getConst = (lang) => {
  if (lang === 'tr') return docTr;
  if (!PACK[lang]) return docEn;
  if (!cache[lang]) cache[lang] = applyConst(docEn, PACK[lang].const);
  return cache[lang];
};

export const getDocs = (lang) => (lang === 'tr' || lang === 'en' ? DOCS[lang] : PACK[lang]?.docs || DOCS.en);

export const getScn = (lang, s) => {
  if (lang === 'tr') return s.tr;
  const a = PACK[lang]?.scn?.[s.id];
  return a ? { title: a[0], tries: a[1], caught: a[2] } : s.en;
};

export const getOffice = (lang) => PACK[lang]?.office || null;
