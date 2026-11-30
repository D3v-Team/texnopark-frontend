import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Building2, Check, Search, Send, Users } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { api } from '../lib/api';
import { useRolesList } from './context';
import { T, addDays, cx, daysBetween, errorText, fmtNum, todayYmd } from './lib';
import { Btn, Empty, Input, Modal, Segmented, Skeleton, Textarea, useToast } from './ui';

/* ───────────── Tashkilotga yuborish ───────────── */

export function AssignDialog({ open, onClose, appeal, onDone }) {
  const { t, lang } = useLang();
  const toast = useToast();
  const { roles, reload } = useRolesList({ activeOnly: true, enabled: false });
  const [roleId, setRoleId] = useState('');
  const [note, setNote] = useState('');
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      reload().catch(() => {});
      setRoleId('');
      setNote('');
      setQ('');
      setError('');
    }
  }, [open, reload]);

  const list = useMemo(() => {
    const rs = (roles || []).filter((r) => !r.is_super && r.is_active);
    const s = q.trim().toLowerCase();
    return s ? rs.filter((r) => `${r.name} ${r.description || ''}`.toLowerCase().includes(s)) : rs;
  }, [roles, q]);

  const current = appeal?.assigned_role?.id;
  const chosen = list.find((r) => r.id === roleId);

  async function submit() {
    if (!roleId) {
      setError(t(T('Tashkilotni tanlang', 'Выберите организацию')));
      return;
    }
    setBusy(true);
    setError('');
    try {
      const body = { role_id: roleId };
      if (note.trim()) body.note = note.trim();
      const res = await api(`/admin/appeals/${appeal.id}/assign`, { method: 'POST', body });
      toast.success(T(`${appeal.number} → «${chosen?.name}» ga yuborildi`, `${appeal.number} → направлена в «${chosen?.name}»`));
      onDone?.(res);
      onClose();
    } catch (err) {
      setError(errorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      busy={busy}
      size="lg"
      title={current ? T('Boshqa tashkilotga yuborish', 'Направить в другую организацию') : T('Tashkilotga yuborish', 'Направить в организацию')}
      sub={appeal ? `${appeal.number} · ${appeal.title}` : null}
      footer={
        <>
          <Btn variant="ghost" onClick={onClose} disabled={busy}>
            {t(T('Bekor qilish', 'Отмена'))}
          </Btn>
          <Btn variant="primary" icon={Send} loading={busy} onClick={submit} disabled={!roleId}>
            {chosen ? `${t(T('Yuborish', 'Направить'))}: ${chosen.name}` : t(T('Yuborish', 'Направить'))}
          </Btn>
        </>
      }
    >
      <div className="grid gap-4">
        {roles && roles.filter((r) => !r.is_super).length > 5 && (
          <Input icon={Search} placeholder={T('Tashkilot nomi…', 'Название организации…')} value={q} onChange={(e) => setQ(e.target.value)} />
        )}

        {!roles ? (
          <div className="grid gap-2">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-16" />
            ))}
          </div>
        ) : !list.length ? (
          <Empty
            icon={Building2}
            title={q ? T('Hech narsa topilmadi', 'Ничего не найдено') : T('Faol tashkilot yo‘q', 'Нет активных организаций')}
            text={q ? null : T('Avval «Tashkilotlar» bo‘limida tashkilot (rol) oching va unga login bering.', 'Сначала создайте организацию (роль) в разделе «Организации» и выдайте ей логин.')}
            action={
              !q && (
                <Link to="/admin/roles" className="text-sm font-medium text-azure-300 hover:text-white" onClick={onClose}>
                  {t(T('Tashkilotlar →', 'Организации →'))}
                </Link>
              )
            }
            className="py-8"
          />
        ) : (
          <div className="grid max-h-[320px] gap-2 overflow-y-auto pr-1" role="radiogroup">
            {list.map((r) => {
              const active = r.id === roleId;
              const isCurrent = r.id === current;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    setRoleId(r.id);
                    setError('');
                  }}
                  className={cx(
                    'flex items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition',
                    active ? 'border-azure-400/60 bg-azure-500/[0.1]' : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                  )}
                >
                  <span
                    className={cx(
                      'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition',
                      active ? 'border-azure-400 bg-azure-500 text-white' : 'border-white/20'
                    )}
                  >
                    {active && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-white">{r.name}</span>
                      {isCurrent && (
                        <span className="rounded-md bg-white/10 px-1.5 py-px text-[10px] font-medium text-slate-300">{t(T('hozirgi', 'текущая'))}</span>
                      )}
                    </span>
                    {r.description && <span className="mt-0.5 line-clamp-2 block text-xs text-slate-400">{r.description}</span>}
                    <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500">
                      <span>
                        {t(T('Ochiq', 'Открытых'))}: <b className="text-slate-300 tabular-nums">{fmtNum(r.appeals_open, lang)}</b>
                      </span>
                      <span>
                        {t(T('Jami', 'Всего'))}: <b className="text-slate-300 tabular-nums">{fmtNum(r.appeals_total, lang)}</b>
                      </span>
                      <span className={cx('inline-flex items-center gap-1', !r.users_count && 'text-amberx-300')}>
                        <Users className="h-3 w-3" />
                        {r.users_count ? fmtNum(r.users_count, lang) : t(T('foydalanuvchi yo‘q', 'нет пользователей'))}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {chosen && !chosen.users_count && (
          <div className="flex items-start gap-2 rounded-xl bg-amberx-400/10 px-3 py-2.5 text-xs text-amberx-300">
            <AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0" />
            {t(
              T(
                'Bu tashkilotda hali login yo‘q — murojaatni hech kim ko‘rmaydi. Avval «Foydalanuvchilar» bo‘limida login yarating.',
                'У этой организации ещё нет логина — заявку никто не увидит. Сначала создайте пользователя.'
              )
            )}
          </div>
        )}

        <Textarea
          label={T('Topshiriq / izoh (ixtiyoriy)', 'Поручение / комментарий (необязательно)')}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={T('Masalan: 3 kun ichida mijoz bilan bog‘laning', 'Например: свяжитесь с клиентом в течение 3 дней')}
          rows={3}
        />
        {error && (
          <p className="rounded-xl bg-coral-400/10 px-3 py-2 text-sm text-coral-400" role="alert">
            {error}
          </p>
        )}
      </div>
    </Modal>
  );
}

/* ───────────── Davr tanlash (statistika) ───────────── */

export function usePeriod(initial = '30d') {
  const today = todayYmd();
  const [preset, setPreset] = useState(initial);
  const [custom, setCustom] = useState({ from: addDays(today, -29), to: today });
  const [groupBy, setGroupBy] = useState('day');

  const range = useMemo(() => {
    const y = Number(today.slice(0, 4));
    switch (preset) {
      case '7d':
        return { from: addDays(today, -6), to: today };
      case '30d':
        return { from: addDays(today, -29), to: today };
      case '90d':
        return { from: addDays(today, -89), to: today };
      case 'year':
        return { from: `${y}-01-01`, to: today };
      case 'lastyear':
        return { from: `${y - 1}-01-01`, to: `${y - 1}-12-31` };
      default:
        return custom;
    }
  }, [preset, custom, today]);

  const days = daysBetween(range.from, range.to);
  // Kunlik qadam faqat 1 yilgacha; uzun davrlarda avtomatik haftalik/oylik
  const effectiveGroup = groupBy === 'day' && days > 366 ? 'month' : groupBy;

  useEffect(() => {
    if (preset === 'year' || preset === 'lastyear') setGroupBy((g) => (g === 'day' ? 'month' : g));
    else if (preset === '90d') setGroupBy((g) => (g === 'month' ? 'week' : g));
    else if (preset === '7d' || preset === '30d') setGroupBy('day');
  }, [preset]);

  return { preset, setPreset, custom, setCustom, range, days, groupBy: effectiveGroup, setGroupBy };
}

export function PeriodBar({ period, children, noGroup }) {
  const { t } = useLang();
  const { preset, setPreset, custom, setCustom, days, groupBy, setGroupBy, range } = period;
  const today = todayYmd();
  const invalid = range.from > range.to || days > 366 * 5;
  return (
    <div className="mb-6 flex flex-wrap items-end gap-3">
      <Segmented
        value={preset}
        onChange={setPreset}
        options={[
          { id: '7d', label: T('7 kun', '7 дней') },
          { id: '30d', label: T('30 kun', '30 дней') },
          { id: '90d', label: T('90 kun', '90 дней') },
          { id: 'year', label: T('Bu yil', 'Этот год') },
          { id: 'lastyear', label: T('O‘tgan yil', 'Прошлый год') },
          { id: 'custom', label: T('Boshqa…', 'Период…') },
        ]}
      />
      {preset === 'custom' && (
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={custom.from}
            max={custom.to || today}
            onChange={(e) => e.target.value && setCustom((c) => ({ ...c, from: e.target.value }))}
            className="h-9 rounded-xl border border-white/10 bg-ink-950/60 px-2.5 text-[13px] text-white [color-scheme:dark]"
            aria-label={t(T('Boshlanish', 'С'))}
          />
          <span className="text-slate-500">—</span>
          <input
            type="date"
            value={custom.to}
            min={custom.from}
            max={today}
            onChange={(e) => e.target.value && setCustom((c) => ({ ...c, to: e.target.value }))}
            className="h-9 rounded-xl border border-white/10 bg-ink-950/60 px-2.5 text-[13px] text-white [color-scheme:dark]"
            aria-label={t(T('Tugash', 'По'))}
          />
        </div>
      )}
      {!noGroup && (
      <Segmented
        size="sm"
        value={groupBy}
        onChange={setGroupBy}
        options={[
          { id: 'day', label: T('Kunlik', 'По дням'), disabled: days > 366, title: days > 366 ? T('1 yildan uzun davr uchun emas', 'Не для периода больше года') : null },
          { id: 'week', label: T('Haftalik', 'По неделям') },
          { id: 'month', label: T('Oylik', 'По месяцам') },
        ]}
      />
      )}
      {children}
      {invalid && <span className="text-xs text-coral-400">{t(T('Davr noto‘g‘ri yoki 5 yildan uzun', 'Неверный период или больше 5 лет'))}</span>}
    </div>
  );
}
