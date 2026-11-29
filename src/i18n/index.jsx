import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import en from './locales/en.js';
import tr from './locales/tr.js';
import fr from './locales/fr.js';
import es from './locales/es.js';
import de from './locales/de.js';
import zh from './locales/zh.js';
import ru from './locales/ru.js';
import pt from './locales/pt.js';
import ja from './locales/ja.js';
import ko from './locales/ko.js';
import pl from './locales/pl.js';
import it from './locales/it.js';
import vi from './locales/vi.js';
import id from './locales/id.js';
import mt from './locales/mt.js';
import uk from './locales/uk.js';
import hi from './locales/hi.js';
import el from './locales/el.js';
import PICKER from './picker.js';

export const Flag = ({ cc, size = 18 }) => (
  <img className="flag" src={`/flags/${cc}.svg`} width={size} height={Math.round(size * 0.75)} alt="" aria-hidden="true" decoding="async" />
);

export const LANGS = [
  { code: 'en', native: 'English', cc: 'gb', html: 'en' },
  { code: 'tr', native: 'Türkçe', cc: 'tr', html: 'tr' },
  { code: 'fr', native: 'Français', cc: 'fr', html: 'fr' },
  { code: 'es', native: 'Español', cc: 'es', html: 'es' },
  { code: 'de', native: 'Deutsch', cc: 'de', html: 'de' },
  { code: 'zh', native: '中文（普通话）', cc: 'cn', html: 'zh-CN' },
  { code: 'ru', native: 'Русский', cc: 'ru', html: 'ru' },
  { code: 'pt', native: 'Português', cc: 'br', html: 'pt' },
  { code: 'it', native: 'Italiano', cc: 'it', html: 'it' },
  { code: 'pl', native: 'Polski', cc: 'pl', html: 'pl' },
  { code: 'uk', native: 'Українська', cc: 'ua', html: 'uk' },
  { code: 'el', native: 'Ελληνικά', cc: 'gr', html: 'el' },
  { code: 'ja', native: '日本語', cc: 'jp', html: 'ja' },
  { code: 'ko', native: '한국어', cc: 'kr', html: 'ko' },
  { code: 'hi', native: 'हिन्दी', cc: 'in', html: 'hi' },
  { code: 'vi', native: 'Tiếng Việt', cc: 'vn', html: 'vi' },
  { code: 'id', native: 'Bahasa Indonesia', cc: 'id', html: 'id' },
  { code: 'mt', native: 'Malti', cc: 'mt', html: 'mt' },
];
const BASE = { en, tr, fr, es, de, zh, ru, pt, it, pl, uk, el, ja, ko, hi, vi, id, mt };
const DICTS = Object.fromEntries(Object.entries(BASE).map(([k, d]) => [k, { ...d, picker: PICKER[k] || PICKER.en }]));
const KEY = 'pic-lang';

// Saved choice first, then browser languages (in preference order), English if nothing matches
export function detectLang() {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved && DICTS[saved]) return saved;
  } catch { /* ignore */ }
  try {
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]) || [];
    for (const l of list) {
      if (!l) continue;
      const base = String(l).toLowerCase().split('-')[0];
      if (DICTS[base]) return base;
    }
  } catch { /* ignore */ }
  return 'en';
}

const dig = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);

const I18nContext = createContext(null);

export const I18nProvider = ({ children }) => {
  const [lang, setLangState] = useState(detectLang);

  const setLang = useCallback((code) => {
    if (!DICTS[code]) return;
    setLangState(code);
    try { window.localStorage.setItem(KEY, code); } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    const meta = LANGS.find((l) => l.code === lang);
    document.documentElement.lang = meta ? meta.html : 'en';
  }, [lang]);

  const value = useMemo(() => {
    const dict = DICTS[lang];
    // t('a.b') -> string / array / object; falls back to English if missing
    const t = (key, vars) => {
      let v = dig(dict, key);
      if (v == null) v = dig(en, key);
      if (typeof v === 'string' && vars) v = v.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : `{${k}}`));
      return v == null ? key : v;
    };
    return { lang, setLang, t };
  }, [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => useContext(I18nContext);
