import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, CircleDashed, Gauge, Hourglass, Inbox, Send, Timer, TrendingUp, Users,
} from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import { api } from '../../lib/api';
import { useAuth, useOptions } from '../context';
import { T, cx, fmtDay, fmtHours, fmtMonth, fmtMonthLong, fmtMonthShort, fmtNum, fmtPct, fmtRelative, useQuery } from '../lib';
import { SERIES, STATUS, STATUS_ORDER } from '../meta';
import { BarList, Columns, LineChart, Meter, SegmentBar } from '../charts';
export { YearCard };
import { Btn, Card, CardHead, Delta, Empty, ErrorBox, PageHeader, Skeleton, StatTile, StatusBadge } from '../ui';

export function fmtPoint(date, unit, lang) {
  if (!date) return '';
  if (unit === 'month' || String(date).length === 7) return fmtMonth(String(date), lang);
  return fmtDay(String(date).slice(0, 10), lang);
}

function greeting(t) {
  const h = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tashkent', hour: 'numeric', hour12: false }).format(new Date()));
  if (h < 5) return t(T('Xayrli tun', 'Доброй ночи'));
  if (h < 12) return t(T('Xayrli tong', 'Доброе утро'));
  if (h < 18) return t(T('Xayrli kun', 'Добрый день'));
  return t(T('Xayrli kech', 'Добрый вечер'));
}

export default function Dashboard() {
  const { t, lang } = useLang();
  const { user, isSuper } = useAuth();
  const navigate = useNavigate();
  const q = useQuery(() => api('/admin/statistics/dashboard'), [], { interval: 120_000 });
  const d = q.data;
  const ov = d?.overview?.appeals;
  const m30 = d?.last_30_days;
  const growth = m30?.previous_period?.growth || {};
  const firstName = String(user?.full_name || '').split(' ')[0];

  return (
    <>
      <PageHeader
        title={`${greeting(t)}, ${firstName}!`}
        sub={
          isSuper
            ? T('Butun tizim bo‘yicha qisqacha holat. Murojaatlar saytdan tushadi — siz ularni tashkilotlarga yuborasiz.', 'Краткая сводка по всей системе. Заявки приходят с сайта — вы направляете их в организации.')
            : T(`«${user?.role?.name}» kabineti: sizga yuborilgan murojaatlar va natijalaringiz.`, `Кабинет «${user?.role?.name}»: направленные вам заявки и ваши результаты.`)
        }
      />

      <ErrorBox error={q.error} onRetry={q.reload} className="mb-5" />

      {/* Diqqat talab qiladigan narsa */}
      {ov && isSuper && ov.new > 0 && (
        <ActionBanner
          icon={Inbox}
          tone="blue"
          title={T(`${ov.new} ta murojaat yuborilishini kutmoqda`, `${ov.new} заявок ждут распределения`)}
          text={T('Ularni ko‘rib chiqib, tegishli tashkilotga yuboring.', 'Изучите и направьте в подходящую организацию.')}
          cta={T('Kelib tushganlar', 'Входящие')}
          onClick={() => navigate('/admin/inbox')}
        />
      )}
      {ov && !isSuper && ov.assigned > 0 && (
        <ActionBanner
          icon={Send}
          tone="violet"
          title={T(`${ov.assigned} ta yangi topshiriq`, `${ov.assigned} новых поручений`)}
          text={T('Sizga yuborilgan, lekin hali boshlanmagan murojaatlar.', 'Направлены вам, но работа ещё не начата.')}
          cta={T('Ko‘rish', 'Открыть')}
          onClick={() => navigate('/admin/appeals?status=assigned')}
        />
      )}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {!ov ? (
          [0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-[118px] rounded-2xl" />)
        ) : (
          <>
            {isSuper ? (
              <StatTile label={T('Yangi, yuborilmagan', 'Новые, не направлены')} value={fmtNum(ov.new, lang)} icon={Inbox} accent={STATUS.new.dot} hint={T('hozir', 'сейчас')} onClick={() => navigate('/admin/inbox')} />
            ) : (
              <StatTile label={T('Yangi topshiriqlar', 'Новые поручения')} value={fmtNum(ov.assigned, lang)} icon={Send} accent={STATUS.assigned.dot} hint={T('boshlanmagan', 'не начаты')} onClick={() => navigate('/admin/appeals?status=assigned')} />
            )}
            <StatTile
              label={T('Ishda (ochiq)', 'В работе (открытые)')}
              value={fmtNum(ov.open, lang)}
              icon={CircleDashed}
              accent={STATUS.in_progress.dot}
              hint={T(`jarayonda ${ov.in_progress} · kutilmoqda ${ov.pending}`, `в работе ${ov.in_progress} · ожидание ${ov.pending}`)}
              onClick={() => navigate('/admin/appeals?status=in_progress')}
            />
            <StatTile
              label={isSuper ? T('30 kunda tushgan', 'Поступило за 30 дней') : T('30 kunda kelgan', 'Получено за 30 дней')}
              value={fmtNum(ov.received_30d, lang)}
              icon={TrendingUp}
              accent="#3987e5"
              delta={growth.received_percent}
              deltaSuffix={T(' oldingi 30 kunga', ' к пред. 30 дн.')}
            />
            <StatTile
              label={T('30 kunda bajarildi', 'Выполнено за 30 дней')}
              value={fmtNum(ov.done_30d, lang)}
              icon={CheckCircle2}
              accent={STATUS.done.dot}
              delta={growth.done_percent}
              deltaSuffix={T(' oldingi 30 kunga', ' к пред. 30 дн.')}
            />
          </>
        )}
      </div>

      {ov && (
        <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-3 sm:gap-4">
          <MiniMetric icon={Gauge} label={T('Bajarish ulushi', 'Доля выполненных')} value={fmtPct(ov.completion_rate, lang)} meter={ov.completion_rate} hint={T(`yopilganlar ichida muvaffaqiyatli: ${fmtPct(ov.success_rate, lang)}`, `успешных среди закрытых: ${fmtPct(ov.success_rate, lang)}`)} />
          <MiniMetric icon={Timer} label={T('O‘rtacha bajarish vaqti', 'Среднее время выполнения')} value={fmtHours(ov.avg_hours_to_done, lang)} hint={T('yuborilgandan bajarilguncha', 'от назначения до выполнения')} />
          <MiniMetric
            icon={Hourglass}
            label={T('Ochiq murojaatlar yoshi', 'Возраст открытых заявок')}
            value={ov.avg_open_age_days === null || ov.avg_open_age_days === undefined ? '—' : `${fmtNum(ov.avg_open_age_days, lang, 1)} ${t(T('kun', 'дн'))}`}
            hint={T('o‘rtacha, hozirgi holat', 'в среднем, сейчас')}
          />
        </div>
      )}

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <CardHead
            title={T('Oxirgi 30 kun', 'Последние 30 дней')}
            sub={isSuper ? T('Tushgan va bajarilgan murojaatlar, kunlar bo‘yicha', 'Поступившие и выполненные заявки по дням') : T('Sizga kelgan va bajarilgan murojaatlar', 'Полученные и выполненные заявки')}
            actions={
              <Btn size="sm" variant="ghost" onClick={() => navigate('/admin/statistics')}>
                {t(T('Batafsil', 'Подробнее'))}
                <ArrowRight className="h-3.5 w-3.5" />
              </Btn>
            }
          />
          <div className="px-5 pb-5 pt-4">
            {m30 ? (
              <LineChart
                data={m30.dynamics || []}
                series={[
                  { key: 'received', label: isSuper ? T('Tushgan', 'Поступило') : T('Kelgan', 'Получено'), color: SERIES[0] },
                  { key: 'done', label: T('Bajarildi', 'Выполнено'), color: SERIES[1] },
                ]}
                totals={{ received: m30.totals?.received, done: m30.totals?.done }}
                formatX={(v) => fmtPoint(v, m30.period?.unit, lang)}
                formatTitle={(v) => fmtPoint(v, m30.period?.unit, lang)}
              />
            ) : (
              <Skeleton className="h-[260px]" />
            )}
          </div>
        </Card>

        <Card>
          <CardHead title={T('Hozirgi holat', 'Текущее состояние')} sub={T('Barcha murojaatlar holatlar bo‘yicha', 'Все заявки по статусам')} />
          <div className="px-5 pb-5 pt-4">
            {ov ? (
              <SegmentBar
                items={STATUS_ORDER.filter((s) => isSuper || s !== 'new').map((s) => ({ id: s, label: STATUS[s].label, value: ov[s] || 0, color: STATUS[s].dot }))}
                onItemClick={(i) => navigate(i.id === 'new' ? '/admin/inbox' : `/admin/appeals?status=${i.id}`)}
              />
            ) : (
              <Skeleton className="h-24" />
            )}
            {ov && (
              <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4 text-[13px]">
                <span className="text-slate-400">{t(T('Jami murojaatlar', 'Всего заявок'))}</span>
                <b className="font-display text-lg text-white tabular-nums">{fmtNum(ov.total, lang)}</b>
              </div>
            )}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <LatestAppeals items={d?.latest_appeals} loading={!d} />
        <Card>
          <CardHead title={T('Sohalar', 'Сферы')} sub={T('Oxirgi 30 kun', 'Последние 30 дней')} />
          <div className="px-5 pb-5 pt-4">
            {m30 ? (
              <BarList
                items={(m30.by_sector || []).map((s) => ({ id: s.id, label: { lat: s.label?.uz, ru: s.label?.ru }, value: s.count, done: s.done }))}
                extra={(it) => `· ${t(T('bajarildi', 'вып.'))} ${fmtNum(it.done, lang)}`}
                limit={6}
              />
            ) : (
              <Skeleton className="h-40" />
            )}
          </div>
        </Card>
      </div>

      {d?.year && <YearCard year={d.year} />}

      {isSuper && d && (
        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <RolesTable rows={d.by_role} />
          <VisitsMini v={d.visits_last_30_days} />
        </div>
      )}
    </>
  );
}

function ActionBanner({ icon: Icon, tone, title, text, cta, onClick }) {
  const { t } = useLang();
  return (
    <div
      className={cx(
        'mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3.5',
        tone === 'violet' ? 'border-[#9085e9]/30 bg-[#9085e9]/[0.08]' : 'border-azure-400/30 bg-azure-500/[0.08]'
      )}
    >
      <div className="flex items-start gap-3">
        <span className={cx('grid h-9 w-9 shrink-0 place-items-center rounded-xl', tone === 'violet' ? 'bg-[#9085e9]/20 text-[#C9C1FF]' : 'bg-azure-500/20 text-azure-300')}>
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <div>
          <div className="text-sm font-semibold text-white">{t(title)}</div>
          <div className="text-[13px] text-slate-400">{t(text)}</div>
        </div>
      </div>
      <Btn variant="primary" onClick={onClick}>
        {t(cta)}
        <ArrowRight className="h-4 w-4" />
      </Btn>
    </div>
  );
}

function MiniMetric({ icon: Icon, label, value, hint, meter }) {
  const { t } = useLang();
  return (
    <Card className="flex items-start gap-3.5 p-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-slate-300">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] text-slate-400">{t(label)}</div>
        <div className="mt-0.5 font-display text-xl font-semibold text-white tabular-nums">{value}</div>
        {meter !== undefined && <Meter value={meter} className="mt-2" />}
        {hint && <div className="mt-1.5 text-xs text-slate-500">{t(hint)}</div>}
      </div>
    </Card>
  );
}

function LatestAppeals({ items, loading }) {
  const { t, lang } = useLang();
  const { label } = useOptions();
  const { isSuper } = useAuth();
  const navigate = useNavigate();
  return (
    <Card>
      <CardHead
        title={T('So‘nggi murojaatlar', 'Последние заявки')}
        actions={
          <Btn size="sm" variant="ghost" onClick={() => navigate('/admin/appeals')}>
            {t(T('Barchasi', 'Все'))}
            <ArrowRight className="h-3.5 w-3.5" />
          </Btn>
        }
      />
      <div className="px-2 pb-2 pt-3">
        {loading ? (
          <div className="grid gap-2 px-3 pb-3">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12" />
            ))}
          </div>
        ) : !items?.length ? (
          <Empty icon={Inbox} title={T('Hozircha murojaat yo‘q', 'Заявок пока нет')} className="py-10" />
        ) : (
          <ul>
            {items.map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  onClick={() => navigate(`/admin/appeals/${a.id}`, { state: { from: '/admin' } })}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/[0.04]"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: STATUS[a.status]?.dot }} aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-medium text-white">{a.title}</span>
                    <span className="block truncate text-xs text-slate-500">
                      <span className="font-mono">{a.number}</span> · {a.company} · {t(label('sectors', a.sector))}
                      {isSuper && a.role_name ? ` · ${a.role_name}` : ''}
                    </span>
                  </span>
                  <span className="hidden shrink-0 sm:block">
                    <StatusBadge status={a.status} size="sm" />
                  </span>
                  <span className="w-20 shrink-0 text-right text-xs text-slate-500">{fmtRelative(isSuper ? a.created_at : a.assigned_at || a.created_at, lang)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}

function YearCard({ year }) {
  const { t, lang } = useLang();
  return (
    <Card className="mt-5">
      <CardHead
        title={T(`${year.year}-yil oyma-oy`, `${year.year} год по месяцам`)}
        sub={T('Tushgan va bajarilgan murojaatlar', 'Поступившие и выполненные заявки')}
        actions={
          <div className="flex flex-wrap items-center gap-4 text-right text-xs">
            <div>
              <div className="text-slate-500">{t(T('Yil jami', 'Итого за год'))}</div>
              <div className="font-display text-lg font-semibold text-white tabular-nums">{fmtNum(year.totals?.received, lang)}</div>
            </div>
            <div>
              <div className="text-slate-500">{t(T(`${year.previous_year?.year}-yilga nisbatan`, `к ${year.previous_year?.year} году`))}</div>
              <Delta value={year.previous_year?.growth?.received_percent} className="text-sm" />
            </div>
          </div>
        }
      />
      <div className="px-5 pb-5 pt-4">
        <Columns
          data={(year.months || []).map((m) => ({ ...m, label: m.name }))}
          series={[
            { key: 'received', label: T('Tushgan', 'Поступило'), color: SERIES[0] },
            { key: 'done', label: T('Bajarildi', 'Выполнено'), color: SERIES[1] },
          ]}
          formatLabel={(_, m) => fmtMonthShort(year.year, m.month, lang)}
          formatTitle={(m) => fmtMonthLong(year.year, m.month, lang)}
          labelEvery={1}
          height={190}
        />
      </div>
    </Card>
  );
}

function RolesTable({ rows }) {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const list = [...(rows || [])].sort((a, b) => b.open - a.open || b.total - a.total);
  return (
    <Card>
      <CardHead
        title={T('Tashkilotlar kesimida', 'По организациям')}
        sub={T('Kim qancha oldi va qanchasini yopdi (30 kun)', 'Кто сколько получил и закрыл (30 дней)')}
        actions={
          <Btn size="sm" variant="ghost" onClick={() => navigate('/admin/statistics/roles')}>
            {t(T('Reyting', 'Рейтинг'))}
            <ArrowRight className="h-3.5 w-3.5" />
          </Btn>
        }
      />
      {!list.length ? (
        <Empty icon={Users} title={T('Hali tashkilot yo‘q', 'Организаций пока нет')} text={T('«Tashkilotlar» bo‘limida universitet va bo‘limlarni qo‘shing.', 'Добавьте вузы и отделы в разделе «Организации».')} className="py-10" />
      ) : (
        <div className="overflow-x-auto px-2 pb-3 pt-2">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="text-[11px] uppercase tracking-[0.08em] text-slate-500">
                <th className="px-3 py-2 font-medium">{t(T('Tashkilot', 'Организация'))}</th>
                <th className="px-3 py-2 text-right font-medium">{t(T('Ochiq', 'Открыто'))}</th>
                <th className="px-3 py-2 text-right font-medium">{t(T('Kelgan', 'Получено'))}</th>
                <th className="px-3 py-2 text-right font-medium">{t(T('Bajarildi', 'Выполнено'))}</th>
                <th className="w-[120px] px-3 py-2 font-medium">{t(T('Ulush', 'Доля'))}</th>
              </tr>
            </thead>
            <tbody>
              {list.slice(0, 8).map((r) => (
                <tr key={r.id} onClick={() => navigate(`/admin/appeals?role_id=${r.id}`)} className="cursor-pointer border-t border-white/[0.04] hover:bg-white/[0.03]">
                  <td className="max-w-[220px] truncate px-3 py-2.5 font-medium text-white">
                    {r.name}
                    {!r.is_active && <span className="ml-1.5 text-xs text-slate-500">({t(T('faol emas', 'неактивна'))})</span>}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-slate-200">{fmtNum(r.open, lang)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-slate-400">{fmtNum(r.received, lang)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-slate-400">{fmtNum(r.done, lang)}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <Meter value={r.completion_rate} />
                      <span className="w-9 text-right text-xs tabular-nums text-slate-400">{Math.round(r.completion_rate || 0)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

function VisitsMini({ v }) {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  if (!v) return null;
  const tt = v.totals || {};
  return (
    <Card>
      <CardHead
        title={T('Sayt tashriflari', 'Посещаемость сайта')}
        sub={T('Oxirgi 30 kun', 'Последние 30 дней')}
        actions={
          <Btn size="sm" variant="ghost" onClick={() => navigate('/admin/statistics/visits')}>
            {t(T('Batafsil', 'Подробнее'))}
            <ArrowRight className="h-3.5 w-3.5" />
          </Btn>
        }
      />
      <div className="grid grid-cols-3 gap-3 px-5 pt-4">
        <div>
          <div className="text-xs text-slate-500">{t(T('Tashriflar', 'Визиты'))}</div>
          <div className="font-display text-lg font-semibold text-white tabular-nums">{fmtNum(tt.visits, lang)}</div>
          <Delta value={v.previous_period?.growth?.visits_percent} />
        </div>
        <div>
          <div className="text-xs text-slate-500">{t(T('Noyob', 'Уникальные'))}</div>
          <div className="font-display text-lg font-semibold text-white tabular-nums">{fmtNum(tt.unique_visitors, lang)}</div>
          <Delta value={v.previous_period?.growth?.unique_visitors_percent} />
        </div>
        <div>
          <div className="text-xs text-slate-500">{t(T('Arizaga o‘tish', 'Конверсия'))}</div>
          <div className="font-display text-lg font-semibold text-white tabular-nums">{fmtPct(tt.visit_to_appeal_rate, lang)}</div>
          <span className="text-xs text-slate-500">
            {fmtNum(tt.appeals, lang)} {t(T('ariza', 'заявок'))}
          </span>
        </div>
      </div>
      <div className="px-5 pb-5 pt-4">
        <LineChart
          data={v.dynamics || []}
          series={[{ key: 'visits', label: T('Tashriflar', 'Визиты'), color: SERIES[0] }]}
          height={150}
          formatX={(d) => fmtDay(d, lang)}
          formatTitle={(d) => fmtDay(d, lang, true)}
        />
      </div>
    </Card>
  );
}
