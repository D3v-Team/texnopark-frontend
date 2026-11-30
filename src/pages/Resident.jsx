import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BadgeCheck, Building2, CalendarDays, CheckCircle2, Coins, FileText, Hash, Landmark, MapPin, Rocket, Send, ShieldCheck, User, Users, XCircle } from 'lucide-react';
import { L, useLang } from '../i18n/LangContext';
import { Badge, Button, Reveal, SectionHead, cx } from '../components/ui';
import { Icon } from '../lib/icons';
import Seo from '../components/Seo';
import { ResCard, companyTitle, initials, projectsOfRes, resHref, sectorOfRes, usePerson } from '../components/sections/resParts';
import { InnoCard, nf } from '../components/sections/innoParts';
import { RESIDENTS, RES_SOURCE, RES_STATUS } from '../data/residents';
import { INNO_DISTRICTS } from '../data/innovationProjects';

function Row({ k, v, mono }) {
  const { t } = useLang();
  return (
    <div className="flex flex-col gap-0.5 border-b border-white/[0.05] py-3 last:border-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <dt className="text-sm text-slate-400">{t(k)}</dt>
      <dd className={cx('text-sm font-semibold text-white sm:text-right', mono && 'font-mono')}>{v}</dd>
    </div>
  );
}

export default function Resident() {
  const { stir } = useParams();
  const { t } = useLang();
  const person = usePerson();
  const idx = RESIDENTS.findIndex((r) => r.stir === stir);
  if (idx < 0) return <Navigate to="/yonalishlar/tadbirkorlar#rezidentlar" replace />;

  const r = RESIDENTS[idx];
  const sector = sectorOfRes(r.sector);
  const status = RES_STATUS[r.status];
  const projects = projectsOfRes(r);
  const pf = r.profile;
  const prev = RESIDENTS[(idx - 1 + RESIDENTS.length) % RESIDENTS.length];
  const next = RESIDENTS[(idx + 1) % RESIDENTS.length];
  const sameDirector = RESIDENTS.filter((x) => x.stir !== r.stir && x.director === r.director);
  const related = RESIDENTS.filter((x) => x.stir !== r.stir && x.sector === r.sector && !sameDirector.includes(x)).slice(0, 4);
  const region = INNO_DISTRICTS.find((d) => d.id === r.region)?.label || L('Сирдарё вилояти', 'Сырдарьинская область');
  const capitalMln = pf ? pf.capital / 1e6 : null;

  return (
    <>
      <Seo title={{ lat: `${companyTitle(r)} — Guliston yoshlar texnoparki`, ru: `${companyTitle(r)} — Гулистанский молодёжный технопарк` }} description={L(`${companyTitle(r)} — СТИР ${r.stir}`, `${companyTitle(r)} — ИНН ${r.stir}`)} />

      {/* HERO */}
      <section className="relative overflow-hidden pb-12 pt-28 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
        <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full blur-[130px]" style={{ background: `${sector.color}30` }} />
        <div className="container relative">
          <Reveal>
            <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-400" aria-label="Breadcrumb">
              <Link to="/yonalishlar" className="hover:text-white">
                {t(L('Йўналишлар', 'Направления'))}
              </Link>
              <span className="text-slate-600">/</span>
              <Link to="/yonalishlar/tadbirkorlar" className="hover:text-white">
                {t(L('6. Тадбиркорлар ва резидентлик', '6. Предприниматели и резидентство'))}
              </Link>
              <span className="text-slate-600">/</span>
              <Link to="/yonalishlar/tadbirkorlar#rezidentlar" className="hover:text-white">
                {t(L('Резидентлар', 'Резиденты'))}
              </Link>
            </nav>
          </Reveal>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.3fr_1fr] [&>*]:min-w-0">
            <div>
              <Reveal>
                <div className="flex items-center gap-5">
                  <span
                    className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl font-display text-2xl font-semibold text-white ring-1 ring-white/15 sm:h-24 sm:w-24 sm:text-3xl"
                    style={{ background: `linear-gradient(135deg, ${sector.color}66, ${sector.color}14)`, boxShadow: `0 20px 60px -20px ${sector.color}` }}
                  >
                    {initials(r.name)}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <Badge tone={status.tone} dot>
                      {t(status.label)}
                    </Badge>
                    <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium" style={{ color: sector.color, borderColor: `${sector.color}55` }}>
                      <Icon name={sector.icon} className="h-3.5 w-3.5" />
                      {t(sector.label)}
                    </span>
                    {pf?.active && (
                      <Badge tone="leaf">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t(L('Фаол', 'Активна'))}
                      </Badge>
                    )}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-6 font-display text-[clamp(26px,7vw,34px)] font-semibold leading-[1.1] text-balance sm:text-5xl">{companyTitle(r)}</h1>
                {pf?.fullName && <p className="mt-2 text-sm text-slate-500">{pf.fullName}</p>}
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    { icon: Hash, k: L('СТИР (ИНН)', 'ИНН'), v: r.stir, mono: true },
                    { icon: User, k: L('Раҳбар', 'Руководитель'), v: person(r.director) },
                    { icon: MapPin, k: L('Ҳудуд', 'Регион'), v: t(region) },
                    { icon: Building2, k: L('Ташкилий шакл', 'Форма'), v: t(L('Масъулияти чекланган жамият', 'Общество с ограниченной ответственностью')) },
                  ].map((x, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-slate-300">
                        <x.icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-slate-500">{t(x.k)}</div>
                        <div className={cx('mt-0.5 text-sm font-semibold text-white', x.mono && 'font-mono')}>{x.v}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              {pf ? (
                <div className="card relative overflow-hidden p-6 sm:p-7">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-azure-500/25 blur-3xl" />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('Солиқ тўловчи рейтинги', 'Рейтинг налогоплательщика'))}</div>
                      <span className="text-[11px] text-slate-500">{pf.date}</span>
                    </div>
                    <div className="mt-4 flex items-end gap-4">
                      <span className="font-display text-6xl font-semibold text-white">{pf.rating.grade}</span>
                      <div className="pb-2">
                        <div className="font-display text-2xl font-semibold text-azure-300">{pf.rating.score}</div>
                        <div className="text-xs text-slate-400">{t(pf.rating.label)}</div>
                      </div>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full bg-brand-grad" style={{ width: `${pf.rating.score}%` }} />
                    </div>
                    <ul className="mt-6 grid gap-2">
                      {pf.ranks.map((x, i) => (
                        <li key={i} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] px-3.5 py-2.5 text-sm">
                          <span className="text-slate-400">{t(x.l)}</span>
                          <b className="shrink-0 whitespace-nowrap font-display text-white">{nf(x.v, 0)}</b>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div className="rounded-2xl bg-white/[0.03] p-3">
                        <Users className="h-4 w-4 text-amberx-300" />
                        <div className="mt-1 font-display text-2xl font-semibold text-white">{pf.employeesNow}</div>
                        <div className="text-[11px] text-slate-400">
                          {t(L('ходим (ўртача йиллик', 'сотрудников (в среднем'))} {pf.employeesAvg})
                        </div>
                      </div>
                      <div className="rounded-2xl bg-white/[0.03] p-3">
                        <Coins className="h-4 w-4 text-leaf-300" />
                        <div className="mt-1 font-display text-2xl font-semibold text-white">{nf(capitalMln, 1)}</div>
                        <div className="text-[11px] text-slate-400">{t(L('млн сўм устав фонди', 'млн сум уставный фонд'))}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="card p-6 sm:p-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t(L('Технопарк билан ҳамкорлик', 'Сотрудничество с технопарком'))}</div>
                  <div className="mt-4 grid gap-2">
                    <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-3.5 py-3 text-sm text-slate-200">
                      <BadgeCheck className="h-4 w-4 text-leaf-400" />
                      {t(L('«Inno» технопарки резиденти', 'Резидент технопарка «Inno»'))}
                    </div>
                    <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-3.5 py-3 text-sm text-slate-200">
                      {projects.length ? <Rocket className="h-4 w-4 text-leaf-400" /> : <FileText className="h-4 w-4 text-slate-500" />}
                      {projects.length ? t(L(`Агентлик молиялаштирган ${projects.length} та лойиҳа`, `${projects.length} проект(а), профинансированный агентством`)) : t(L('Агентлик лойиҳаси қайд этилмаган', 'Проектов агентства не зафиксировано'))}
                    </div>
                  </div>
                  {projects.length > 0 && (
                    <div className="mt-5 grid grid-cols-2 gap-2 border-t border-white/[0.07] pt-5">
                      {[
                        [L('Лойиҳа қиймати', 'Стоимость проекта'), `${nf(projects.reduce((a, p) => a + p.total, 0))}`, L('млн сўм', 'млн сум')],
                        [L('Сотув ҳажми', 'Объём продаж'), `${nf(projects.reduce((a, p) => a + p.sales, 0))}`, L('млн сўм', 'млн сум')],
                        [L('Агентлик маблағи', 'Средства агентства'), `${nf(projects.reduce((a, p) => a + p.agency, 0))}`, L('млн сўм', 'млн сум')],
                        [L('Иш ўринлари', 'Рабочие места'), `${projects.reduce((a, p) => a + p.jobs, 0)}`, null],
                      ].map(([k, v, u], i) => (
                        <div key={i} className="rounded-2xl bg-white/[0.03] p-3">
                          <div className="text-[10px] uppercase tracking-wider text-slate-500">{t(k)}</div>
                          <div className="mt-1 font-display text-xl font-semibold text-white">
                            {v} {u && <span className="text-[11px] font-normal text-slate-400">{t(u)}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* TAFSILOTLAR */}
      <section className="pb-16">
        <div className="container grid gap-6 lg:grid-cols-[1fr_340px] [&>*]:min-w-0">
          <div className="grid gap-6">
            {projects.length > 0 && (
              <Reveal>
                <div className="card p-6 sm:p-8">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-leaf-300">
                    <Rocket className="h-4 w-4" />
                    {t(L('Инновацион лойиҳа (5-йўналиш)', 'Инновационный проект (направление 5)'))}
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {projects.map((p) => (
                      <InnoCard key={p.n} p={p} />
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {pf && (
              <Reveal>
                <div className="card p-6 sm:p-8">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-azure-300">
                    <Landmark className="h-4 w-4" />
                    {t(L('Рўйхатга олиш ва солиқ маълумотлари', 'Регистрационные и налоговые данные'))}
                  </div>
                  <dl className="mt-4">
                    <Row k={L('Фаолият тури (ОКЭД)', 'Вид деятельности (ОКЭД)')} v={`${pf.oked.code} — ${t(pf.oked.label)}`} />
                    <Row k={L('Тармоқ', 'Отрасль')} v={`${pf.branch.code} — ${t(pf.branch.label)}`} />
                    <Row k={L('Рўйхатдан ўтган сана', 'Дата регистрации')} v={pf.registered} />
                    <Row k={L('Қайта рўйхатдан ўтган сана', 'Дата перерегистрации')} v={pf.reregistered} />
                    <Row k={L('Рўйхатга олиш рақами', 'Регистрационный номер')} v={pf.regNo} mono />
                    <Row k={L('Устав фонди', 'Уставный фонд')} v={`${nf(pf.capital, 0)} UZS`} />
                    <Row k={L('Ташкилий-ҳуқуқий шакл', 'Организационно-правовая форма')} v={t(pf.legalForm)} />
                    <Row k={L('Корхона тоифаси', 'Категория')} v={t(pf.category)} />
                    <Row k={L('Мулк шакли', 'Форма собственности')} v={t(pf.ownership)} />
                    <Row k={L('Солиқ режими', 'Налоговый режим')} v={t(pf.taxRegime)} />
                    <Row k={L('ҚҚС гувоҳномаси', 'Свидетельство НДС')} v={pf.vatCertActive ? t(L('Фаол', 'Активно')) : '—'} />
                    <Row k={L('СОАТО', 'СОАТО')} v={t(pf.soato)} />
                    <Row k={L('Юридик манзил', 'Юридический адрес')} v={t(pf.address)} />
                  </dl>
                </div>
              </Reveal>
            )}

            {pf && (
              <Reveal>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="card p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      <Users className="h-4 w-4" />
                      {t(L('Муассислар', 'Учредители'))}
                    </div>
                    <ul className="mt-4 grid gap-3">
                      {pf.founders.map((f, i) => (
                        <li key={i}>
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-sm font-semibold text-white">{person(f.name)}</span>
                            <span className="font-display text-lg font-semibold text-azure-300">{f.share}%</span>
                          </div>
                          <div className="text-xs text-slate-500">{t(f.type)}</div>
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                            <div className="h-full rounded-full bg-azure-400" style={{ width: `${f.share}%` }} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="card p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      <ShieldCheck className="h-4 w-4" />
                      {t(L('Текширувлар', 'Проверки'))}
                    </div>
                    <ul className="mt-4 grid gap-2 text-sm">
                      {[
                        [L('Фаолият ҳолати', 'Статус'), pf.active, L('Фаолият юритаётган', 'Действующая')],
                        [L('Шубҳали корхоналар рўйхатида', 'В списке сомнительных'), !pf.suspicious, L('Йўқ', 'Нет')],
                        [L('IT-Park резиденти', 'Резидент IT-Park'), null, pf.itPark ? L('Ҳа', 'Да') : L('Йўқ', 'Нет')],
                      ].map(([k, ok, v], i) => (
                        <li key={i} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] px-3.5 py-2.5">
                          <span className="text-slate-400">{t(k)}</span>
                          <span className="flex items-center gap-1.5 font-semibold text-white">
                            {ok === true && <CheckCircle2 className="h-4 w-4 text-leaf-400" />}
                            {ok === false && <XCircle className="h-4 w-4 text-coral-400" />}
                            {t(v)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )}

            {sameDirector.length > 0 && (
              <Reveal>
                <div className="card p-6 sm:p-8">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-amberx-300">{t(L('Шу раҳбарнинг бошқа корхоналари', 'Другие компании этого руководителя'))}</div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {sameDirector.map((x) => (
                      <ResCard key={x.stir} r={x} />
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <div className="text-sm font-semibold text-white">{t(L('Корхона билан боғланиш', 'Связаться с компанией'))}</div>
              <p className="mt-1.5 text-sm text-slate-400">{t(L('Ҳамкорлик, буюртма ёки инвестиция бўйича технопарк сизни корхона билан боғлайди.', 'По вопросам партнёрства, заказа или инвестиций технопарк свяжет вас с компанией.'))}</p>
              <div className="mt-4 grid gap-2">
                <Button to="/haqida#aloqa" size="sm" icon>
                  <Send className="h-4 w-4" />
                  {t(L('Сўров юбориш', 'Отправить запрос'))}
                </Button>
                <Button to="/yonalishlar/tadbirkorlar#rezidentlar" size="sm" variant="ghost">
                  {t(L('Барча резидентлар', 'Все резиденты'))}
                </Button>
              </div>
            </div>
            <div className="card p-6 text-xs leading-relaxed text-slate-500">
              <div className="mb-2 flex items-center gap-2 text-slate-300">
                <CalendarDays className="h-4 w-4" />
                {t(L('Маълумот манбаи', 'Источник данных'))}
              </div>
              {t(pf ? RES_SOURCE.profile : RES_SOURCE.list)}
            </div>
          </aside>
        </div>
      </section>

      <section className="pb-6">
        <div className="container grid gap-3 sm:grid-cols-2">
          {[prev, next].map((x, i) => (
            <Link
              key={x.stir}
              to={resHref(x)}
              className={cx('flex items-center gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-5 transition hover:border-white/20', i === 1 && 'sm:flex-row-reverse sm:text-right')}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/[0.06] font-display text-sm font-semibold text-white">{initials(x.name)}</span>
              <span className="min-w-0">
                <span className="flex items-center gap-1 text-xs text-slate-500 sm:inline-flex">
                  {i === 0 && <ArrowLeft className="h-3.5 w-3.5" />}
                  {t(L('СТИР', 'ИНН'))} {x.stir}
                  {i === 1 && <ArrowRight className="h-3.5 w-3.5" />}
                </span>
                <span className="block truncate text-sm font-semibold text-white">{companyTitle(x)}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="section pt-10">
          <div className="container">
            <SectionHead eyebrow={sector.label} title={L('Шу соҳадаги бошқа корхоналар', 'Другие компании этой сферы')} />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((x) => (
                <ResCard key={x.stir} r={x} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
