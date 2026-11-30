import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, LogOut, ShieldCheck } from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import { api } from '../../lib/api';
import { useAuth } from '../context';
import { T, errorText, fmtDateTime, fmtRelative } from '../lib';
import { Avatar, Btn, Card, CardHead, KV, PageHeader, PasswordInput, Pill } from '../ui';
import { passwordProblem } from './Users';

export default function Profile() {
  const { t, lang } = useLang();
  const { user, isSuper, logout, dropSession } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ old: '', next: '', repeat: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: null, form: null }));
  };

  async function submit(e) {
    e.preventDefault();
    const err = {};
    if (!form.old) err.old = T('Joriy parolni kiriting', 'Введите текущий пароль');
    const p = passwordProblem(form.next);
    if (p) err.next = p;
    else if (form.next === form.old) err.next = T('Yangi parol eskisidan farq qilsin', 'Новый пароль должен отличаться от старого');
    if (form.repeat !== form.next) err.repeat = T('Parollar mos emas', 'Пароли не совпадают');
    setErrors(err);
    if (Object.keys(err).length) return;
    setBusy(true);
    try {
      await api('/auth/change-password', { method: 'PATCH', body: { old_password: form.old, new_password: form.next } });
      // Server barcha sessiyalarni bekor qildi — login sahifasiga
      dropSession('password');
      navigate('/admin/login', { replace: true });
    } catch (er) {
      const msg = errorText(er, t);
      if (er.status === 400 && /joriy|old|eski/i.test(msg)) setErrors({ old: msg });
      else setErrors({ form: msg });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title={T('Profil', 'Профиль')} />
      <div className="grid items-start gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
        <Card className="p-5">
          <div className="flex items-center gap-4">
            <Avatar name={user?.full_name} size={56} />
            <div className="min-w-0">
              <div className="truncate text-lg font-semibold text-white">{user?.full_name}</div>
              <div className="font-mono text-sm text-slate-500">@{user?.username}</div>
            </div>
          </div>
          <dl className="mt-5 grid gap-4 border-t border-white/[0.06] pt-5">
            <KV label={T('Tashkilot (rol)', 'Организация (роль)')}>
              <span className="inline-flex items-center gap-1.5">
                {isSuper && <ShieldCheck className="h-4 w-4 text-amberx-300" />}
                {user?.role?.name}
                {isSuper && <Pill tone="amber">super admin</Pill>}
              </span>
            </KV>
            <KV label={T('Oxirgi kirish', 'Последний вход')}>
              {user?.last_login_at ? `${fmtDateTime(user.last_login_at, lang)} · ${fmtRelative(user.last_login_at, lang)}` : null}
            </KV>
            <KV label={T('Ruxsatlar', 'Права')}>
              {isSuper
                ? t(T('Barcha murojaatlar, yuborish, o‘chirish, tashkilotlar va foydalanuvchilarni boshqarish, butun statistika', 'Все заявки, распределение, удаление, управление организациями и пользователями, вся статистика'))
                : t(T('Tashkilotingizga yuborilgan murojaatlar: holat, izoh, qaytarish; o‘z statistikangiz', 'Заявки вашей организации: статус, комментарии, возврат; своя статистика'))}
            </KV>
          </dl>
          <Btn variant="danger-ghost" icon={LogOut} className="mt-5 w-full" onClick={() => logout()}>
            {t(T('Tizimdan chiqish', 'Выйти из системы'))}
          </Btn>
        </Card>

        <Card>
          <CardHead title={T('Parolni almashtirish', 'Смена пароля')} sub={T('Almashtirilgandan so‘ng barcha qurilmalardagi sessiyalar yopiladi — qaytadan kirasiz.', 'После смены все сессии на всех устройствах закроются — войдёте заново.')} />
          <form onSubmit={submit} className="grid max-w-md gap-4 px-5 pb-5 pt-4">
            <PasswordInput label={T('Joriy parol', 'Текущий пароль')} value={form.old} onChange={set('old')} error={errors.old} autoComplete="current-password" />
            <PasswordInput
              label={T('Yangi parol', 'Новый пароль')}
              value={form.next}
              onChange={set('next')}
              error={errors.next}
              hint={T('8–72 belgi, kamida bitta harf va bitta raqam', '8–72 символа, минимум одна буква и одна цифра')}
              autoComplete="new-password"
            />
            <PasswordInput label={T('Yangi parolni takrorlang', 'Повторите новый пароль')} value={form.repeat} onChange={set('repeat')} error={errors.repeat} autoComplete="new-password" />
            {errors.form && <p className="rounded-xl bg-coral-400/10 px-3 py-2 text-sm text-coral-400">{errors.form}</p>}
            <Btn type="submit" variant="primary" icon={KeyRound} loading={busy} className="justify-self-start">
              {t(T('Parolni almashtirish', 'Сменить пароль'))}
            </Btn>
          </form>
        </Card>
      </div>
    </>
  );
}
