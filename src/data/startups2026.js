import { L } from '../i18n/LangContext';
import { PROJECTS_2026 } from './projects2026';
import { SEASON_PROJECTS, seasonHref } from './innoxSeason1';

/**
 * 2-yo'nalish «Startap va innovatsion tanlovlar» sahifasidagi umumiy ro'yxat:
 *   • «Bo‘lajak olim» tanloviga tayyorlangan 20 ta loyiha (projects2026.js) — pasporti /yonalishlar/tanlovlar/loyiha/:n
 *   • InnoX 2026 · 1-mavsum loyihalari (innoxSeason1.js) — 21–46, sahifasi ham /yonalishlar/tanlovlar/loyiha/:n
 * 02 (Tanlovlar) — barcha 46 ta; 03 (InnoX) — faqat «Bo‘lajak olim»ga topshirilgan 19 tasi (SEASON1_PARTICIPANTS).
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
    cat: p.cat,
    title: p.title,
    leader: p.author,
    team: p.team,
    org: p.org,
    funding: p.funding,
    image: p.image,
    href: seasonHref(p),
  })),
];

/** 03 (InnoX) sahifasidagi «2026 yil InnoX 1-mavsum» ro'yxati — «Bo‘lajak olim» tanloviga topshirilgan 19 ta loyiha */
export const SEASON1_PARTICIPANTS = ALL_STARTUPS.filter((p) => p.contest);

export const startupsTotal = (list) => list.reduce((a, p) => a + (p.funding || 0), 0);
