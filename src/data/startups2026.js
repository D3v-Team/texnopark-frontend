import { L } from '../i18n/LangContext';
import { PROJECTS_2026 } from './projects2026';
import { SEASON_PROJECTS, seasonHref } from './innoxSeason1';

/**
 * 2-yo'nalish «Startap va innovatsion tanlovlar» sahifasidagi umumiy ro'yxat:
 *   • «Bo‘lajak olim» tanloviga tayyorlangan 20 ta loyiha (projects2026.js) — pasporti /yonalishlar/tanlovlar/loyiha/:n
 *   • InnoX 2026 · 1-mavsum loyihalari (innoxSeason1.js) — sahifasi /innox/loyiha/:n
 */
export const STARTUP_SOURCES = {
  contest: { label: L('«Bo‘lajak olim» танлови', 'Конкурс «Bo‘lajak olim»'), color: '#f472b6' },
  innox: { label: L('InnoX 2026 · 1-мавсум', 'InnoX 2026 · 1-й сезон'), color: '#a78bfa' },
};

export const ALL_STARTUPS = [
  ...PROJECTS_2026.map((p) => ({ ...p, key: p.id, source: 'contest', href: `/yonalishlar/tanlovlar/loyiha/${p.n}` })),
  ...SEASON_PROJECTS.map((p) => ({
    key: `X${p.n}`,
    n: p.n,
    source: 'innox',
    cat: p.cat02 || p.cat,
    title: p.title,
    leader: p.author,
    team: p.team,
    org: p.org,
    funding: p.funding,
    image: null,
    href: seasonHref(p),
  })),
];

export const startupsTotal = (list) => list.reduce((a, p) => a + (p.funding || 0), 0);
