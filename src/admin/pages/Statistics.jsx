import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Gauge, Inbox, Lock, Timer, XCircle } from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import { api } from '../../lib/api';
import { useAuth, useRolesList } from '../context';
import { T, fmtHours, fmtNum, fmtPct, fromApiLabel, monthName, todayYmd, useQuery } from '../lib';
import { SERIES, STATUS, STATUS_ORDER } from '../meta';
import { BarList, Columns, LineChart, Meter, SegmentBar } from '../charts';
import { PeriodBar, usePeriod } from '../parts';
import { Card, CardHead, Delta, Empty, ErrorBox, PageHeader, Segmented, Select, Skeleton, StatTile } from '../ui';
import { YearCard, fmtPoint } from './Dashboard';

const mapItems = (list) => (list || []).map((x) => ({ id: x.id, label: fromApiLabel(x.label), value: x.count, done: x.done }));

export default function Statistics() {
  const { t, lang } = useLang();
  const { isSuper } = useAuth();
  const navigate = useNavigate();
  const period = usePeriod('30d');
  const [roleId, setRoleId] = useState('');
  const [mode, setMode] = useState('period');
  const { roles } = useRolesList({ activeOnly: false, enabled: isSuper });

  const { range, groupBy } = period;
  const bad = range.from > range.to;
  const q = useQuery(
    () => api('/admin/statistics/appeals', { query: { from: range.from, to: range.to, group_by: groupBy, role_id: isSuper ? roleId : undefined } }),
    [range.from, range.to, groupBy, roleId],
    { enabled: !bad }
  );
  const d = q.data;
  const tot = d?.totals;
  const g = d?.previous_period?.growth || {};
  const unit = d?.period?.unit || groupBy;

  const roleOptions = useMemo(() => (roles || []).filter((r) => !r.is_super).map((r) => ({ id: r.id, label: r.name })), [roles]);
  const roleName = roleOptions.find((r) => r.id === roleId)?.label;

  return (
    <>
      <PageHeader
        title={T('Statistika', 'Статистика')}
        sub={
          isSuper
            ? roleId
              ? T(`«${roleName}» tashkiloti kesimida. Tashkilot uchun «kelgan» — unga yuborilgan vaqt.`, `По организации «${roleName}». Для организации «получено» — момент направления.`)
              : T('Butun tizim: saytdan tushgan murojaatlar va ularning taqdiri.', 'Вся система: заявки с сайта и что с ними стало.')
            : T('Faqat sizning tashkilotingizga yuborilgan murojaatlar. «Kelgan» — sizga yuborilgan vaqt.', 'Только заявки вашей организации. «Получено» — момент направления вам.')
        }
      />

      <PeriodBar period={period}>
        {isSuper && (
          <Select
            className="w-full sm:w-60"
            options={roleOptions}
            value={roleId}
            onChange={setRoleId}
            placeholder={T('Butun tizim', 'Вся система')}
            selectClassName="h-9 text-[13px]"
          />
        )}
      </PeriodBar>

      <ErrorBox error={q.error} onRetry={q.reload} className="mb-5" />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {!tot ? (
          Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-[118px] rounded-2xl" />)
        ) : (
          <>
            <StatTile label={isSuper && !roleId ? T('Tushgan', 'Поступило') : T('Kelgan', 'Получено')} value={fmtNum(tot.received, lang)} icon={Inbox} accent={SERIES[0]} delta={g.received_percent} />
            <StatTile label={T('Yopilgan', 'Закрыто')} value={fmtNum(tot.closed, lang)} icon={Lock} accent="#94a3b8" delta={g.closed_percent} />
            <StatTile label={T('Bajarildi', 'Выполнено')} value={fmtNum(tot.done, lang)} icon={CheckCircle2} accent={STATUS.done.dot} delta={g.done_percent} />
            <StatTile label={T('Rad etildi', 'Отклонено')} value={fmtNum(tot.rejected, lang)} icon={XCircle} accent={STATUS.rejected.dot} />
            <StatTile label={T('Bajarish ulushi', 'Доля выполненных')} value={fmtPct(tot.completion_rate, lang)} icon={Gauge} accent={SERIES[0]} hint={T('davrda tushganlardan', 'от поступивших')} />
            <StatTile label={T('O‘rtacha vaqt', 'Среднее время')} value={fmtHours(tot.avg_hours_to_done, lang)} icon={Timer} accent={SERIES[2]} hint={T('bajarilguncha', 'до выполнения')} />
          </>
        )}
      </div>
      {d?.previous_period && (
        <p className="mt-2 text-xs text-slate-500">
          {t(T('O‘sish — oldingi xuddi shunday davrga nisbatan', 'Рост — к предыдущему периоду такой же длины'))}: {d.previous_period.from} — {d.previous_period.to}.{' '}
          {t(T('Oldingi davr 0 bo‘lsa «—».', 'Если в прошлом периоде было 0 — «—».'))}
        </p>
      )}

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <CardHead
            title={T('Dinamika', 'Динамика')}
            sub={unit === 'month' ? T('Oylar bo‘yicha', 'По месяцам') : unit === 'week' ? T('Haftalar bo‘yicha (dushanbadan)', 'По неделям (с понедельника)') : T('Kunlar bo‘yicha', 'По дням')}
            actions={
              <Segmented
                size="sm"
                value={mode}
                onChange={setMode}
                options={[
                  { id: 'period', label: T('Har qadamda', 'За шаг') },
                  { id: 'total', label: T('Jamlanma', 'Накопительно') },
                ]}
              />
            }
          />
          <div className="px-5 pb-5 pt-4">
            {!d ? (
              <Skeleton className="h-[260px]" />
            ) : (
              <LineChart
                data={d.dynamics || []}
                series={
                  mode === 'total'
                    ? [{ key: 'total', label: T('Jami (o‘sish)', 'Итого (рост)'), color: SERIES[0] }]
                    : [
                        { key: 'received', label: isSuper && !roleId ? T('Tushgan', 'Поступило') : T('Kelgan', 'Получено'), color: SERIES[0] },
                        { key: 'done', label: T('Bajarildi', 'Выполнено'), color: SERIES[1] },
                        { key: 'closed', label: T('Yopilgan', 'Закрыто'), color: SERIES[2] },
                      ]
                }
                totals={mode === 'total' ? undefined : { received: tot?.received, done: tot?.done, closed: tot?.closed }}
                formatX={(v) => fmtPoint(v, unit, lang)}
                formatTitle={(v, row) =>
                  `${fmtPoint(v, unit, lang)}${row.growth_percent !== null && row.growth_percent !== undefined ? ` · ${row.growth_percent > 0 ? '+' : ''}${fmtPct(row.growth_percent, lang)}` : ''}`
                }
              />
            )}
          </div>
        </Card>
        <Card>
          <CardHead title={T('Holatlar', 'Статусы')} sub={T('Shu davrda tushganlarning hozirgi holati', 'Текущий статус поступивших за период')} />
          <div className="px-5 pb-5 pt-4">
            {!d ? (
              <Skeleton className="h-24" />
            ) : (
              <SegmentBar
                items={(d.by_status?.length ? d.by_status : STATUS_ORDER.map((s) => ({ id: s, count: tot?.current_state?.[s] || 0 })))
                  .filter((s) => isSuper || s.id !== 'new')
                  .map((s) => ({ id: s.id, label: STATUS[s.id]?.label || fromApiLabel(s.label), value: s.count, color: STATUS[s.id]?.dot || '#94a3b8' }))}
                onItemClick={(i) => navigate(i.id === 'new' ? '/admin/inbox' : `/admin/appeals?status=${i.id}&from=${range.from}&to=${range.to}${roleId ? `&role_id=${roleId}` : ''}`)}
              />
            )}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <Breakdown title={T('Sohalar', 'Сферы')} items={d && mapItems(d.by_sector)} onClick={(it) => navigate(`/admin/appeals?sector=${it.id}&from=${range.from}&to=${range.to}`)} />
        <Breakdown title={T('Hududlar', 'Районы')} items={d && mapItems(d.by_district)} onClick={(it) => navigate(`/admin/appeals?district=${it.id}&from=${range.from}&to=${range.to}`)} />
        <Breakdown title={T('Muammo turlari', 'Типы проблем')} items={d && mapItems(d.by_problem_type)} noDone />
        <Breakdown title={T('Byudjet', 'Бюджет')} items={d && mapItems(d.by_budget)} />
        <Breakdown title={T('Muddat', 'Срочность')} items={d && mapItems(d.by_urgency)} />
        <Card>
          <CardHead title={T('Hafta kunlari', 'Дни недели')} sub={T('Qaysi kuni ko‘proq tushadi', 'В какие дни поступает больше')} />
          <div className="px-5 pb-5 pt-4">
            {!d ? (
              <Skeleton className="h-40" />
            ) : (
              <Columns
                data={(d.by_weekday || []).map((w) => ({ ...w, label: fromApiLabel(w.name) }))}
                series={[{ key: 'count', label: T('Murojaatlar', 'Заявки'), color: SERIES[0] }]}
                formatLabel={(l) => String(t(l)).slice(0, 2)}
                labelEvery={1}
                height={170}
              />
            )}
          </div>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHead title={T('Kun soatlari', 'Часы суток')} sub={T('Toshkent vaqti bilan, qaysi soatda tushadi', 'По ташкентскому времени: в какие часы поступают')} />
        <div className="px-5 pb-5 pt-4">
          {!d ? (
            <Skeleton className="h-40" />
          ) : (
            <Columns
              data={d.by_hour || []}
              series={[{ key: 'count', label: T('Murojaatlar', 'Заявки'), color: SERIES[0] }]}
              formatLabel={(_, row) => row.hour}
              formatTitle={(row) => row.label}
              labelEvery={2}
              height={170}
            />
          )}
        </div>
      </Card>

      {isSuper && !roleId && d?.by_role && <ByRole rows={d.by_role} onPick={(id) => setRoleId(id)} />}

      <YearlySection roleId={isSuper ? roleId : ''} />
    </>
  );
}

function Breakdown({ title, items, onClick, noDone }) {
  const { t, lang } = useLang();
  return (
    <Card>
      <CardHead title={title} />
      <div className="px-5 pb-5 pt-4">
        {!items ? (
          <Skeleton className="h-40" />
        ) : (
          <BarList items={items} limit={6} onItemClick={onClick} extra={noDone ? undefined : (it) => `· ${t(T('bajarildi', 'вып.'))} ${fmtNum(it.done, lang)}`} />
        )}
      </div>
    </Card>
  );
}

function ByRole({ rows, onPick }) {
  const { t, lang } = useLang();
  const list = [...rows].sort((a, b) => b.received - a.received);
  return (
    <Card className="mt-5">
      <CardHead title={T('Tashkilotlar bo‘yicha', 'По организациям')} sub={T('Bosing — statistika shu tashkilot kesimida ochiladi', 'Нажмите — статистика откроется по организации')} />
      {!list.length ? (
        <Empty title={T('Tashkilot yo‘q', 'Нет организаций')} className="py-8" />
      ) : (
        <div className="overflow-x-auto px-2 pb-3 pt-2">
          <table className="w-full min-w-[640px] text-left text-[13px]">
            <thead>
              <tr className="text-[11px] uppercase tracking-[0.08em] text-slate-500">
                <th className="px-3 py-2 font-medium">{t(T('Tashkilot', 'Организация'))}</th>
                <th className="px-3 py-2 text-right font-medium">{t(T('Kelgan', 'Получено'))}</th>
                <th className="px-3 py-2 text-right font-medium">{t(T('Bajarildi', 'Выполнено'))}</th>
                <th className="px-3 py-2 text-right font-medium">{t(T('Rad etildi', 'Отклонено'))}</th>
                <th className="px-3 py-2 text-right font-medium">{t(T('Hozir ochiq', 'Сейчас открыто'))}</th>
                <th className="px-3 py-2 text-right font-medium">{t(T('O‘rt. vaqt', 'Ср. время'))}</th>
                <th className="w-[130px] px-3 py-2 font-medium">{t(T('Bajarish', 'Выполнение'))}</th>
              </tr>
            </thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.id} onClick={() => onPick(r.id)} className="cursor-pointer border-t border-white/[0.04] hover:bg-white/[0.03]">
                  <td className="px-3 py-2.5 font-medium text-white">{r.name}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fmtNum(r.received, lang)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fmtNum(r.done, lang)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-slate-400">{fmtNum(r.rejected, lang)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-slate-400">{fmtNum(r.open, lang)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-slate-400">{fmtHours(r.avg_hours_to_done, lang)}</td>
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

function YearlySection({ roleId }) {
  const { t, lang } = useLang();
  const thisYear = Number(todayYmd().slice(0, 4));
  const [year, setYear] = useState(thisYear);
  const q = useQuery(() => api('/admin/statistics/appeals/yearly', { query: { year, role_id: roleId || undefined } }), [year, roleId]);
  const d = q.data;
  const years = useMemo(() => {
    const ys = new Set([thisYear, ...(d?.years || []).map((y) => y.year)]);
    return [...ys].sort((a, b) => b - a);
  }, [d, thisYear]);

  return (
    <section className="mt-8">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-white">{t(T('Yillik ko‘rinish', 'Годовой обзор'))}</h2>
          <p className="text-[13px] text-slate-400">{t(T('Oyma-oy va o‘tgan yilga nisbatan o‘sish', 'По месяцам и рост к прошлому году'))}</p>
        </div>
        <Segmented value={year} onChange={setYear} options={years.map((y) => ({ id: y, label: String(y) }))} />
      </div>
      <ErrorBox error={q.error} onRetry={q.reload} className="mb-4" />
      {!d ? (
        <Skeleton className="h-[280px] rounded-2xl" />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <StatTile label={T('Yil davomida', 'За год')} value={fmtNum(d.totals?.received, lang)} delta={d.previous_year?.growth?.received_percent} deltaSuffix={T(` ${d.previous_year?.year}-yilga`, ` к ${d.previous_year?.year}`)} />
            <StatTile label={T('Bajarildi', 'Выполнено')} value={fmtNum(d.totals?.done, lang)} delta={d.previous_year?.growth?.done_percent} deltaSuffix={T(` ${d.previous_year?.year}-yilga`, ` к ${d.previous_year?.year}`)} />
            <StatTile label={T('Bajarish ulushi', 'Доля выполненных')} value={fmtPct(d.totals?.completion_rate, lang)} />
            <StatTile label={T('Oyiga o‘rtacha', 'В среднем за месяц')} value={fmtNum(d.totals?.average_per_month, lang, 1)} />
          </div>
          <YearCard year={d} />
          <Card className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-[0.08em] text-slate-500">
                  <th className="px-5 py-3 font-medium">{t(T('Oy', 'Месяц'))}</th>
                  <th className="px-3 py-3 text-right font-medium">{t(T('Tushgan', 'Поступило'))}</th>
                  <th className="px-3 py-3 text-right font-medium">{t(T('Bajarildi', 'Выполнено'))}</th>
                  <th className="px-3 py-3 text-right font-medium">{t(T('Rad etildi', 'Отклонено'))}</th>
                  <th className="px-3 py-3 text-right font-medium">{t(T('Oldingi oyga', 'К пред. месяцу'))}</th>
                  <th className="px-3 py-3 text-right font-medium">{t(T(`${d.year - 1}-yil shu oy`, `Тот же месяц ${d.year - 1}`))}</th>
                  <th className="px-5 py-3 text-right font-medium">{t(T('O‘tgan yilga', 'К прошлому году'))}</th>
                </tr>
              </thead>
              <tbody>
                {(d.months || []).map((m) => (
                  <tr key={m.month} className="border-b border-white/[0.04] last:border-0">
                    <td className="px-5 py-2.5 text-slate-200">{monthName(m.month, lang)}</td>
                    <td className="px-3 py-2.5 text-right font-medium tabular-nums text-white">{fmtNum(m.received, lang)}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{fmtNum(m.done, lang)}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-slate-400">{fmtNum(m.rejected, lang)}</td>
                    <td className="px-3 py-2.5 text-right">
                      <Delta value={m.growth_percent} />
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-slate-400">{fmtNum(m.received_previous_year, lang)}</td>
                    <td className="px-5 py-2.5 text-right">
                      <Delta value={m.growth_vs_previous_year_percent} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          {d.years?.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {d.years.map((y) => (
                <button key={y.year} type="button" onClick={() => setYear(y.year)} className="rounded-xl border border-white/[0.07] bg-ink-900/80 px-3.5 py-2 text-left hover:border-white/20">
                  <div className="text-xs text-slate-500">{y.year}</div>
                  <div className="flex items-baseline gap-2">
                    <b className="text-white tabular-nums">{fmtNum(y.received, lang)}</b>
                    <Delta value={y.growth_percent} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
