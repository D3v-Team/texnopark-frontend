/**
 * Til ↔ URL prefiksi. Bu fayl hech narsa import qilmaydi (build skripti ham ishlatadi).
 *
 *   lat — /biznes        (asosiy, prefiksiz)
 *   cyr — /cyr/biznes
 *   ru  — /ru/biznes
 *
 * Har bir til o'z manziliga ega bo'lgani uchun qidiruv tizimlari uchala
 * variantni alohida indekslaydi (hreflang orqali bog'lanadi).
 */
export const LANG_PREFIX = { lat: '', cyr: '/cyr', ru: '/ru' };
export const LANG_CODES = Object.keys(LANG_PREFIX);

const PREFIX_RE = /^\/(ru|cyr)(?=\/|$)/;

/** "/ru/biznes" → "ru"; prefiks bo'lmasa — null */
export function langFromPath(pathname = '') {
  const m = PREFIX_RE.exec(pathname);
  return m ? m[1] : null;
}

/** "/ru/biznes" → "/biznes"; "/ru" → "/" */
export function stripLangPrefix(pathname = '/') {
  return pathname.replace(PREFIX_RE, '') || '/';
}

/** ("ru", "/biznes") → "/ru/biznes"; ("ru", "/") → "/ru"; ("lat", "/") → "/" */
export function withLangPrefix(lang, path = '/') {
  const prefix = LANG_PREFIX[lang] || '';
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  if (clean === '/' || clean === '') return prefix || '/';
  return `${prefix}${clean}`;
}

/** Admin panel til prefiksisiz ishlaydi (indekslanmaydi) */
export const isAdminPath = (pathname = '') => /^\/admin(?=\/|$)/.test(stripLangPrefix(pathname));

/* Til almashganda router qayta o'rnatiladi — sahifa tepaga sakrab ketmasligi uchun bayroq */
let keepScroll = false;
let switchedAt = 0;
export const markKeepScroll = () => {
  keepScroll = true;
  switchedAt = Date.now();
};
/** Hozirgina til almashdimi? (tashrif statistikasi ikki marta yozilmasligi uchun) */
export const justSwitchedLang = () => Date.now() - switchedAt < 1500;
export const consumeKeepScroll = () => {
  const v = keepScroll;
  keepScroll = false;
  return v;
};
