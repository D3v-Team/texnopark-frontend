import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Ban, Check, Copy, KeyRound, Pencil, Plus, Search, ShieldCheck, Trash2, UserCheck, Users as UsersIcon, Wand2 } from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import { api } from '../../lib/api';
import { useAuth, useRolesList } from '../context';
import { T, cx, errorText, fmtDateTime, fmtRelative, useDebounced, useQuery } from '../lib';
import {
  Avatar, Btn, Card, ConfirmDialog, Empty, ErrorBox, IconBtn, Input, Modal, PageHeader, Pagination, PasswordInput, Pill, Segmented, Select, Skeleton, useToast,
} from '../ui';

const USERNAME_RE = /^[a-z0-9._]{3,50}$/;
export const passwordProblem = (p) => {
  if (!p || p.length < 8 || p.length > 72) return T('Parol 8–72 belgi bo‘lsin', 'Пароль — 8–72 символа');
  if (!/[A-Za-z]/.test(p) || !/\d/.test(p)) return T('Kamida bitta harf va bitta raqam bo‘lsin', 'Нужна хотя бы одна буква и одна цифра');
  return null;
};

export function generatePassword(len = 12) {
  const letters = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  const digits = '23456789';
  const all = letters + digits;
  const rnd = new Uint32Array(len);
  crypto.getRandomValues(rnd);
  const chars = [...rnd].map((n) => all[n % all.length]);
  chars[0] = letters[rnd[0] % letters.length];
  chars[len - 1] = digits[rnd[len - 1] % digits.length];
  return chars.join('');
}

/** "Ali Valiyev" → "ali.valiyev" (lotin, kichik harf) */
function suggestUsername(fullName) {
  return String(fullName || '')
    .toLowerCase()
    .replace(/[ʻʼ‘’'`]/g, '')
    .replace(/[^a-z0-9\s._]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .join('.')
    .slice(0, 50);
}

export default function Users() {
  const { t, lang } = useLang();
  const { user: me } = useAuth();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const roleId = params.get('role_id') || '';
  const [searchInput, setSearchInput] = useState('');
  const search = useDebounced(searchInput.trim(), 350);
  const [active, setActive] = useState('');
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState(null); // { kind: 'create'|'edit'|'reset'|'block'|'unblock'|'delete', user }
  const { roles } = useRolesList({ activeOnly: false });

  useEffect(() => setPage(1), [search, active, roleId]);

  const q = useQuery(
    () => api('/admin/users', { query: { page, limit: 20, search, role_id: roleId, is_active: active || undefined } }),
    [page, search, active, roleId]
  );
  const records = q.data?.records || [];
  const roleOptions = useMemo(() => (roles || []).map((r) => ({ id: r.id, label: r.name })), [roles]);

  async function setBlocked(u, block) {
    await api(`/admin/users/${u.id}`, { method: 'PATCH', body: { is_active: !block } });
    toast.success(block ? T(`${u.full_name} bloklandi`, `${u.full_name} заблокирован(а)`) : T(`${u.full_name} blokdan chiqarildi`, `${u.full_name} разблокирован(а)`));
    q.reload(true);
  }

  return (
    <>
      <PageHeader
        title={T('Foydalanuvchilar', 'Пользователи')}
        sub={T('Tashkilot xodimlarining loginlari. Har bir login bitta tashkilotga (rolga) bog‘langan va faqat o‘sha kabinetni ko‘radi.', 'Логины сотрудников организаций. Каждый логин привязан к одной организации (роли) и видит только её кабинет.')}
        actions={
          <Btn variant="primary" icon={Plus} onClick={() => setDialog({ kind: 'create' })}>
            {t(T('Yangi login', 'Новый логин'))}
          </Btn>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="min-w-[220px] flex-1">
          <Input icon={Search} placeholder={T('Ism yoki login…', 'Имя или логин…')} value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />
        </div>
        <Select
          className="w-full sm:w-60"
          options={roleOptions}
          value={roleId}
          onChange={(v) => {
            const next = new URLSearchParams(params);
            if (v) next.set('role_id', v);
            else next.delete('role_id');
            setParams(next, { replace: true });
          }}
          placeholder={T('Barcha tashkilotlar', 'Все организации')}
        />
        <Segmented
          value={active}
          onChange={setActive}
          options={[
            { id: '', label: T('Barchasi', 'Все') },
            { id: 'true', label: T('Faol', 'Активные') },
            { id: 'false', label: T('Bloklangan', 'Заблокированы') },
          ]}
        />
      </div>

      <ErrorBox error={q.error} onRetry={q.reload} className="mb-4" />

      <Card className="overflow-hidden">
        {q.loading && !q.data ? (
          <div className="grid gap-2 p-5">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12" />
            ))}
          </div>
        ) : !records.length ? (
          <Empty
            icon={UsersIcon}
            title={T('Foydalanuvchi topilmadi', 'Пользователи не найдены')}
            action={
              <Btn variant="primary" icon={Plus} onClick={() => setDialog({ kind: 'create' })}>
                {t(T('Login yaratish', 'Создать логин'))}
              </Btn>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-[0.08em] text-slate-500">
                  <th className="px-5 py-3 font-medium">{t(T('Foydalanuvchi', 'Пользователь'))}</th>
                  <th className="px-3 py-3 font-medium">{t(T('Tashkilot', 'Организация'))}</th>
                  <th className="px-3 py-3 font-medium">{t(T('Holat', 'Статус'))}</th>
                  <th className="hidden px-3 py-3 font-medium xl:table-cell">{t(T('Oxirgi kirish', 'Последний вход'))}</th>
                  <th className="px-5 py-3 text-right font-medium" />
                </tr>
              </thead>
              <tbody>
                {records.map((u) => {
                  const self = u.id === me?.id;
                  return (
                    <tr key={u.id} className={cx('border-b border-white/[0.04] last:border-0', !u.is_active && 'opacity-60')}>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar name={u.full_name} size={34} />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 font-medium text-white">
                              {u.full_name}
                              {self && <Pill tone="blue">{t(T('siz', 'вы'))}</Pill>}
                            </div>
                            <div className="font-mono text-xs text-slate-500">
                              @{u.username}
                              <span className="font-sans xl:hidden"> · {u.last_login_at ? fmtRelative(u.last_login_at, lang) : t(T('kirmagan', 'не входил'))}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <span className="inline-flex items-center gap-1.5 text-slate-200">
                          {u.role?.is_super && <ShieldCheck className="h-3.5 w-3.5 text-amberx-300" />}
                          {u.role?.name}
                        </span>
                        {u.role && !u.role.is_active && <Pill tone="red" className="ml-1.5">{t(T('rol faol emas', 'роль неактивна'))}</Pill>}
                      </td>
                      <td className="px-3 py-3">{u.is_active ? <Pill tone="green">{t(T('Faol', 'Активен'))}</Pill> : <Pill tone="red">{t(T('Bloklangan', 'Заблокирован'))}</Pill>}</td>
                      <td className="hidden px-3 py-3 text-slate-400 xl:table-cell" title={u.last_login_at ? fmtDateTime(u.last_login_at, lang) : ''}>
                        {u.last_login_at ? fmtRelative(u.last_login_at, lang) : <span className="text-slate-600">{t(T('kirmagan', 'не входил'))}</span>}
                      </td>
                      <td className="px-3 py-3 sm:px-5">
                        <div className="flex items-center justify-end gap-0.5">
                          <IconBtn icon={Pencil} size="sm" label={t(T('Tahrirlash', 'Изменить'))} onClick={() => setDialog({ kind: 'edit', user: u })} />
                          <IconBtn icon={KeyRound} size="sm" label={t(T('Parolni almashtirish', 'Сменить пароль'))} onClick={() => setDialog({ kind: 'reset', user: u })} />
                          {!self &&
                            (u.is_active ? (
                              <IconBtn icon={Ban} size="sm" label={t(T('Bloklash', 'Заблокировать'))} onClick={() => setDialog({ kind: 'block', user: u })} />
                            ) : (
                              <IconBtn icon={UserCheck} size="sm" label={t(T('Blokdan chiqarish', 'Разблокировать'))} onClick={() => setBlocked(u, false).catch((e) => toast.error(errorText(e, t)))} />
                            ))}
                          {!self && <IconBtn icon={Trash2} size="sm" className="hover:!text-coral-400" label={t(T('O‘chirish', 'Удалить'))} onClick={() => setDialog({ kind: 'delete', user: u })} />}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {q.data?.pagination && (
        <Pagination className="mt-4" page={q.data.pagination.page} totalPages={q.data.pagination.total_pages} total={q.data.pagination.total_count} onChange={setPage} />
      )}

      <UserDialog
        open={dialog?.kind === 'create' || dialog?.kind === 'edit'}
        user={dialog?.kind === 'edit' ? dialog.user : null}
        presetRole={dialog?.kind === 'create' && roleId ? roles?.find((r) => r.id === roleId) : null}
        onClose={() => setDialog(null)}
        onSaved={() => q.reload(true)}
      />
      <ResetPasswordDialog open={dialog?.kind === 'reset'} user={dialog?.user} onClose={() => setDialog(null)} />
      <ConfirmDialog
        open={dialog?.kind === 'block'}
        onClose={() => setDialog(null)}
        title={T('Foydalanuvchini bloklash', 'Заблокировать пользователя')}
        text={T(`${dialog?.user?.full_name} tizimga kira olmaydi, joriy sessiyasi darhol uziladi.`, `${dialog?.user?.full_name} не сможет войти, текущая сессия прервётся сразу.`)}
        tone="danger"
        confirmLabel={T('Bloklash', 'Заблокировать')}
        onConfirm={() => setBlocked(dialog.user, true)}
      />
      <ConfirmDialog
        open={dialog?.kind === 'delete'}
        onClose={() => setDialog(null)}
        title={T('Foydalanuvchini o‘chirish', 'Удалить пользователя')}
        text={T(
          `@${dialog?.user?.username} logini butunlay o‘chiriladi. Murojaatlar tarixidagi uning yozuvlari saqlanadi. Vaqtincha to‘xtatish uchun «Bloklash» yetarli.`,
          `Логин @${dialog?.user?.username} будет удалён навсегда. Его записи в истории заявок сохранятся. Чтобы временно отключить — достаточно «Заблокировать».`
        )}
        tone="danger"
        confirmLabel={T('O‘chirish', 'Удалить')}
        onConfirm={async () => {
          await api(`/admin/users/${dialog.user.id}`, { method: 'DELETE' });
          toast.success(T('Foydalanuvchi o‘chirildi', 'Пользователь удалён'));
          q.reload(true);
        }}
      />
    </>
  );
}

/* ───────────── Yaratish / tahrirlash ───────────── */

export function UserDialog({ open, user, presetRole, onClose, onSaved }) {
  const { t } = useLang();
  const { user: me } = useAuth();
  const toast = useToast();
  const { roles, reload } = useRolesList({ activeOnly: true, enabled: false });
  const isNew = !user;
  const self = user && user.id === me?.id;
  const [form, setForm] = useState({ full_name: '', username: '', password: '', role_id: '' });
  const [touchedUsername, setTouchedUsername] = useState(false);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState(null);

  useEffect(() => {
    if (!open) return;
    reload().catch(() => {});
    setForm({
      full_name: user?.full_name || '',
      username: user?.username || '',
      password: isNew ? generatePassword() : '',
      role_id: user?.role_id || presetRole?.id || '',
    });
    setTouchedUsername(!isNew);
    setErrors({});
    setCreated(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const set = (k) => (v) => {
    setForm((f) => ({ ...f, [k]: v, ...(k === 'full_name' && !touchedUsername ? { username: suggestUsername(v) } : {}) }));
    setErrors((e) => ({ ...e, [k]: null, form: null }));
  };

  const roleOptions = useMemo(() => {
    const list = (roles || []).map((r) => ({ id: r.id, label: r.is_super ? `${r.name} ★` : r.name }));
    // Tahrirlashda joriy rol faol bo'lmasa ham ro'yxatda tursin
    if (user?.role && !list.some((r) => r.id === user.role_id)) list.push({ id: user.role_id, label: user.role.name });
    return list;
  }, [roles, user]);

  async function submit(e) {
    e?.preventDefault();
    const err = {};
    const fn = form.full_name.trim();
    if (fn.length < 2 || fn.length > 100) err.full_name = T('Ism 2–100 belgi bo‘lsin', 'Имя — 2–100 символов');
    if (!USERNAME_RE.test(form.username)) err.username = T('3–50 belgi: kichik lotin harflari, raqam, nuqta, pastki chiziq', '3–50 символов: строчные латинские буквы, цифры, точка, подчёркивание');
    if (isNew) {
      const pp = passwordProblem(form.password);
      if (pp) err.password = pp;
    }
    if (!form.role_id) err.role_id = T('Tashkilotni tanlang', 'Выберите организацию');
    setErrors(err);
    if (Object.keys(err).length) return;

    setBusy(true);
    try {
      if (isNew) {
        const body = { full_name: fn, username: form.username, password: form.password, role_id: form.role_id };
        const res = await api('/admin/users', { method: 'POST', body });
        onSaved?.(res);
        setCreated({ username: res.username || form.username, password: form.password, role: res.role?.name || roleOptions.find((r) => r.id === form.role_id)?.label });
      } else {
        const body = {};
        if (fn !== user.full_name) body.full_name = fn;
        if (form.username !== user.username) body.username = form.username;
        if (!self && form.role_id !== user.role_id) body.role_id = form.role_id;
        if (Object.keys(body).length) await api(`/admin/users/${user.id}`, { method: 'PATCH', body });
        toast.success(body.role_id ? T('Saqlandi. Foydalanuvchi qayta kirishi kerak bo‘ladi.', 'Сохранено. Пользователю нужно будет войти заново.') : T('Saqlandi', 'Сохранено'));
        onSaved?.();
        onClose();
      }
    } catch (er) {
      const { fields, rest } = er.splitFields ? er.splitFields(['full_name', 'username', 'password', 'role_id']) : { fields: {}, rest: [] };
      if (er.status === 409) fields.username = errorText(er, t);
      setErrors({ ...fields, form: er.status === 409 ? null : rest.join('. ') || (Object.keys(fields).length ? null : errorText(er, t)) });
    } finally {
      setBusy(false);
    }
  }

  if (created) {
    return <CredentialsModal open={open} onClose={onClose} title={T('Login tayyor', 'Логин создан')} creds={created} />;
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      busy={busy}
      title={isNew ? T('Yangi login', 'Новый логин') : T('Foydalanuvchini tahrirlash', 'Редактировать пользователя')}
      sub={isNew && presetRole ? T(`«${presetRole.name}» uchun`, `Для «${presetRole.name}»`) : null}
      footer={
        <>
          <Btn variant="ghost" onClick={onClose} disabled={busy}>
            {t(T('Bekor qilish', 'Отмена'))}
          </Btn>
          <Btn variant="primary" loading={busy} onClick={submit}>
            {t(isNew ? T('Yaratish', 'Создать') : T('Saqlash', 'Сохранить'))}
          </Btn>
        </>
      }
    >
      <form onSubmit={submit} className="grid gap-4">
        <Input label={T('To‘liq ism', 'Полное имя')} required value={form.full_name} onChange={(e) => set('full_name')(e.target.value)} error={errors.full_name} maxLength={100} placeholder={T('Masalan: Ali Valiyev', 'Например: Али Валиев')} />
        <Input
          label={T('Login', 'Логин')}
          required
          value={form.username}
          onChange={(e) => {
            setTouchedUsername(true);
            set('username')(e.target.value.toLowerCase().replace(/\s/g, ''));
          }}
          error={errors.username}
          hint={T('Kichik lotin harflari, raqam, nuqta va _', 'Строчная латиница, цифры, точка и _')}
          maxLength={50}
          autoCapitalize="none"
          spellCheck={false}
          inputClassName="font-mono"
        />
        {isNew && (
          <PasswordInput
            label={T('Parol', 'Пароль')}
            value={form.password}
            onChange={(e) => set('password')(e.target.value)}
            error={errors.password}
            hint={T('8–72 belgi, kamida bitta harf va raqam. Avtomatik yaratildi — o‘zgartirishingiz mumkin.', '8–72 символа, буква и цифра. Сгенерирован автоматически — можно изменить.')}
            autoComplete="new-password"
          />
        )}
        {isNew && (
          <button type="button" onClick={() => set('password')(generatePassword())} className="-mt-2 inline-flex items-center gap-1.5 justify-self-start text-xs font-medium text-azure-300 hover:text-white">
            <Wand2 className="h-3.5 w-3.5" />
            {t(T('Yangi parol yaratish', 'Сгенерировать другой'))}
          </button>
        )}
        <Select
          label={T('Tashkilot (rol)', 'Организация (роль)')}
          required
          options={roleOptions}
          value={form.role_id}
          onChange={set('role_id')}
          error={errors.role_id}
          disabled={self}
          hint={self ? T('O‘z rolingizni almashtira olmaysiz', 'Свою роль менять нельзя') : T('★ — super admin roli: hamma narsaga ruxsat', '★ — роль супер-админа: полный доступ')}
        />
        {!isNew && !self && form.role_id !== user?.role_id && (
          <p className="text-xs text-amberx-300">{t(T('Rol almashtirilsa, foydalanuvchining sessiyasi darhol uziladi.', 'При смене роли сессия пользователя сразу прервётся.'))}</p>
        )}
        {errors.form && <p className="rounded-xl bg-coral-400/10 px-3 py-2 text-sm text-coral-400">{errors.form}</p>}
      </form>
    </Modal>
  );
}

/* ───────────── Parolni almashtirish (admin tomonidan) ───────────── */

function ResetPasswordDialog({ open, user, onClose }) {
  const { t } = useLang();
  const [pw, setPw] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  useEffect(() => {
    if (open) {
      setPw(generatePassword());
      setError(null);
      setDone(null);
    }
  }, [open]);

  async function submit(e) {
    e?.preventDefault();
    const p = passwordProblem(pw);
    if (p) {
      setError(p);
      return;
    }
    setBusy(true);
    try {
      await api(`/admin/users/${user.id}/reset-password`, { method: 'PATCH', body: { new_password: pw } });
      setDone({ username: user.username, password: pw, role: user.role?.name });
    } catch (er) {
      setError(errorText(er, t));
    } finally {
      setBusy(false);
    }
  }

  if (done) return <CredentialsModal open={open} onClose={onClose} title={T('Parol almashtirildi', 'Пароль изменён')} creds={done} />;

  return (
    <Modal
      open={open}
      onClose={onClose}
      busy={busy}
      size="sm"
      title={T('Parolni almashtirish', 'Сменить пароль')}
      sub={user ? `${user.full_name} · @${user.username}` : null}
      footer={
        <>
          <Btn variant="ghost" onClick={onClose} disabled={busy}>
            {t(T('Bekor qilish', 'Отмена'))}
          </Btn>
          <Btn variant="primary" loading={busy} onClick={submit}>
            {t(T('Almashtirish', 'Сменить'))}
          </Btn>
        </>
      }
    >
      <form onSubmit={submit} className="grid gap-3">
        <PasswordInput
          label={T('Yangi parol', 'Новый пароль')}
          value={pw}
          onChange={(e) => {
            setPw(e.target.value);
            setError(null);
          }}
          error={error}
          autoComplete="new-password"
          hint={T('Eski parol so‘ralmaydi. Foydalanuvchining sessiyasi uziladi.', 'Старый пароль не нужен. Сессия пользователя прервётся.')}
        />
        <button type="button" onClick={() => setPw(generatePassword())} className="inline-flex items-center gap-1.5 justify-self-start text-xs font-medium text-azure-300 hover:text-white">
          <Wand2 className="h-3.5 w-3.5" />
          {t(T('Yangi parol yaratish', 'Сгенерировать'))}
        </button>
      </form>
    </Modal>
  );
}

/** Login va parolni topshirish uchun — bir bosishda nusxa */
function CredentialsModal({ open, onClose, title, creds }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/admin/login`;
  const text = `${t(T('Kabinet', 'Кабинет'))}: ${url}\n${t(T('Login', 'Логин'))}: ${creds.username}\n${t(T('Parol', 'Пароль'))}: ${creds.password}`;
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      title={title}
      sub={creds.role ? `«${creds.role}»` : null}
      footer={
        <>
          <Btn
            icon={copied ? Check : Copy}
            onClick={() =>
              navigator.clipboard?.writeText(text).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              })
            }
          >
            {t(copied ? T('Nusxa olindi', 'Скопировано') : T('Hammasini nusxalash', 'Скопировать всё'))}
          </Btn>
          <Btn variant="primary" onClick={onClose} data-autofocus>
            {t(T('Tayyor', 'Готово'))}
          </Btn>
        </>
      }
    >
      <div className="grid gap-3">
        <p className="text-sm text-slate-300">
          {t(T('Ma’lumotlarni xodimga xavfsiz yo‘l bilan yuboring. Parol keyin ko‘rsatilmaydi.', 'Передайте данные сотруднику безопасным способом. Пароль больше не будет показан.'))}
        </p>
        <div className="grid gap-2 rounded-2xl border border-white/10 bg-ink-950/60 p-4 font-mono text-sm">
          <Row label={T('Kabinet', 'Кабинет')} value={url} />
          <Row label={T('Login', 'Логин')} value={creds.username} />
          <Row label={T('Parol', 'Пароль')} value={creds.password} />
        </div>
      </div>
    </Modal>
  );
}

function Row({ label, value }) {
  const { t } = useLang();
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-sans text-xs text-slate-500">{t(label)}</span>
      <span className="truncate text-white">{value}</span>
    </div>
  );
}
