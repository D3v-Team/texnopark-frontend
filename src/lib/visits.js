import { API_URL } from './api';

/**
 * Sahifa tashrifini qayd etish (POST /visits). Token kerak emas, xato bo'lsa jim o'tadi.
 * Dev rejimida statistika ifloslanmasligi uchun o'chiq — yoqish: VITE_TRACK_VISITS=true.
 */
const ENABLED = !import.meta.env.DEV || import.meta.env.VITE_TRACK_VISITS === 'true';
const KEY = 'visitor_id';

function uuid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  // crypto.randomUUID faqat xavfsiz kontekstda — zaxira variant (UUID v4)
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

function visitorId() {
  try {
    let id = window.localStorage.getItem(KEY);
    if (!id || !/^[0-9a-f-]{36}$/i.test(id)) {
      id = uuid();
      window.localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return undefined;
  }
}

let last = { path: '', at: 0 };
let referrerSent = false;

export function trackVisit(pathname, lang) {
  if (!ENABLED || typeof window === 'undefined') return;
  const path = (pathname || '/').split('?')[0].slice(0, 300) || '/';
  // StrictMode va takroriy render'lar uchun: bir xil yo'l 1.5 soniya ichida qayta yozilmaydi
  const now = Date.now();
  if (last.path === path && now - last.at < 1500) return;
  last = { path, at: now };

  const body = { path, visitor_id: visitorId(), lang };
  // SPA da document.referrer sahifa yangilanmaguncha o'zgarmaydi — faqat kirish sahifasida yuboramiz
  const ref = document.referrer;
  if (!referrerSent && ref && !ref.startsWith(window.location.origin)) body.referrer = ref.slice(0, 500);
  referrerSent = true;
  if (!body.visitor_id) delete body.visitor_id;
  if (!['lat', 'cyr', 'ru'].includes(lang)) delete body.lang;

  try {
    fetch(`${API_URL}/visits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* ignore */
  }
}
