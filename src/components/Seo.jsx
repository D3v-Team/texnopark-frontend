import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useLang } from '../i18n/LangContext';
import { SITE } from '../data/site';
import { BRAND } from '../seo/pages';
import { buildHead } from '../seo/meta';

const ATTR = { hreflang: 'hrefLang' };
const toProps = (attrs) => Object.fromEntries(Object.entries(attrs).map(([k, v]) => [ATTR[k] || k, v]));

/**
 * Sahifa <head> qismi: title, description, canonical, hreflang (uz-Latn / uz-Cyrl / ru),
 * Open Graph, Twitter va JSON-LD (WebPage, BreadcrumbList, FAQPage).
 * Matnlar src/seo/pages.js da: <Seo {...SEO.biznes} />.
 * Xuddi shu teglar build paytida statik HTML'ga ham yoziladi (scripts/prerender.mjs).
 */
export default function Seo({ title, description, path, image, type, noindex, crumbs, faq }) {
  const { t, lang } = useLang();
  const { pathname } = useLocation();
  const head = buildHead({
    siteUrl: SITE.url,
    siteName: t(SITE.name),
    homeName: t(BRAND),
    lang,
    path: path || (pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/'),
    title: t(title),
    description: t(description),
    image,
    type,
    noindex,
    crumbs: crumbs?.map((c) => ({ name: t(c.name), path: c.path })),
    faq: faq?.map((f) => ({ q: t(f.q), a: t(f.a) })),
  });
  return (
    <Helmet>
      <title>{head.title}</title>
      {head.tags.map(([tag, attrs, body], i) => {
        const key = `${tag}-${i}`;
        if (tag === 'meta') return <meta key={key} {...toProps(attrs)} />;
        if (tag === 'link') return <link key={key} {...toProps(attrs)} />;
        return (
          <script key={key} {...attrs}>
            {body}
          </script>
        );
      })}
    </Helmet>
  );
}
