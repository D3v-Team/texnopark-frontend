import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, Check, Coins, Hash, Send, ShoppingBag, User, Users } from 'lucide-react';
import { L, useLang } from '../i18n/LangContext';
import { Badge, Button, Reveal, SectionHead, cx } from '../components/ui';
import { Icon } from '../lib/icons';
import Seo from '../components/Seo';
import { innoxProjectSeo } from '../seo/pages';
import { MLN, ProjectCard, catOf, fmt } from '../components/sections/projectParts';
import { SEASON_PROJECTS } from '../data/innoxSeason1';
import { CONTEST_INFO } from '../data/projects2026';
import { ALL_STARTUPS } from '../data/startups2026';

/** Planshet asosidagi loyiha sahifasi (2026 ro'yxatidagi 21–46-raqamlar): /yonalishlar/tanlovlar/loyiha/:n */
export default function InnoxProject() {
  const { n } = useParams();
  const { t, lang } = useLang();
  const p = SEASON_PROJECTS.find((x) => String(x.n) === String(n));
  if (!p) return <Navigate to="/yonalishlar/tanlovlar#loyihalar" replace />;

  const c = catOf(p.cat);
  const idx = ALL_STARTUPS.findIndex((x) => x.source === 'innox' && x.n === p.n);
  const prev = ALL_STARTUPS[(idx - 1 + ALL_STARTUPS.length) % ALL_STARTUPS.length];
  const next = ALL_STARTUPS[(idx + 1) % ALL_STARTUPS.length];
  const related = ALL_STARTUPS.filter((x) => x.cat === p.cat && x.key !== ALL_STARTUPS[idx].key).slice(0, 4);
  const name = (s) => (lang === 'cyr' ? t({ lat: s }) : s);
  const isTeam = p.team?.length > 1;
  // Planshetdagi qo'shimcha ma'lumotlar
  const facts = [
    p.deadline && { k: L('Бажариш муддати', 'Срок реализации'), v: p.deadline },
    p.region && { k: L('Ҳудуд', 'Регион'), v: p.region },
    ...(p.facts || []),
  ].filter(Boolean);
  const stages = p.stagesNamed || (p.stages || []).map((sum, i) => ({ label: CONTEST_INFO.stages[i], sum }));
  const stageTotal = stages.reduce((a, s) => a + s.sum, 0);

  return (
    <>
      <Seo {...innoxProjectSeo(p)} />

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

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] [&>*]:min-w-0">
            <div>
              <Reveal>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="slate">
                    № {p.n} / {ALL_STARTUPS.length}
                  </Badge>
                  <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium" style={{ color: c?.color, borderColor: `${c?.color}55`, background: `${c?.color}14` }}>
                    <Icon name={c?.icon} className="h-3.5 w-3.5" />
                    {t(c?.label)}
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-5 font-display text-[clamp(24px,6.4vw,30px)] font-semibold leading-[1.12] text-balance sm:text-4xl lg:text-[44px]">{t(p.title)}</h1>
                {lang === 'ru' && <p className="mt-3 text-sm italic text-slate-500">{p.title.lat}</p>}
              </Reveal>
              <Reveal delay={0.15}>
                <p className="lead mt-6 max-w-2xl text-pretty">{t(p.goal)}</p>
              </Reveal>
            </div>

            <Reveal delay={0.1} y={30}>
              {p.image && (
                <div className="mb-4 overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)]">
                  <img src={p.image} alt={t(p.title)} className="aspect-[16/10] w-full object-cover" />
                </div>
              )}
              <div className="card relative overflow-hidden p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-[90px]" style={{ background: `${c?.color}35` }} />
                <div className="relative grid gap-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-slate-300">
                      {isTeam ? <Users className="h-5 w-5" /> : <User className="h-5 w-5" />}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-wider text-slate-500">{t(isTeam ? L('Жамоа', 'Команда') : L('Лойиҳа раҳбари', 'Руководитель проекта'))}</div>
                      <div className="font-semibold text-white">
                        {isTeam ? p.team.map(name).join(', ') : p.author ? name(p.author) : t(L('Технопарк жамоаси', 'Команда технопарка'))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-slate-300">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-wider text-slate-500">{t(L('Ташкилот', 'Организация'))}</div>
                      <div className="font-semibold text-white">{p.org ? t(p.org) : '—'}</div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-leaf-400/30 bg-leaf-400/[0.06] p-4">
                    <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-leaf-300">
                      <Coins className="h-3.5 w-3.5" />
                      {t(L('Сўралган маблағ', 'Запрашиваемая сумма'))}
                    </div>
                    <div className="mt-1 font-display text-3xl font-semibold text-white">
                      {p.funding ? (
                        <>
                          {fmt(p.funding, lang)} <span className="text-sm font-normal text-slate-300">{t(MLN)}</span>
                        </>
                      ) : (
                        <span className="text-base font-normal text-slate-400">{t(L('Кўрсатилмаган', 'Не указана'))}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {facts.length > 0 && (
            <Reveal delay={0.1}>
              <div className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-3">
                {facts.map((x, i) => (
                  <div key={i} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                    <div className="text-[10px] uppercase tracking-wider text-slate-500">{t(x.k)}</div>
                    <div className="mt-1.5 text-sm font-semibold text-white">{t(x.v)}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* MAZMUN + YON PANEL */}
      <section className="pb-16">
        <div className="container grid gap-8 lg:grid-cols-[1fr_340px] [&>*]:min-w-0">
          <div className="card p-6 sm:p-10">
            {lang === 'ru' && <p className="mb-6 rounded-2xl bg-white/[0.03] px-4 py-3 text-xs text-slate-400">Описание проекта приведено на узбекском языке — так, как оно указано в планшете участника.</p>}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: c?.color }}>
              <Icon name={c?.icon} className="h-4 w-4" />
              {t(L('Кутилаётган натижалар', 'Ожидаемые результаты'))}
            </div>
            <ul className="mt-5 grid gap-3">
              {p.results.map((r, i) => (
                <li key={i} className="flex items-start gap-3 rounded-2xl bg-white/[0.03] px-4 py-3.5 text-sm leading-relaxed text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf-400" />
                  {t(r)}
                </li>
              ))}
            </ul>
            {p.consumers && (
              <>
                <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-amberx-300">
                  <ShoppingBag className="h-4 w-4" />
                  {t(L('Истеъмолчилар', 'Потребители'))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{t(p.consumers)}</p>
              </>
            )}
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
            {stages.length > 0 && (
              <div className="card p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-amberx-300">
                  <Coins className="h-4 w-4" />
                  {t(L('Харажатлар сметаси', 'Смета расходов'))}
                </div>
                <ul className="mt-4 grid gap-3">
                  {stages.map((s, i) => (
                    <li key={i}>
                      <div className="flex items-baseline justify-between gap-3 text-sm">
                        <span className="text-slate-300">{i + 1}-{t(L('босқич', 'этап'))}</span>
                        <span className="font-display font-semibold text-white">
                          {fmt(s.sum, lang)} <span className="text-xs text-slate-400">{t(L('млн', 'млн'))}</span>
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <div className="h-full rounded-full bg-brand-grad" style={{ width: `${(s.sum / stageTotal) * 100}%` }} />
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-slate-500">{t(s.label)}</div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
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

      <ProjectNav prev={prev} next={next} />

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
                <ProjectCard key={x.key} p={x} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

/** Oldingi / keyingi loyiha (umumiy 46 talik ro'yxat bo'yicha) */
export function ProjectNav({ prev, next }) {
  const { t } = useLang();
  return (
    <section className="pb-6">
      <div className="container grid gap-3 sm:grid-cols-2">
        {[prev, next].map((x, i) => {
          const xc = catOf(x.cat);
          return (
            <Link
              key={x.key}
              to={x.href}
              className={cx('group flex items-center gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-white/20', i === 1 && 'sm:flex-row-reverse sm:text-right')}
            >
              {x.image ? (
                <img src={x.image} alt="" loading="lazy" className="h-16 w-20 shrink-0 rounded-xl object-cover" />
              ) : (
                <span className="grid h-16 w-20 shrink-0 place-items-center rounded-xl" style={{ background: `${xc?.color}1f`, color: xc?.color }}>
                  <Icon name={xc?.icon} className="h-6 w-6" />
                </span>
              )}
              <span className="min-w-0">
                <span className="flex items-center gap-1 text-xs text-slate-500 sm:inline-flex">
                  {i === 0 && <ArrowLeft className="h-3.5 w-3.5" />}№ {x.n}
                  {i === 1 && <ArrowRight className="h-3.5 w-3.5" />}
                </span>
                <span className="line-clamp-2 block text-sm font-semibold text-white">{t(x.title)}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
