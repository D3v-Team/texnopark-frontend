/**
 * O'zbek kirill → lotin transliteratsiyasi (1995-yilgi rasmiy alifbo, ʻ belgisi bilan).
 * Kontent kirill yozuvida saqlanadi, lotin varianti avtomatik hosil qilinadi.
 */
const MAP = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u',
  ф: 'f', х: 'x', ч: 'ch', ш: 'sh', щ: 'sh', ъ: 'ʼ', ы: 'i', ь: '', э: 'e', ю: 'yu',
  я: 'ya', ў: 'oʻ', қ: 'q', ғ: 'gʻ', ҳ: 'h',
};

const VOWELS = new Set('аеёиоуўэюяaeiou'.split(''));
const isCyr = (ch) => /[Ѐ-ӿ]/.test(ch);
const isLetter = (ch) => !!ch && /[\p{L}]/u.test(ch);
const isUpper = (ch) => !!ch && ch !== ch.toLowerCase() && ch === ch.toUpperCase();

const cache = new Map();

export function toLatin(input) {
  if (!input || typeof input !== 'string') return input;
  const hit = cache.get(input);
  if (hit !== undefined) return hit;

  let out = '';
  const s = input;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (!isCyr(ch)) {
      out += ch;
      continue;
    }
    const lower = ch.toLowerCase();
    const prev = s[i - 1];
    const prevLower = prev ? prev.toLowerCase() : '';
    const atWordStart = !isLetter(prev);
    let rep;

    if (lower === 'е') {
      rep = atWordStart || VOWELS.has(prevLower) || prevLower === 'ъ' || prevLower === 'ь' ? 'ye' : 'e';
    } else if (lower === 'ц') {
      rep = atWordStart ? 's' : 'ts';
    } else {
      rep = MAP[lower];
      if (rep === undefined) rep = ch;
    }

    if (isUpper(ch) && rep) {
      const next = s[i + 1];
      const wordIsCaps = (isUpper(next) && isLetter(next)) || (!isLetter(next) && isUpper(prev) && isLetter(prev));
      if (rep.length > 1 && !wordIsCaps) {
        rep = rep[0].toUpperCase() + rep.slice(1);
      } else {
        rep = rep.toUpperCase();
      }
    }
    out += rep;
  }

  cache.set(input, out);
  return out;
}

/**
 * O'zbek lotin → kirill (asl matni lotinda bo'lgan ma'lumotlar uchun, masalan loyiha pasportlari).
 * Inglizcha so'zlar (c/w harfli), qisqartmalar (IT, MVP, B2B) va brend nomlari (InnoX, BioDeposit) o'zgarishsiz qoladi.
 */
const L2C = {
  a: 'а', b: 'б', d: 'д', f: 'ф', g: 'г', h: 'ҳ', i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о',
  p: 'п', q: 'қ', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', x: 'х', y: 'й', z: 'з',
};
const cacheC = new Map();

function wordToCyr(w) {
  if (/[wW0-9]|[cC](?![hH])/.test(w) || /^[A-Z]{2,4}$/.test(w) || /[a-z][A-Z]/.test(w)) return w;
  const caps = w.length > 1 && w === w.toUpperCase();
  const lw = w.toLowerCase();
  let out = '';
  for (let i = 0; i < lw.length; i++) {
    const c = lw[i];
    const n = lw[i + 1];
    const prev = lw[i - 1];
    let r;
    let len = 1;
    if ((c === 'o' || c === 'g') && n === "'") {
      r = c === 'o' ? 'ў' : 'ғ';
      len = 2;
    } else if (c === 's' && n === 'h') {
      r = 'ш';
      len = 2;
    } else if (c === 'c' && n === 'h') {
      r = 'ч';
      len = 2;
    } else if (c === 'y' && n === 'o' && lw[i + 2] !== "'") {
      r = 'ё';
      len = 2;
    } else if (c === 'y' && n === 'u') {
      r = 'ю';
      len = 2;
    } else if (c === 'y' && n === 'a') {
      r = 'я';
      len = 2;
    } else if (c === 'y' && n === 'e') {
      r = 'е';
      len = 2;
    } else if (c === 't' && n === 's' && /^(iya|ion|ent|iy)/.test(lw.slice(i + 2))) {
      r = 'ц';
      len = 2;
    } else if (c === 'e') {
      r = i === 0 || 'aeiou'.includes(prev) ? 'э' : 'е';
    } else if (c === "'") {
      r = i === 0 || i === lw.length - 1 ? "'" : 'ъ';
    } else {
      r = L2C[c] ?? c;
    }
    const orig = w.slice(i, i + len);
    if (caps) r = r.toUpperCase();
    else if (orig[0] !== orig[0].toLowerCase()) r = r[0].toUpperCase() + r.slice(1);
    out += r;
    i += len - 1;
  }
  return out;
}

export function toCyrillic(input) {
  if (!input || typeof input !== 'string') return input;
  const hit = cacheC.get(input);
  if (hit !== undefined) return hit;
  const s = input.replace(/[ʻ‘’ʼ`]/g, "'");
  const out = s.replace(/[A-Za-z0-9']+/g, (w) => wordToCyr(w));
  cacheC.set(input, out);
  return out;
}
