import { L } from '../i18n/LangContext';

/**
 * 6-yo'nalish: «Tadbirkorlarni jalb qilish va rezidentlik».
 * Manbalar:
 *  - «Rezident Inno.xlsx» — «Inno» texnoparki rezidentlari (STIR, nomi, rahbari, manzili)
 *  - ihamkor.uz ma'lumotnomasi — «BIG ONE EXPORT» MChJ umumiy ma'lumot (06.11.2026)
 * Telefon raqamlari ataylab saytga chiqarilmagan — aloqa texnopark orqali.
 * `projects` — 5-yo'nalishdagi (Innovatsion rivojlanish agentligi) loyiha raqamlari.
 */
export const RES_SECTORS = [
  { id: 'industry', icon: 'Factory', color: '#7D9BFF', label: L('Саноат ва металл', 'Промышленность и металл') },
  { id: 'chem', icon: 'FlaskConical', color: '#3FE0F5', label: L('Кимё маҳсулотлари', 'Химическая продукция') },
  { id: 'it', icon: 'Monitor', color: '#a78bfa', label: L('IT ва таълим', 'IT и образование') },
  { id: 'food', icon: 'ShoppingCart', color: '#ff9f43', label: L('Озиқ-овқат ва сут', 'Продукты и молоко') },
  { id: 'livestock', icon: 'Sprout', color: '#FFC24D', label: L('Чорва озуқаси', 'Корма для скота') },
  { id: 'logistics', icon: 'Truck', color: '#4FE08A', label: L('Логистика ва пахта', 'Логистика и хлопок') },
  { id: 'trade', icon: 'Briefcase', color: '#f472b6', label: L('Савдо', 'Торговля') },
  { id: 'other', icon: 'Layers', color: '#94a3b8', label: L('Кўрсатилмаган', 'Не указано') },
];

export const RES_STATUS = {
  resident: { label: L('«Inno» резиденти', 'Резидент «Inno»'), tone: 'leaf' },
  partner: { label: L('Тадбиркор профили', 'Профиль предпринимателя'), tone: 'azure' },
};

export const RES_SOURCE = {
  list: L('«Inno» технопарки резидентлари рўйхати', 'Список резидентов технопарка «Inno»'),
  profile: L('ihamkor.uz платформаси маълумотномаси, 06.11.2026', 'Справка платформы ihamkor.uz, 06.11.2026'),
};

/** «NOMI» MChJ */
export const companyTitle = (r) => `«${r.name}» ${r.form}`;

export const RESIDENTS = [
  { n: 1, stir: '307210951', name: 'METALL CENTER AZIZBEK', form: 'MChJ', director: 'QODIRQULOV FARRUX EGAMBERDI O‘G‘LI', region: 'sirdaryo', sector: 'industry', status: 'resident', projects: [] },
  { n: 2, stir: '306667462', name: 'BIG BRIDGE', form: 'MChJ', director: 'XIAO KEXIN', region: 'sirdaryo', sector: 'other', status: 'resident', projects: [] },
  { n: 3, stir: '204581014', name: 'XOVOS SUT SAVDO', form: 'MChJ', director: 'MUMINOV NAIMDJON RAIMOVICH', region: 'sirdaryo', sector: 'food', status: 'resident', projects: [] },
  { n: 4, stir: '306491501', name: 'OKEAN TO‘LQINLARI JILOSI', form: 'MChJ', director: 'MUMINOV NAIMDJON RAIMOVICH', region: 'sirdaryo', sector: 'other', status: 'resident', projects: [] },
  { n: 5, stir: '308792426', name: 'BEST STROY SENTR 88', form: 'MChJ', director: 'Мамажонова Донохон Махмудовна', region: 'sirdaryo', sector: 'industry', status: 'resident', projects: [5] },
  { n: 6, stir: '310606118', name: 'N-SH-R', form: 'MChJ', director: 'Қўчқоров Шодиёр Бахтиёрович', region: 'sirdaryo', sector: 'industry', status: 'resident', projects: [4] },
  { n: 7, stir: '311291456', name: 'Sirdaryo online education', form: 'MChJ', director: 'Холмуратов Шахриддин Бахриддинович', region: 'sirdaryo', sector: 'it', status: 'resident', projects: [23] },
  { n: 8, stir: '308989020', name: 'SYNTHES', form: 'MChJ', director: 'Сулейманов Ринат Аллямович', region: 'sirdaryo', sector: 'chem', status: 'resident', projects: [12] },
  { n: 9, stir: '309311057', name: 'Sirdaryo Mirzacho‘l xazina barakasi', form: 'MChJ', director: 'Астанов Рамидулла Хайруллаевич', region: 'sirdaryo', sector: 'livestock', status: 'resident', projects: [16] },
  { n: 10, stir: '204732465', name: 'SIRDARYO MINTAQAVIY PAXTA TERMINALI', form: 'MChJ', director: 'KUBAYEV SAYDAXMAT SAYDKOSIMOVICH', region: 'sirdaryo', sector: 'logistics', status: 'resident', projects: [] },
  {
    n: 11,
    stir: '301298103',
    name: 'BIG ONE EXPORT',
    form: 'MChJ',
    director: 'NIYAZOV OYBEK ANARMETOVICH',
    region: 'guliston-sh',
    sector: 'trade',
    status: 'partner',
    projects: [],
    profile: {
      date: '06.11.2026',
      active: true,
      fullName: '"BIG ONE EXPORT" MAS‘ULIYATI CHEKLANGAN JAMIYAT',
      oked: { code: '47190', label: { lat: 'Ixtisoslashmagan do‘konlarda boshqa tovarlar chakana savdosi' } },
      branch: { code: '47.1', label: { uz: 'Ихтисослашмаган дўконларда чакана савдо' } },
      address: { uz: 'Сирдарё вилояти, Гулистон шаҳри, Боғишамол МФЙ, Қурувчилар кўчаси, 174-уй' },
      soato: { lat: '1724401 — Sirdaryo viloyati, Guliston' },
      registered: '21.08.2009',
      reregistered: '18.08.2026',
      regNo: '0000783',
      capital: 3551731000,
      legalForm: { lat: 'Mas‘uliyati cheklangan jamiyat (152)' },
      category: { lat: 'Kichik korxona' },
      ownership: { lat: 'Xususiy tashkilot · KFS 100' },
      taxRegime: { lat: 'QQS (qo‘shilgan qiymat solig‘i)' },
      vatCertActive: true,
      employeesAvg: 20,
      employeesNow: 32,
      founders: [{ name: 'NIYAZOV OYBEK ANARMETOVICH', type: { lat: 'Jismoniy shaxs' }, share: 100 }],
      rating: { grade: 'BB', score: 70, label: { lat: 'O‘rtacha' } },
      ranks: [
        { v: 36619, l: L('Ўзбекистонда даромад бўйича ўрин', 'место в Узбекистане по доходу') },
        { v: 733, l: L('Сирдарё вилоятида тушум бўйича ўрин', 'место в Сырдарьинской области по выручке') },
        { v: 663, l: L('Соҳа бўйича даромад ўрни', 'место по доходу в отрасли') },
      ],
      suspicious: false,
      itPark: false,
    },
  },
];

/** Rezidentlik bosqichlari (Yo'l xaritasi, 6-yo'nalish mexanizmi asosida) */
export const RESIDENCY_STEPS = [
  { icon: 'Building2', title: L('Технотур', 'Технотур'), text: L('Гулистон ёшлар технопарки имкониятлари билан жойида танишинг.', 'Познакомьтесь с возможностями технопарка на месте.') },
  { icon: 'FileText', title: L('Рўйхатга олиш', 'Включение в список'), text: L('Резидентликка қизиққан тадбиркорлар рўйхатига киритиласиз.', 'Вас включают в список предпринимателей, желающих стать резидентами.') },
  { icon: 'BadgeCheck', title: L('Ҳужжатлар', 'Документы'), text: L('«Inno» технопарки резидентлиги ҳужжатларини расмийлаштиришда кўмак.', 'Помощь в оформлении документов резидентства технопарка «Inno».') },
  { icon: 'PiggyBank', title: L('Ҳаммолиялаш ва инвестиция', 'Софинансирование и инвестиции'), text: L('Ҳаммолиялаш учрашувлари ва стартап-инвестиция тақдимотлари.', 'Встречи по софинансированию и презентации стартап-инвестиций.') },
];
