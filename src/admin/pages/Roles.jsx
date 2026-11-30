import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, ClipboardList, Pencil, Plus, Power, Search, ShieldCheck, Trash2, UserPlus, Users } from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import { api } from '../../lib/api';
import { T, cx, errorText, fmtNum, useDebounced, useQuery } from '../lib';
import { Btn, Card, ConfirmDialog, Empty, ErrorBox, IconBtn, Input, Modal, PageHeader, Pagination, Pill, Segmented, Skeleton, Textarea, useToast } from '../ui';
import { UserDialog } from './Users';

export default function Roles() {
  const { t, lang } = useLang();
  const toast = useToast();
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState('');
  const search = useDebounced(searchInput.trim(), 350);
  const [active, setActive] = useState('');
  const [page, setPage] = useState(1);
  const [edit, setEdit] = useState(null); // {} — yangi, role — tahrir
  const [confirm, setConfirm] = useState(null); // { kind, role }
  const [addUserFor, setAddUserFor] = useState(null);

  useEffect(() => setPage(1), [search, active]);

  const q = useQuery(() => api('/admin/roles', { query: { page, limit: 20, search, is_active: active || undefined } }), [page, search, active]);
  const records = q.data?.records || [];

  async function toggleActive(role, value) {
    await api(`/admin/roles/${role.id}`, { method: 'PATCH', body: { is_active: value } });
    toast.success(value ? T(`«${role.name}» faollashtirildi`, `«${role.name}» активирована`) : T(`«${role.name}» faolsizlantirildi`, `«${role.name}» деактивирована`));
    q.reload(true);
  }

  async function remove(role) {
    await api(`/admin/roles/${role.id}`, { method: 'DELETE' });
    toast.success(T(`«${role.name}» o‘chirildi`, `«${role.name}» удалена`));
    q.reload(true);
  }

  return (
    <>
      <PageHeader
        title={T('Tashkilotlar', 'Организации')}
        sub={T(
          'Universitetlar, bo‘limlar va boshqa ijrochilar. Har biri — alohida kabinet (rol): avval tashkilot oching, keyin unga login bering.',
          'Вузы, отделы и другие исполнители. Каждая — отдельный кабинет (роль): сначала создайте организацию, затем выдайте ей логин.'
        )}
        actions={
          <Btn variant="primary" icon={Plus} onClick={() => setEdit({})}>
            {t(T('Yangi tashkilot', 'Новая организация'))}
          </Btn>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="min-w-[220px] flex-1">
          <Input icon={Search} placeholder={T('Nomi bo‘yicha qidirish…', 'Поиск по названию…')} value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />
        </div>
        <Segmented
          value={active}
          onChange={setActive}
          options={[
            { id: '', label: T('Barchasi', 'Все') },
            { id: 'true', label: T('Faol', 'Активные') },
            { id: 'false', label: T('Faol emas', 'Неактивные') },
          ]}
        />
      </div>

      <ErrorBox error={q.error} onRetry={q.reload} className="mb-4" />

      {q.loading && !q.data ? (
        <div className="grid gap-3 md:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-40 rounded-2xl" />
          ))}
        </div>
      ) : !records.length ? (
        <Card>
          <Empty
            icon={Building2}
            title={search ? T('Hech narsa topilmadi', 'Ничего не найдено') : T('Hali tashkilot yo‘q', 'Организаций пока нет')}
            text={!search && T('Masalan: «Guliston davlat universiteti», «Agro bo‘limi».', 'Например: «Гулистанский госуниверситет», «Агро-отдел».')}
            action={
              !search && (
                <Btn variant="primary" icon={Plus} onClick={() => setEdit({})}>
                  {t(T('Tashkilot qo‘shish', 'Добавить организацию'))}
                </Btn>
              )
            }
          />
        </Card>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {records.map((r) => {
            const empty = !r.users_count && !r.appeals_total;
            return (
              <Card key={r.id} className={cx('flex flex-col p-5', !r.is_active && 'opacity-70')}>
                <div className="flex items-start gap-3">
                  <span className={cx('grid h-10 w-10 shrink-0 place-items-center rounded-xl', r.is_super ? 'bg-amberx-400/15 text-amberx-300' : 'bg-azure-500/15 text-azure-300')}>
                    {r.is_super ? <ShieldCheck className="h-5 w-5" /> : <Building2 className="h-5 w-5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-[15px] font-semibold text-white">{r.name}</h3>
                      {r.is_super && <Pill tone="amber">{t(T('Tizim roli', 'Системная роль'))}</Pill>}
                      {!r.is_active && <Pill tone="red">{t(T('Faol emas', 'Неактивна'))}</Pill>}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[13px] text-slate-400">{r.description || <span className="text-slate-600">{t(T('Tavsif yo‘q', 'Без описания'))}</span>}</p>
                  </div>
                  {!r.is_super && <IconBtn icon={Pencil} size="sm" label={t(T('Tahrirlash', 'Изменить'))} onClick={() => setEdit(r)} />}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <Metric icon={Users} label={T('Foydalanuvchi', 'Пользователи')} value={fmtNum(r.users_count, lang)} warn={!r.is_super && !r.users_count} onClick={() => navigate(`/admin/users?role_id=${r.id}`)} />
                  <Metric icon={ClipboardList} label={T('Ochiq', 'Открытые')} value={fmtNum(r.appeals_open, lang)} onClick={!r.is_super ? () => navigate(`/admin/appeals?role_id=${r.id}`) : undefined} />
                  <Metric icon={ClipboardList} label={T('Jami', 'Всего')} value={fmtNum(r.appeals_total, lang)} onClick={!r.is_super ? () => navigate(`/admin/appeals?role_id=${r.id}`) : undefined} />
                </div>

                {!r.is_super && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
                    <Btn size="sm" icon={UserPlus} onClick={() => setAddUserFor(r)} disabled={!r.is_active}>
                      {t(T('Login berish', 'Выдать логин'))}
                    </Btn>
                    {r.is_active ? (
                      <Btn size="sm" variant="ghost" icon={Power} onClick={() => setConfirm({ kind: 'deactivate', role: r })}>
                        {t(T('Faolsizlantirish', 'Деактивировать'))}
                      </Btn>
                    ) : (
                      <Btn size="sm" variant="ghost" icon={Power} onClick={() => toggleActive(r, true).catch((e) => toast.error(errorText(e, t)))}>
                        {t(T('Faollashtirish', 'Активировать'))}
                      </Btn>
                    )}
                    {empty && (
                      <Btn size="sm" variant="danger-ghost" icon={Trash2} className="ml-auto" onClick={() => setConfirm({ kind: 'delete', role: r })}>
                        {t(T('O‘chirish', 'Удалить'))}
                      </Btn>
                    )}
                  </div>
                )}
                {!r.is_super && !r.users_count && r.is_active && (
                  <p className="mt-3 text-xs text-amberx-300">{t(T('Hali login yo‘q — bu tashkilotga yuborilgan murojaatlarni hech kim ko‘rmaydi.', 'Логина ещё нет — заявки этой организации никто не увидит.'))}</p>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {q.data?.pagination && (
        <Pagination className="mt-4" page={q.data.pagination.page} totalPages={q.data.pagination.total_pages} total={q.data.pagination.total_count} onChange={setPage} />
      )}

      <RoleDialog
        open={!!edit}
        role={edit}
        onClose={() => setEdit(null)}
        onSaved={(saved, isNew) => {
          q.reload(true);
          if (isNew) setAddUserFor(saved);
        }}
      />

      <UserDialog
        open={!!addUserFor}
        presetRole={addUserFor}
        onClose={() => setAddUserFor(null)}
        onSaved={() => q.reload(true)}
      />

      <ConfirmDialog
        open={confirm?.kind === 'deactivate'}
        onClose={() => setConfirm(null)}
        title={T('Tashkilotni faolsizlantirish', 'Деактивировать организацию')}
        text={T(
          `«${confirm?.role?.name}» foydalanuvchilari tizimga kira olmaydi (sessiyalari darhol uziladi) va unga yangi murojaat yuborib bo‘lmaydi. Keyin qayta faollashtirish mumkin.`,
          `Пользователи «${confirm?.role?.name}» не смогут войти (сессии прервутся сразу), направлять заявки будет нельзя. Позже можно активировать снова.`
        )}
        tone="danger"
        confirmLabel={T('Faolsizlantirish', 'Деактивировать')}
        onConfirm={() => toggleActive(confirm.role, false)}
      />
      <ConfirmDialog
        open={confirm?.kind === 'delete'}
        onClose={() => setConfirm(null)}
        title={T('Tashkilotni o‘chirish', 'Удалить организацию')}
        text={T(`«${confirm?.role?.name}» butunlay o‘chiriladi. Unda foydalanuvchi va murojaat yo‘q.`, `«${confirm?.role?.name}» будет удалена навсегда. В ней нет пользователей и заявок.`)}
        tone="danger"
        confirmLabel={T('O‘chirish', 'Удалить')}
        onConfirm={() => remove(confirm.role)}
      />
    </>
  );
}

function Metric({ icon: Icon, label, value, warn, onClick }) {
  const { t } = useLang();
  const As = onClick ? 'button' : 'div';
  return (
    <As type={onClick ? 'button' : undefined} onClick={onClick} className={cx('rounded-xl bg-white/[0.03] px-3 py-2 text-left', onClick && 'transition hover:bg-white/[0.06]')}>
      <div className="flex items-center gap-1 text-[11px] text-slate-500">
        <Icon className="h-3 w-3" />
        {t(label)}
      </div>
      <div className={cx('mt-0.5 font-display text-lg font-semibold tabular-nums', warn ? 'text-amberx-300' : 'text-white')}>{value}</div>
    </As>
  );
}

function RoleDialog({ open, role, onClose, onSaved }) {
  const { t } = useLang();
  const toast = useToast();
  const isNew = !role?.id;
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setName(role?.name || '');
      setDescription(role?.description || '');
      setErrors({});
    }
  }, [open, role]);

  async function submit(e) {
    e?.preventDefault();
    const n = name.trim();
    const err = {};
    if (n.length < 2 || n.length > 60) err.name = T('Nomi 2–60 belgi bo‘lsin', 'Название — 2–60 символов');
    if (description.length > 300) err.description = T('300 belgigacha', 'До 300 символов');
    setErrors(err);
    if (Object.keys(err).length) return;
    setBusy(true);
    try {
      const body = { name: n, description: description.trim() || null };
      if (isNew && !body.description) delete body.description;
      const saved = isNew ? await api('/admin/roles', { method: 'POST', body }) : await api(`/admin/roles/${role.id}`, { method: 'PATCH', body });
      toast.success(isNew ? T(`«${n}» ochildi. Endi unga login bering.`, `«${n}» создана. Теперь выдайте логин.`) : T('Saqlandi', 'Сохранено'));
      onClose();
      onSaved?.(saved, isNew);
    } catch (er) {
      if (er.status === 409) setErrors({ name: errorText(er, t) });
      else {
        const { fields, rest } = er.splitFields?.(['name', 'description']) || { fields: {}, rest: [errorText(er, t)] };
        setErrors({ ...fields, form: rest.join('. ') || null });
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      busy={busy}
      title={isNew ? T('Yangi tashkilot', 'Новая организация') : T('Tashkilotni tahrirlash', 'Редактировать организацию')}
      sub={isNew ? T('Bu tashkilot uchun alohida kabinet ochiladi', 'Для организации будет создан отдельный кабинет') : null}
      footer={
        <>
          <Btn variant="ghost" onClick={onClose} disabled={busy}>
            {t(T('Bekor qilish', 'Отмена'))}
          </Btn>
          <Btn variant="primary" loading={busy} onClick={submit}>
            {t(isNew ? T('Ochish', 'Создать') : T('Saqlash', 'Сохранить'))}
          </Btn>
        </>
      }
    >
      <form onSubmit={submit} className="grid gap-4">
        <Input label={T('Nomi', 'Название')} required value={name} onChange={(e) => setName(e.target.value)} error={errors.name} maxLength={60} placeholder={T('Masalan: Guliston davlat universiteti', 'Например: Гулистанский госуниверситет')} />
        <Textarea
          label={T('Tavsif (ixtiyoriy)', 'Описание (необязательно)')}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          error={errors.description}
          maxLength={300}
          rows={3}
          placeholder={T('Qaysi yo‘nalishdagi murojaatlar bilan ishlaydi: masalan, qishloq va suv xo‘jaligi', 'С какими заявками работает: например, сельское и водное хозяйство')}
          hint={T('Murojaat yuborishda ko‘rinadi — to‘g‘ri tashkilotni tanlashga yordam beradi', 'Видно при направлении заявки — помогает выбрать нужную организацию')}
        />
        {errors.form && <p className="rounded-xl bg-coral-400/10 px-3 py-2 text-sm text-coral-400">{errors.form}</p>}
      </form>
    </Modal>
  );
}
