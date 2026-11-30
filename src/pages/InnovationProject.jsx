import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Building2, CalendarDays, CheckCircle2, Coins, Loader, MapPin, Send, TrendingUp, User, Users, Wallet } from 'lucide-react';
import { L, useLang } from '../i18n/LangContext';
import { Badge, Button, Reveal, SectionHead, cx } from '../components/ui';
import { Icon } from '../lib/icons';
import Seo from '../components/Seo';
import { InnoCard, MLN, MoneyTile, districtOfInno, innoHref, nf, sectorOfInno } from '../components/sections/innoParts';
import { INNO_PROJECTS, INNO_SOURCE, INNO_STATUS, INNO_TOTALS, INNO_TYPES } from '../data/innovationProjects';

export default function InnovationProject() {
  const { n } = useParams();
  const { t } = useLang();
  const idx = INNO_PROJECTS.findIndex((p) => String(p.n) === String(n));
  if (idx < 0) return <Navigate to="/yonalishlar/ilm-fan#innovatsion-loyihalar" replace />;

  const p = INNO_PROJECTS[idx];
  const type = INNO_TYPES[p.type];
  const sector = sectorOfInno(p.sector);
  const status = INNO_STATUS[p.status];
  const district = districtOfInno(p.district);
  const prev = INNO_PROJECTS[(idx - 1 + INNO_PROJECTS.length) % INNO_PROJECTS.length];
  const next = INNO_PROJECTS[(idx + 1) % INNO_PROJECTS.length];
  const agencyShare = p.total ? (p.agency / p.total) * 100 : 0;
  const related = INNO_PROJECTS.filter((x) => x.n !== p.n && (x.sector === p.sector || x.district === p.district))
    .sort((a, b) => (b.sector === p.sector) - (a.sector === p.sector))
    .slice(0, 3);
  const rankBy = (k) => [...INNO_PROJECTS].sort((a, b) => b[k] - a[k]).findIndex((x) => x.n === p.n) + 1;
  const salesPerJob = p.jobs ? p.sales / p.jobs : 0;
  const salesRatio = p.total ? p.sales / p.total : 0;

  return (
    <>
      <Seo title={{ uz: `${p.title.uz} — Гулистон ёшлар технопарки`, ru: `${p.title.uz} — Гулистанский молодёжный технопарк` }} description={p.note} />

      {/* HERO */}
      <section className="relative overflow-hidden pb-12 pt-28 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
        <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full blur-[130px]" style={{ background: `${sector?.color}30` }} />
        <div className="pointer-events-none absolute right-0 top-40 h-[360px] w-[360px] rounded-full bg-azure-600/15 blur-[130px]" />
        <div className="container relative">
          <Reveal>
            <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-400" aria-label="Breadcrumb">
              <Link to="/yonalishlar" className="hover:text-white">
                {t(L('Йўналишлар', 'Направления'))}
              </Link>
              <span className="text-slate-600">/</span>
              <Link to="/yonalishlar/ilm-fan" className="hover:text-white">
                {t(L('5. Илм-фан ва ишлаб чиқариш', '5. Наука и производство'))}
              </Link>
              <span className="text-slate-600">/</span>
              <Link to="/yonalishlar/ilm-fan#innovatsion-loyihalar" className="hover:text-white">
                {t(L('Инновацион лойиҳалар', 'Инновационные проекты'))}
              </Link>
              <span className="text-slate-600">/</span>
              <span className="text-white">№ {p.n}</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] [&>*]:min-w-0">
            <div>
              <Reveal>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="slate">
                    № {p.n} / {INNO_PROJECTS.length}
                  </Badge>
                  <span className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ color: type.color, background: `${type.color}1a` }}>
                    {t(type.label)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium" style={{ color: sector?.color, borderColor: `${sector?.color}55` }}>
                    <Icon name={sector?.icon} className="h-3.5 w-3.5" />
                    {t(sector?.label)}
                  </span>
                  <Badge tone={status.tone} dot>
                    {t(status.label)}
                  </Badge>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-5 font-display text-[clamp(22px,6vw,28px)] font-semibold leading-[1.15] text-balance sm:text-4xl lg:text-[40px]">{t(p.title)}</h1>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    { icon: User, k: L('Лойиҳа раҳбари', 'Руководитель'), v: t({ uz: p.leader }) },
                    { icon: Building2, k: L('Амалга ошираётган корхона', 'Предприятие'), v: t({ uz: p.company }) },
                    { icon: MapPin, k: L('Ҳудуд', 'Район'), v: `${t(L('Сирдарё вилояти', 'Сырдарьинская обл.'))}, ${t(district?.label)}` },
                    { icon: CalendarDays, k: L('Лойиҳа муддати', 'Срок проекта'), v: `${p.period} ${t(L('йй.', 'гг.'))}` },
                  ].map((x, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-slate-300">
                        <x.icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-slate-500">{t(x.k)}</div>
                        <div className="mt-0.5 text-sm font-semibold text-white">{x.v}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
              {p.technopark && (
                <Reveal delay={0.12}>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#a78bfa]/40 bg-[#a78bfa]/10 px-3 py-1.5 text-xs font-semibold text-[#c4b5fd]">
                    {t(L('Гулистон ёшлар технопаркида амалга оширилмоқда', 'Реализуется в Гулистанском молодёжном технопарке'))}
                  </div>
                </Reveal>
              )}
            </div>

            {/* Moliya kartasi */}
            <Reveal delay={0.15}>
              <div className="card relative overflow-hidden p-6 sm:p-7">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-leaf-400/20 blur-3xl" />
                <div className="relative">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('Лойиҳанинг умумий суммаси', 'Общая сумма проекта'))}</div>
                  <div className="mt-2 font-display text-5xl font-semibold text-white">
                    {nf(p.total)} <span className="text-lg text-slate-400">{t(MLN)}</span>
                  </div>
                  <div className="mt-6 flex h-4 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.span initial={{ width: 0 }} animate={{ width: `${agencyShare}%` }} transition={{ duration: 0.9, delay: 0.2 }} className="bg-[#34d399]" />
                    <span className="flex-1 bg-azure-500/80" />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                        {t(L('Агентлик маблағи', 'Средства агентства'))}
                      </div>
                      <div className="mt-1 font-display text-xl font-semibold text-white">{nf(p.agency)}</div>
                      <div className="text-xs text-slate-500">{Math.round(agencyShare)}%</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="h-2.5 w-2.5 rounded-full bg-azure-500" />
                        {t(L('Ўз маблағи', 'Собственные средства'))}
                      </div>
                      <div className="mt-1 font-display text-xl font-semibold text-white">{nf(p.own)}</div>
                      <div className="text-xs text-slate-500">{Math.round(100 - agencyShare)}%</div>
                    </div>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-2 border-t border-white/[0.07] pt-5">
                    <div className="rounded-2xl bg-white/[0.03] p-3">
                      <Users className="h-4 w-4 text-amberx-300" />
                      <div className="mt-1 font-display text-2xl font-semibold text-white">{p.jobs}</div>
                      <div className="text-[11px] text-slate-400">{t(L('иш ўрни (белгиланган)', 'рабочих мест (план)'))}</div>
                    </div>
                    <div className="rounded-2xl bg-white/[0.03] p-3">
                      <TrendingUp className="h-4 w-4 text-leaf-300" />
                      <div className="mt-1 font-display text-2xl font-semibold text-white">{nf(p.sales)}</div>
                      <div className="text-[11px] text-slate-400">{t(L('млн сўм сотилган маҳсулот', 'млн сум продано'))}</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* HOLAT + TAHLIL */}
      <section className="pb-16">
        <div className="container grid gap-6 lg:grid-cols-[1fr_340px] [&>*]:min-w-0">
          <div className="grid gap-6">
            <Reveal>
              <div className={cx('card p-6 sm:p-8', p.status === 'done' ? 'border-leaf-400/25' : 'border-amberx-400/25')}>
                <div className={cx('flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]', p.status === 'done' ? 'text-leaf-300' : 'text-amberx-300')}>
                  {p.status === 'done' ? <CheckCircle2 className="h-4 w-4" /> : <Loader className="h-4 w-4" />}
                  {t(L('Бажарилиш ҳолати', 'Статус выполнения'))} · {t(status.label)}
                </div>
                <p className="mt-4 text-lg leading-relaxed text-slate-100">{p.note.uz ? t(p.note) : '—'}</p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="card p-6 sm:p-8">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-cyanx-300">{t(L('Кўрсаткичлар таҳлили', 'Анализ показателей'))}</div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <MoneyTile icon={Coins} k={L('Умумий қиймат', 'Стоимость')} v={nf(p.total)} u={L('млн', 'млн')} sub={L(`29 тадан ${rankBy('total')}-ўрин`, `${rankBy('total')}-е место из 29`)} />
                  <MoneyTile icon={Wallet} k={L('Агентлик ҳиссаси', 'Доля агентства')} v={`${Math.round(agencyShare)}%`} sub={L(`Вилоят бўйича ўртача ${Math.round((INNO_TOTALS.agency / INNO_TOTALS.total) * 100)}%`, `В среднем по области ${Math.round((INNO_TOTALS.agency / INNO_TOTALS.total) * 100)}%`)} />
                  <MoneyTile icon={TrendingUp} k={L('Сотув / қиймат', 'Продажи / стоимость')} v={salesRatio ? `${nf(salesRatio, 2)}×` : '—'} sub={L('сотув ҳажмининг лойиҳа қийматига нисбати', 'отношение продаж к стоимости')} accent={salesRatio >= 1} />
                  <MoneyTile icon={Users} k={L('Сотув / 1 иш ўрни', 'Продажи / 1 раб. место')} v={salesPerJob ? nf(salesPerJob) : '—'} u={salesPerJob ? L('млн', 'млн') : null} sub={L(`Иш ўрни бўйича ${rankBy('jobs')}-ўрин`, `${rankBy('jobs')}-е место по раб. местам`)} />
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('Лойиҳа тури', 'Тип проекта'))}</div>
              <div className="mt-3 font-display text-lg font-semibold" style={{ color: type.color }}>
                {t(type.label)}
              </div>
              <p className="mt-1 text-sm text-slate-400">{t(type.hint)}</p>
              <div className="mt-4 border-t border-white/[0.07] pt-4 text-xs text-slate-500">
                {t(L('Молиялаштирувчи:', 'Финансирует:'))} <span className="text-slate-300">{t(INNO_SOURCE.agency)}</span>
              </div>
            </div>
            <div className="card p-6">
              <div className="text-sm font-semibold text-white">{t(L('Ишланма ёки ҳамкорлик бўйича', 'По разработке или партнёрству'))}</div>
              <p className="mt-1.5 text-sm text-slate-400">{t(L('Олим, тадбиркор ёки инвестор сифатида технопарк орқали боғланинг.', 'Свяжитесь через технопарк как учёный, предприниматель или инвестор.'))}</p>
              <div className="mt-4 grid gap-2">
                <Button to="/haqida#aloqa" size="sm" icon>
                  <Send className="h-4 w-4" />
                  {t(L('Боғланиш', 'Связаться'))}
                </Button>
                <Button to="/yonalishlar/ilm-fan#innovatsion-loyihalar" size="sm" variant="ghost">
                  {t(L('Барча 29 лойиҳа', 'Все 29 проектов'))}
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
              key={x.n}
              to={innoHref(x)}
              className={cx('group flex items-center gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-5 transition hover:border-white/20', i === 1 && 'sm:flex-row-reverse sm:text-right')}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl" style={{ background: `${sectorOfInno(x.sector)?.color}1f`, color: sectorOfInno(x.sector)?.color }}>
                <Icon name={sectorOfInno(x.sector)?.icon} className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1 text-xs text-slate-500 sm:inline-flex">
                  {i === 0 && <ArrowLeft className="h-3.5 w-3.5" />}№ {x.n}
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
            <SectionHead eyebrow={sector?.label} title={L('Ўхшаш лойиҳалар', 'Похожие проекты')} />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((x) => (
                <InnoCard key={x.n} p={x} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
