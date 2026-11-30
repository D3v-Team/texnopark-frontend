import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, Check, Coins, Hash, TrendingUp, User, Users, Wrench } from 'lucide-react';
import { L, useLang } from '../../i18n/LangContext';
import { TiltCard, cx } from '../ui';
import { Icon } from '../../lib/icons';
import { CONTEST_INFO, PROJECT_CATS } from '../../data/projects2026';

export const projectHref = (p) => `/yonalishlar/tanlovlar/loyiha/${p.n}`;
export const catOf = (id) => PROJECT_CATS.find((c) => c.id === id);
/** 7345.7 → "7 345.7" (ru: "7 345,7"); kasr 1 xonagacha. Brauzer locale'iga bog'liq emas. */
export const fmt = (n, lang) => {
  if (n == null || Number.isNaN(Number(n))) return '—';
  const [int, dec] = Number(n).toFixed(1).replace(/\.0$/, '').split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return dec ? `${grouped}${lang === 'ru' ? ',' : '.'}${dec}` : grouped;
};
export const MLN = L('млн сўм', 'млн сум');
export const QUARTERS = [L('Январ–март', 'Январь–март'), L('Апрел–июн', 'Апрель–июнь'), L('Июл–сентябр', 'Июль–сентябрь'), L('Октябр–декабр', 'Октябрь–декабрь')];
export const SMETA_KEYS = [
  { k: 'equipment', label: L('Инвентар, техника ва жиҳозлар', 'Инвентарь, техника и оборудование'), color: '#5B7FFF' },
  { k: 'materials', label: L('Хомашё ва материаллар', 'Сырьё и материалы'), color: '#4FE08A' },
  { k: 'salary', label: L('Иш ҳақи фонди', 'Фонд оплаты труда'), color: '#FFC24D' },
  { k: 'tax', label: L('Ижтимоий солиқ', 'Социальный налог'), color: '#f472b6' },
  { k: 'other', label: L('Бошқа харажатлар', 'Прочие расходы'), color: '#3FE0F5' },
];


/* ───────── Kartochka ───────── */
/** `p.href` bo'lmasa — 2026 tanlov loyihasi pasporti; `p.image` bo'lmasa — yo'nalish rangidagi muqova */
export function ProjectCard({ p }) {
  const { t, lang } = useLang();
  const c = catOf(p.cat);
  const isInnox = p.source === 'innox';
  const leader = p.team?.length > 1 ? `${p.leader} +${p.team.length - 1}` : p.leader;
  return (
    <TiltCard className="card group flex h-full flex-col overflow-hidden" max={4}>
      <div className="relative aspect-[16/10] overflow-hidden">
        {p.image ? (
          <img src={p.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <span className="absolute inset-0 grid place-items-center" style={{ background: `radial-gradient(120% 90% at 20% 10%, ${c?.color}40, transparent 60%), linear-gradient(160deg, #a78bfa26, #0b1124)` }}>
            <span className="grid h-16 w-16 place-items-center rounded-2xl ring-1 ring-white/10 transition-transform duration-700 group-hover:scale-110" style={{ background: `${c?.color}22`, color: c?.color }}>
              <Icon name={c?.icon} className="h-8 w-8" />
            </span>
          </span>
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/10 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-ink-950/80 px-2.5 py-1 font-mono text-xs text-white backdrop-blur">
          {isInnox ? 'InnoX ' : ''}№ {p.n}
        </span>
        {p.contest && (
          <span className="absolute right-3 top-3 rounded-full bg-[#f472b6]/90 px-2.5 py-1 text-[11px] font-semibold text-ink-950">
            {t(L('Ариза', 'Заявка'))} {p.contest.app}
          </span>
        )}
        {isInnox && (
          <span className="absolute right-3 top-3 rounded-full bg-[#a78bfa]/90 px-2.5 py-1 text-[11px] font-semibold text-ink-950">{t(L('1-мавсум', '1-й сезон'))}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: c?.color }}>
          <Icon name={c?.icon} className="h-3.5 w-3.5" />
          {t(c?.label)}
        </span>
        <h3 className="mt-2 font-display text-[15px] font-semibold leading-snug text-white">{t(p.title)}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
          <User className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{leader ? (lang === 'cyr' ? t({ lat: leader }) : leader) : t(p.org) || '—'}</span>
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5" style={{ marginTop: 'auto' }}>
          <div>
            {p.funding ? (
              <div className="font-display text-2xl font-semibold text-white">
                {fmt(p.funding, lang)} <span className="text-sm text-slate-400">{t(MLN)}</span>
              </div>
            ) : (
              <div className="pt-2 text-sm text-slate-500">{t(L('Кўрсатилмаган', 'Не указана'))}</div>
            )}
            <div className="text-[11px] text-slate-500">{t(L('сўралган маблағ', 'запрашиваемая сумма'))}</div>
          </div>
          <span className="flex items-center gap-1 text-sm font-semibold text-white">
            {t(isInnox ? L('Батафсил', 'Подробнее') : L('Паспорт', 'Паспорт'))}
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
      <Link to={p.href || projectHref(p)} className="absolute inset-0 rounded-3xl" aria-label={t(p.title)} />
    </TiltCard>
  );
}

export function Block({ title, icon: Ico, children, tone = 'text-cyanx-300' }) {
  const { t } = useLang();
  return (
    <section className="mt-8">
      <h3 className={cx('flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]', tone)}>
        {Ico && <Ico className="h-4 w-4" />}
        {t(title)}
      </h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}


/** Loyiha pasportining asosiy bloklari (alohida sahifada ishlatiladi) */
export function PassportBody({ p }) {
  const { t, lang } = useLang();
  const smetaTotal = p.smeta ? Object.values(p.smeta).reduce((a, b) => a + b, 0) : 0;
  return (
    <div>

        {p.content && (
          <Block title={L('Бизнес лойиҳанинг асосий мазмуни', 'Суть бизнес-проекта')}>
            {p.short && <p className="leading-relaxed text-slate-300">{t(p.short)}</p>}
            <p className="mt-3 leading-relaxed text-slate-400">{t(p.content)}</p>
          </Block>
        )}

        <Block title={L('Кутилаётган натижалар', 'Ожидаемые результаты')} tone="text-leaf-300">
          <ul className="grid gap-2">
            {p.results.map((r, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf-400/15 text-xs font-bold text-leaf-300">{i + 1}</span>
                {t(r)}
              </li>
            ))}
          </ul>
        </Block>

        <Block title={L('Ишланмани амалиётга жорий этиш учун харажатлар сметаси', 'Смета расходов на внедрение')} icon={Coins} tone="text-amberx-300">
          <div className="grid gap-2 sm:grid-cols-3">
            {p.stageAmounts.map((a, i) => (
              <div key={i} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                <div className="font-display text-2xl font-semibold text-white">
                  {a} <span className="text-xs text-slate-400">{t(MLN)}</span>
                </div>
                <div className="mt-1 text-xs leading-snug text-slate-400">{t(CONTEST_INFO.stages[i])}</div>
              </div>
            ))}
          </div>
          {p.smeta && (
            <div className="mt-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
              <div className="text-xs text-slate-500">{t(L('Харажат турлари бўйича (пасспорт)', 'По видам расходов (паспорт)'))}</div>
              <div className="mt-3 flex h-3 overflow-hidden rounded-full">
                {SMETA_KEYS.filter((s) => p.smeta[s.k]).map((s) => (
                  <span key={s.k} style={{ width: `${(p.smeta[s.k] / smetaTotal) * 100}%`, background: s.color }} />
                ))}
              </div>
              <ul className="mt-3 grid gap-1.5 text-sm">
                {SMETA_KEYS.filter((s) => p.smeta[s.k]).map((s) => (
                  <li key={s.k} className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-slate-300">
                      <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                      {t(s.label)}
                    </span>
                    <span className="text-slate-400">
                      <b className="text-white">{fmt(p.smeta[s.k], lang)}</b> {t(L('млн', 'млн'))} · {Math.round((p.smeta[s.k] / smetaTotal) * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Block>

        {p.steps?.length > 0 && (
          <Block title={L('Лойиҳанинг календар графиги · 2027', 'Календарный план · 2027')} icon={CalendarDays}>
            <ol className="grid gap-2">
              {p.steps.map((s, i) => (
                <li key={i} className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                  <span className="w-24 shrink-0 text-xs font-semibold text-cyanx-300">{t(QUARTERS[i] || '')}</span>
                  <span className="text-sm text-slate-200">{t(s)}</span>
                </li>
              ))}
            </ol>
          </Block>
        )}

        {p.products?.length > 0 && (
          <Block title={L('Маҳсулотлар ва сотиш режаси (1-йил)', 'Продукция и план продаж (1-й год)')} icon={TrendingUp} tone="text-leaf-300">
            <ul className="grid gap-1.5">
              {p.products.map((x, i) => (
                <li key={i} className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.03] px-3.5 py-2.5 text-sm">
                  <span className="text-slate-200">{t(x.name)}</span>
                  <span className="shrink-0 text-slate-400">
                    <b className="text-white">{fmt(x.sum / 1000, lang)}</b> {t(L('млн', 'млн'))}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-2xl border border-leaf-400/20 bg-leaf-400/[0.06] p-3.5">
                <div className="text-[11px] uppercase tracking-wider text-leaf-300">{t(L('Режалаштирилган тушум', 'Плановая выручка'))}</div>
                <div className="mt-1 font-display text-xl font-semibold text-white">
                  {fmt(p.revenue, lang)} <span className="text-xs text-slate-400">{t(MLN)}</span>
                </div>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <div className="text-[11px] uppercase tracking-wider text-slate-500">{t(L('Прогноз соф фойда', 'Прогноз чистой прибыли'))}</div>
                <div className="mt-1 font-display text-xl font-semibold text-white">
                  {fmt(p.netProfit, lang)} <span className="text-xs text-slate-400">{t(MLN)}</span>
                </div>
              </div>
            </div>
          </Block>
        )}

        {p.equipment?.length > 0 && (
          <Block title={L('Сотиб олинадиган асосий ускуналар', 'Основное закупаемое оборудование')} icon={Wrench}>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {p.equipment.map((e, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyanx-400" />
                  {t(e)}
                </li>
              ))}
            </ul>
          </Block>
        )}

        {p.impact && (
          <Block title={L('Ҳудуд ривожига таъсири', 'Влияние на развитие региона')} icon={Users}>
            <p className="text-sm leading-relaxed text-slate-300">{t(p.impact)}</p>
          </Block>
        )}

        {(p.model?.length > 0 || p.keywords?.length > 0) && (
          <Block title={L('Бизнес модел ва калит сўзлар', 'Бизнес-модель и ключевые слова')} icon={Hash}>
            {p.model?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {p.model.map((m, i) => (
                  <span key={i} className="rounded-full border border-azure-400/30 bg-azure-500/10 px-3 py-1 text-xs font-semibold text-azure-300">
                    {m}
                  </span>
                ))}
              </div>
            )}
            {p.keywords?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.keywords.map((k, i) => (
                  <span key={i} className="rounded-full bg-white/[0.05] px-2.5 py-1 text-xs text-slate-300">
                    {t(k)}
                  </span>
                ))}
              </div>
            )}
          </Block>
        )}
    </div>
  );
}
