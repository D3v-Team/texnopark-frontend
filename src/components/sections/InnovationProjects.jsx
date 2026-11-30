import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownWideNarrow, Building2, CalendarDays, CheckCircle2, Coins, Globe, LayoutGrid, Loader, MapPin, Package, Rows3, Search, Sparkles, TrendingUp, Users, X,
} from 'lucide-react';
import { L, useLang } from '../../i18n/LangContext';
import { Badge, Reveal, SectionHead, cx } from '../ui';
import { Icon } from '../../lib/icons';
import { InnoCard, MLN, districtOfInno, innoHref, nf } from './innoParts';
import {
  INNO_DISTRICTS, INNO_DISTRICT_SUMMARY, INNO_PROJECTS, INNO_SECTORS, INNO_SOURCE, INNO_STATUS, INNO_TOTALS, INNO_TYPES, MUNIS_PROJECTS,
} from '../../data/innovationProjects';

const sum = (list, k) => list.reduce((a, p) => a + (p[k] || 0), 0);

const SORTS = [
  { id: 'n', label: L('Тартиб рақами', 'По номеру') },
  { id: 'total', label: L('Умумий қиймат', 'Общая стоимость') },
  { id: 'agency', label: L('Агентлик маблағи', 'Средства агентства') },
  { id: 'sales', label: L('Сотув ҳажми', 'Объём продаж') },
  { id: 'jobs', label: L('Иш ўринлари', 'Рабочие места') },
  { id: 'start', label: L('Энг янгилари', 'Сначала новые') },
];

const METRICS = [
  { id: 'count', label: L('Лойиҳалар', 'Проекты'), unit: L('та', 'шт.') },
  { id: 'total', label: L('Умумий қиймат', 'Стоимость'), unit: L('млн', 'млн') },
  { id: 'agency', label: L('Агентлик', 'Агентство'), unit: L('млн', 'млн') },
  { id: 'jobs', label: L('Иш ўринлари', 'Раб. места'), unit: L('та', 'шт.') },
  { id: 'sales', label: L('Сотув', 'Продажи'), unit: L('млн', 'млн') },
  { id: 'products', label: L('Маҳсулот турлари', 'Виды продукции'), unit: L('та', 'шт.') },
];

/* ───────── Yuqori ko'rsatkichlar ───────── */
function Kpis() {
  const { t } = useLang();
  const T = INNO_TOTALS;
  const agencyShare = Math.round((T.agency / T.total) * 100);
  const big = [
    { icon: Sparkles, v: T.projects, l: L('инновацион лойиҳа', 'инновационных проектов') },
    { icon: Coins, v: nf(T.total), u: MLN, l: L('лойиҳаларнинг умумий қиймати', 'общая стоимость проектов') },
    { icon: TrendingUp, v: nf(T.sales), u: MLN, l: L('сотилган маҳсулот ҳажми', 'объём проданной продукции') },
    { icon: Users, v: T.jobs, l: L('иш ўрни яратилди', 'рабочих мест создано') },
  ];
  return (
    <div className="grid gap-4">
      <div className="glass grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4 [&>*]:min-w-0">
        {big.map((f, i) => (
          <div key={i} className={cx('px-5 py-6 sm:px-7', i % 2 === 1 && 'border-l border-white/[0.07]', i >= 2 && 'border-t border-white/[0.07] lg:border-t-0', i === 2 && 'lg:border-l')}>
            <f.icon className="h-5 w-5 text-leaf-300" />
            <div className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl xl:text-[34px]">
              <span className="whitespace-nowrap">{f.v}</span>
              {f.u && <span className="ml-1.5 whitespace-nowrap text-xs text-slate-400 sm:text-base">{t(f.u)}</span>}
            </div>
            <div className="mt-1 text-sm text-slate-400">{t(f.l)}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('Молиялаштириш тузилмаси', 'Структура финансирования'))}</div>
            <div className="text-xs text-slate-500">{t(INNO_SOURCE.agency)}</div>
          </div>
          <div className="mt-5 flex h-4 overflow-hidden rounded-full">
            <motion.span initial={{ width: 0 }} whileInView={{ width: `${agencyShare}%` }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="bg-[#34d399]" />
            <span className="flex-1 bg-azure-500/80" />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-[#34d399]" />
              <div>
                <div className="font-display text-2xl font-semibold text-white">
                  {nf(T.agency)} <span className="text-xs text-slate-400">{t(MLN)}</span>
                </div>
                <div className="text-sm text-slate-400">
                  {t(L('Агентлик маблағи', 'Средства агентства'))} · {agencyShare}%
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-azure-500" />
              <div>
                <div className="font-display text-2xl font-semibold text-white">
                  {nf(T.own)} <span className="text-xs text-slate-400">{t(MLN)}</span>
                </div>
                <div className="text-sm text-slate-400">
                  {t(L('Ўз маблағи (корхоналар)', 'Собственные средства компаний'))} · {100 - agencyShare}%
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-2 border-t border-white/[0.07] pt-5 sm:grid-cols-3">
            {Object.entries(INNO_TYPES).map(([id, ty]) => {
              const list = INNO_PROJECTS.filter((p) => p.type === id);
              return (
                <div key={id} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: ty.color }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: ty.color }} />
                    {t(ty.label)}
                  </div>
                  <div className="mt-2 font-display text-2xl font-semibold text-white">{list.length}</div>
                  <div className="text-xs text-slate-400">
                    {nf(sum(list, 'total'))} {t(L('млн', 'млн'))} · {sum(list, 'jobs')} {t(L('иш ўрни', 'раб. мест'))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="card flex flex-col p-6">
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('Бажарилиш ҳолати', 'Статус выполнения'))}</div>
          <StatusDonut />
          <div className="mt-auto grid grid-cols-2 gap-2 pt-4" style={{ marginTop: 'auto' }}>
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3">
              <Package className="h-4 w-4 text-amberx-300" />
              <div className="mt-1 font-display text-xl font-semibold text-white">{T.products}</div>
              <div className="text-[11px] text-slate-400">{t(L('инновацион маҳсулот тури', 'видов инновационной продукции'))}</div>
            </div>
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3">
              <MapPin className="h-4 w-4 text-cyanx-300" />
              <div className="mt-1 font-display text-xl font-semibold text-white">{INNO_DISTRICTS.length}</div>
              <div className="text-[11px] text-slate-400">{t(L('туман ва шаҳар', 'районов и городов'))}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusDonut() {
  const { t } = useLang();
  const done = INNO_PROJECTS.filter((p) => p.status === 'done').length;
  const prog = INNO_PROJECTS.length - done;
  const C = 2 * Math.PI * 42;
  const doneLen = (done / INNO_PROJECTS.length) * C;
  return (
    <div className="mt-4 flex items-center gap-5">
      <svg viewBox="0 0 100 100" className="h-32 w-32 shrink-0 -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#FFC24D" strokeWidth="12" />
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="#4FE08A"
          strokeWidth="12"
          strokeDasharray={`${doneLen} ${C}`}
          initial={{ strokeDasharray: `0 ${C}` }}
          whileInView={{ strokeDasharray: `${doneLen} ${C}` }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />
      </svg>
      <div className="grid gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <CheckCircle2 className="h-4 w-4 text-leaf-400" />
            {t(INNO_STATUS.done.label)}
          </div>
          <div className="font-display text-2xl font-semibold text-white">{done}</div>
        </div>
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Loader className="h-4 w-4 text-amberx-400" />
            {t(INNO_STATUS.progress.label)}
          </div>
          <div className="font-display text-2xl font-semibold text-white">{prog}</div>
        </div>
      </div>
    </div>
  );
}

/* ───────── Hududlar kesimida ───────── */
function Districts({ active, onPick }) {
  const { t } = useLang();
  const [metric, setMetric] = useState('count');
  const data = INNO_DISTRICTS.map((d) => {
    const list = INNO_PROJECTS.filter((p) => p.district === d.id);
    return {
      ...d,
      count: list.length,
      total: sum(list, 'total'),
      agency: sum(list, 'agency'),
      jobs: sum(list, 'jobs'),
      sales: sum(list, 'sales'),
      products: INNO_DISTRICT_SUMMARY[d.id]?.products || 0,
    };
  });
  const max = Math.max(...data.map((d) => d[metric]));
  const m = METRICS.find((x) => x.id === metric);
  return (
    <div className="card p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('Туман ва шаҳарлар кесимида', 'В разрезе районов и городов'))}</div>
          <div className="mt-1 text-sm text-slate-500">{t(L('Ҳудудни босинг — лойиҳалар филтрланади', 'Нажмите на район — проекты отфильтруются'))}</div>
        </div>
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1" role="tablist">
          {METRICS.map((x) => (
            <button key={x.id} type="button" role="tab" aria-selected={metric === x.id} className="chip shrink-0 py-1.5 text-xs" data-active={metric === x.id} onClick={() => setMetric(x.id)}>
              {t(x.label)}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-6 grid gap-2.5">
        {[...data]
          .sort((a, b) => b[metric] - a[metric])
          .map((d) => {
            const on = active === d.id;
            return (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={() => onPick(on ? 'all' : d.id)}
                  className={cx('group grid w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 rounded-xl px-2 py-1.5 text-left transition sm:grid-cols-[180px_1fr_auto]', on ? 'bg-white/[0.07]' : 'hover:bg-white/[0.04]')}
                  aria-pressed={on}
                >
                  <span className={cx('col-span-2 truncate text-sm sm:col-span-1', on ? 'font-semibold text-white' : 'text-slate-300')}>{t(d.label)}</span>
                  <span className="relative h-7 overflow-hidden rounded-lg bg-white/[0.04]">
                    <motion.span
                      key={metric}
                      initial={{ width: 0 }}
                      animate={{ width: `${max ? (d[metric] / max) * 100 : 0}%` }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-y-0 left-0 rounded-lg"
                      style={{ background: on ? 'linear-gradient(90deg,#4FE08A,#3FE0F5)' : 'linear-gradient(90deg,#34d39966,#3FE0F533)' }}
                    />
                    <span className="relative flex h-full items-center px-2.5 text-[11px] text-slate-200">
                      {d.count} {t(L('лойиҳа', 'проект.'))}
                    </span>
                  </span>
                  <span className="w-20 text-right font-display text-sm font-semibold text-white sm:w-24">
                    {nf(d[metric])} <span className="text-[10px] font-normal text-slate-500">{t(m.unit)}</span>
                  </span>
                </button>
              </li>
            );
          })}
      </ul>
    </div>
  );
}

/* ───────── Yillar bo'yicha ───────── */
function Years({ active, onPick }) {
  const { t } = useLang();
  const years = [...new Set(INNO_PROJECTS.map((p) => p.start))].sort();
  const data = years.map((y) => {
    const list = INNO_PROJECTS.filter((p) => p.start === y);
    return { y, count: list.length, total: sum(list, 'total') };
  });
  const max = Math.max(...data.map((d) => d.total));
  return (
    <div className="card p-6">
      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('Бошланган йили бўйича', 'По году начала'))}</div>
      <div className="mt-6 flex h-48 items-end gap-2 sm:gap-3">
        {data.map((d) => {
          const on = active === d.y;
          return (
            <button key={d.y} type="button" onClick={() => onPick(on ? 'all' : d.y)} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5" aria-pressed={on}>
              <span className="text-[11px] font-semibold text-white">{d.count}</span>
              <motion.span
                initial={{ height: 0 }}
                whileInView={{ height: `${Math.max(6, (d.total / max) * 100)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={cx('w-full max-w-[56px] rounded-t-xl transition', on ? 'bg-brand-grad' : 'bg-gradient-to-t from-azure-600/40 to-cyanx-400/60 group-hover:to-cyanx-300')}
              />
              <span className={cx('text-xs', on ? 'font-semibold text-white' : 'text-slate-400')}>{d.y}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 text-[11px] text-slate-500">{t(L('Устун баландлиги — лойиҳалар қиймати, рақам — лойиҳалар сони', 'Высота — стоимость проектов, число — количество'))}</div>
    </div>
  );
}

/* ───────── Jadval ───────── */
function Table({ list }) {
  const { t } = useLang();
  return (
    <div className="overflow-hidden rounded-3xl border border-white/[0.08]">
      <div className="no-scrollbar overflow-x-auto" data-lenis-prevent>
        <table className="w-full min-w-[1080px] text-left text-sm">
          <thead className="bg-ink-900 text-[11px] uppercase tracking-[0.1em] text-slate-400">
            <tr>
              {[L('№', '№'), L('Лойиҳа', 'Проект'), L('Ҳудуд', 'Район'), L('Тури', 'Тип'), L('Муддат', 'Срок'), L('Умумий', 'Всего'), L('Агентлик', 'Агентство'), L('Ўз маблағи', 'Собств.'), L('Иш ўрни', 'Раб. места'), L('Сотув', 'Продажи'), L('Ҳолат', 'Статус')].map((h, i) => (
                <th key={i} className={cx('px-3.5 py-3.5', i >= 5 && i <= 9 && 'text-right')}>
                  {t(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {list.map((p) => (
              <tr key={p.n} className="bg-ink-900/40 transition hover:bg-white/[0.04]">
                <td className="px-3.5 py-3 text-slate-500">{p.n}</td>
                <td className="max-w-[360px] px-3.5 py-3">
                  <Link to={innoHref(p)} className="line-clamp-2 font-medium text-white hover:text-cyanx-300">
                    {t(p.title)}
                  </Link>
                  <div className="mt-0.5 truncate text-xs text-slate-500">{t({ uz: p.company })}</div>
                </td>
                <td className="px-3.5 py-3 text-slate-300">{t(districtOfInno(p.district)?.label)}</td>
                <td className="px-3.5 py-3">
                  <span className="text-xs font-semibold" style={{ color: INNO_TYPES[p.type].color }}>
                    {t(INNO_TYPES[p.type].label)}
                  </span>
                </td>
                <td className="px-3.5 py-3 text-slate-300">{p.period}</td>
                <td className="px-3.5 py-3 text-right font-semibold text-white">{nf(p.total)}</td>
                <td className="px-3.5 py-3 text-right text-leaf-300">{nf(p.agency)}</td>
                <td className="px-3.5 py-3 text-right text-azure-300">{nf(p.own)}</td>
                <td className="px-3.5 py-3 text-right text-slate-200">{p.jobs}</td>
                <td className="px-3.5 py-3 text-right text-slate-200">{nf(p.sales)}</td>
                <td className="px-3.5 py-3">
                  <Badge tone={INNO_STATUS[p.status].tone} dot>
                    {t(INNO_STATUS[p.status].label)}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-ink-900 text-sm font-semibold text-white">
            <tr>
              <td className="px-3.5 py-3.5" colSpan={5}>
                {t(L('Жами', 'Итого'))}: {list.length}
              </td>
              <td className="px-3.5 py-3.5 text-right">{nf(sum(list, 'total'))}</td>
              <td className="px-3.5 py-3.5 text-right text-leaf-300">{nf(sum(list, 'agency'))}</td>
              <td className="px-3.5 py-3.5 text-right text-azure-300">{nf(sum(list, 'own'))}</td>
              <td className="px-3.5 py-3.5 text-right">{sum(list, 'jobs')}</td>
              <td className="px-3.5 py-3.5 text-right">{nf(sum(list, 'sales'))}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

/* ───────── MUNIS ───────── */
function Munis() {
  const { t } = useLang();
  const usd = (n) => `$${nf(n, 0)}`;
  const tot = MUNIS_PROJECTS.reduce((a, p) => ({ total: a.total + p.total, grant: a.grant + p.grant, own: a.own + p.own }), { total: 0, grant: 0, own: 0 });
  return (
    <div className="noise relative overflow-hidden rounded-[2rem] border border-azure-400/25 bg-gradient-to-br from-azure-700/25 via-ink-900 to-ink-900 p-6 sm:p-10">
      <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="eyebrow">
            <Globe className="h-3.5 w-3.5" />
            {t(L('Жаҳон банки', 'Всемирный банк'))}
          </span>
          <h3 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">{t(L('«МУНИС» дастури доирасидаги лойиҳалар', 'Проекты в рамках программы «МУНИС»'))}</h3>
          <p className="mt-3 text-slate-400">
            {t(L('Сирдарё вилоятида Жаҳон банкининг «МУНИС» дастури доирасида грант асосида амалга оширилаётган лойиҳалар.', 'Проекты, реализуемые в Сырдарьинской области на грантовой основе в рамках программы Всемирного банка «МУНИС».'))}
          </p>
          <div className="mt-6 grid grid-cols-3 gap-2">
            {[
              [L('Умумий', 'Всего'), tot.total],
              [L('Грант', 'Грант'), tot.grant],
              [L('Ўз маблағи', 'Собств.'), tot.own],
            ].map(([k, v], i) => (
              <div key={i} className="rounded-2xl border border-white/[0.07] bg-ink-950/40 p-3">
                <div className="text-[10px] uppercase tracking-wider text-slate-500">{t(k)}</div>
                <div className="mt-1 font-display text-lg font-semibold text-white">{usd(v)}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-slate-500">{t(L('Суммалар АҚШ долларида.', 'Суммы в долларах США.'))}</p>
        </div>
        <ul className="grid gap-3">
          {MUNIS_PROJECTS.map((p) => (
            <li key={p.n} className="rounded-2xl border border-white/[0.07] bg-ink-950/40 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-semibold text-white">
                    <Building2 className="h-4 w-4 shrink-0 text-azure-300" />
                    {t({ uz: p.company })}
                  </div>
                  <div className="mt-1 text-sm text-slate-400">
                    {t({ uz: p.leader })} · {t(districtOfInno(p.district)?.label)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-xl font-semibold text-white">{usd(p.total)}</div>
                  <div className="text-xs text-slate-500">{t(L('умумий', 'всего'))}</div>
                </div>
              </div>
              <div className="mt-3 flex h-2 overflow-hidden rounded-full">
                <span className="bg-azure-400" style={{ width: `${(p.grant / p.total) * 100}%` }} />
                <span className="flex-1 bg-white/15" />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
                <span>
                  {t(L('Грант', 'Грант'))} {usd(p.grant)}
                </span>
                <span>
                  {t(L('Ўз маблағи', 'Собств.'))} {usd(p.own)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────── Asosiy bo'lim ───────── */
export default function InnovationProjects() {
  const { t } = useLang();
  const [q, setQ] = useState('');
  const [district, setDistrict] = useState('all');
  const [type, setType] = useState('all');
  const [status, setStatus] = useState('all');
  const [sector, setSector] = useState('all');
  const [year, setYear] = useState('all');
  const [sort, setSort] = useState('n');
  const [view, setView] = useState('grid');

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let l = INNO_PROJECTS.filter(
      (p) =>
        (district === 'all' || p.district === district) &&
        (type === 'all' || p.type === type) &&
        (status === 'all' || p.status === status) &&
        (sector === 'all' || p.sector === sector) &&
        (year === 'all' || p.start === year)
    );
    if (needle) l = l.filter((p) => [t(p.title), p.title.uz, p.leader, p.company, t({ uz: p.company }), t({ uz: p.leader })].join(' ').toLowerCase().includes(needle));
    if (sort !== 'n') l = [...l].sort((a, b) => b[sort] - a[sort]);
    return l;
  }, [q, district, type, status, sector, year, sort, t]);

  const filtered = q || district !== 'all' || type !== 'all' || status !== 'all' || sector !== 'all' || year !== 'all';
  const reset = () => {
    setQ('');
    setDistrict('all');
    setType('all');
    setStatus('all');
    setSector('all');
    setYear('all');
  };
  const techno = INNO_PROJECTS.filter((p) => p.technopark);
  const scrollToList = () => {
    const el = document.getElementById('inno-list');
    if (el) (window.__lenis ? window.__lenis.scrollTo(el, { offset: -100, duration: 0.9 }) : el.scrollIntoView({ behavior: 'smooth' }));
  };

  return (
    <section id="innovatsion-loyihalar" className="section scroll-mt-24">
      <div className="container">
        <SectionHead
          eyebrow={L('Сирдарё вилояти · Инновацион ривожланиш агентлиги', 'Сырдарьинская область · Агентство инновационного развития')}
          title={L('Илмий ишланмадан — ишлаб чиқаришгача: 29 та инновацион лойиҳа', 'От научной разработки — к производству: 29 инновационных проектов')}
          text={L(
            'Агентлик томонидан молиялаштирилган, амалга оширилган ва амалга оширилаётган тижоратлаштириш ва стартап лойиҳалари — ҳар бир лойиҳа бўйича раҳбар, корхона, маблағлар, иш ўринлари, сотув ҳажми ва бажарилиш ҳолати.',
            'Проекты коммерциализации и стартапы, профинансированные агентством, — по каждому: руководитель, предприятие, средства, рабочие места, объём продаж и статус.'
          )}
        >
          <Reveal delay={0.15}>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400">
              <CalendarDays className="h-3.5 w-3.5 text-cyanx-300" />
              {t(INNO_SOURCE.date)} · {t(INNO_SOURCE.summaryDate)}
            </p>
          </Reveal>
        </SectionHead>

        <Reveal delay={0.1}>
          <div className="mt-10">
            <Kpis />
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr] [&>*]:min-w-0">
          <Reveal>
            <Districts
              active={district}
              onPick={(d) => {
                setDistrict(d);
                scrollToList();
              }}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Years
              active={year}
              onPick={(y) => {
                setYear(y);
                scrollToList();
              }}
            />
          </Reveal>
        </div>

        {techno.length > 0 && (
          <Reveal>
            <div className="mt-4 flex flex-col gap-4 rounded-3xl border border-[#a78bfa]/30 bg-[#a78bfa]/[0.07] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-semibold text-white">{t(L('Гулистон ёшлар технопаркида амалга оширилаётган стартаплар', 'Стартапы, реализуемые в Гулистанском молодёжном технопарке'))}</div>
                <div className="mt-0.5 text-xs text-slate-400">
                  {techno.length} {t(L('та лойиҳа', 'проекта'))} · {nf(sum(techno, 'total'))} {t(MLN)}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {techno.map((p) => (
                  <Link key={p.n} to={innoHref(p)} className="chip text-xs">
                    {t(p.title).replace(/[«»“”]/g, '').slice(0, 42)}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* FILTRLAR */}
        <div id="inno-list" className="mt-12 scroll-mt-24">
          <div className="glass-strong grid gap-3 rounded-3xl p-3 sm:p-4">
            <div className="grid gap-3 lg:grid-cols-[1fr_200px_200px_auto]">
              <label className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(L('Лойиҳа, раҳбар ёки корхона…', 'Проект, руководитель или компания…'))} className="input h-12 pl-11" />
              </label>
              <select value={district} onChange={(e) => setDistrict(e.target.value)} className="input h-12" aria-label={t(L('Ҳудуд', 'Район'))}>
                <option value="all">{t(L('Барча ҳудудлар', 'Все районы'))}</option>
                {INNO_DISTRICTS.map((d) => (
                  <option key={d.id} value={d.id} className="bg-ink-900">
                    {t(d.label)} ({INNO_PROJECTS.filter((p) => p.district === d.id).length})
                  </option>
                ))}
              </select>
              <label className="relative">
                <ArrowDownWideNarrow className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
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
                    className={cx('flex flex-1 items-center justify-center gap-2 rounded-xl px-3 text-sm transition', view === id ? 'bg-white text-ink-950' : 'text-slate-400 hover:text-white')}
                    aria-pressed={view === id}
                  >
                    <Ico className="h-4 w-4" />
                    <span className="hidden sm:inline">{t(label)}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
              {[['all', L('Барча турлар', 'Все типы'), null], ...Object.entries(INNO_TYPES).map(([id, ty]) => [id, ty.label, ty.color])].map(([id, label, color]) => (
                <button key={id} type="button" className="chip shrink-0" data-active={type === id} onClick={() => setType(id)}>
                  {color && <span className="h-2 w-2 rounded-full" style={{ background: color }} />}
                  {t(label)}
                  <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{id === 'all' ? INNO_PROJECTS.length : INNO_PROJECTS.filter((p) => p.type === id).length}</span>
                </button>
              ))}
              <span className="mx-1 w-px shrink-0 bg-white/10" />
              {[['all', L('Ҳар қандай ҳолат', 'Любой статус')], ...Object.entries(INNO_STATUS).map(([id, s]) => [id, s.label])].map(([id, label]) => (
                <button key={id} type="button" className="chip shrink-0" data-active={status === id} onClick={() => setStatus(id)}>
                  {id === 'done' && <CheckCircle2 className="h-3.5 w-3.5 text-leaf-400" />}
                  {id === 'progress' && <Loader className="h-3.5 w-3.5 text-amberx-400" />}
                  {t(label)}
                </button>
              ))}
            </div>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
              <button type="button" className="chip shrink-0" data-active={sector === 'all'} onClick={() => setSector('all')}>
                {t(L('Барча соҳалар', 'Все отрасли'))}
              </button>
              {INNO_SECTORS.map((s) => (
                <button key={s.id} type="button" className="chip shrink-0" data-active={sector === s.id} onClick={() => setSector(s.id)}>
                  <Icon name={s.icon} className="h-3.5 w-3.5" style={{ color: s.color }} />
                  {t(s.label)}
                  <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{INNO_PROJECTS.filter((p) => p.sector === s.id).length}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Natija xulosasi */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm">
            <span className="text-slate-400">
              {t(L('Топилди', 'Найдено'))}: <b className="text-white">{list.length}</b>
            </span>
            <span className="text-slate-400">
              {t(L('Қиймат', 'Стоимость'))}: <b className="text-white">{nf(sum(list, 'total'))}</b> {t(L('млн', 'млн'))}
            </span>
            <span className="text-slate-400">
              {t(L('Агентлик', 'Агентство'))}: <b className="text-leaf-300">{nf(sum(list, 'agency'))}</b>
            </span>
            <span className="text-slate-400">
              {t(L('Иш ўрни', 'Раб. места'))}: <b className="text-white">{sum(list, 'jobs')}</b>
            </span>
            <span className="text-slate-400">
              {t(L('Сотув', 'Продажи'))}: <b className="text-white">{nf(sum(list, 'sales'))}</b> {t(L('млн', 'млн'))}
            </span>
            {filtered && (
              <button type="button" onClick={reset} className="chip ml-auto py-1.5 text-xs">
                <X className="h-3.5 w-3.5" />
                {t(L('Филтрларни тозалаш', 'Сбросить фильтры'))}
              </button>
            )}
          </div>

          <div className="mt-5">
            {list.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">{t(L('Ҳеч нарса топилмади', 'Ничего не найдено'))}</div>
            ) : view === 'grid' ? (
              <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {list.map((p) => (
                    <motion.div key={p.n} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
                      <InnoCard p={p} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <Table list={list} />
            )}
          </div>
        </div>

        <div className="mt-16">
          <Reveal>
            <Munis />
          </Reveal>
        </div>
        <p className="mt-6 text-xs text-slate-500">
          {t(L('Манба:', 'Источник:'))} {t(INNO_SOURCE.file)} ({t(INNO_SOURCE.date)}). {t(L('Суммалар — млн сўм.', 'Суммы — млн сум.'))}
        </p>
      </div>
    </section>
  );
}
