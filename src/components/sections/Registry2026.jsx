import { useMemo, useState } from 'react';
import { ChevronDown, Factory, Rocket, Search, X } from 'lucide-react';
import { L, useLang } from '../../i18n/LangContext';
import { Reveal, SectionHead, cx } from '../ui';
import { MLN, fmt } from './projectParts';
import { REGISTRY_COMPANIES, REGISTRY_COMPANIES_TITLE, REGISTRY_STARTUPS, REGISTRY_STARTUPS_TITLE } from '../../data/registry2026';

const PINK = '#f472b6';

/** 2023–2026 yillardagi startaplar jadvali (qidiruv bilan) */
function StartupsTable() {
  const { t, lang } = useLang();
  const [q, setQ] = useState('');
  const latin = (s) => (lang === 'cyr' ? t({ lat: s }) : s);
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return REGISTRY_STARTUPS;
    return REGISTRY_STARTUPS.filter((p) => [p.title, p.leader, p.org].join(' ').toLowerCase().includes(needle));
  }, [q]);
  const total = rows.reduce((a, p) => a + (p.cost || 0), 0);

  return (
    <>
      <div className="glass-strong mt-8 rounded-3xl p-3 sm:p-4">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(L('Лойиҳа, раҳбар ёки ташкилот…', 'Проект, руководитель или организация…'))} className="input h-12 pl-11" />
          {q && (
            <button type="button" onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-white" aria-label="Clear">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>
      <div className="mt-4 text-sm text-slate-400">
        {t(L('Топилди', 'Найдено'))}: <b className="text-white">{rows.length}</b> · {fmt(total, lang)} {t(MLN)}
      </div>
      <div className="mt-4 overflow-hidden rounded-3xl border border-white/[0.08]">
        <div className="no-scrollbar overflow-x-auto" data-lenis-prevent>
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="bg-ink-900 text-[11px] uppercase tracking-[0.12em] text-slate-400">
              <tr>
                <th className="px-4 py-3.5">{t(L('Т/р', '№'))}</th>
                <th className="px-4 py-3.5">{t(L('Стартап лойиҳа номи', 'Название стартап-проекта'))}</th>
                <th className="px-4 py-3.5">{t(L('Лойиҳа раҳбари', 'Руководитель проекта'))}</th>
                <th className="px-4 py-3.5">{t(L('Ижрочи ташкилот', 'Организация-исполнитель'))}</th>
                <th className="px-4 py-3.5 text-right">{t(L('Умумий қиймати', 'Общая стоимость'))}</th>
                <th className="px-4 py-3.5">{t(L('Муддати', 'Срок'))}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {rows.map((p) => (
                <tr key={p.n} className="bg-ink-900/40 transition hover:bg-white/[0.04]">
                  <td className="px-4 py-3 text-slate-500">{p.n}</td>
                  <td className="max-w-[340px] px-4 py-3 text-slate-200">
                    <span className="line-clamp-3">{p.title}</span>
                  </td>
                  <td className="px-4 py-3 font-medium text-white">{latin(p.leader)}</td>
                  <td className="max-w-[240px] px-4 py-3 text-slate-400">
                    <span className="line-clamp-2">{p.org}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-display font-semibold text-white">
                    {p.cost != null ? (
                      <>
                        {fmt(p.cost, lang)} <span className="text-xs font-normal text-slate-400">{t(L('млн', 'млн'))}</span>
                      </>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-300">{latin(p.period)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {rows.length === 0 && <div className="mt-4 rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">{t(L('Ҳеч нарса топилмади', 'Ничего не найдено'))}</div>}
    </>
  );
}

/** Sanoat korxonasi kartochkasi: uzun matn «Batafsil» bilan ochiladi */
function CompanyCard({ c }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const long = c.text.length > 220;
  return (
    <div className="card flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.06] font-mono text-xs text-slate-300">{c.n}</span>
        <div className="min-w-0">
          <h4 className="font-display text-[15px] font-semibold leading-snug text-white">{c.name}</h4>
          {c.stir && (
            <div className="mt-1 text-xs text-slate-500">
              {t(L('СТИР', 'ИНН'))}: <span className="font-mono text-slate-400">{c.stir}</span>
            </div>
          )}
        </div>
      </div>
      <p className={cx('mt-4 text-sm leading-relaxed text-slate-300', !open && long && 'line-clamp-4')}>{c.text}</p>
      {long && (
        <button type="button" onClick={() => setOpen((v) => !v)} className="mt-3 inline-flex items-center gap-1 self-start text-xs font-semibold text-white/80 hover:text-white" aria-expanded={open}>
          {t(open ? L('Қисқартириш', 'Свернуть') : L('Батафсил', 'Подробнее'))}
          <ChevronDown className={cx('h-3.5 w-3.5 transition', open && 'rotate-180')} />
        </button>
      )}
    </div>
  );
}

/** 2-yo'nalish: Sirdaryo viloyati reyestrlari — 2023–2026 startaplari va innovatsion sanoat korxonalari */
export default function Registry2026() {
  const { t, lang } = useLang();
  const total = REGISTRY_STARTUPS.reduce((a, p) => a + (p.cost || 0), 0);
  return (
    <>
      <section id="startaplar-2023-2026" className="section scroll-mt-24">
        <div className="container">
          <SectionHead
            eyebrow={L('Сирдарё вилояти · 2023–2026', 'Сырдарьинская область · 2023–2026')}
            title={REGISTRY_STARTUPS_TITLE}
            text={L(
              `${REGISTRY_STARTUPS.length} та стартап лойиҳа: раҳбари, ижрочи ташкилоти, умумий қиймати ва амалга ошириш муддати.`,
              `${REGISTRY_STARTUPS.length} стартап-проектов: руководитель, организация-исполнитель, общая стоимость и срок реализации.`
            )}
          />
          <Reveal delay={0.1}>
            <div className="glass mt-10 grid grid-cols-2 overflow-hidden rounded-3xl">
              <div className="px-5 py-6 sm:px-7">
                <Rocket className="h-5 w-5" style={{ color: PINK }} />
                <div className="mt-3 font-display text-2xl font-semibold text-white sm:text-4xl">{REGISTRY_STARTUPS.length}</div>
                <div className="mt-1 text-sm text-slate-400">{t(L('стартап лойиҳа', 'стартап-проектов'))}</div>
              </div>
              <div className="border-l border-white/[0.07] px-5 py-6 sm:px-7">
                <Factory className="h-5 w-5" style={{ color: PINK }} />
                <div className="mt-3 font-display text-2xl font-semibold text-white sm:text-4xl">
                  {fmt(total, lang)} <span className="text-xs text-slate-400 sm:text-base">{t(MLN)}</span>
                </div>
                <div className="mt-1 text-sm text-slate-400">{t(L('лойиҳаларнинг умумий қиймати', 'общая стоимость проектов'))}</div>
              </div>
            </div>
          </Reveal>
          <StartupsTable />
        </div>
      </section>

      <section id="sanoat-korxonalari" className="section scroll-mt-24">
        <div className="container">
          <SectionHead
            eyebrow={L('Сирдарё вилояти · 2023–2026', 'Сырдарьинская область · 2023–2026')}
            title={REGISTRY_COMPANIES_TITLE}
            text={L(
              `2023–2026 йилларда технологик инновациялар билан шуғулланувчи ${REGISTRY_COMPANIES.length} та маҳаллий саноат корхонаси ва уларнинг инновациялари.`,
              `${REGISTRY_COMPANIES.length} местных промышленных предприятий, внедряющих технологические инновации в 2023–2026 годах.`
            )}
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {REGISTRY_COMPANIES.map((c) => (
              <CompanyCard key={c.n} c={c} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
