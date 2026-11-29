import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CatTux } from './Art.jsx';
import { useI18n } from '../i18n/index.jsx';
import { useTheme } from '../theme.jsx';
import './Assistant.css';

// Multilingual keywords (match regardless of the language typed)
const KEYS = {
  hello: ['merhaba', 'selam', 'hello', 'hi ', 'hey', 'bonjour', 'salut', 'hola', 'hallo', 'olá', 'oi ', '你好', 'привет', 'здравств', 'ciao', 'cześć', 'czesc', 'привіт', 'γεια', 'こんにちは', '안녕', 'नमस्ते', 'xin chào', 'halo', "bonġu", "bonswa", "bongu"],
  scenarios: ['senaryo', 'scenario', 'scénario', 'escenario', 'szenario', 'cenário', 'cenario', '场景', 'сценари', 'scenari', 'scenariusz', 'сценарі', 'σενάρ', 'シナリオ', '시나리오', 'परिदृश्य', 'kịch bản', 'skenario', "xenarj"],
  about: ['nedir', 'ne bu', 'what is', 'about', 'hakkında', "c'est quoi", 'quoi', 'qué es', 'was ist', 'o que', '什么', '是什么', 'что это', 'paws', 'che cos', 'co to', 'що це', 'τι είναι', '何', '뭐', 'क्या है', 'là gì', 'apa itu', "x'inhu", "xinhu", "x'inhi"],
  office: ['ofis', 'office', 'bureau', 'oficina', 'büro', 'escritório', 'escritorio', '办公室', 'офис', 'oda', 'room', 'salle', 'sala', 'raum', 'ufficio', 'biuro', 'офіс', 'γραφείο', 'オフィス', '오피스', 'ऑफ़िस', 'văn phòng', 'kantor', "uffiċ", "uffic"],
  const: ['anayasa', 'constitution', 'constitución', 'constituição', 'verfassung', '宪章', '宪法', 'конституц', 'madde', 'article', 'artículo', 'artikel', 'costituzione', 'konstytucj', 'конституці', 'σύνταγμα', '憲法', '헌법', 'संविधान', 'hiến pháp', 'konstitusi', "kostituzzjoni", "artikolu"],
  security: ['güvenlik', 'katman', 'security', 'layer', 'sécurité', 'couche', 'seguridad', 'capa', 'sicherheit', 'ebene', 'segurança', 'camada', '安全', 'безопас', 'защит', 'уровн', 'sicurezza', 'bezpiecz', 'безпек', 'ασφάλ', 'セキュリティ', '보안', 'सुरक्षा', 'bảo mật', 'keamanan', "sigurtà", "sigurta", "saff"],
  alarm: ['alarm', 'alerte', 'alarma', 'alarme', '警报', 'тревог', 'crisis', 'kriz', 'allarm', 'alarm', 'тривог', 'συναγερ', 'アラーム', '알람', 'अलार्म', 'báo động', "allarm", "kriżi"],
  cats: ['kedi', 'köpek', 'cat', 'dog', 'pet', 'chat', 'chien', 'gato', 'perro', 'katze', 'hund', 'cachorro', '猫', '狗', 'кош', 'кот', 'собак', 'hayvan', 'animal', 'mascot', 'haustier', 'питомц', '宠物', 'gatto', 'gatti', 'cane', 'kot', 'kotek', 'pies', 'кіт', 'кот', 'пес', 'γάτα', 'σκύλ', '猫', '犬', '고양이', 'बिल्ली', 'कुत्त', 'mèo', 'chó', 'kucing', 'anjing', "qattus", "qtates", "kelb", "klieb", "annimal"],
  theme: ['tema', 'theme', 'thème', 'design', 'dark', 'light', 'koyu', 'açık', 'oscuro', 'claro', 'dunkel', 'hell', '主题', 'тем', 'escuro', 'tema', 'motyw', 'тему', 'θέμα', 'テーマ', '테마', 'थीम', 'giao diện', "tema"],
  lang: ['dil', 'language', 'langue', 'idioma', 'sprache', 'língua', '语言', 'язык', 'türkçe', 'english', 'lingua', 'język', 'jezyk', 'мов', 'γλώσσα', '言語', '언어', 'भाषा', 'ngôn ngữ', 'bahasa', "lingwa"],
  docs: ['doküman', 'docs', 'documentation', 'documentación', 'dokumentation', 'documentação', '文档', 'документац', 'plugin', 'python', 'sızıntı', 'leak', 'documentazione', 'dokumentacj', 'документац', 'τεκμηρίωση', 'ドキュメント', '문서', 'दस्तावेज़', 'tài liệu', 'dokumentasi', "dokumentazzjoni", "tossiċità"],
};

const detect = (text) => {
  const q = ` ${text.toLowerCase()} `;
  for (const [intent, words] of Object.entries(KEYS)) {
    if (words.some((w) => q.includes(w))) return intent;
  }
  return null;
};

const Assistant = () => {
  const { t, lang } = useI18n();
  const { toggle } = useTheme();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const listRef = useRef(null);

  const goTo = (path, anchor) => {
    navigate(path);
    if (anchor) setTimeout(() => document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250);
  };
  const ACTIONS = {
    about: { label: 'nav.philosophy', run: () => goTo('/felsefe') },
    scenarios: { label: 'nav.scenarios', run: () => goTo('/senaryolar') },
    office: { label: 'nav.office', run: () => goTo('/ofis') },
    const: { label: 'nav.constitution', run: () => goTo('/anayasa') },
    security: { label: 'nav.office', run: () => goTo('/ofis', '#katmanlar') },
    alarm: { label: 'nav.office', run: () => goTo('/ofis', '#alarmlar') },
    cats: { label: 'nav.home', run: () => goTo('/', '.cats-section') },
    docs: { label: 'nav.docs', run: () => goTo('/docs') },
  };
  const CHIPS = ['about', 'office', 'const', 'security', 'cats', 'theme'];

  const greet = () => [{ from: 'bot', text: t('bot.greet') }];

  // Refresh the greeting when the language changes
  useEffect(() => { setMsgs((m) => (m.length <= 1 ? greet() : m)); }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (msgs.length === 0) setMsgs(greet()); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight; }, [msgs, open]);
  useEffect(() => {
    const a = setTimeout(() => setTeaser(true), 4000);
    const b = setTimeout(() => setTeaser(false), 12000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  const ask = (intent, userText) => {
    setMsgs((m) => [...m, { from: 'user', text: userText }]);
    setTimeout(() => {
      if (!intent) { setMsgs((m) => [...m, { from: 'bot', text: t('bot.fb') }]); return; }
      if (intent === 'theme') { toggle(); setMsgs((m) => [...m, { from: 'bot', text: t('bot.a.theme') }]); return; }
      setMsgs((m) => [...m, { from: 'bot', text: t(`bot.a.${intent}`), action: ACTIONS[intent] }]);
    }, 350);
  };

  const submit = (e) => {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    setText('');
    ask(detect(v), v);
  };

  return (
    <div className="assistant">
      {open && (
        <section className="as-panel" role="dialog" aria-label={t('bot.name')}>
          <header className="as-head">
            <span className="as-avatar" aria-hidden="true"><CatTux size={34} /></span>
            <b>{t('bot.name')}</b>
            <button type="button" className="as-x" onClick={() => setOpen(false)} aria-label={t('bot.close')}>✕</button>
          </header>
          <div className="as-list" ref={listRef} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`as-msg ${m.from}`}>
                <p>{m.text}</p>
                {m.action && <button type="button" className="as-go" onClick={m.action.run}>{t(m.action.label)} →</button>}
              </div>
            ))}
          </div>
          <div className="as-chips">
            {CHIPS.map((c, i) => (
              <button key={c} type="button" onClick={() => ask(c, t('bot.chips')[i])}>{t('bot.chips')[i]}</button>
            ))}
          </div>
          <form className="as-form" onSubmit={submit}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t('bot.ph')} aria-label={t('bot.ph')} autoComplete="off" />
            <button type="submit">{t('bot.send')}</button>
          </form>
        </section>
      )}
      {!open && teaser && <button type="button" className="as-teaser" onClick={() => { setOpen(true); setTeaser(false); }}>{t('bot.greet').split('.')[0].split('!')[0]}! 🐾</button>}
      <button type="button" className={`as-fab${open ? ' on' : ''}`} onClick={() => { setOpen((o) => !o); setTeaser(false); }} aria-label={t('bot.open')} aria-expanded={open}>
        <CatTux size={46} />
      </button>
    </div>
  );
};

export default Assistant;
