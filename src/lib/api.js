/**
 * Texnopark backend bilan ishlash uchun yagona fetch-qatlam.
 *
 * • Dev rejimida so'rovlar Vite proxy orqali `/api` ga ketadi (vite.config.js) — shunda
 *   refresh cookie localhost'da ham ishlaydi.
 * • Productionda — to'g'ridan-to'g'ri backendga. Manzilni `VITE_API_URL` bilan almashtirish mumkin.
 * • access_token faqat xotirada turadi; refresh_token — httpOnly cookie (`/api/auth` yo'li).
 * • 401 kelsa token bir marta yangilanadi (bir nechta tab bo'lsa ham — Web Locks orqali navbat),
 *   qolgan so'rovlar shu yangilanishni kutadi. Refresh token bir martalik: ikki marta yuborilsa
 *   server barcha sessiyalarni bekor qiladi, shuning uchun bu juda muhim.
 */

const DEFAULT_API = import.meta.env.DEV ? '/api' : 'https://dev.gulistontechnopark.uz/api';
export const API_URL = String(import.meta.env.VITE_API_URL || DEFAULT_API).replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(status, body, fallback) {
    const raw = body?.message;
    const messages = Array.isArray(raw) ? raw.map(String) : raw ? [String(raw)] : [];
    super(messages.join('\n') || fallback || (status ? `HTTP ${status}` : 'Network error'));
    this.name = 'ApiError';
    this.status = status;
    this.messages = messages;
    this.body = body;
    this.retryAfter = Number(body?.retry_after) || null;
  }

  get isNetwork() {
    return this.status === 0;
  }

  /** "phone: telefon raqami ..." → { phone: "telefon raqami ..." } va maydonsiz xabarlar */
  splitFields(known) {
    const fields = {};
    const rest = [];
    for (const m of this.messages) {
      // "phone: ..." yoki class-validator uslubi "name must be ..."
      const colon = /^([a-z_]+)\s*:\s*(.+)$/i.exec(m);
      const spaced = !colon && known ? /^([a-z_]+)\s+(.+)$/i.exec(m) : null;
      const key = (colon || spaced)?.[1];
      if (key && (!known || known.includes(key))) {
        if (!fields[key]) fields[key] = colon ? colon[2] : m;
      } else {
        rest.push(m);
      }
    }
    return { fields, rest };
  }
}

async function readBody(res) {
  const type = res.headers.get('content-type') || '';
  if (res.status === 204) return null;
  if (type.includes('application/json')) {
    try {
      return await res.json();
    } catch {
      return null;
    }
  }
  try {
    const text = await res.text();
    return text ? { message: text } : null;
  } catch {
    return null;
  }
}

function retryAfterFrom(res, body) {
  if (body && body.retry_after == null) {
    const h = Number(res.headers.get('Retry-After'));
    if (h) body.retry_after = h;
  }
  return body;
}

function buildUrl(path, query) {
  const url = API_URL + (path.startsWith('/') ? path : `/${path}`);
  if (!query) return url;
  const qs = new URLSearchParams();
  Object.entries(query).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    qs.set(k, String(v));
  });
  const s = qs.toString();
  return s ? `${url}?${s}` : url;
}

/* ───────────── Tokenlar ───────────── */

let accessToken = null;
let refreshing = null;
let onAuthLost = () => {};

export const auth = {
  get token() {
    return accessToken;
  },
  set(token) {
    accessToken = token || null;
  },
  clear() {
    accessToken = null;
  },
  /** Sessiya tugaganda (refresh ham 401/403) chaqiriladi */
  onLost(fn) {
    onAuthLost = fn;
  },
};

function withCrossTabLock(fn) {
  if (typeof navigator !== 'undefined' && navigator.locks?.request) {
    return navigator.locks.request('texnopark-auth-refresh', fn);
  }
  return fn();
}

/**
 * Yangi juft token olish. Bir vaqtda faqat bitta so'rov ketadi (shu tab ichida — umumiy promise,
 * tablar orasida — Web Locks). Cookie brauzerda umumiy, shuning uchun navbatdagi tab
 * allaqachon yangilangan cookie bilan so'raydi.
 */
export function refreshSession() {
  if (!refreshing) {
    refreshing = withCrossTabLock(async () => {
      let res;
      try {
        res = await fetch(buildUrl('/auth/refresh'), {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: '{}',
        });
      } catch {
        throw new ApiError(0, null);
      }
      const body = retryAfterFrom(res, await readBody(res));
      if (!res.ok) throw new ApiError(res.status, body);
      accessToken = body.access_token;
      return accessToken;
    }).finally(() => {
      refreshing = null;
    });
  }
  return refreshing;
}

/**
 * @param {string} path  — `/admin/appeals` kabi
 * @param {object} [opts]
 * @param {'GET'|'POST'|'PATCH'|'DELETE'} [opts.method]
 * @param {Record<string, any>} [opts.query]
 * @param {any} [opts.body]   — obyekt (JSON) yoki FormData
 * @param {boolean} [opts.auth=true]
 * @param {'json'|'blob'|'response'} [opts.as='json']
 */
export async function api(path, { method = 'GET', query, body, auth: needAuth = true, as = 'json', signal, keepalive } = {}) {
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  const isAuthPath = path.startsWith('/auth/');
  // login va refresh'da 401 — bu javobning o'zi, token yangilash kerak emas
  const noRetry = path === '/auth/login' || path === '/auth/refresh';

  const send = async (token) => {
    const headers = {};
    if (body !== undefined && !isForm) headers['Content-Type'] = 'application/json';
    if (needAuth && token) headers.Authorization = `Bearer ${token}`;
    try {
      return await fetch(buildUrl(path, query), {
        method,
        headers,
        body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
        credentials: isAuthPath ? 'include' : 'same-origin',
        signal,
        keepalive,
      });
    } catch (e) {
      if (e?.name === 'AbortError') throw e;
      throw new ApiError(0, null);
    }
  };

  let used = accessToken;
  if (needAuth && !used) {
    try {
      used = await refreshSession();
    } catch (e) {
      if (e.status === 401 || e.status === 403) onAuthLost(e);
      throw e;
    }
  }

  let res = await send(used);

  if (res.status === 401 && needAuth && !noRetry) {
    try {
      // Boshqa so'rov allaqachon yangilagan bo'lsa — qayta refresh qilmaymiz
      const fresh = accessToken && accessToken !== used ? accessToken : await refreshSession();
      res = await send(fresh);
    } catch (e) {
      if (e.status === 401 || e.status === 403) onAuthLost(e);
      throw e;
    }
    if (res.status === 401) {
      const err = new ApiError(401, await readBody(res));
      onAuthLost(err);
      throw err;
    }
  }

  if (!res.ok) {
    throw new ApiError(res.status, retryAfterFrom(res, await readBody(res)));
  }
  if (as === 'response') return res;
  if (as === 'blob') return res.blob();
  return readBody(res);
}
