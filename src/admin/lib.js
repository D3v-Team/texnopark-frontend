import { useCallback, useEffect, useRef, useState } from 'react';
import { toCyrillic } from '../i18n/translit';

/** Panel matni: T('lotin o‘zbekcha', 'русский') — kirill yozuvi lotindan avtomatik */
export const T = (lat, ru) => ({ lat, ru });

/** Backend label { uz, ru } → sayt tarjima formati { lat, ru } */
export const fromApiLabel = (label) => (label && typeof label === 'object' ? { lat: label.uz ?? label.ru ?? '', ru: label.ru ?? label.uz ?? '' } : label ?? '');

export const TZ = 'Asia/Tashkent';

/*
 * Sana va vaqt — doim Toshkent vaqtida. O'zbekcha oy nomlari o'zimizda: ko'p brauzerlarda (Electron,
 * ba'zi Android) Intl'da `uz` ma'lumoti yo'q va «2026 M11 28» chiqadi. Rus tili uchun — Intl.
 */

const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const UZ_MONTHS_SHORT = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'];
const uzText = (s, lang) => (lang === 'cyr' ? toCyrillic(s) : s);

const partsFmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false,
});
/** ISO → Toshkent bo'yicha { y, m, d, hh, mm } */
function tzParts(date) {
  const p = Object.fromEntries(partsFmt.formatToParts(date).map((x) => [x.type, x.value]));
  return { y: Number(p.year), m: Number(p.month), d: Number(p.day), hh: p.hour === '24' ? '00' : p.hour, mm: p.minute };
}

const ruCache = new Map();
function ru(opts) {
  const key = JSON.stringify(opts);
  if (!ruCache.has(key)) ruCache.set(key, new Intl.DateTimeFormat('ru-RU', { timeZone: TZ, ...opts }));
  return ruCache.get(key);
}

export function fmtDateTime(iso, lang) {
  if (!iso) return '—';
  const date = new Date(iso);
  if (lang === 'ru') return ru({ day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(date);
  const p = tzParts(date);
  return uzText(`${p.d} ${UZ_MONTHS_SHORT[p.m - 1]} ${p.y}, ${p.hh}:${p.mm}`, lang);
}
export function fmtDate(iso, lang) {
  if (!iso) return '—';
  const date = new Date(iso);
  if (lang === 'ru') return ru({ day: 'numeric', month: 'short', year: 'numeric' }).format(date);
  const p = tzParts(date);
  return uzText(`${p.d} ${UZ_MONTHS_SHORT[p.m - 1]} ${p.y}`, lang);
}
export function fmtTime(iso) {
  if (!iso) return '';
  const p = tzParts(new Date(iso));
  return `${p.hh}:${p.mm}`;
}
/** 'YYYY-MM-DD' (Toshkent) → «28 noy» */
export function fmtDay(ymd, lang, withYear = false) {
  if (!ymd) return '';
  const [y, m, d] = String(ymd).slice(0, 10).split('-').map(Number);
  if (lang === 'ru') return ru({ day: 'numeric', month: 'short', ...(withYear ? { year: 'numeric' } : {}) }).format(new Date(Date.UTC(y, m - 1, d, 7)));
  return uzText(`${d} ${UZ_MONTHS_SHORT[m - 1]}${withYear ? ` ${y}` : ''}`, lang);
}
/** 'YYYY-MM' yoki 'YYYY-MM-DD' → «noy 26» */
export function fmtMonth(ymd, lang) {
  const [y, m] = String(ymd).split('-').map(Number);
  if (lang === 'ru') return `${fmtMonthShort(y, m, lang)} ${String(y).slice(2)}`;
  return uzText(`${UZ_MONTHS_SHORT[m - 1]} ${String(y).slice(2)}`, lang);
}
export function fmtMonthShort(year, month, lang) {
  if (lang === 'ru') return ru({ month: 'short' }).format(new Date(Date.UTC(year, month - 1, 15, 7))).replace(/\.$/, '');
  return uzText(UZ_MONTHS_SHORT[month - 1], lang);
}
export function fmtMonthLong(year, month, lang) {
  if (lang === 'ru') return ru({ month: 'long', year: 'numeric' }).format(new Date(Date.UTC(year, month - 1, 15, 7))).replace(/\s?г\.$/, '');
  return uzText(`${year}-yil ${UZ_MONTHS[month - 1]}`, lang);
}
export function monthName(month, lang) {
  if (lang === 'ru') {
    const s = ru({ month: 'long' }).format(new Date(Date.UTC(2026, month - 1, 15, 7)));
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  const s = UZ_MONTHS[month - 1];
  return uzText(s.charAt(0).toUpperCase() + s.slice(1), lang);
}

let ruRtf = null;
export function fmtRelative(iso, lang) {
  if (!iso) return '';
  const diff = (new Date(iso).getTime() - Date.now()) / 1000;
  const abs = Math.abs(diff);
  if (abs >= 86400 * 7) return fmtDate(iso, lang);
  if (lang === 'ru') {
    ruRtf = ruRtf || new Intl.RelativeTimeFormat('ru', { numeric: 'auto' });
    if (abs < 45) return 'только что';
    if (abs < 3600) return ruRtf.format(Math.round(diff / 60), 'minute');
    if (abs < 86400) return ruRtf.format(Math.round(diff / 3600), 'hour');
    return ruRtf.format(Math.round(diff / 86400), 'day');
  }
  const past = diff < 0;
  let out;
  if (abs < 45) out = 'hozirgina';
  else if (abs < 3600) out = `${Math.max(1, Math.round(abs / 60))} daqiqa ${past ? 'oldin' : 'keyin'}`;
  else if (abs < 86400) out = `${Math.round(abs / 3600)} soat ${past ? 'oldin' : 'keyin'}`;
  else {
    const days = Math.round(abs / 86400);
    out = days === 1 && past ? 'kecha' : `${days} kun ${past ? 'oldin' : 'keyin'}`;
  }
  return uzText(out, lang);
}

/** Bugungi sana Toshkent vaqtida: 'YYYY-MM-DD' */
export function todayYmd() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
export function addDays(ymd, n) {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export function daysBetween(a, b) {
  return Math.round((new Date(`${b}T00:00:00Z`) - new Date(`${a}T00:00:00Z`)) / 86400000) + 1;
}

/* ───────────── Sonlar ───────────── */

export function fmtNum(n, lang, digits = 0) {
  if (n === null || n === undefined || Number.isNaN(n)) return '—';
  // O'zbek va rus yozuvida bir xil: 12 345,6
  return new Intl.NumberFormat('ru-RU', { maximumFractionDigits: digits }).format(n);
}
export function fmtPct(n, lang, digits = 1) {
  if (n === null || n === undefined) return '—';
  return `${fmtNum(n, lang, digits)}%`;
}
export function fmtBytes(b) {
  if (!b && b !== 0) return '';
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`;
  return `${(b / 1024 / 1024).toFixed(1)} MB`;
}
/** Soat → «5 soat», «2,5 kun» */
export function fmtHours(h, lang) {
  if (h === null || h === undefined) return '—';
  const u = {
    lat: { m: 'daq', h: 'soat', d: 'kun' },
    cyr: { m: 'дақ', h: 'соат', d: 'кун' },
    ru: { m: 'мин', h: 'ч', d: 'дн' },
  }[lang] || { m: 'daq', h: 'soat', d: 'kun' };
  if (h < 1) return `${Math.max(1, Math.round(h * 60))} ${u.m}`;
  if (h < 48) return `${fmtNum(h, lang, h < 10 ? 1 : 0)} ${u.h}`;
  return `${fmtNum(h / 24, lang, 1)} ${u.d}`;
}

export function initials(name) {
  return String(name || '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export const cx = (...a) => a.filter(Boolean).join(' ');

/* ───────────── Hooks ───────────── */

/**
 * Oddiy so'rov hook'i: { data, error, loading, reload, setData }.
 * `deps` o'zgarsa qayta yuklanadi; eski javob kech kelsa e'tiborga olinmaydi.
 */
export function useQuery(fn, deps, { enabled = true, interval } = {}) {
  const [state, setState] = useState({ data: undefined, error: null, loading: enabled });
  const seq = useRef(0);
  const fnRef = useRef(fn);
  fnRef.current = fn;

  const run = useCallback(
    async (silent = false) => {
      const id = ++seq.current;
      if (!silent) setState((s) => ({ ...s, loading: true, error: null }));
      try {
        const data = await fnRef.current();
        if (id === seq.current) setState({ data, error: null, loading: false });
        return data;
      } catch (error) {
        if (id === seq.current) setState((s) => ({ ...s, error, loading: false }));
        return undefined;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    deps
  );

  useEffect(() => {
    if (!enabled) return undefined;
    run();
    if (!interval) return undefined;
    const t = setInterval(() => {
      if (document.visibilityState === 'visible') run(true);
    }, interval);
    return () => clearInterval(t);
  }, [run, enabled, interval]);

  const setData = useCallback((updater) => {
    setState((s) => ({ ...s, data: typeof updater === 'function' ? updater(s.data) : updater }));
  }, []);

  return { ...state, reload: run, setData };
}

export function useDebounced(value, ms = 350) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

/** 429 uchun: soniyalar sanog'i */
export function useCountdown() {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (left <= 0) return undefined;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return [left, setLeft];
}

export function fmtWait(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`;
}

/** Xatoni foydalanuvchiga ko'rsatiladigan matnga aylantirish */
export function errorText(err, t) {
  if (!err) return '';
  if (err.isNetwork) return t(T('Internet aloqasi yo‘q yoki server javob bermadi', 'Нет связи с сервером'));
  if (err.status === 500) return t(T('Server xatosi. Keyinroq urinib ko‘ring', 'Ошибка сервера. Попробуйте позже'));
  if (err.status === 403 && !err.messages?.length) return t(T('Ruxsat yo‘q', 'Нет доступа'));
  if (err.status === 429)
    return t(T('So‘rovlar juda ko‘p. Biroz kuting', 'Слишком много запросов. Подождите')) + (err.retryAfter ? ` (${fmtWait(err.retryAfter)})` : '');
  return err.messages?.length ? err.messages.join('. ') : err.message;
}
