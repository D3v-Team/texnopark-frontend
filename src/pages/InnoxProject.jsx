import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, Check, Coins, Rocket, Send, User, Users } from 'lucide-react';
import { L, useLang } from '../i18n/LangContext';
import { Badge, Button, Reveal, SectionHead, cx } from '../components/ui';
import { Icon } from '../lib/icons';
import Seo from '../components/Seo';
import { innoxProjectSeo } from '../seo/pages';
import { fmt, MLN } from '../components/sections/projectParts';
import { SeasonCard, SeasonCatChip, useAuthor } from '../components/sections/InnoxSeason';
import { INNOX_SEASON, SEASON_PROJECTS, seasonCatOf, seasonHref } from '../data/innoxSeason1';

const VIOLET = '#a78bfa';

export default function InnoxProject() {
  const { n } = useParams();
  const { t, lang } = useLang();
  const author = useAuthor();
  const idx = SEASON_PROJECTS.findIndex((p) => String(p.n) === String(n));
  if (idx < 0) return <Navigate to="/innox#mavsum" replace />;

  const p = SEASON_PROJECTS[idx];
  const c = seasonCatOf(p.cat);
  const prev = SEASON_PROJECTS[(idx - 1 + SEASON_PROJECTS.length) % SEASON_PROJECTS.length];
  const next = SEASON_PROJECTS[(idx + 1) % SEASON_PROJECTS.length];
  const related = SEASON_PROJECTS.filter((x) => x.cat === p.cat && x.n !== p.n).slice(0, 4);
  const seasonLabel = L(`${INNOX_SEASON.year} · ${INNOX_SEASON.season}-мавсум`, `${INNOX_SEASON.year} · ${INNOX_SEASON.season}-й сезон`);

  return (
    <>
      <Seo {...innoxProjectSeo(p)} />

      {/* HERO */}
      <section className="relative overflow-hidden pb-12 pt-28 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
        <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full blur-[130px]" style={{ background: `${c?.color}30` }} />
        <div className="pointer-events-none absolute right-0 top-40 h-[360px] w-[360px] rounded-full bg-[#a78bfa]/15 blur-[130px]" />
        <div className="container relative">
          <Reveal>
            <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-400" aria-label="Breadcrumb">
              <Link to="/yonalishlar" className="hover:text-white">
                {t(L('Йўналишлар', 'Направления'))}
              </Link>
              <span className="text-slate-600">/</span>
              <Link to="/innox" className="hover:text-white">
                {t(L('3. InnoX', '3. InnoX'))}
              </Link>
              <span className="text-slate-600">/</span>
              <Link to="/innox#mavsum" className="hover:text-white">
                {t(seasonLabel)}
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
                    № {p.n} / {SEASON_PROJECTS.length}
                  </Badge>
                  <SeasonCatChip cat={p.cat} />
                  <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium" style={{ color: VIOLET, borderColor: `${VIOLET}55`, background: `${VIOLET}14` }}>
                    <Rocket className="h-3.5 w-3.5" />
                    InnoX · {t(seasonLabel)}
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
              <div className="card relative overflow-hidden p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-[90px]" style={{ background: `${c?.color}35` }} />
                <div className="relative grid gap-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-slate-300">
                      {p.team?.length > 1 ? <Users className="h-5 w-5" /> : <User className="h-5 w-5" />}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-wider text-slate-500">
                        {t(p.team?.length > 1 ? L('Жамоа', 'Команда') : L('Лойиҳа муаллифи', 'Автор проекта'))}
                      </div>
                      {p.team?.length > 1 ? (
                        <div className="font-semibold text-white">{p.team.map((m) => author(m)).join(', ')}</div>
                      ) : (
                        <div className="font-semibold text-white">{p.author ? author(p.author) : t(L('Технопарк жамоаси', 'Команда технопарка'))}</div>
                      )}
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
                        <span className="text-base font-normal text-slate-400">{t(L('Планшетда кўрсатилмаган', 'В планшете не указана'))}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {p.facts?.length > 0 && (
            <Reveal delay={0.1}>
              <div className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-3">
                {p.facts.map((x, i) => (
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
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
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
                <Button to="/innox#royxat" size="sm" variant="ghost">
                  {t(L('InnoX га рўйхатдан ўтиш', 'Регистрация в InnoX'))}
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
              to={seasonHref(x)}
              className={cx('group flex items-center gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-white/20', i === 1 && 'sm:flex-row-reverse sm:text-right')}
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl" style={{ background: `${seasonCatOf(x.cat)?.color}1f`, color: seasonCatOf(x.cat)?.color }}>
                <Icon name={seasonCatOf(x.cat)?.icon} className="h-6 w-6" />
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
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHead eyebrow={c?.label} title={L('Шу йўналишдаги бошқа лойиҳалар', 'Другие проекты этого направления')} />
              <Button to="/innox#mavsum" variant="ghost" icon>
                {t(L(`Барча ${SEASON_PROJECTS.length} та лойиҳа`, `Все ${SEASON_PROJECTS.length} проектов`))}
              </Button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((x) => (
                <SeasonCard key={x.n} p={x} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
