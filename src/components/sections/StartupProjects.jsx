import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownWideNarrow, Search, X } from 'lucide-react';
import { L, useLang } from '../../i18n/LangContext';
import { Reveal, SectionHead, cx } from '../ui';
import { ProjectCard, fmt, MLN, projectHref } from './projectParts';
import { CONTEST_INFO, PROJECTS_2026, PROJECT_CATS } from '../../data/projects2026';
import { ALL_STARTUPS, STARTUP_SOURCES, startupsTotal } from '../../data/startups2026';

/* ───────── Umumiy statistika ───────── */
function Summary({ items }) {
  const { t, lang } = useLang();
  const contest = items.filter((p) => p.stageAmounts); // smeta bosqichlari — tanlov pasportlari bo'yicha
  const total = startupsTotal(contest);
  const allTotal = startupsTotal(items);
  const innoxCount = items.filter((p) => p.source === 'innox').length;
  const submitted = items.filter((p) => p.contest).length;
  const fundings = contest.map((p) => p.funding);
  const stages = [0, 1, 2].map((i) => contest.reduce((a, p) => a + (p.stageAmounts[i] || 0), 0));
  const byCat = PROJECT_CATS.map((c) => {
    const list = items.filter((p) => p.cat === c.id);
    return { ...c, count: list.length, sum: startupsTotal(list) };
  }).filter((c) => c.count > 0);
  const facts = [
    { v: items.length, l: L('стартап лойиҳа', 'стартап-проектов') },
    { v: submitted, l: L('«Bo‘lajak olim» танловига топширилди', 'подано на конкурс «Bo‘lajak olim»') },
    innoxCount
      ? { v: innoxCount, l: L('InnoX 2026 · 1-мавсум лойиҳаси', 'проектов InnoX 2026 · 1-й сезон') }
      : { v: fmt(allTotal / (items.length || 1), lang), u: MLN, l: L('ўртача бир лойиҳага', 'в среднем на проект') },
    { v: fmt(allTotal, lang), u: MLN, l: L('жами сўралган маблағ', 'общая запрашиваемая сумма') },
  ];
  return (
    <div className="grid gap-4">
      <div className="glass grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4">
        {facts.map((f, i) => (
          <div key={i} className={cx('px-5 py-6 sm:px-7', i % 2 === 1 && 'border-l border-white/[0.07]', i >= 2 && 'border-t border-white/[0.07] lg:border-t-0', i === 2 && 'lg:border-l')}>
            <div className="font-display text-2xl font-semibold text-white sm:text-4xl">
              {f.v}
              {f.u && <span className="ml-1.5 whitespace-nowrap text-xs text-slate-400 sm:text-base">{t(f.u)}</span>}
            </div>
            <div className="mt-1 text-sm text-slate-400">{t(f.l)}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="card p-6">
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('Соҳалар бўйича тақсимот', 'Распределение по отраслям'))}</div>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full">
            {byCat.map((c) => (
              <span key={c.id} style={{ width: `${(c.count / items.length) * 100}%`, background: c.color }} title={t(c.label)} />
            ))}
          </div>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {byCat.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2 text-slate-300">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: c.color }} />
                  <span className="truncate">{t(c.label)}</span>
                </span>
                <span className="shrink-0 text-slate-400">
                  <b className="text-white">{c.count}</b> · {fmt(c.sum, lang)} {t(L('млн', 'млн'))}
                </span>
              </li>
            ))}
          </ul>
        </div>
        {contest.length > 0 && (
        <div className="card p-6">
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('«Bo‘lajak olim» лойиҳалари: смета босқичлари', '«Bo‘lajak olim»: этапы сметы'))}</div>
          <ul className="mt-4 grid gap-3">
            {stages.map((s, i) => (
              <li key={i}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-slate-300">{t(CONTEST_INFO.stages[i])}</span>
                  <span className="shrink-0 font-display font-semibold text-white">{fmt(s, lang)}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(s / total) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="h-full rounded-full bg-brand-grad"
                  />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-slate-400">
            <span>
              {t(L('Энг кичик / энг катта', 'Мин. / макс.'))}: <b className="text-white">{Math.min(...fundings)}</b> / <b className="text-white">{Math.max(...fundings)}</b> {t(MLN)}
            </span>
            <span>{t(L('Бажариш: 2027 йил', 'Реализация: 2027 год'))}</span>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}

/* ───────── Topshirilganlar ro'yxati ───────── */
function SubmissionTable({ items }) {
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const rows = items;
  // Barcha qatorlarda tanlov — «Bo‘lajak olim»; sana va raqam faqat ariza ma'lumoti bor loyihalarda
  const contestName = (p) => `«${p.contest?.name || CONTEST_INFO.name}»`;
  return (
    <div className="overflow-hidden rounded-3xl border border-white/[0.08]">
      <div className="no-scrollbar overflow-x-auto" data-lenis-prevent>
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-ink-900 text-[11px] uppercase tracking-[0.12em] text-slate-400">
            <tr>
              <th className="px-4 py-3.5">{t(L('Т/р', '№'))}</th>
              <th className="px-4 py-3.5">{t(L('Ф.И.Ш', 'Ф.И.О.'))}</th>
              <th className="px-4 py-3.5">{t(L('Лойиҳа', 'Проект'))}</th>
              <th className="px-4 py-3.5">{t(L('Танлов', 'Конкурс'))}</th>
              <th className="px-4 py-3.5">{t(L('Топширилган сана', 'Дата подачи'))}</th>
              <th className="px-4 py-3.5">{t(L('Лойиҳа рақами', 'Номер проекта'))}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {rows.map((p) => (
              <tr key={p.key} className="cursor-pointer bg-ink-900/40 transition hover:bg-white/[0.04]" onClick={() => navigate(p.href)}>
                <td className="px-4 py-3 text-slate-500">{p.n}</td>
                <td className="px-4 py-3 font-medium text-white">{p.leader ? (lang === 'cyr' ? t({ lat: p.leader }) : p.leader) : <span className="font-normal text-slate-400">{p.org ? t(p.org) : '—'}</span>}</td>
                <td className="max-w-[320px] px-4 py-3 text-slate-300">
                  <span className="line-clamp-2">{t(p.title)}</span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-300">{contestName(p)}</td>
                <td className="px-4 py-3 text-slate-300">{p.contest?.date || '—'}</td>
                <td className="px-4 py-3 font-mono text-cyanx-300">{p.contest?.app || <span className="font-sans text-slate-600">—</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ───────── Asosiy bo'lim ───────── */
/**
 * 2026 yil startap loyihalari ro'yxati (kartochkalar + topshirilganlar jadvali).
 *   02 (Tanlovlar) — barcha 46 ta loyiha;  03 (InnoX) — «Bo‘lajak olim»ga topshirilgan 19 ta (InnoX 1-mavsum).
 * `items` — ko'rsatiladigan loyihalar; `id`, `eyebrow`, `title`, `text` — bo'lim sarlavhasi.
 * `tableOnly` — faqat sarlavha va ro'yxat jadvali (03-sahifa uchun: kartochkalar, filtr va statistikasiz).
 */
export default function StartupProjects({ items = ALL_STARTUPS, id = 'loyihalar', eyebrow, title, text, tableOnly = false }) {
  const { t, lang } = useLang();
  const [params] = useSearchParams();
  const [source, setSource] = useState('all');
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('n');
  const legacy = PROJECTS_2026.find((p) => p.id === params.get('loyiha'));
  const sources = Object.entries(STARTUP_SOURCES).filter(([sid]) => items.some((p) => p.source === sid));
  const bySource = useMemo(() => items.filter((p) => source === 'all' || p.source === source), [items, source]);
  const cats = PROJECT_CATS.filter((c) => bySource.some((p) => p.cat === c.id));
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let l = bySource.filter((p) => cat === 'all' || p.cat === cat);
    if (needle) l = l.filter((p) => [t(p.title), p.title.lat, p.leader || '', ...(p.team || []), p.org ? t(p.org) : '', p.contest?.app || ''].join(' ').toLowerCase().includes(needle));
    if (sort === 'funding') l = [...l].sort((a, b) => (b.funding || 0) - (a.funding || 0));
    return l;
  }, [bySource, cat, q, sort, t]);
  const pickSource = (s) => {
    setSource(s);
    setCat('all');
  };

  if (legacy) return <Navigate to={projectHref(legacy)} replace />;

  if (tableOnly) {
    return (
      <section id={id} className="section scroll-mt-24">
        <div className="container">
          <SectionHead eyebrow={eyebrow} title={title} text={text} />
          <Reveal delay={0.1}>
            <div className="mt-10">
              <SubmissionTable items={items} />
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="section scroll-mt-24">
      <div className="container">
        <SectionHead
          eyebrow={eyebrow || L('2026 йил · «Bo‘lajak olim» танлови ва InnoX 1-мавсум', '2026 · конкурс «Bo‘lajak olim» и 1-й сезон InnoX')}
          title={title || L(`2026 йил: ${items.length} та стартап лойиҳа`, `2026 год: ${items.length} стартап-проектов`)}
          text={text || L(
            `«Bo‘lajak olim» танловига тайёрланган ${PROJECTS_2026.length} та лойиҳа ва InnoX 2026 · 1-мавсум иштирокчиларининг ${ALL_STARTUPS.length - PROJECTS_2026.length} та лойиҳаси: мақсад, кутилаётган натижалар, маблағ. Карточкани босинг — лойиҳа саҳифаси очилади.`,
            `${PROJECTS_2026.length} проектов к конкурсу «Bo‘lajak olim» и ${ALL_STARTUPS.length - PROJECTS_2026.length} проектов участников 1-го сезона InnoX 2026: цель, ожидаемые результаты, сумма. Нажмите на карточку — откроется страница проекта.`
          )}
        />
        <Reveal delay={0.1}>
          <div className="mt-10">
            <Summary items={items} />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-strong mt-8 grid gap-3 rounded-3xl p-3 sm:p-4 lg:grid-cols-[1fr_auto]">
            <label className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t(L('Лойиҳа, муаллиф ёки ариза рақами…', 'Проект, автор или номер заявки…'))}
                className="input h-12 pl-11"
              />
              {q && (
                <button type="button" onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-white" aria-label="Clear">
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
            <button type="button" onClick={() => setSort((s) => (s === 'n' ? 'funding' : 'n'))} className="chip h-12 justify-center">
              <ArrowDownWideNarrow className="h-4 w-4" />
              {sort === 'n' ? t(L('Тартиб рақами бўйича', 'По номеру')) : t(L('Маблағ бўйича', 'По сумме'))}
            </button>
            {sources.length > 1 && (
              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 lg:col-span-2">
                <button type="button" className="chip shrink-0" data-active={source === 'all'} onClick={() => pickSource('all')}>
                  {t(L('Барча лойиҳалар', 'Все проекты'))}
                  <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{items.length}</span>
                </button>
                {sources.map(([sid, s]) => (
                  <button key={sid} type="button" className="chip shrink-0" data-active={source === sid} onClick={() => pickSource(sid)}>
                    <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                    {t(s.label)}
                    <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{items.filter((p) => p.source === sid).length}</span>
                  </button>
                ))}
              </div>
            )}
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 lg:col-span-2">
              <button type="button" className="chip shrink-0" data-active={cat === 'all'} onClick={() => setCat('all')}>
                {t(L('Барча йўналишлар', 'Все направления'))}
                <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{bySource.length}</span>
              </button>
              {cats.map((c) => (
                <button key={c.id} type="button" className="chip shrink-0" data-active={cat === c.id} onClick={() => setCat(c.id)}>
                  <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                  {t(c.label)}
                  <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{bySource.filter((p) => p.cat === c.id).length}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-4 text-sm text-slate-400">
          {t(L('Топилди', 'Найдено'))}: <b className="text-white">{list.length}</b> · {fmt(startupsTotal(list), lang)} {t(MLN)}
        </div>
        <motion.div layout className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div key={p.key} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
                <ProjectCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && (
          <div className="mt-4 rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">{t(L('Ҳеч нарса топилмади', 'Ничего не найдено'))}</div>
        )}

        <div id="topshirilganlar" className="mt-16 scroll-mt-24">
          <SectionHead
            eyebrow={L('«Guliston» ёшлар технопарки', 'Молодёжный технопарк «Guliston»')}
            title={L('Танловга топширилганлар рўйхати', 'Список поданных на конкурс')}
            text={
              items.some((p) => p.source === 'innox')
                ? L(
                    `«Bo‘lajak olim» танлови: рўйхатда ${items.length} та лойиҳа. Қаторни босинг — лойиҳа паспорти очилади.`,
                    `Конкурс «Bo‘lajak olim»: в списке ${items.length} проектов. Нажмите на строку — откроется паспорт проекта.`
                  )
                : L(
                    `«Bo‘lajak olim» танловига ${items.filter((p) => p.contest).length} та лойиҳа топширилди. Қаторни босинг — лойиҳа паспорти очилади.`,
                    `На конкурс «Bo‘lajak olim» подано ${items.filter((p) => p.contest).length} проектов. Нажмите на строку — откроется паспорт проекта.`
                  )
            }
          />
          <Reveal delay={0.1}>
            <div className="mt-8">
              <SubmissionTable items={items} />
            </div>
          </Reveal>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            {t(CONTEST_INFO.regulation)}. {t(L(`Танлов ғолибларини ${CONTEST_INFO.agency.uz} аниқлайди.`, `Победителей конкурса определяет ${CONTEST_INFO.agency.ru}.`))}
          </p>
        </div>
      </div>

    </section>
  );
}
