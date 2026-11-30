import { L } from '../i18n/LangContext';
import { DIRECTIONS } from '../data/directions';

/**
 * 🔎 SEO MATNLARI — har bir sahifaning qidiruv tizimidagi sarlavhasi (title) va tavsifi (description).
 *
 * Qoidalar:
 *  • title — 50–65 belgi, asosiy kalit so'z boshida, oxirida brend;
 *  • description — 140–190 belgi, sahifada nima borligi va nima qilish mumkinligi;
 *  • matnlar L('ўзбекча кирилл', 'русский') juftligida — lotin avtomatik hosil bo'ladi.
 *
 * Bu fayldan ham sahifalar (<Seo {...SEO.biznes} />), ham build skripti (scripts/prerender.mjs) foydalanadi.
 */
export const BRAND = L('Гулистон ёшлар технопарки', 'Гулистанский молодёжный технопарк');
/** Sarlavha oxiridagi qisqa brend — qidiruvdagi asosiy so'rovlar bilan bir xil: «Guliston texnoparki», «Технопарк Гулистан» */
const SUFFIX = L('Гулистон технопарки', 'Технопарк Гулистан');
const brand = (uz, ru) => L(`${uz} | ${SUFFIX.uz}`, `${ru} | ${SUFFIX.ru}`);

const CRUMB = {
  dirs: { name: L('Йўналишлар', 'Направления'), path: '/yonalishlar' },
};

export const SEO = {
  home: {
    path: '/',
    title: L('Гулистон технопарки — Гулистон ёшлар технопарки расмий сайти', 'Технопарк Гулистан — официальный сайт молодёжного технопарка'),
    description: L(
      'Гулистон технопарк — Сирдарё вилоятидаги ёшлар технопарки: InnoX инкубатори, лабораториялар, менторлар ва инвестиция. Тадбиркорларга — корхона муаммоларига инновацион ечим.',
      'Гулистанский молодёжный технопарк, Сырдарьинская область: инкубатор InnoX, лаборатории, менторы и инвестиции для стартапов. Бизнесу — инновационные решения задач предприятий.'
    ),
    h1: L('Гулистон ёшлар технопарки — ғоядан бозоргача', 'Гулистанский молодёжный технопарк — от идеи до рынка'),
  },
  biznes: {
    path: '/biznes',
    crumb: L('Бизнес учун', 'Для бизнеса'),
    title: brand('Бизнес учун — корхона муаммосига инновацион ечим', 'Для бизнеса — инновационное решение задач предприятия'),
    description: L(
      'Корхона муаммосини юборинг: 3 иш кунида эксперт боғланади, 2–3 ҳафтада инновацион ечим таклифи. Бепул диагностика, махфийлик кафолати. Гулистон, Сирдарё вилояти.',
      'Отправьте задачу предприятия: эксперт свяжется за 3 рабочих дня, предложение — через 2–3 недели. Бесплатная диагностика и конфиденциальность. Гулистан, Сырдарьинская область.'
    ),
    h1: L('Бизнес учун: корхона муаммосига инновацион ечим', 'Для бизнеса: инновационное решение задач предприятия'),
  },
  muammolar: {
    path: '/muammolar',
    crumb: L('Муаммолар банки', 'Банк задач'),
    title: brand('Муаммолар банки — корхоналар ечим кутмоқда', 'Банк задач — предприятия ждут решений'),
    description: L(
      'Сирдарё вилояти корхоналарининг реал муаммолари. Стартаплар, олимлар ва муҳандислар учун ечим таклиф қилиш имконияти — Гулистон ёшлар технопарки.',
      'Реальные задачи предприятий Сырдарьинской области. Стартапы, учёные и инженеры могут предложить решение — Гулистанский молодёжный технопарк.'
    ),
    h1: L('Муаммолар банки — корхоналарнинг очиқ вазифалари', 'Банк задач — открытые задачи предприятий'),
  },
  startaplar: {
    path: '/startaplar',
    crumb: L('Стартаплар', 'Стартапам'),
    title: brand('Стартаплар учун — инкубация ва акселерация', 'Стартапам — инкубация и акселерация'),
    description: L(
      'Гулистон технопаркида стартаплар учун пре-инкубация, инкубация ва акселерация дастурлари. Лабораториялар, менторлар, SMM жамоаси ва инвесторлар билан учрашувлар. Ариза қолдиринг.',
      'Программы преинкубации, инкубации и акселерации для стартапов в технопарке Гулистана. Лаборатории, менторы, SMM-команда и встречи с инвесторами. Оставьте заявку.'
    ),
    h1: L('Стартаплар учун: инкубация ва акселерация дастурлари', 'Стартапам: программы инкубации и акселерации'),
  },
  infratuzilma: {
    path: '/infratuzilma',
    crumb: L('Лабораториялар', 'Лаборатории'),
    title: brand('Лабораториялар ва коворкинг — 3D режа', 'Лаборатории и коворкинг — 3D-план'),
    description: L(
      'Гулистон ёшлар технопарки хоналари: коворкинг, конференц зал, FabLab, робототехника, IT ва AI лабораторияси, медиа студия ва инкубация офислари. 3D режа ва онлайн бронлаш.',
      'Пространства Гулистанского технопарка: коворкинг, конференц-зал, FabLab, робототехника, лаборатория IT и AI, медиастудия и офисы инкубации. 3D-план и онлайн-бронирование.'
    ),
    h1: L('Хоналар ва лабораториялар — технопарк инфратузилмаси', 'Пространства и лаборатории — инфраструктура технопарка'),
  },
  investorlar: {
    path: '/investorlar',
    crumb: L('Инвесторлар', 'Инвесторам'),
    title: brand('Инвесторлар бизнес клуби — стартапларга инвестиция', 'Бизнес-клуб инвесторов — инвестиции в стартапы'),
    description: L(
      'Гулистон технопарки инвесторлар клуби: Pitch Day, Demo Day ва ёпиқ учрашувлар. Саралаб олинган стартаплар, ҳаммолиялаш ва корпоратив пилотлар.',
      'Клуб инвесторов технопарка Гулистана: Pitch Day, Demo Day и закрытые встречи. Отобранные стартапы, софинансирование и корпоративные пилоты.'
    ),
    h1: L('Инвесторлар бизнес клуби', 'Бизнес-клуб инвесторов'),
  },
  haqida: {
    path: '/haqida',
    crumb: L('Биз ҳақимизда', 'О нас'),
    title: L('Гулистон ёшлар технопарки ҳақида — манзил ва алоқа', 'О Гулистанском молодёжном технопарке — адрес и контакты'),
    description: L(
      'Гулистон ёшлар технопарки миссияси, ҳудудий стартап экотизими, натижадорлик кўрсаткичлари, манзил, иш вақти ва алоқа маълумотлари. Гулистон шаҳри, Сирдарё вилояти.',
      'Миссия Гулистанского молодёжного технопарка, региональная стартап-экосистема, показатели, адрес, часы работы и контакты. Город Гулистан, Сырдарьинская область.'
    ),
    h1: L('Гулистон ёшлар технопарки ҳақида', 'О Гулистанском молодёжном технопарке'),
  },
  yonalishlar: {
    path: '/yonalishlar',
    crumb: CRUMB.dirs.name,
    title: brand('6 йўналиш — «Йўл харитаси 2026»', '6 направлений — «Дорожная карта 2026»'),
    description: L(
      'Гулистон ёшлар технопаркининг 6 йўналиши: Ёшлар куни, стартап танловлари, InnoX инкубатори, Innoweek кўргазмаси, илм-фан ва ишлаб чиқариш интеграцияси, тадбиркорлар ва резидентлик.',
      '6 направлений Гулистанского технопарка: День молодёжи, стартап-конкурсы, инкубатор InnoX, выставка Innoweek, интеграция науки и производства, предприниматели и резидентство.'
    ),
    h1: L('Гулистон ёшлар технопаркининг 6 йўналиши', '6 направлений Гулистанского молодёжного технопарка'),
  },
  innox: {
    path: '/innox',
    crumb: 'InnoX',
    title: brand('InnoX — бизнес-инкубатор ва акселератор', 'InnoX — бизнес-инкубатор и акселератор'),
    description: L(
      'InnoX — Гулистон ёшлар технопаркининг бепул бизнес-инкубатори: саралаш ҳар душанба, машғулотлар Ду · Чо · Жу. Ментор ва трекерлар, FabLab, Demo Day ва грантга тайёргарлик. Рўйхатдан ўтинг.',
      'InnoX — бесплатный бизнес-инкубатор Гулистанского технопарка: отбор каждый понедельник, занятия Пн · Ср · Пт. Менторы и трекеры, FabLab, Demo Day и подготовка к грантам.'
    ),
    h1: L('InnoX — бизнес-инкубатор ва акселератор', 'InnoX — бизнес-инкубатор и акселератор'),
  },
  notFound: {
    title: brand('Саҳифа топилмади', 'Страница не найдена'),
    noindex: true,
  },
};

/** Statik sahifalar uchun "non bo'laklari" (bosh sahifadan keyingi zanjir) */
for (const page of Object.values(SEO)) {
  if (page.crumb) page.crumbs = [{ name: page.crumb, path: page.path }];
}

const dirCrumb = (slug) => {
  const d = DIRECTIONS.find((x) => x.slug === slug);
  return { name: d.title, path: `/yonalishlar/${d.slug}` };
};

/** /yonalishlar/:slug */
export const directionSeo = (d) => ({
  path: `/yonalishlar/${d.slug}`,
  title: brand(d.title.uz, d.title.ru),
  description: d.lead,
  h1: d.title,
  crumbs: [CRUMB.dirs, { name: d.title, path: `/yonalishlar/${d.slug}` }],
});

/** /yonalishlar/tanlovlar/loyiha/:n — 2026 yil startap loyihasi */
export const startupProjectSeo = (p) => {
  const path = `/yonalishlar/tanlovlar/loyiha/${p.n}`;
  return {
    path,
    title: { lat: `${p.title.lat} — startap loyiha | Guliston texnoparki`, ru: `${p.title.ru} — стартап-проект | Технопарк Гулистан` },
    description: p.short || p.goal,
    h1: p.title,
    image: p.image,
    type: 'article',
    crumbs: [CRUMB.dirs, dirCrumb('tanlovlar'), { name: p.title, path }],
  };
};

/** /yonalishlar/ilm-fan/loyiha/:n — Innovatsion rivojlanish agentligi moliyalashtirgan loyiha */
export const innovationProjectSeo = (p) => {
  const path = `/yonalishlar/ilm-fan/loyiha/${p.n}`;
  const note = p.note?.uz ? ` ${p.note.uz}` : '';
  return {
    path,
    title: brand(`${p.title.uz} — инновацион лойиҳа`, `${p.title.uz} — инновационный проект`),
    description: L(
      `Инновацион лойиҳа: ${p.title.uz}. ${p.company}, ${p.period}.${note}`,
      `Инновационный проект Сырдарьинской области: ${p.title.uz}. ${p.company}, ${p.period}.${note}`
    ),
    h1: p.title,
    type: 'article',
    crumbs: [CRUMB.dirs, dirCrumb('ilm-fan'), { name: p.title, path }],
  };
};

/** /innox/loyiha/:n — 2026 yil InnoX 1-mavsum loyihasi */
export const innoxProjectSeo = (p) => {
  const path = `/innox/loyiha/${p.n}`;
  const who = p.author ? `${p.author}. ` : '';
  return {
    path,
    title: {
      lat: `${p.title.lat} — InnoX 1-mavsum | Guliston texnoparki`,
      cyr: p.title.cyr && `${p.title.cyr} — InnoX 1-мавсум | Гулистон технопарки`,
      ru: `${p.title.ru} — InnoX, 1-й сезон | Технопарк Гулистан`,
    },
    description: { lat: `InnoX 2026, 1-mavsum loyihasi. ${who}${p.goal.lat}`, ru: `Проект 1-го сезона InnoX 2026. ${who}${p.goal.lat}` },
    h1: p.title,
    type: 'article',
    crumbs: [{ name: 'InnoX', path: '/innox' }, { name: p.title, path }],
  };
};

/** /yonalishlar/tadbirkorlar/rezident/:stir — rezident korxona */
export const residentSeo = (r, { title, sector, region }) => {
  const path = `/yonalishlar/tadbirkorlar/rezident/${r.stir}`;
  const isResident = r.status === 'resident';
  return {
    path,
    title: isResident
      ? brand(`${title} — «Inno» технопарки резиденти`, `${title} — резидент технопарка «Inno»`)
      : brand(`${title} — тадбиркор профили`, `${title} — профиль предпринимателя`),
    description: L(
      `${title} — СТИР ${r.stir}. Тармоқ: ${sector?.uz || '—'}. Ҳудуд: ${region?.uz || 'Сирдарё вилояти'}. Гулистон ёшлар технопарки резидентлари реестри.`,
      `${title} — ИНН ${r.stir}. Отрасль: ${sector?.ru || '—'}. Регион: ${region?.ru || 'Сырдарьинская область'}. Реестр резидентов Гулистанского молодёжного технопарка.`
    ),
    h1: title,
    crumbs: [CRUMB.dirs, dirCrumb('tadbirkorlar'), { name: title, path }],
  };
};
