import { api } from './api';

/** Backend DTO dagi maydonlar — boshqasi yuborilsa server 400 qaytaradi */
export const APPEAL_FIELDS = [
  'company', 'sector', 'district', 'size',
  'title', 'description', 'problem_types', 'problem_age', 'attempts', 'expected', 'solution_interest',
  'budget', 'urgency', 'pilot', 'publish', 'nda',
  'name', 'position', 'phone', 'email', 'telegram', 'contact_method', 'consent', 'lang',
];

/** Har bir maydon formaning qaysi qadamida (server xatosida shu qadamga qaytamiz) */
export const APPEAL_FIELD_STEP = {
  company: 0, sector: 0, district: 0, size: 0,
  title: 1, description: 1, problem_types: 1, problem_age: 1, attempts: 1, expected: 1, attachment: 1,
  budget: 2, urgency: 2, pilot: 2, publish: 2, nda: 2, solution_interest: 2,
  name: 3, position: 3, phone: 3, email: 3, telegram: 3, contact_method: 3, consent: 3, lang: 3,
};

/** "@user", "user", "t.me/user", "https://t.me/user" → "@user" */
export function normalizeTelegram(v) {
  const s = String(v || '').trim().replace(/\s+/g, '');
  if (!s) return '';
  const m = /^(?:https?:\/\/)?(?:www\.)?(?:t|telegram)\.me\/@?([A-Za-z0-9_]+)\/?$/i.exec(s);
  if (m) return `@${m[1]}`;
  return s.startsWith('@') ? s : `@${s}`;
}

export function isTelegramValid(v) {
  if (!v) return true;
  return /^@[A-Za-z0-9_]{4,32}$/.test(normalizeTelegram(v));
}

export function normalizePhone(v) {
  const digits = String(v || '').replace(/\D/g, '');
  return digits ? `+${digits}` : '';
}

/**
 * Biznes muammosi arizasini yuborish.
 * Fayl yo'q — JSON; fayl bor — multipart/form-data (`attachment`, massiv vergul bilan).
 * @returns {Promise<{ message: string, id: string, number: string }>}
 */
export function submitAppeal(data, file) {
  const payload = {};
  for (const key of APPEAL_FIELDS) {
    let v = data[key];
    if (v === undefined || v === null) continue;
    if (typeof v === 'string') {
      v = v.trim();
      if (!v) continue; // bo'sh ixtiyoriy maydon yuborilmaydi
    }
    if (Array.isArray(v) && !v.length) continue;
    payload[key] = v;
  }
  if (payload.phone) payload.phone = normalizePhone(payload.phone);
  if (payload.telegram) payload.telegram = normalizeTelegram(payload.telegram);
  if (payload.problem_types) payload.problem_types = [...new Set(payload.problem_types)].slice(0, 9);

  if (!file) {
    return api('/appeals', { method: 'POST', body: payload, auth: false });
  }

  const fd = new FormData();
  Object.entries(payload).forEach(([k, v]) => {
    if (Array.isArray(v)) fd.append(k, v.join(','));
    else if (typeof v === 'boolean') fd.append(k, v ? 'true' : 'false');
    else fd.append(k, String(v));
  });
  fd.append('attachment', file, file.name);
  return api('/appeals', { method: 'POST', body: fd, auth: false });
}
