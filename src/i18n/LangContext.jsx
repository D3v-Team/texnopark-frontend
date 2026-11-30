import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { toCyrillic, toLatin } from './translit';
import { LANG_PREFIX, isAdminPath, langFromPath, markKeepScroll, stripLangPrefix, withLangPrefix } from './langUrl';

/**
 * Tillar:
 *  lat — O'zbekcha (lotin) — kirill matndan avtomatik
 *  cyr — Ўзбекча (кирилл)
 *  ru  — Русский
 */
export const LANGS = [
  { code: 'lat', short: 'UZ', label: 'Oʻzbekcha', htmlLang: 'uz-Latn' },
  { code: 'cyr', short: 'ЎЗ', label: 'Ўзбекча', htmlLang: 'uz-Cyrl' },
  { code: 'ru', short: 'RU', label: 'Русский', htmlLang: 'ru' },
];

const STORAGE_KEY = 'syt-lang';
const LangContext = createContext(null);

function readStoredLang() {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (LANGS.some((l) => l.code === v)) return v;
  } catch {
    /* storage unavailable */
  }
  try {
    const nav = (navigator.language || '').toLowerCase();
    if (nav.startsWith('ru')) return 'ru';
  } catch {
    /* ignore */
  }
  return 'lat';
}

/**
 * Boshlang'ich til: avval URL prefiksi (/ru, /cyr), keyin saqlangan tanlov, keyin brauzer tili.
 * Manzil va til doim mos turishi uchun kerak bo'lsa URL'ga prefiks qo'shiladi.
 * `base` — router uchun basename (hozir URL'da turgan prefiks).
 */
function readInitial() {
  if (typeof window === 'undefined') return { lang: 'lat', base: '' };
  const { pathname } = window.location;
  const fromUrl = langFromPath(pathname);
  if (fromUrl) return { lang: fromUrl, base: LANG_PREFIX[fromUrl] };
  const lang = readStoredLang();
  return { lang, base: syncUrl(lang) };
}

const currentBase = () => LANG_PREFIX[langFromPath(window.location.pathname)] || '';

/** URL'ni tilga moslaydi (admin sahifalaridan tashqari). Yangi basename'ni qaytaradi. */
function syncUrl(lang) {
  const { pathname, search, hash } = window.location;
  const current = currentBase();
  if (isAdminPath(pathname)) return current;
  const next = withLangPrefix(lang, stripLangPrefix(pathname));
  if (next !== pathname) {
    try {
      window.history.replaceState(window.history.state, '', `${next}${search}${hash}`);
    } catch {
      return current;
    }
  }
  return LANG_PREFIX[lang] || '';
}

/** Matn juftligi: L('кирилл ўзбекча', 'русский') */
export const L = (uz, ru) => ({ uz, ru });

export function translate(value, lang) {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return value;
  if (Array.isArray(value)) return value.map((v) => translate(v, lang));
  // Asl matni lotinda bo'lgan qiymatlar: { lat, ru?, cyr? } — cyr bo'lmasa lotindan avtomatik
  if (typeof value === 'object' && 'lat' in value) {
    if (lang === 'cyr') return value.cyr ?? toCyrillic(value.lat);
    if (lang === 'ru') return value.ru ?? value.lat;
    return value.lat;
  }
  if (typeof value === 'object' && ('uz' in value || 'ru' in value)) {
    if (lang === 'ru') return value.ru ?? value.uz ?? '';
    if (lang === 'cyr') return value.uz ?? value.ru ?? '';
    return toLatin(value.uz ?? value.ru ?? '');
  }
  return value;
}

export function LangProvider({ children }) {
  const [{ lang, base }, setState] = useState(readInitial);

  const setLang = useCallback((code) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
    const before = currentBase();
    const nextBase = syncUrl(code);
    if (nextBase !== before) markKeepScroll(); // router qayta o'rnatiladi — skroll joyida qolsin
    setState({ lang: code, base: nextBase });
  }, []);

  /** Admin → sayt kabi o'tishlardan keyin URL prefiksini qayta moslash */
  const resync = useCallback(() => {
    const nextBase = syncUrl(lang);
    setState((prev) => (prev.base === nextBase ? prev : { ...prev, base: nextBase }));
  }, [lang]);

  useEffect(() => {
    const meta = LANGS.find((l) => l.code === lang);
    document.documentElement.lang = meta?.htmlLang || 'uz';
  }, [lang]);

  const value = useMemo(() => {
    const t = (v) => translate(v, lang);
    return { lang, base, setLang, resync, t };
  }, [lang, base, setLang, resync]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
