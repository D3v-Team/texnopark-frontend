import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Building2, CalendarRange, FilterX, Inbox, Paperclip, Search, Send, SlidersHorizontal } from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import { api } from '../../lib/api';
import { useAuth, useCounts, useOptions, useRolesList } from '../context';
import { T, cx, fmtDateTime, fmtNum, fmtRelative, useDebounced, useQuery } from '../lib';
import { STATUS } from '../meta';
import { AssignDialog } from '../parts';
import { Btn, Card, Empty, ErrorBox, PageHeader, Pagination, Select, Skeleton, StatusBadge, Tabs } from '../ui';

const LIMIT = 20;

export default function Appeals({ inbox = false }) {
  const { t, lang } = useLang();
  const { isSuper } = useAuth();
  const { counts, reload: reloadCounts } = useCounts();
  const { list: opts, label } = useOptions();
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(() => ['sector', 'district', 'role_id', 'from', 'to'].some((k) => params.get(k)));
  const [assignFor, setAssignFor] = useState(null);
  const { roles } = useRolesList({ activeOnly: false, enabled: isSuper });

  const get = (k) => params.get(k) || '';
  const status = inbox ? 'new' : get('status');
  const page = Math.max(1, Number(get('page')) || 1);
  const filters = { sector: get('sector'), district: get('district'), role_id: isSuper ? get('role_id') : '', from: get('from'), to: get('to') };

  // Qidiruv: maydon darhol yangilanadi, so'rov — 350 ms kechikish bilan
  const [searchInput, setSearchInput] = useState(get('search'));
  const search = useDebounced(searchInput.trim(), 350);
  useEffect(() => {
    if (search !== get('search')) update({ search }, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  function update(patch, resetPage = true) {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (resetPage) next.delete('page');
    setParams(next, { replace: true });
  }

  const query = useQuery(
    () => api('/admin/appeals', { query: { page, limit: LIMIT, status, search: get('search'), ...filters } }),
    [page, status, params.toString()],
    { interval: 60_000 }
  );

  useEffect(() => {
    reloadCounts();
  }, [reloadCounts]);

  const tabs = useMemo(() => {
    const c = counts || {};
    if (isSuper) {
      return [
        { id: '', label: T('Barchasi', 'Все'), count: c.total },
        { id: 'new', label: STATUS.new.label, count: c.new, highlight: true },
        { id: 'assigned', label: STATUS.assigned.label, count: c.assigned },
        { id: 'in_progress', label: STATUS.in_progress.label, count: c.in_progress },
        { id: 'pending', label: STATUS.pending.label, count: c.pending },
        { id: 'done', label: STATUS.done.label, count: c.done },
        { id: 'rejected', label: STATUS.rejected.label, count: c.rejected },
      ];
    }
    return [
      { id: '', label: T('Barchasi', 'Все'), count: c.total },
      { id: 'assigned', label: T('Yangi topshiriqlar', 'Новые поручения'), count: c.assigned, highlight: true },
      { id: 'in_progress', label: STATUS.in_progress.label, count: c.in_progress },
      { id: 'pending', label: STATUS.pending.label, count: c.pending },
      { id: 'done', label: STATUS.done.label, count: c.done },
      { id: 'rejected', label: STATUS.rejected.label, count: c.rejected },
    ];
  }, [counts, isSuper]);

  const activeFilters = Object.values(filters).filter(Boolean).length + (get('search') ? 1 : 0);
  const data = query.data;
  const records = data?.records || [];

  const open = (a) => navigate(`/admin/appeals/${a.id}`, { state: { from: location.pathname + location.search } });

  const roleOptions = useMemo(
    () => (roles || []).filter((r) => !r.is_super).map((r) => ({ id: r.id, label: r.is_active ? r.name : `${r.name} (${t(T('faol emas', 'неактивна'))})` })),
    [roles, t]
  );

  return (
    <>
      <PageHeader
        title={inbox ? T('Kelib tushganlar', 'Входящие') : isSuper ? T('Barcha murojaatlar', 'Все заявки') : T('Murojaatlar', 'Заявки')}
        sub={
          inbox
            ? T(
                'Saytdan tushgan, hali hech kimga yuborilmagan murojaatlar. Har birini tegishli tashkilotga yuboring.',
                'Заявки с сайта, которые ещё никому не направлены. Направьте каждую в подходящую организацию.'
              )
            : isSuper
              ? T('Tizimdagi barcha murojaatlar: kim qaysi bosqichda ishlayapti.', 'Все заявки в системе: кто и на каком этапе.')
              : T('Sizning tashkilotingizga yuborilgan murojaatlar.', 'Заявки, направленные в вашу организацию.')
        }
      />

      {!inbox && <Tabs tabs={tabs} value={status} onChange={(id) => update({ status: id })} />}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={t(T('Raqam, korxona, muammo, ism yoki telefon…', 'Номер, компания, проблема, имя или телефон…'))}
            className="h-10 w-full rounded-xl border border-white/10 bg-ink-900/80 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-cyanx-400/70 focus:outline-none focus:ring-4 focus:ring-cyanx-400/10"
            maxLength={100}
          />
        </div>
        <Btn variant={showFilters ? 'secondary' : 'ghost'} icon={SlidersHorizontal} onClick={() => setShowFilters((s) => !s)}>
          {t(T('Filtrlar', 'Фильтры'))}
          {activeFilters > 0 && <span className="rounded-md bg-azure-500 px-1.5 text-[11px] text-white">{activeFilters}</span>}
        </Btn>
        {activeFilters > 0 && (
          <Btn
            variant="ghost"
            icon={FilterX}
            onClick={() => {
              setSearchInput('');
              const next = new URLSearchParams();
              if (status && !inbox) next.set('status', status);
              setParams(next, { replace: true });
            }}
          >
            {t(T('Tozalash', 'Сбросить'))}
          </Btn>
        )}
      </div>

      {showFilters && (
        <Card className="mt-3 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <Select label={T('Soha', 'Сфера')} options={opts.sectors} value={filters.sector} onChange={(v) => update({ sector: v })} placeholder={T('Barcha sohalar', 'Все сферы')} />
          <Select label={T('Hudud', 'Район')} options={opts.districts} value={filters.district} onChange={(v) => update({ district: v })} placeholder={T('Barcha hududlar', 'Все районы')} />
          {isSuper && !inbox && (
            <Select label={T('Tashkilot', 'Организация')} options={roleOptions} value={filters.role_id} onChange={(v) => update({ role_id: v })} placeholder={T('Barcha tashkilotlar', 'Все организации')} />
          )}
          <div className="flex flex-col gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-300">
              <CalendarRange className="h-3.5 w-3.5 text-slate-500" />
              {t(T('Tushgan sana', 'Дата поступления'))}
            </span>
            <div className="flex items-center gap-1.5">
              <input
                type="date"
                value={filters.from}
                max={filters.to || undefined}
                onChange={(e) => update({ from: e.target.value })}
                className="h-10 min-w-0 flex-1 rounded-xl border border-white/10 bg-ink-950/60 px-2 text-[13px] text-white [color-scheme:dark]"
              />
              <span className="text-slate-600">—</span>
              <input
                type="date"
                value={filters.to}
                min={filters.from || undefined}
                onChange={(e) => update({ to: e.target.value })}
                className="h-10 min-w-0 flex-1 rounded-xl border border-white/10 bg-ink-950/60 px-2 text-[13px] text-white [color-scheme:dark]"
              />
            </div>
          </div>
        </Card>
      )}

      <ErrorBox error={query.error} onRetry={query.reload} className="mt-4" />

      <Card className="mt-4 overflow-hidden">
        {query.loading && !data ? (
          <div className="grid gap-px">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
            ))}
          </div>
        ) : !records.length ? (
          <Empty
            icon={inbox ? Inbox : Search}
            title={
              inbox
                ? T('Hammasi yuborilgan', 'Всё распределено')
                : activeFilters
                  ? T('Hech narsa topilmadi', 'Ничего не найдено')
                  : T('Hozircha murojaat yo‘q', 'Заявок пока нет')
            }
            text={
              inbox
                ? T('Yangi murojaat tushganda shu yerda ko‘rinadi va menyuda belgi chiqadi.', 'Новые заявки появятся здесь, а в меню — значок.')
                : activeFilters
                  ? T('Filtrlarni o‘zgartirib ko‘ring.', 'Попробуйте изменить фильтры.')
                  : null
            }
          />
        ) : (
          <>
            {/* Desktop jadval */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full table-fixed text-left text-sm">
                <colgroup>
                  <col className="w-[150px]" />
                  <col />
                  <col className="hidden w-[190px] xl:table-column" />
                  {isSuper && !inbox && <col className="w-[180px]" />}
                  {!inbox && <col className="w-[130px]" />}
                  <col className={inbox ? 'w-[140px]' : 'w-[120px]'} />
                </colgroup>
                <thead>
                  <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-[0.08em] text-slate-500">
                    <th className="px-5 py-3 font-medium">{t(T('Raqam', 'Номер'))}</th>
                    <th className="px-3 py-3 font-medium">{t(T('Muammo', 'Проблема'))}</th>
                    <th className="hidden px-3 py-3 font-medium xl:table-cell">{t(T('Soha · hudud', 'Сфера · район'))}</th>
                    {isSuper && !inbox && <th className="px-3 py-3 font-medium">{t(T('Tashkilot', 'Организация'))}</th>}
                    {!inbox && <th className="px-3 py-3 font-medium">{t(T('Holat', 'Статус'))}</th>}
                    <th className="px-5 py-3 text-right font-medium">{inbox ? '' : t(isSuper ? T('Tushgan', 'Поступила') : T('Yuborilgan', 'Направлена'))}</th>
                  </tr>
                </thead>
                <tbody className={cx('transition-opacity', query.loading && 'opacity-60')}>
                  {records.map((a) => {
                    const date = isSuper ? a.created_at : a.assigned_at || a.created_at;
                    const fresh = !isSuper && a.status === 'assigned';
                    return (
                      <tr
                        key={a.id}
                        onClick={() => open(a)}
                        className={cx('group cursor-pointer border-b border-white/[0.04] transition last:border-0 hover:bg-white/[0.03]', fresh && 'bg-[#9085e9]/[0.05]')}
                      >
                        <td className="whitespace-nowrap px-5 py-3.5 align-top">
                          <div className="flex items-center gap-2 font-mono text-[13px] text-slate-200">
                            {fresh && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A99BF5]" title={t(T('Yangi', 'Новая'))} />}
                            {a.number}
                          </div>
                          {inbox && <div className="mt-1 text-xs text-slate-500">{fmtRelative(a.created_at, lang)}</div>}
                        </td>
                        <td className="min-w-0 px-3 py-3.5 align-top">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate font-medium text-white group-hover:text-cyanx-300">{a.title}</span>
                            {a.has_attachment && <Paperclip className="h-3.5 w-3.5 shrink-0 text-slate-500" />}
                          </div>
                          <div className="mt-0.5 truncate text-xs text-slate-500">
                            {a.company} · {a.name}
                            <span className="xl:hidden"> · {t(label('sectors', a.sector))}</span>
                          </div>
                        </td>
                        <td className="hidden px-3 py-3.5 align-top xl:table-cell">
                          <div className="truncate text-[13px] text-slate-300">{t(label('sectors', a.sector))}</div>
                          <div className="mt-0.5 truncate text-xs text-slate-500">{t(label('districts', a.district))}</div>
                        </td>
                        {isSuper && !inbox && (
                          <td className="px-3 py-3.5 align-top">
                            {a.assigned_role ? (
                              <span className="inline-flex max-w-full items-center gap-1.5 text-[13px] text-slate-300">
                                <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                                <span className="truncate">{a.assigned_role.name}</span>
                              </span>
                            ) : (
                              <span className="text-xs text-slate-600">{t(T('Yuborilmagan', 'Не направлена'))}</span>
                            )}
                          </td>
                        )}
                        {!inbox && (
                          <td className="px-3 py-3.5 align-top">
                            <StatusBadge status={a.status} size="sm" />
                          </td>
                        )}
                        <td className="whitespace-nowrap px-5 py-3.5 text-right align-top">
                          {inbox ? (
                            <Btn
                              size="sm"
                              variant="primary"
                              icon={Send}
                              onClick={(e) => {
                                e.stopPropagation();
                                setAssignFor(a);
                              }}
                            >
                              {t(T('Yuborish', 'Направить'))}
                            </Btn>
                          ) : (
                            <span className="text-xs text-slate-400" title={fmtDateTime(date, lang)}>
                              {fmtRelative(date, lang)}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobil kartochkalar */}
            <div className="divide-y divide-white/[0.05] md:hidden">
              {records.map((a) => (
                <div key={a.id} role="button" tabIndex={0} onClick={() => open(a)} onKeyDown={(e) => e.key === 'Enter' && open(a)} className="grid gap-2 px-4 py-4 active:bg-white/[0.03]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-slate-400">{a.number}</span>
                    <StatusBadge status={a.status} size="sm" />
                  </div>
                  <div className="font-medium text-white">{a.title}</div>
                  <div className="text-xs text-slate-500">
                    {a.company} · {t(label('sectors', a.sector))}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{isSuper && a.assigned_role ? a.assigned_role.name : t(label('districts', a.district))}</span>
                    <span>{fmtRelative(isSuper ? a.created_at : a.assigned_at || a.created_at, lang)}</span>
                  </div>
                  {inbox && (
                    <Btn
                      size="sm"
                      variant="primary"
                      icon={Send}
                      className="mt-1 justify-self-start"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAssignFor(a);
                      }}
                    >
                      {t(T('Yuborish', 'Направить'))}
                    </Btn>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </Card>

      {data?.pagination && (
        <Pagination
          className="mt-4"
          page={data.pagination.page}
          totalPages={data.pagination.total_pages}
          total={data.pagination.total_count}
          onChange={(p) => update({ page: p > 1 ? String(p) : '' }, false)}
        />
      )}

      {inbox && data?.pagination?.total_count > 0 && (
        <p className="mt-2 text-xs text-slate-500">
          {t(T('Spam yoki noto‘g‘ri murojaatni ochib, «Rad etish» bilan yopish mumkin.', 'Спам или ошибочную заявку можно открыть и закрыть кнопкой «Отклонить».'))}{' '}
          {fmtNum(data.pagination.total_count, lang)} {t(T('ta kutmoqda', 'ждут'))}
        </p>
      )}

      {isSuper && (
      <AssignDialog
        open={!!assignFor}
        appeal={assignFor}
        onClose={() => setAssignFor(null)}
        onDone={() => {
          query.reload(true);
          reloadCounts();
        }}
      />
      )}
    </>
  );
}
