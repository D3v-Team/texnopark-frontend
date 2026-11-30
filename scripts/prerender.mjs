/**
 * SEO build bosqichi — `vite build` dan keyin ishlaydi (package.json → "build").
 *
 * Nima qiladi:
 *  1. Har bir sahifa × 3 til uchun tayyor HTML yozadi: dist/biznes/index.html, dist/ru/biznes/index.html ...
 *     Ichida: o'z title / description / canonical / hreflang / Open Graph / JSON-LD va
 *     JavaScript'siz ham o'qiladigan qisqa mazmun (h1, matn, ichki havolalar).
 *     Shu tufayli Yandex, Bing, Telegram / Facebook preview'lari har bir sahifani to'g'ri ko'radi.
 *  2. dist/index.html (bosh sahifa va SPA fallback) ni yangilaydi.
 *  3. dist/sitemap.xml (hreflang bilan) va dist/robots.txt ni yaratadi.
 *
 * Matnlar manbai: src/seo/pages.js, sahifalar ro'yxati: src/seo/routes.js.
 */
import { createServer } from 'vite';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

/* ── Loyiha modullarini Vite orqali yuklaymiz (JSX va importlar shu tarzda ishlaydi) ── */
const vite = await createServer({
  root,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});

let ROUTES, SHELL, buildHead, buildSiteGraph, HREFLANG, translate, LANGS, withLangPrefix, LANG_CODES, BRAND;
try {
  ({ ROUTES, SHELL } = await vite.ssrLoadModule('/src/seo/routes.js'));
  ({ buildHead, buildSiteGraph, HREFLANG } = await vite.ssrLoadModule('/src/seo/meta.js'));
  ({ translate, LANGS } = await vite.ssrLoadModule('/src/i18n/LangContext.jsx'));
  ({ withLangPrefix, LANG_CODES } = await vite.ssrLoadModule('/src/i18n/langUrl.js'));
  ({ BRAND } = await vite.ssrLoadModule('/src/seo/pages.js'));
} finally {
  await vite.close();
}

const SITE = SHELL.site;
const SITE_URL = SITE.url;

/* ── Yordamchilar ── */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonForHtml = (s) => s.replace(/</g, '\\u003c');

function tagHtml([tag, attrs, body]) {
  const a = Object.entries(attrs)
    .map(([k, v]) => `${k}="${esc(v)}"`)
    .join(' ');
  if (tag === 'script') return `<script ${a} data-rh="true">${jsonForHtml(body)}</script>`;
  return `<${tag} ${a} data-rh="true" />`;
}

/** "/biznes#ariza" → til prefiksi bilan */
function href(lang, to) {
  const [p, hash] = to.split('#');
  return withLangPrefix(lang, p || '/') + (hash ? `#${hash}` : '');
}

function headFor(route, lang) {
  const t = (v) => translate(v, lang);
  const { seo } = route;
  return buildHead({
    siteUrl: SITE_URL,
    siteName: t(SITE.name),
    homeName: t(BRAND),
    lang,
    path: seo.path,
    title: t(seo.title),
    description: t(seo.description),
    image: seo.image,
    type: seo.type,
    noindex: seo.noindex,
    crumbs: seo.crumbs?.map((c) => ({ name: t(c.name), path: c.path })),
    faq: route.faq?.map((f) => ({ q: t(f.q), a: t(f.a) })),
  });
}

/** JavaScript'siz ko'rinadigan mazmun (ilova ochilgach React uni almashtiradi) */
function shellHtml(route, lang) {
  const t = (v) => translate(v, lang);
  const { seo, body } = route;
  const out = [];
  out.push('<div class="seo-shell">');
  out.push(`<nav aria-label="${esc(t(BRAND))}">${SHELL.nav.map((n) => `<a href="${esc(href(lang, n.to))}">${esc(t(n.label))}</a>`).join('')}</nav>`);
  out.push('<main>');
  if (seo.crumbs?.length) {
    const chain = [{ name: BRAND, path: '/' }, ...seo.crumbs.slice(0, -1)];
    out.push(`<p>${chain.map((c) => `<a href="${esc(href(lang, c.path))}">${esc(t(c.name))}</a>`).join(' › ')}</p>`);
  }
  out.push(`<h1>${esc(t(seo.h1 || seo.title))}</h1>`);
  if (body.lead) out.push(`<p>${esc(t(body.lead))}</p>`);
  for (const b of body.blocks || []) {
    if (!b.paras?.length && !b.list?.length) continue;
    out.push(`<h2>${esc(t(b.h2))}</h2>`);
    for (const p of b.paras || []) out.push(`<p>${esc(t(p))}</p>`);
    if (b.list?.length) {
      out.push('<ul>');
      for (const it of b.list) {
        const text = esc(t(it.text));
        const label = it.href ? `<a href="${esc(href(lang, it.href))}">${text}</a>` : text;
        out.push(`<li>${label}${it.note ? ` — ${esc(t(it.note))}` : ''}</li>`);
      }
      out.push('</ul>');
    }
  }
  out.push('</main>');
  const langLinks = LANGS.map((l) => `<a href="${esc(withLangPrefix(l.code, seo.path))}" hreflang="${HREFLANG[l.code]}" lang="${HREFLANG[l.code]}">${esc(l.label)}</a>`).join(' · ');
  out.push(`<footer><p>© ${new Date().getFullYear()} ${esc(t(SITE.name))} · ${esc(t(SITE.address))}</p><p>${langLinks}</p></footer>`);
  out.push('</div>');
  return out.join('');
}

const between = (html, start, end, replacement) => {
  const a = html.indexOf(start);
  const b = html.indexOf(end);
  if (a < 0 || b < 0) throw new Error(`index.html ichida ${start} … ${end} belgisi topilmadi`);
  return html.slice(0, a) + replacement + html.slice(b + end.length);
};

/* ── Shablon: Vite yig'gan dist/index.html ── */
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
for (const marker of ['<!--seo:head-->', '<!--/seo:head-->', '<!--seo:site-->', '<!--seo:body-->', '<!--seo:forms-->', '<!--/seo:forms-->']) {
  if (!template.includes(marker)) throw new Error(`dist/index.html ichida ${marker} yo'q — index.html dagi SEO belgilarini o'chirmang`);
}

const siteGraph = `<script type="application/ld+json">${jsonForHtml(JSON.stringify(buildSiteGraph(SITE, translate)))}</script>`;

/**
 * @param {boolean} fallback — dist/index.html: u nginx/Netlify'da HAR QANDAY manzil uchun ham qaytariladi (SPA fallback),
 *   shuning uchun unga aniq bir sahifaga bog'langan teglar (canonical, hreflang, og:url, WebPage JSON-LD) yozilmaydi —
 *   ularni brauzerda react-helmet-async qo'yadi. Aks holda ichki sahifalar "bosh sahifaning nusxasi" bo'lib ko'rinardi.
 */
function render(route, lang, { fallback = false } = {}) {
  const head = headFor(route, lang);
  const tags = fallback
    ? head.tags.filter(([tag, attrs]) => !(tag === 'script' || attrs.rel === 'canonical' || attrs.rel === 'alternate' || attrs.property === 'og:url'))
    : head.tags;
  const headHtml = [`<title>${esc(head.title)}</title>`, ...tags.map(tagHtml)].join('\n    ');
  const htmlLang = LANGS.find((l) => l.code === lang).htmlLang;

  let html = template.replace(/<html lang="[^"]*"/, `<html lang="${htmlLang}"`);
  html = between(html, '<!--seo:head-->', '<!--/seo:head-->', headHtml);
  html = html.replace('<!--seo:site-->', siteGraph);
  html = html.replace('<!--seo:body-->', shellHtml(route, lang));
  // Netlify Forms uchun yashirin formalar faqat asosiy index.html da kerak
  html = fallback ? html.replace('<!--seo:forms-->', '').replace('<!--/seo:forms-->', '') : between(html, '<!--seo:forms-->', '<!--/seo:forms-->', '');
  return html;
}

/* ── 1–2. HTML fayllar ── */
let files = 0;
for (const route of ROUTES) {
  for (const lang of LANG_CODES) {
    const urlPath = withLangPrefix(lang, route.seo.path);
    const isRoot = urlPath === '/';
    const file = isRoot ? path.join(dist, 'index.html') : path.join(dist, urlPath, 'index.html');
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, render(route, lang, { fallback: isRoot }));
    files++;
  }
}

/* ── 3. sitemap.xml ── */
const today = new Date().toISOString().slice(0, 10);
const xml = (s) => esc(s).replace(/'/g, '&apos;');
const urls = [];
for (const route of ROUTES) {
  const alternates = [
    ...LANG_CODES.map((l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${xml(SITE_URL + withLangPrefix(l, route.seo.path))}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${xml(SITE_URL + withLangPrefix('lat', route.seo.path))}"/>`,
  ].join('\n');
  const image = route.seo.image ? `\n    <image:image><image:loc>${xml(SITE_URL + route.seo.image)}</image:loc></image:image>` : '';
  for (const lang of LANG_CODES) {
    urls.push(
      `  <url>\n    <loc>${xml(SITE_URL + withLangPrefix(lang, route.seo.path))}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${route.priority.toFixed(1)}</priority>\n${alternates}${image}\n  </url>`
    );
  }
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);

/* ── robots.txt ── */
const robots = `# ${SITE_URL}
User-agent: *
Allow: /
Disallow: /admin
Disallow: /ru/admin
Disallow: /cyr/admin

# Yandex: reklama / kuzatuv parametrlari bir xil sahifa hisoblanadi
Clean-param: utm_source&utm_medium&utm_campaign&utm_content&utm_term&fbclid&gclid&yclid

Sitemap: ${SITE_URL}/sitemap.xml
`;
await fs.writeFile(path.join(dist, 'robots.txt'), robots);

console.log(`✓ SEO: ${files} ta HTML sahifa (${ROUTES.length} sahifa × ${LANG_CODES.length} til), sitemap.xml (${urls.length} URL), robots.txt → ${SITE_URL}`);
