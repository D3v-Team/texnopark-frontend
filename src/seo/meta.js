import { LANG_CODES, withLangPrefix } from '../i18n/langUrl';

/**
 * <head> teglari quruvchisi — bitta manba ikki joyda ishlatiladi:
 *   1) brauzerda: src/components/Seo.jsx (react-helmet-async)
 *   2) build paytida: scripts/prerender.mjs (har bir sahifa uchun tayyor HTML)
 * Shuning uchun bu yerda React ham, DOM ham yo'q — faqat oddiy ma'lumot.
 */
export const HREFLANG = { lat: 'uz-Latn', cyr: 'uz-Cyrl', ru: 'ru' };
export const OG_LOCALE = { lat: 'uz_UZ', cyr: 'uz_UZ', ru: 'ru_RU' };
export const DEFAULT_IMAGE = { path: '/og-image.jpg', width: 1200, height: 630 };

const ROBOTS_INDEX = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const ROBOTS_NOINDEX = 'noindex, follow';

/** Tavsifni qidiruv natijasiga sig'adigan uzunlikka keltiradi (so'z o'rtasidan kesmaydi) */
export function clip(text, max = 200) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const at = cut.lastIndexOf(' ');
  return `${cut.slice(0, at > max * 0.6 ? at : max).replace(/[\s,.;:—–-]+$/, '')}…`;
}

const abs = (siteUrl, path) => (/^https?:\/\//.test(path) ? path : `${siteUrl}${path}`);

/**
 * @param {object} o
 * @param {string} o.siteUrl   — https://gulistontechnopark.uz
 * @param {string} o.siteName  — tarjima qilingan sayt nomi
 * @param {'lat'|'cyr'|'ru'} o.lang
 * @param {string} o.path      — til prefiksisiz yo'l: "/biznes"
 * @param {string} o.title
 * @param {string} [o.description]
 * @param {string} [o.image]   — "/media/..." yoki to'liq URL
 * @param {'website'|'article'} [o.type]
 * @param {boolean} [o.noindex]
 * @param {{name:string, path:string}[]} [o.crumbs] — bosh sahifadan keyingi zanjir
 * @param {{q:string, a:string}[]} [o.faq]
 * @returns {{ title: string, tags: Array<[string, Record<string,string>, string?]> }}
 */
export function buildHead({ siteUrl, siteName, lang, path, title, description, image, type = 'website', noindex = false, crumbs, faq, homeName }) {
  const url = `${siteUrl}${withLangPrefix(lang, path)}`;
  const desc = clip(description);
  const img = image ? { path: image } : DEFAULT_IMAGE;
  const imgUrl = abs(siteUrl, img.path);
  const tags = [];

  if (desc) tags.push(['meta', { name: 'description', content: desc }]);
  tags.push(['meta', { name: 'robots', content: noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX }]);

  if (!noindex) {
    tags.push(['link', { rel: 'canonical', href: url }]);
    for (const code of LANG_CODES) {
      tags.push(['link', { rel: 'alternate', hreflang: HREFLANG[code], href: `${siteUrl}${withLangPrefix(code, path)}` }]);
    }
    tags.push(['link', { rel: 'alternate', hreflang: 'x-default', href: `${siteUrl}${withLangPrefix('lat', path)}` }]);
  }

  tags.push(['meta', { property: 'og:type', content: type }]);
  tags.push(['meta', { property: 'og:title', content: title }]);
  if (desc) tags.push(['meta', { property: 'og:description', content: desc }]);
  tags.push(['meta', { property: 'og:url', content: url }]);
  tags.push(['meta', { property: 'og:locale', content: OG_LOCALE[lang] }]);
  if (OG_LOCALE[lang] !== 'ru_RU') tags.push(['meta', { property: 'og:locale:alternate', content: 'ru_RU' }]);
  else tags.push(['meta', { property: 'og:locale:alternate', content: 'uz_UZ' }]);
  tags.push(['meta', { property: 'og:image', content: imgUrl }]);
  if (img.width) {
    tags.push(['meta', { property: 'og:image:width', content: String(img.width) }]);
    tags.push(['meta', { property: 'og:image:height', content: String(img.height) }]);
  }
  tags.push(['meta', { property: 'og:image:alt', content: title }]);
  tags.push(['meta', { name: 'twitter:title', content: title }]);
  if (desc) tags.push(['meta', { name: 'twitter:description', content: desc }]);
  tags.push(['meta', { name: 'twitter:image', content: imgUrl }]);

  if (!noindex) {
    const graph = [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        ...(desc && { description: desc }),
        inLanguage: HREFLANG[lang],
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#organization` },
        primaryImageOfPage: { '@type': 'ImageObject', url: imgUrl },
        ...(crumbs?.length && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
      },
    ];
    if (crumbs?.length) {
      const chain = [{ name: homeName || siteName, path: '/' }, ...crumbs];
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: chain.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.name,
          item: `${siteUrl}${withLangPrefix(lang, c.path)}`,
        })),
      });
    }
    if (faq?.length) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }
    tags.push(['script', { type: 'application/ld+json' }, JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })]);
  }

  return { title, tags };
}

/**
 * Tashkilot va sayt haqidagi doimiy JSON-LD (index.html ichiga build paytida yoziladi).
 * Telefon / e-mail / ijtimoiy tarmoqlar faqat `site.contactsVerified === true` bo'lganda qo'shiladi —
 * soxta (namuna) kontaktlar qidiruv tizimlariga chiqib ketmasligi uchun.
 */
export function buildSiteGraph(site, t) {
  const siteUrl = site.url;
  const org = {
    '@type': ['Organization', 'EducationalOrganization'],
    '@id': `${siteUrl}/#organization`,
    name: t(site.name, 'lat'),
    alternateName: site.altNames,
    url: `${siteUrl}/`,
    logo: { '@type': 'ImageObject', url: `${siteUrl}/favicon.svg` },
    image: `${siteUrl}${DEFAULT_IMAGE.path}`,
    description: t(site.description, 'lat'),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Guliston',
      addressRegion: 'Sirdaryo viloyati',
      addressCountry: 'UZ',
    },
    areaServed: { '@type': 'AdministrativeArea', name: 'Sirdaryo viloyati' },
    knowsLanguage: ['uz', 'ru'],
  };
  if (site.contactsVerified) {
    org.telephone = site.phone.replace(/\s+/g, '');
    org.email = site.email;
    org.sameAs = site.socials.map((s) => s.href);
    org.geo = { '@type': 'GeoCoordinates', latitude: site.map.lat, longitude: site.map.lon };
    org.contactPoint = {
      '@type': 'ContactPoint',
      telephone: org.telephone,
      email: site.email,
      contactType: 'customer service',
      availableLanguage: ['uz', 'ru'],
    };
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: t(site.name, 'lat'),
    alternateName: site.altNames,
    inLanguage: ['uz-Latn', 'uz-Cyrl', 'ru'],
    publisher: { '@id': `${siteUrl}/#organization` },
  };
  return { '@context': 'https://schema.org', '@graph': [org, website] };
}
