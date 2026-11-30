import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowUp, Building2, Inbox, Medal } from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import { api } from '../../lib/api';
import { T, cx, fmtHours, fmtNum, useQuery } from '../lib';
import { Meter } from '../charts';
import { PeriodBar, usePeriod } from '../parts';
import { Btn, Card, Empty, ErrorBox, PageHeader, Pill, Skeleton } from '../ui';

const COLS = [
  { key: 'name', label: T('Tashkilot', 'Организация'), align: 'left' },
  { key: 'users_count', label: T('Foydalanuvchi', 'Польз.'), hint: T('hozir', 'сейчас'), wide: true },
  { key: 'open', label: T('Ochiq', 'Открыто'), hint: T('hozir', 'сейчас') },
  { key: 'total', label: T('Jami', 'Всего'), hint: T('hozir', 'сейчас'), wide: true },
  { key: 'received', label: T('Kelgan', 'Получено'), hint: T('davrda', 'за период') },
  { key: 'done', label: T('Bajarildi', 'Выполнено'), hint: T('davrda', 'за период') },
  { key: 'rejected', label: T('Rad etildi', 'Отклонено'), hint: T('davrda', 'за период'), wide: true },
  { key: 'avg_hours_to_done', label: T('O‘rt. vaqt', 'Ср. время'), lowerBetter: true },
  { key: 'completion_rate', label: T('Bajarish', 'Выполнение') },
];

export default function RolesRating() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const period = usePeriod('30d');
  const [sort, setSort] = useState({ key: 'completion_rate', dir: 'desc' });
  const { range } = period;
  const q = useQuery(() => api('/admin/statistics/roles', { query: { from: range.from, to: range.to } }), [range.from, range.to], { enabled: range.from <= range.to });
  const d = q.data;

  const rows = useMemo(() => {
    const list = [...(d?.roles || [])];
    const { key, dir } = sort;
    list.sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (key === 'name') return dir === 'asc' ? String(av).localeCompare(bv) : String(bv).localeCompare(av);
      const an = av === null || av === undefined ? (dir === 'asc' ? Infinity : -Infinity) : av;
      const bn = bv === null || bv === undefined ? (dir === 'asc' ? Infinity : -Infinity) : bv;
      return dir === 'asc' ? an - bn : bn - an;
    });
    return list;
  }, [d, sort]);

  const toggle = (key) => setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: key === 'name' || key === 'avg_hours_to_done' ? 'asc' : 'desc' }));

  // Reyting: davrda kamida bitta murojaat olganlar orasida bajarish ulushi bo'yicha
  const podium = useMemo(
    () => [...(d?.roles || [])].filter((r) => r.received > 0).sort((a, b) => b.completion_rate - a.completion_rate || b.done - a.done).slice(0, 3),
    [d]
  );

  return (
    <>
      <PageHeader
        title={T('Tashkilotlar reytingi', 'Рейтинг организаций')}
        sub={T('Har bir tashkilot qancha murojaat oldi va qanchasini yopdi. Ustun nomini bosib saralang.', 'Сколько заявок получила и закрыла каждая организация. Сортировка — по клику на заголовок.')}
      />
      <PeriodBar period={period} noGroup />
      <ErrorBox error={q.error} onRetry={q.reload} className="mb-5" />

      {d && d.unassigned > 0 && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-azure-400/30 bg-azure-500/[0.08] px-4 py-3">
          <span className="flex items-center gap-2.5 text-sm text-slate-200">
            <Inbox className="h-4 w-4 text-azure-300" />
            {t(T(`${d.unassigned} ta murojaat hali hech kimga yuborilmagan`, `${d.unassigned} заявок ещё никому не направлены`))}
          </span>
          <Btn size="sm" variant="primary" onClick={() => navigate('/admin/inbox')}>
            {t(T('Kelib tushganlar', 'Входящие'))}
          </Btn>
        </div>
      )}

      {podium.length > 0 && (
        <div className="mb-5 grid gap-3 sm:grid-cols-3">
          {podium.map((r, i) => (
            <Card key={r.id} className="flex items-center gap-3.5 p-4">
              <span
                className={cx(
                  'grid h-10 w-10 shrink-0 place-items-center rounded-xl',
                  i === 0 ? 'bg-amberx-400/15 text-amberx-300' : i === 1 ? 'bg-slate-300/10 text-slate-200' : 'bg-[#d95926]/15 text-[#f0a27f]'
                )}
              >
                <Medal className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold text-white">{r.name}</div>
                <div className="text-xs text-slate-500">
                  {fmtNum(r.done, lang)} / {fmtNum(r.received, lang)} {t(T('bajarildi', 'выполнено'))} · {fmtHours(r.avg_hours_to_done, lang)}
                </div>
              </div>
              <b className="font-display text-xl text-white tabular-nums">{Math.round(r.completion_rate || 0)}%</b>
            </Card>
          ))}
        </div>
      )}

      <Card className="overflow-hidden">
        {!d ? (
          <div className="grid gap-2 p-5">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-10" />
            ))}
          </div>
        ) : !rows.length ? (
          <Empty
            icon={Building2}
            title={T('Hali tashkilot yo‘q', 'Организаций пока нет')}
            action={
              <Btn variant="primary" onClick={() => navigate('/admin/roles')}>
                {t(T('Tashkilot qo‘shish', 'Добавить организацию'))}
              </Btn>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {COLS.map((c) => (
                    <th key={c.key} className={cx('px-3 py-3 font-medium', c.align === 'left' ? 'text-left' : 'text-right', c.key === 'completion_rate' && 'w-[150px]', c.wide && 'hidden xl:table-cell')}>
                      <button
                        type="button"
                        onClick={() => toggle(c.key)}
                        className={cx('inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.08em] transition hover:text-white', sort.key === c.key ? 'text-white' : 'text-slate-500')}
                      >
                        {t(c.label)}
                        {sort.key === c.key && (sort.dir === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />)}
                      </button>
                      {c.hint && <div className="text-[10px] font-normal normal-case text-slate-600">{t(c.hint)}</div>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} onClick={() => navigate(`/admin/appeals?role_id=${r.id}`)} className="cursor-pointer border-b border-white/[0.04] last:border-0 hover:bg-white/[0.03]">
                    <td className="px-3 py-3">
                      <div className="font-medium text-white">{r.name}</div>
                      {!r.is_active && <Pill tone="red">{t(T('faol emas', 'неактивна'))}</Pill>}
                    </td>
                    <td className={cx('hidden px-3 py-3 text-right tabular-nums xl:table-cell', r.users_count ? 'text-slate-300' : 'text-amberx-300')}>{fmtNum(r.users_count, lang)}</td>
                    <td className="px-3 py-3 text-right tabular-nums text-white">{fmtNum(r.open, lang)}</td>
                    <td className="hidden px-3 py-3 text-right tabular-nums text-slate-400 xl:table-cell">{fmtNum(r.total, lang)}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{fmtNum(r.received, lang)}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{fmtNum(r.done, lang)}</td>
                    <td className="hidden px-3 py-3 text-right tabular-nums text-slate-400 xl:table-cell">{fmtNum(r.rejected, lang)}</td>
                    <td className="px-3 py-3 text-right tabular-nums text-slate-400">{fmtHours(r.avg_hours_to_done, lang)}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <Meter value={r.completion_rate} />
                        <span className="w-10 text-right text-xs tabular-nums text-slate-300">{Math.round(r.completion_rate || 0)}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <p className="mt-2 text-xs text-slate-500">
        {t(T('«Kelgan», «Bajarildi», «Rad etildi» — tanlangan davrda; «Ochiq» va «Jami» — hozirgi holat.', '«Получено», «Выполнено», «Отклонено» — за выбранный период; «Открыто» и «Всего» — текущее состояние.'))}
      </p>
    </>
  );
}
