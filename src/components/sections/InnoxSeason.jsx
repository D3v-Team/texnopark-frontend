import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search, User, X } from 'lucide-react';
import { L, useLang } from '../../i18n/LangContext';
import { Reveal, SectionHead, cx } from '../ui';
import { Icon } from '../../lib/icons';
import { fmt, MLN } from './projectParts';
import { INNOX_SEASON, SEASON_CATS, SEASON_PROJECTS, seasonAuthors, seasonCatOf, seasonHref } from '../../data/innoxSeason1';

/** Muallif ismi (kirill tanlanganda — kirillcha) */
export function useAuthor() {
  const { t, lang } = useLang();
  return (s) => (s ? (lang === 'cyr' ? t({ lat: s }) : s) : '—');
}

export function SeasonCatChip({ cat, className }) {
  const { t } = useLang();
  const c = seasonCatOf(cat);
  if (!c) return null;
  return (
    <span
      className={cx('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium', className)}
      style={{ color: c.color, borderColor: `${c.color}55`, background: `${c.color}14` }}
    >
      <Icon name={c.icon} className="h-3.5 w-3.5" />
      {t(c.label)}
    </span>
  );
}

/** Kichik kartochka (loyiha sahifasidagi "o'xshash loyihalar" uchun) */
export function SeasonCard({ p }) {
  const { t, lang } = useLang();
  const author = useAuthor();
  return (
    <Link to={seasonHref(p)} className="card group flex h-full flex-col p-5 transition hover:border-white/20">
      <div className="flex items-start justify-between gap-3">
        <SeasonCatChip cat={p.cat} />
        <span className="font-mono text-xs text-slate-500">№ {p.n}</span>
      </div>
      <h3 className="mt-4 line-clamp-3 font-display text-[17px] font-semibold leading-snug text-white">{t(p.title)}</h3>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
        <User className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{p.author ? author(p.author) : t(p.org) || '—'}</span>
      </div>
      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        {p.funding ? (
          <span className="font-display text-xl font-semibold text-white">
            {fmt(p.funding, lang)} <span className="text-xs font-normal text-slate-400">{t(MLN)}</span>
          </span>
        ) : (
          <span className="text-xs text-slate-500">{t(L('Маблағ кўрсатилмаган', 'Сумма не указана'))}</span>
        )}
        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-white" />
      </div>
    </Link>
  );
}

function Summary() {
  const { t, lang } = useLang();
  const funded = SEASON_PROJECTS.filter((p) => p.funding);
  const total = funded.reduce((a, p) => a + p.funding, 0);
  const facts = [
    { v: SEASON_PROJECTS.length, l: L('лойиҳа', 'проектов') },
    { v: seasonAuthors, l: L('номи кўрсатилган иштирокчи', 'участников с указанными именами') },
    { v: SEASON_CATS.length, l: L('йўналиш', 'направлений') },
    { v: fmt(total, lang), u: MLN, l: L(`жами сўралган маблағ (${funded.length} та лойиҳа)`, `общая запрашиваемая сумма (${funded.length} проектов)`) },
  ];
  return (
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
  );
}

/** 2026 yil InnoX 1-mavsum: ishtirokchilar va loyihalar jadvali */
export default function InnoxSeason() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const author = useAuthor();
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let l = SEASON_PROJECTS.filter((p) => cat === 'all' || p.cat === cat);
    if (needle) l = l.filter((p) => [t(p.title), p.title.lat, p.author || '', ...(p.team || []), t(p.org)].join(' ').toLowerCase().includes(needle));
    return l;
  }, [cat, q, t]);

  return (
    <section id="mavsum" className="section scroll-mt-24">
      <div className="container">
        <SectionHead
          eyebrow={L(`InnoX · ${INNOX_SEASON.year} · ${INNOX_SEASON.season}-мавсум`, `InnoX · ${INNOX_SEASON.year} · ${INNOX_SEASON.season}-й сезон`)}
          title={INNOX_SEASON.title}
          text={L(
            'Гулистон давлат университети, Гулистон давлат педагогика институти талабалари ва технопарк жамоаларининг лойиҳалари. Қаторни босинг — лойиҳа саҳифаси очилади.',
            'Проекты студентов Гулистанского госуниверситета, Гулистанского госпединститута и команд технопарка. Нажмите на строку — откроется страница проекта.'
          )}
        />

        <Reveal delay={0.1}>
          <div className="mt-10">
            <Summary />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-strong mt-8 grid gap-3 rounded-3xl p-3 sm:p-4">
            <label className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t(L('Лойиҳа, иштирокчи ёки ташкилот…', 'Проект, участник или организация…'))}
                className="input h-12 pl-11"
              />
              {q && (
                <button type="button" onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-white" aria-label="Clear">
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
              <button type="button" className="chip shrink-0" data-active={cat === 'all'} onClick={() => setCat('all')}>
                {t(L('Барчаси', 'Все'))}
                <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{SEASON_PROJECTS.length}</span>
              </button>
              {SEASON_CATS.map((c) => (
                <button key={c.id} type="button" className="chip shrink-0" data-active={cat === c.id} onClick={() => setCat(c.id)}>
                  <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                  {t(c.label)}
                  <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{SEASON_PROJECTS.filter((p) => p.cat === c.id).length}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-4 text-sm text-slate-400">
          {t(L('Топилди', 'Найдено'))}: <b className="text-white">{rows.length}</b>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-4 overflow-hidden rounded-3xl border border-white/[0.08]">
            <div className="no-scrollbar overflow-x-auto" data-lenis-prevent>
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="bg-ink-900 text-[11px] uppercase tracking-[0.12em] text-slate-400">
                  <tr>
                    <th className="px-4 py-3.5">{t(L('Т/р', '№'))}</th>
                    <th className="px-4 py-3.5">{t(L('Ф.И.Ш', 'Ф.И.О.'))}</th>
                    <th className="px-4 py-3.5">{t(L('Лойиҳа', 'Проект'))}</th>
                    <th className="px-4 py-3.5">{t(L('Йўналиш', 'Направление'))}</th>
                    <th className="px-4 py-3.5">{t(L('Ташкилот', 'Организация'))}</th>
                    <th className="px-4 py-3.5 text-right">{t(L('Маблағ', 'Сумма'))}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {rows.map((p) => (
                    <tr
                      key={p.n}
                      tabIndex={0}
                      className="cursor-pointer bg-ink-900/40 transition hover:bg-white/[0.04] focus:bg-white/[0.04] focus:outline-none"
                      onClick={() => navigate(seasonHref(p))}
                      onKeyDown={(e) => e.key === 'Enter' && navigate(seasonHref(p))}
                    >
                      <td className="px-4 py-3 text-slate-500">{p.n}</td>
                      <td className="px-4 py-3 font-medium text-white">
                        {author(p.author)}
                        {p.team?.length > 1 && <div className="text-xs font-normal text-slate-500">+ {p.team.length - 1} {t(L('нафар жамоада', 'в команде'))}</div>}
                      </td>
                      <td className="max-w-[320px] px-4 py-3 text-slate-300">
                        <Link to={seasonHref(p)} className="line-clamp-2 hover:text-white" onClick={(e) => e.stopPropagation()}>
                          {t(p.title)}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <SeasonCatChip cat={p.cat} />
                      </td>
                      <td className="max-w-[220px] px-4 py-3 text-slate-400">
                        <span className="line-clamp-2">{p.org ? t(p.org) : '—'}</span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right font-display font-semibold text-white">
                        {p.funding ? (
                          <>
                            {fmt(p.funding, lang)} <span className="text-xs font-normal text-slate-400">{t(L('млн', 'млн'))}</span>
                          </>
                        ) : (
                          <span className="font-sans font-normal text-slate-600">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
        {rows.length === 0 && (
          <div className="mt-4 rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">{t(L('Ҳеч нарса топилмади', 'Ничего не найдено'))}</div>
        )}
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          {t(L('Маълумотлар иштирокчиларнинг лойиҳа планшетларидан олинган. Маблағ — планшетда кўрсатилган сўралган сумма, млн сўм.', 'Данные взяты из проектных планшетов участников. Сумма — указанная в планшете запрашиваемая сумма, млн сумов.'))}
        </p>
      </div>
    </section>
  );
}
