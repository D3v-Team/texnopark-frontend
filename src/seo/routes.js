import { L } from '../i18n/LangContext';
import { NAV_FLAT, SITE, STATS } from '../data/site';
import { DIRECTIONS, directionHref } from '../data/directions';
import { PROJECTS_2026, PROJECT_CATS } from '../data/projects2026';
import { INNO_DISTRICTS, INNO_PROJECTS } from '../data/innovationProjects';
import { RESIDENTS, RES_SECTORS, companyTitle } from '../data/residents';
import { FAQ, INVESTOR_PERKS, PILLARS, PROGRAMS } from '../data/content';
import { BUSINESS_FAQ, BUSINESS_FLOW, SOLUTIONS } from '../data/business';
import { CHALLENGES } from '../data/challenges';
import { ROOMS } from '../data/rooms';
import { INNOX_FAQ, INNOX_STAGES } from '../data/innox';
import { INNOX_SEASON, SEASON_PROJECTS } from '../data/innoxSeason1';
import { ALL_STARTUPS, SEASON1_PARTICIPANTS } from '../data/startups2026';
import { VORISLAR, VORISLAR_PARTICIPANTS, VORISLAR_WINNERS } from '../data/vorislar2026';
import { REGISTRY_COMPANIES, REGISTRY_COMPANIES_TITLE, REGISTRY_STARTUPS, REGISTRY_STARTUPS_TITLE } from '../data/registry2026';
import { SEO, directionSeo, innovationProjectSeo, innoxProjectSeo, residentSeo, startupProjectSeo } from './pages';

/**
 * Saytning barcha indekslanadigan sahifalari ro'yxati — FAQAT build skripti (scripts/prerender.mjs) uchun.
 * Brauzer to'plamiga kirmaydi (hech bir sahifa bu faylni import qilmaydi).
 *
 * Har bir yozuv:
 *   seo  — <head> uchun ma'lumot (src/seo/pages.js)
 *   body — JavaScript'siz ham ko'rinadigan qisqa mazmun: { lead, blocks: [{ h2, paras?, list? }] }
 *   priority — sitemap.xml uchun
 */
const item = (text, href, note) => ({ text, href, note });
const faqBlock = (h2, faq) => ({ h2, list: faq.map((f) => item(f.q, null, f.a)) });
const FAQ_H2 = L('Кўп бериладиган саволлар', 'Частые вопросы');
const sectorOfRes = (id) => RES_SECTORS.find((s) => s.id === id) || RES_SECTORS[RES_SECTORS.length - 1];
const regionOf = (id) => INNO_DISTRICTS.find((d) => d.id === id)?.label || L('Сирдарё вилояти', 'Сырдарьинская область');
const MLN = L('млн сўм', 'млн сум');

/** 02 — barcha 46 ta; 03 (InnoX) — «2026 yil InnoX 1-mavsum»: «Bo‘lajak olim»ga topshirilgan 19 ta */
const toItem = (p) => item(p.title, p.href, p.leader ? { lat: p.leader } : p.org);
const startupsList = ALL_STARTUPS.map(toItem);
const seasonBlock = { h2: INNOX_SEASON.title, list: SEASON1_PARTICIPANTS.map(toItem) };

const directionsBlock = {
  h2: L('Технопаркнинг 6 йўналиши', '6 направлений технопарка'),
  list: DIRECTIONS.map((d) => item(d.title, directionHref(d), d.short)),
};

function staticPages() {
  return [
    {
      seo: SEO.home,
      faq: FAQ,
      priority: 1.0,
      body: {
        lead: SEO.home.description,
        blocks: [
          { h2: L('Технопарк имкониятлари', 'Возможности технопарка'), list: PILLARS.map((p) => item(p.title, p.to, p.text)) },
          directionsBlock,
          { h2: L('2026 йил мақсадлари', 'Цели на 2026 год'), list: STATS.map((s) => item(L(`${s.value}${s.suffix} ${s.label.uz}`, `${s.value}${s.suffix} ${s.label.ru}`))) },
          faqBlock(FAQ_H2, FAQ),
          { h2: L('Манзил', 'Адрес'), paras: [SITE.address, SITE.workHours] },
        ],
      },
    },
    {
      seo: SEO.biznes,
      faq: BUSINESS_FAQ,
      priority: 0.9,
      body: {
        lead: SEO.biznes.description,
        blocks: [
          { h2: L('Қандай ишлайди', 'Как это работает'), list: BUSINESS_FLOW.map((s) => item(s.title, null, s.text)) },
          { h2: L('Тайёр ечимлар каталоги', 'Каталог готовых решений'), list: SOLUTIONS.map((s) => item(s.title, null, s.text)) },
          faqBlock(FAQ_H2, BUSINESS_FAQ),
        ],
      },
    },
    {
      seo: SEO.muammolar,
      priority: 0.8,
      body: {
        lead: SEO.muammolar.description,
        blocks: [{ h2: L('Очиқ муаммолар', 'Открытые задачи'), list: CHALLENGES.map((c) => item(c.title, null, c.summary)) }],
      },
    },
    {
      seo: SEO.startaplar,
      priority: 0.8,
      body: {
        lead: SEO.startaplar.description,
        blocks: [{ h2: L('Дастурлар', 'Программы'), list: PROGRAMS.map((p) => item(L(`${p.title.uz} — ${p.duration.uz}`, `${p.title.ru} — ${p.duration.ru}`), null, p.text)) }],
      },
    },
    {
      seo: SEO.infratuzilma,
      priority: 0.7,
      body: {
        lead: SEO.infratuzilma.description,
        blocks: [{ h2: L('Хоналар ва лабораториялар', 'Пространства и лаборатории'), list: ROOMS.map((r) => item(r.name, null, r.text)) }],
      },
    },
    {
      seo: SEO.investorlar,
      priority: 0.7,
      body: {
        lead: SEO.investorlar.description,
        blocks: [{ h2: L('Клуб аъзоларига', 'Участникам клуба'), list: INVESTOR_PERKS.map((p) => item(p.title, null, p.text)) }],
      },
    },
    {
      seo: SEO.haqida,
      priority: 0.7,
      body: {
        lead: SEO.haqida.description,
        blocks: [{ h2: L('Манзил ва иш вақти', 'Адрес и часы работы'), paras: [SITE.address, SITE.workHours] }, directionsBlock],
      },
    },
    {
      seo: SEO.yonalishlar,
      priority: 0.9,
      body: { lead: SEO.yonalishlar.description, blocks: [directionsBlock] },
    },
    {
      seo: SEO.innox,
      faq: INNOX_FAQ,
      priority: 0.9,
      body: {
        lead: SEO.innox.description,
        blocks: [
          { h2: L('Дастур босқичлари', 'Этапы программы'), list: INNOX_STAGES.map((s) => item(L(`${s.title.uz} — ${s.when.uz}`, `${s.title.ru} — ${s.when.ru}`), null, s.text)) },
          seasonBlock,
          faqBlock(FAQ_H2, INNOX_FAQ),
        ],
      },
    },
  ];
}

function directionPages() {
  return DIRECTIONS.filter((d) => !d.page).map((d) => {
    const blocks = [];
    if (d.steps?.length) blocks.push({ h2: L('Чора-тадбирлар', 'Мероприятия'), list: d.steps.map((s) => item(s.text)) });
    if (d.results?.length) blocks.push({ h2: L('Кутилаётган натижалар', 'Ожидаемые результаты'), list: d.results.map((r) => item(r)) });
    if (d.slug === 'yoshlar-kuni') {
      const row = (p) => item({ lat: `${p.name} — ${p.project}` }, null, { lat: `${p.district}${p.school ? `, ${p.school}` : ''}` });
      blocks.push({ h2: L(`${VORISLAR.title.uz}: 2-босқич ғолиблари`, `${VORISLAR.title.ru}: победители 2-го этапа`), list: VORISLAR_WINNERS.map(row) });
      blocks.push({ h2: L('Туманлар бўйича иштирокчилар', 'Участники по районам'), list: VORISLAR_PARTICIPANTS.map(row) });
    }
    if (d.slug === 'tanlovlar') {
      blocks.push({
        h2: L(`2026 йил: ${ALL_STARTUPS.length} та стартап лойиҳа`, `2026 год: ${ALL_STARTUPS.length} стартап-проектов`),
        list: startupsList,
      });
      blocks.push({ h2: REGISTRY_STARTUPS_TITLE, list: REGISTRY_STARTUPS.map((p) => item({ lat: p.title }, null, { lat: `${p.leader}, ${p.org}` })) });
      blocks.push({ h2: REGISTRY_COMPANIES_TITLE, list: REGISTRY_COMPANIES.map((c) => item({ lat: c.name }, null, { lat: c.text.length > 240 ? `${c.text.slice(0, 237)}…` : c.text })) });
    }
    if (d.slug === 'ilm-fan') {
      blocks.push({
        h2: L('Инновацион лойиҳалар', 'Инновационные проекты'),
        list: INNO_PROJECTS.map((p) => item(p.title, `/yonalishlar/ilm-fan/loyiha/${p.n}`, p.company)),
      });
    }
    if (d.slug === 'tadbirkorlar') {
      blocks.push({
        h2: L('Резидент корхоналар', 'Компании-резиденты'),
        list: RESIDENTS.map((r) => item(companyTitle(r), `/yonalishlar/tadbirkorlar/rezident/${r.stir}`, sectorOfRes(r.sector).label)),
      });
    }
    return { seo: directionSeo(d), priority: 0.8, body: { lead: d.lead, blocks } };
  });
}

function startupPages() {
  return PROJECTS_2026.map((p) => {
    const cat = PROJECT_CATS.find((c) => c.id === p.cat);
    const facts = [
      cat && item(L(`Йўналиш: ${cat.label.uz}`, `Направление: ${cat.label.ru}`)),
      p.funding && item(L(`Сўралган маблағ: ${p.funding} ${MLN.uz}`, `Запрашиваемая сумма: ${p.funding} ${MLN.ru}`)),
      p.leader && item({ lat: `Loyiha rahbari: ${p.leader}`, ru: `Руководитель проекта: ${p.leader}` }),
    ].filter(Boolean);
    const blocks = [{ h2: L('Лойиҳа паспорти', 'Паспорт проекта'), list: facts }];
    if (p.goal) blocks.push({ h2: L('Лойиҳа мақсади', 'Цель проекта'), paras: [p.goal] });
    if (p.results?.length) blocks.push({ h2: L('Кутилаётган натижалар', 'Ожидаемые результаты'), list: p.results.map((r) => item(r)) });
    return { seo: startupProjectSeo(p), priority: 0.6, body: { lead: p.short || p.goal, blocks } };
  });
}

function innovationPages() {
  return INNO_PROJECTS.map((p) => {
    const facts = [
      item(L(`Ташкилот: ${p.company}`, `Организация: ${p.company}`)),
      item(L(`Амалга ошириш муддати: ${p.period}`, `Срок реализации: ${p.period}`)),
      item(L(`Ҳудуд: ${regionOf(p.district).uz}`, `Регион: ${regionOf(p.district).ru}`)),
      p.total ? item(L(`Лойиҳа қиймати: ${p.total} ${MLN.uz}`, `Стоимость проекта: ${p.total} ${MLN.ru}`)) : null,
      p.jobs ? item(L(`Янги иш ўринлари: ${p.jobs}`, `Новые рабочие места: ${p.jobs}`)) : null,
    ].filter(Boolean);
    const blocks = [{ h2: L('Лойиҳа ҳақида', 'О проекте'), list: facts }];
    if (p.note) blocks.push({ h2: L('Натижа', 'Результат'), paras: [p.note] });
    return { seo: innovationProjectSeo(p), priority: 0.6, body: { lead: null, blocks } };
  });
}

function residentPages() {
  return RESIDENTS.map((r) => {
    const sector = sectorOfRes(r.sector).label;
    const region = regionOf(r.region);
    const seo = residentSeo(r, { title: companyTitle(r), sector, region });
    const facts = [
      item(L(`СТИР: ${r.stir}`, `ИНН: ${r.stir}`)),
      item(L(`Тармоқ: ${sector.uz}`, `Отрасль: ${sector.ru}`)),
      item(L(`Ҳудуд: ${region.uz}`, `Регион: ${region.ru}`)),
    ];
    const blocks = [{ h2: L('Корхона ҳақида', 'О компании'), list: facts }];
    const projects = (r.projects || []).map((n) => INNO_PROJECTS.find((p) => p.n === n)).filter(Boolean);
    if (projects.length) {
      blocks.push({
        h2: L('Инновацион лойиҳалари', 'Инновационные проекты'),
        list: projects.map((p) => item(p.title, `/yonalishlar/ilm-fan/loyiha/${p.n}`)),
      });
    }
    return { seo, priority: 0.5, body: { lead: seo.description, blocks } };
  });
}

function innoxSeasonPages() {
  return SEASON_PROJECTS.map((p) => {
    const cat = PROJECT_CATS.find((c) => c.id === p.cat);
    const facts = [
      p.team?.length > 1
        ? item({ lat: `Jamoa: ${p.team.join(', ')}`, ru: `Команда: ${p.team.join(', ')}` })
        : p.author && item({ lat: `Loyiha muallifi: ${p.author}`, ru: `Автор проекта: ${p.author}` }),
      p.org && item({ lat: `Tashkilot: ${p.org.lat}`, ru: `Организация: ${p.org.lat}` }),
      cat && item(L(`Йўналиш: ${cat.label.uz}`, `Направление: ${cat.label.ru}`)),
      p.funding && item(L(`Сўралган маблағ: ${p.funding} ${MLN.uz}`, `Запрашиваемая сумма: ${p.funding} ${MLN.ru}`)),
      ...(p.facts || []).map((f) => item(f.k, null, f.v)),
    ].filter(Boolean);
    return {
      seo: innoxProjectSeo(p),
      priority: 0.6,
      body: {
        lead: p.goal,
        blocks: [
          { h2: L('Лойиҳа ҳақида', 'О проекте'), list: facts },
          { h2: L('Кутилаётган натижалар', 'Ожидаемые результаты'), list: p.results.map((r) => item(r)) },
        ],
      },
    };
  });
}

export const ROUTES = [...staticPages(), ...directionPages(), ...startupPages(), ...innovationPages(), ...residentPages(), ...innoxSeasonPages()];

/** Statik sahifa tepasidagi va pastidagi havolalar */
export const SHELL = {
  nav: [{ to: '/', label: L('Бош саҳифа', 'Главная') }, ...NAV_FLAT],
  site: SITE,
};
