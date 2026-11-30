import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownAZ, Briefcase, Building2, CalendarCheck, Coins, LayoutGrid, Rocket, Rows3, Search, TrendingUp, Users, X } from 'lucide-react';
import { L, useLang } from '../../i18n/LangContext';
import { Badge, Button, Reveal, SectionHead, cx } from '../ui';
import { Icon } from '../../lib/icons';
import { ResCard, companyTitle, projectsOfRes, resHref, sectorOfRes, usePerson } from './resParts';
import { nf } from './innoParts';
import { RESIDENCY_STEPS, RESIDENTS, RES_SECTORS, RES_SOURCE, RES_STATUS } from '../../data/residents';

const SORTS = [
  { id: 'n', label: L('Рўйхат бўйича', 'По списку') },
  { id: 'az', label: L('Номи (А–Я)', 'По названию (А–Я)') },
  { id: 'projects', label: L('Аввал лойиҳаси борлар', 'Сначала с проектами') },
];

function Summary() {
  const { t } = useLang();
  const residents = RESIDENTS.filter((r) => r.status === 'resident');
  const withProj = residents.filter((r) => r.projects.length);
  const projects = withProj.flatMap(projectsOfRes);
  const facts = [
    { icon: Building2, v: residents.length, l: L('«Inno» технопарки резиденти', 'резидентов технопарка «Inno»') },
    { icon: Rocket, v: withProj.length, l: L('резидентнинг агентлик лойиҳаси бор', 'резидентов с проектом агентства') },
    { icon: Coins, v: nf(projects.reduce((a, p) => a + p.total, 0)), u: L('млн сўм', 'млн сум'), l: L('уларнинг инновацион лойиҳалари қиймати', 'стоимость их инновационных проектов') },
    { icon: Users, v: projects.reduce((a, p) => a + p.jobs, 0), l: L('иш ўрни шу лойиҳаларда', 'рабочих мест в этих проектах') },
  ];
  const bySector = RES_SECTORS.map((s) => ({ ...s, count: RESIDENTS.filter((r) => r.sector === s.id).length })).filter((s) => s.count);
  return (
    <div className="grid gap-4">
      <div className="glass grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4 [&>*]:min-w-0">
        {facts.map((f, i) => (
          <div key={i} className={cx('px-5 py-6 sm:px-7', i % 2 === 1 && 'border-l border-white/[0.07]', i >= 2 && 'border-t border-white/[0.07] lg:border-t-0', i === 2 && 'lg:border-l')}>
            <f.icon className="h-5 w-5 text-amberx-300" />
            <div className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl xl:text-[34px]">
              <span className="whitespace-nowrap">{f.v}</span>
              {f.u && <span className="ml-1.5 whitespace-nowrap text-xs text-slate-400 sm:text-base">{t(f.u)}</span>}
            </div>
            <div className="mt-1 text-sm text-slate-400">{t(f.l)}</div>
          </div>
        ))}
      </div>
      <div className="card p-6">
        <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('Фаолият соҳалари', 'Сферы деятельности'))}</div>
        <div className="mt-4 flex h-3 overflow-hidden rounded-full">
          {bySector.map((s) => (
            <span key={s.id} style={{ width: `${(s.count / RESIDENTS.length) * 100}%`, background: s.color }} title={t(s.label)} />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {bySector.map((s) => (
            <span key={s.id} className="flex items-center gap-2 text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
              {t(s.label)} <b className="text-white">{s.count}</b>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Steps() {
  const { t } = useLang();
  return (
    <div className="noise relative overflow-hidden rounded-[2rem] border border-amberx-400/25 bg-gradient-to-br from-amberx-400/[0.1] via-ink-900 to-ink-900 p-6 sm:p-10">
      <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <span className="eyebrow border-amberx-400/30 bg-amberx-400/10 text-amberx-300">{t(L('Резидент бўлиш', 'Как стать резидентом'))}</span>
          <h3 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">{t(L('Тадбиркор → резидент: 4 қадам', 'Предприниматель → резидент: 4 шага'))}</h3>
          <p className="mt-3 text-slate-400">
            {t(L('Ҳар чоршанба — технотур ёки тадбиркорлар учрашуви. Мақсад: 20+ тадбиркорни жалб қилиш ва 5+ янги резидент.', 'Каждую среду — технотур или встреча с предпринимателями. Цель: привлечь 20+ предпринимателей и 5+ новых резидентов.'))}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button to="/biznes#ariza" icon>
              {t(L('Технотурга ёзилиш', 'Записаться на технотур'))}
            </Button>
            <Button to="/haqida#aloqa" variant="ghost">
              {t(L('Резидентлик бўйича савол', 'Вопрос о резидентстве'))}
            </Button>
          </div>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2">
          {RESIDENCY_STEPS.map((s, i) => (
            <li key={i} className="rounded-2xl border border-white/[0.07] bg-ink-950/40 p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-amberx-400/15 text-amberx-300">
                  <Icon name={s.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="font-display text-2xl font-semibold text-white/[0.12]">0{i + 1}</span>
              </div>
              <div className="mt-3 font-semibold text-white">{t(s.title)}</div>
              <div className="mt-1 text-sm leading-relaxed text-slate-400">{t(s.text)}</div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Table({ list }) {
  const { t } = useLang();
  const person = usePerson();
  return (
    <div className="overflow-hidden rounded-3xl border border-white/[0.08]">
      <div className="no-scrollbar overflow-x-auto" data-lenis-prevent>
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-ink-900 text-[11px] uppercase tracking-[0.1em] text-slate-400">
            <tr>
              {[L('№', '№'), L('Корхона', 'Компания'), L('СТИР', 'ИНН'), L('Раҳбар', 'Руководитель'), L('Соҳа', 'Сфера'), L('Мақом', 'Статус'), L('Инновацион лойиҳа', 'Инновационный проект')].map((h, i) => (
                <th key={i} className="px-4 py-3.5">
                  {t(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {list.map((r) => {
              const s = sectorOfRes(r.sector);
              const pr = projectsOfRes(r);
              return (
                <tr key={r.stir} className="bg-ink-900/40 transition hover:bg-white/[0.04]">
                  <td className="px-4 py-3 text-slate-500">{r.n}</td>
                  <td className="px-4 py-3">
                    <Link to={resHref(r)} className="font-semibold text-white hover:text-cyanx-300">
                      {companyTitle(r)}
                    </Link>
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-300">{r.stir}</td>
                  <td className="px-4 py-3 text-slate-300">{person(r.director)}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-semibold" style={{ color: s.color }}>
                      {t(s.label)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={RES_STATUS[r.status].tone} dot>
                      {t(RES_STATUS[r.status].label)}
                    </Badge>
                  </td>
                  <td className="max-w-[260px] px-4 py-3 text-xs text-slate-300">
                    {pr.length ? (
                      <Link to={`/yonalishlar/ilm-fan/loyiha/${pr[0].n}`} className="line-clamp-2 hover:text-leaf-300">
                        № {pr[0].n} · {t(pr[0].title)}
                      </Link>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Residents() {
  const { t } = useLang();
  const person = usePerson();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [sector, setSector] = useState('all');
  const [onlyProj, setOnlyProj] = useState(false);
  const [sort, setSort] = useState('n');
  const [view, setView] = useState('grid');

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let l = RESIDENTS.filter(
      (r) => (status === 'all' || r.status === status) && (sector === 'all' || r.sector === sector) && (!onlyProj || r.projects.length > 0)
    );
    if (needle) l = l.filter((r) => [r.name, r.stir, r.director, person(r.director)].join(' ').toLowerCase().includes(needle));
    if (sort === 'az') l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'projects') l = [...l].sort((a, b) => b.projects.length - a.projects.length || a.n - b.n);
    return l;
  }, [q, status, sector, onlyProj, sort, person]);

  const filtered = q || status !== 'all' || sector !== 'all' || onlyProj;
  const featured = RESIDENTS.find((r) => r.profile);

  return (
    <section id="rezidentlar" className="section scroll-mt-24">
      <div className="container">
        <SectionHead
          eyebrow={L('«Inno» технопарки · Резидентлик', 'Технопарк «Inno» · Резидентство')}
          title={L('Технопарк резидентлари ва тадбиркорлар', 'Резиденты технопарка и предприниматели')}
          text={L(
            'Резидент корхоналар: СТИР, раҳбар, фаолият соҳаси ва Инновацион ривожланиш агентлиги лойиҳалари билан боғлиқлиги. Корхонани босинг — алоҳида профил саҳифаси очилади.',
            'Компании-резиденты: ИНН, руководитель, сфера деятельности и связь с проектами Агентства инновационного развития. Нажмите на компанию — откроется отдельная страница профиля.'
          )}
        />
        <Reveal delay={0.1}>
          <div className="mt-10">
            <Summary />
          </div>
        </Reveal>

        {/* Filtrlar */}
        <div id="rezident-list" className="mt-10 scroll-mt-24">
          <div className="glass-strong grid gap-3 rounded-3xl p-3 sm:p-4">
            <div className="grid gap-3 lg:grid-cols-[1fr_230px_auto]">
              <label className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(L('Корхона, СТИР ёки раҳбар…', 'Компания, ИНН или руководитель…'))} className="input h-12 pl-11" />
              </label>
              <label className="relative">
                <ArrowDownAZ className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="input h-12 pl-11" aria-label={t(L('Саралаш', 'Сортировка'))}>
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id} className="bg-ink-900">
                      {t(s.label)}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex rounded-2xl border border-white/10 p-1">
                {[
                  ['grid', LayoutGrid, L('Карточка', 'Карточки')],
                  ['table', Rows3, L('Жадвал', 'Таблица')],
                ].map(([id, Ico, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setView(id)}
                    aria-pressed={view === id}
                    className={cx('flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm transition', view === id ? 'bg-white text-ink-950' : 'text-slate-400 hover:text-white')}
                  >
                    <Ico className="h-4 w-4" />
                    <span className="hidden sm:inline">{t(label)}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
              {[['all', L('Барчаси', 'Все')], ...Object.entries(RES_STATUS).map(([id, s]) => [id, s.label])].map(([id, label]) => (
                <button key={id} type="button" className="chip shrink-0" data-active={status === id} onClick={() => setStatus(id)}>
                  {t(label)}
                  <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{id === 'all' ? RESIDENTS.length : RESIDENTS.filter((r) => r.status === id).length}</span>
                </button>
              ))}
              <span className="mx-1 w-px shrink-0 bg-white/10" />
              <button type="button" className="chip shrink-0" data-active={onlyProj} onClick={() => setOnlyProj((v) => !v)} aria-pressed={onlyProj}>
                <Rocket className="h-3.5 w-3.5 text-leaf-400" />
                {t(L('Инновацион лойиҳаси борлар', 'С инновационным проектом'))}
                <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{RESIDENTS.filter((r) => r.projects.length).length}</span>
              </button>
            </div>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
              <button type="button" className="chip shrink-0" data-active={sector === 'all'} onClick={() => setSector('all')}>
                {t(L('Барча соҳалар', 'Все сферы'))}
              </button>
              {RES_SECTORS.filter((s) => RESIDENTS.some((r) => r.sector === s.id)).map((s) => (
                <button key={s.id} type="button" className="chip shrink-0" data-active={sector === s.id} onClick={() => setSector(s.id)}>
                  <Icon name={s.icon} className="h-3.5 w-3.5" style={{ color: s.color }} />
                  {t(s.label)}
                  <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{RESIDENTS.filter((r) => r.sector === s.id).length}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm">
            <span className="text-slate-400">
              {t(L('Топилди', 'Найдено'))}: <b className="text-white">{list.length}</b>
            </span>
            <span className="text-slate-400">
              {t(L('Лойиҳаси борлар', 'С проектами'))}: <b className="text-leaf-300">{list.filter((r) => r.projects.length).length}</b>
            </span>
            {filtered && (
              <button
                type="button"
                onClick={() => {
                  setQ('');
                  setStatus('all');
                  setSector('all');
                  setOnlyProj(false);
                }}
                className="chip ml-auto py-1.5 text-xs"
              >
                <X className="h-3.5 w-3.5" />
                {t(L('Филтрларни тозалаш', 'Сбросить фильтры'))}
              </button>
            )}
          </div>

          <div className="mt-5">
            {list.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">{t(L('Ҳеч нарса топилмади', 'Ничего не найдено'))}</div>
            ) : view === 'grid' ? (
              <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {list.map((r) => (
                    <motion.div key={r.stir} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
                      <ResCard r={r} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <Table list={list} />
            )}
          </div>
        </div>

        {/* Batafsil profil namunasi */}
        {featured && (
          <Reveal>
            <Link
              to={resHref(featured)}
              className="group mt-10 grid gap-6 rounded-[2rem] border border-azure-400/25 bg-gradient-to-br from-azure-700/25 via-ink-900 to-ink-900 p-6 transition hover:border-azure-400/50 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center"
            >
              <div>
                <span className="eyebrow">
                  <Briefcase className="h-3.5 w-3.5" />
                  {t(RES_STATUS.partner.label)}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">{companyTitle(featured)}</h3>
                <p className="mt-2 text-slate-400">
                  {t(featured.profile.oked.label)} · {person(featured.director)}
                </p>
                <div className="mt-5 flex flex-wrap gap-2 text-sm">
                  <span className="glass flex items-center gap-2 rounded-full px-3.5 py-1.5 text-white">
                    <CalendarCheck className="h-4 w-4 text-azure-300" />
                    {t(L('Рўйхатдан ўтган:', 'Зарегистрирована:'))} {featured.profile.registered}
                  </span>
                  <span className="glass flex items-center gap-2 rounded-full px-3.5 py-1.5 text-white">
                    <Users className="h-4 w-4 text-azure-300" />
                    {featured.profile.employeesNow} {t(L('ходим', 'сотрудников'))}
                  </span>
                  <span className="glass flex items-center gap-2 rounded-full px-3.5 py-1.5 text-white">
                    <TrendingUp className="h-4 w-4 text-azure-300" />
                    {t(L('Рейтинг', 'Рейтинг'))} {featured.profile.rating.grade} · {featured.profile.rating.score}
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition group-hover:bg-cyanx-300 lg:self-center">
                {t(L('Тўлиқ профил', 'Полный профиль'))} →
              </span>
            </Link>
          </Reveal>
        )}

        <div className="mt-10">
          <Reveal>
            <Steps />
          </Reveal>
        </div>
        <p className="mt-6 text-xs text-slate-500">
          {t(L('Манба:', 'Источник:'))} {t(RES_SOURCE.list)}; {t(RES_SOURCE.profile)}. {t(L('Алоқа маълумотлари технопарк орқали берилади.', 'Контакты предоставляются через технопарк.'))}
        </p>
      </div>
    </section>
  );
}
