import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Coins, Hash, MapPin, Send, Timer, TrendingUp, User } from 'lucide-react';
import { L, useLang } from '../i18n/LangContext';
import { Badge, Button, Reveal, SectionHead, cx } from '../components/ui';
import { Icon } from '../lib/icons';
import Seo from '../components/Seo';
import { startupProjectSeo } from '../seo/pages';
import { MLN, PassportBody, ProjectCard, catOf, fmt, projectHref } from '../components/sections/projectParts';
import { CONTEST_INFO, PROJECTS_2026 } from '../data/projects2026';
import { ALL_STARTUPS } from '../data/startups2026';

export default function StartupProject() {
  const { n } = useParams();
  const { t, lang } = useLang();
  const idx = PROJECTS_2026.findIndex((p) => String(p.n) === String(n));
  if (idx < 0) return <Navigate to="/yonalishlar/tanlovlar#loyihalar" replace />;

  const p = PROJECTS_2026[idx];
  const c = catOf(p.cat);
  const prev = PROJECTS_2026[(idx - 1 + PROJECTS_2026.length) % PROJECTS_2026.length];
  const next = PROJECTS_2026[(idx + 1) % PROJECTS_2026.length];
  const related = PROJECTS_2026.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const name = (s) => (lang === 'cyr' ? t({ lat: s }) : s);
  const stageTotal = p.stageAmounts.reduce((a, b) => a + b, 0);

  const facts = [
    { icon: Coins, k: L('Сўралган маблағ', 'Запрашиваемая сумма'), v: `${p.funding} ${t(MLN)}`, accent: true },
    { icon: Timer, k: L('Бажариш муддати', 'Срок реализации'), v: t(L('2027 йил', '2027 год')) },
    { icon: TrendingUp, k: L('Ўзини қоплаш', 'Окупаемость'), v: p.payback ? t(p.payback) : '—' },
    { icon: MapPin, k: L('Ҳудуд', 'Регион'), v: p.region ? t(p.region) : t(L('Сирдарё вилояти', 'Сырдарьинская область')) },
    { icon: TrendingUp, k: L('Режалаштирилган тушум', 'Плановая выручка'), v: p.revenue ? `${fmt(p.revenue, lang)} ${t(MLN)}` : '—' },
    { icon: Coins, k: L('Прогноз соф фойда', 'Прогноз чистой прибыли'), v: p.netProfit ? `${fmt(p.netProfit, lang)} ${t(MLN)}` : '—' },
  ];

  return (
    <>
      <Seo {...startupProjectSeo(p)} />

      {/* HERO */}
      <section className="relative overflow-hidden pb-12 pt-28 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
        <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full blur-[130px]" style={{ background: `${c?.color}30` }} />
        <div className="container relative">
          <Reveal>
            <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-400" aria-label="Breadcrumb">
              <Link to="/yonalishlar" className="hover:text-white">
                {t(L('Йўналишлар', 'Направления'))}
              </Link>
              <span className="text-slate-600">/</span>
              <Link to="/yonalishlar/tanlovlar" className="hover:text-white">
                {t(L('2. Танловлар', '2. Конкурсы'))}
              </Link>
              <span className="text-slate-600">/</span>
              <Link to="/yonalishlar/tanlovlar#loyihalar" className="hover:text-white">
                {t(L('Лойиҳалар', 'Проекты'))}
              </Link>
              <span className="text-slate-600">/</span>
              <span className="text-white">№ {p.n}</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
            <div>
              <Reveal>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="slate">№ {p.n} / {PROJECTS_2026.length}</Badge>
                  <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium" style={{ color: c?.color, borderColor: `${c?.color}55`, background: `${c?.color}14` }}>
                    <Icon name={c?.icon} className="h-3.5 w-3.5" />
                    {t(c?.label)}
                  </span>
                  {p.contest && (
                    <Badge tone="coral">
                      «{p.contest.name}» · {t(L('ариза', 'заявка'))} {p.contest.app}
                    </Badge>
                  )}
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-5 font-display text-[clamp(24px,6.4vw,30px)] font-semibold leading-[1.12] text-balance sm:text-4xl lg:text-[44px]">{t(p.title)}</h1>
                {lang === 'ru' && <p className="mt-3 text-sm italic text-slate-500">{p.title.lat}</p>}
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-6 flex items-center gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-slate-300">
                    <User className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-500">{t(L('Лойиҳа раҳбари', 'Руководитель проекта'))}</div>
                    <div className="font-semibold text-white">{name(p.leader)}</div>
                    {p.presenter && (
                      <div className="text-xs text-slate-400">
                        {t(L('Тақдимотда ижрочи:', 'Исполнитель в презентации:'))} {name(p.presenter)}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="lead mt-6 max-w-2xl text-pretty">{t(p.goal)}</p>
              </Reveal>
            </div>
            <Reveal delay={0.1} y={30}>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)]">
                <img src={p.image} alt={t(p.title)} className="aspect-[16/11] w-full object-cover" />
                <div className="glass absolute bottom-4 left-4 rounded-2xl px-5 py-3">
                  <div className="font-display text-3xl font-semibold text-white">
                    {p.funding} <span className="text-sm text-slate-300">{t(MLN)}</span>
                  </div>
                  <div className="text-xs text-slate-400">{t(L('сўралган маблағ', 'запрашиваемая сумма'))}</div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
              {facts.map((x, i) => (
                <div key={i} className={cx('rounded-2xl border p-4', x.accent ? 'border-leaf-400/30 bg-leaf-400/[0.06]' : 'border-white/[0.07] bg-white/[0.02]')}>
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-500">
                    <x.icon className="h-3.5 w-3.5" />
                    {t(x.k)}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-white">{x.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ASOSIY MAZMUN + YON PANEL */}
      <section className="pb-16">
        <div className="container grid gap-8 lg:grid-cols-[1fr_340px] [&>*]:min-w-0">
          <div className="card px-6 pb-10 pt-2 sm:px-10">
            {lang === 'ru' && (
              <p className="mt-6 rounded-2xl bg-white/[0.03] px-4 py-3 text-xs text-slate-400">Паспорт проекта приведён на узбекском языке — так, как он подан на конкурс.</p>
            )}
            <PassportBody p={p} />
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#f9a8d4]">
                <CalendarDays className="h-4 w-4" />
                {t(L('Танлов маълумоти', 'Данные конкурса'))}
              </div>
              {p.contest ? (
                <dl className="mt-4 grid gap-3 text-sm">
                  {[
                    [L('Танлов', 'Конкурс'), `«${p.contest.name}»`],
                    [L('Топширилган сана', 'Дата подачи'), p.contest.date],
                    [L('Лойиҳа рақами', 'Номер проекта'), p.contest.app],
                    [L('Рўйхатдаги рақам', 'Номер в списке'), `№ ${p.contest.no}`],
                  ].map(([k, v], i) => (
                    <div key={i} className="flex items-center justify-between gap-3 border-b border-white/[0.05] pb-2.5 last:border-0 last:pb-0">
                      <dt className="text-slate-400">{t(k)}</dt>
                      <dd className="font-semibold text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-3 text-sm text-slate-400">{t(L('Лойиҳа тақдимотга киритилган, танлов рўйхатида ҳали йўқ.', 'Проект включён в презентацию, в списке конкурса пока отсутствует.'))}</p>
              )}
            </div>

            <div className="card p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-amberx-300">
                <Coins className="h-4 w-4" />
                {t(L('Смета босқичлари', 'Этапы сметы'))}
              </div>
              <ul className="mt-4 grid gap-3">
                {p.stageAmounts.map((a, i) => (
                  <li key={i}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="text-slate-300">{i + 1}-{t(L('босқич', 'этап'))}</span>
                      <span className="font-display font-semibold text-white">
                        {a} <span className="text-xs text-slate-400">{t(L('млн', 'млн'))}</span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full bg-brand-grad" style={{ width: `${(a / stageTotal) * 100}%` }} />
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-slate-500">{t(CONTEST_INFO.stages[i])}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <div className="text-sm font-semibold text-white">{t(L('Лойиҳага қизиқдингизми?', 'Заинтересовал проект?'))}</div>
              <p className="mt-1.5 text-sm text-slate-400">
                {t(L('Инвестор, ҳамкор ёки буюртмачи сифатида технопарк орқали боғланинг.', 'Свяжитесь через технопарк как инвестор, партнёр или заказчик.'))}
              </p>
              <div className="mt-4 grid gap-2">
                <Button to="/haqida#aloqa" size="sm" icon>
                  <Send className="h-4 w-4" />
                  {t(L('Боғланиш', 'Связаться'))}
                </Button>
                <Button to="/investorlar#ariza" size="sm" variant="ghost">
                  {t(L('Инвестор бўлиш', 'Стать инвестором'))}
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* NAVIGATSIYA */}
      <section className="pb-6">
        <div className="container grid gap-3 sm:grid-cols-2">
          {[prev, next].map((x, i) => (
            <Link
              key={x.id}
              to={projectHref(x)}
              className={cx('group flex items-center gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-white/20', i === 1 && 'sm:flex-row-reverse sm:text-right')}
            >
              <img src={x.image} alt="" loading="lazy" className="h-16 w-20 shrink-0 rounded-xl object-cover" />
              <span className="min-w-0">
                <span className="flex items-center gap-1 text-xs text-slate-500 sm:inline-flex">
                  {i === 0 && <ArrowLeft className="h-3.5 w-3.5" />}
                  № {x.n}
                  {i === 1 && <ArrowRight className="h-3.5 w-3.5" />}
                </span>
                <span className="line-clamp-2 block text-sm font-semibold text-white">{t(x.title)}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="section pt-10">
          <div className="container">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHead eyebrow={c?.label} title={L('Шу соҳадаги бошқа лойиҳалар', 'Другие проекты этой отрасли')} />
              <Button to="/yonalishlar/tanlovlar#loyihalar" variant="ghost" icon>
                <Hash className="h-4 w-4" />
                {t(L(`Барча ${ALL_STARTUPS.length} та лойиҳа`, `Все ${ALL_STARTUPS.length} проектов`))}
              </Button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((x) => (
                <ProjectCard key={x.id} p={x} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
