import { useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertTriangle, Info, LogIn, ShieldCheck, User } from 'lucide-react';
import logo from '../../assets/logo.jpg';
import { LANGS, useLang } from '../../i18n/LangContext';
import { useAuth } from '../context';
import { T, cx, errorText, fmtWait, useCountdown } from '../lib';
import { Btn, Input, PasswordInput } from '../ui';

const REASONS = {
  expired: T('Sessiya tugadi yoki bekor qilindi. Qaytadan kiring.', 'Сессия истекла или была отменена. Войдите снова.'),
  password: T('Parol o‘zgartirildi. Yangi parol bilan kiring.', 'Пароль изменён. Войдите с новым паролем.'),
};

export default function Login() {
  const { t, lang, setLang } = useLang();
  const { status, login, reason } = useAuth();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [wait, setWait] = useCountdown();

  const next = params.get('next');
  const target = next && next.startsWith('/admin') && !next.startsWith('/admin/login') ? next : '/admin';

  if (status === 'authed') return <Navigate to={target} replace />;
  if (status === 'loading') {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-950">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-cyanx-400" />
      </div>
    );
  }

  async function submit(e) {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError(t(T('Login va parolni kiriting', 'Введите логин и пароль')));
      return;
    }
    setBusy(true);
    setError('');
    try {
      await login(username.trim(), password);
      navigate(target, { replace: true });
    } catch (err) {
      if (err.status === 429) setWait(err.retryAfter || 60);
      // 401 / 403 — server xabarini aynan ko'rsatamiz
      setError(err.status === 429 ? t(T('Juda ko‘p urinish. Kuting va qayta urinib ko‘ring.', 'Слишком много попыток. Подождите и попробуйте снова.')) : errorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-ink-950 px-4 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_500px_at_50%_-10%,rgba(91,127,255,.18),transparent),radial-gradient(700px_400px_at_100%_100%,rgba(79,224,138,.08),transparent)]" />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[400px]"
      >
        <div className="mb-7 flex flex-col items-center text-center">
          <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-2xl bg-white shadow-glow">
            <img src={logo} alt="" className="h-[118%] w-[118%] max-w-none object-cover object-[50%_38%]" width="56" height="56" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-semibold text-white">{t(T('Panelga kirish', 'Вход в панель'))}</h1>
          <p className="mt-1.5 text-sm text-slate-400">{t(T('Texnopark murojaatlari bilan ishlash kabineti', 'Кабинет для работы с заявками технопарка'))}</p>
        </div>

        <form onSubmit={submit} noValidate className="rounded-3xl border border-white/10 bg-ink-900/90 p-6 shadow-2xl backdrop-blur sm:p-7">
          {reason && REASONS[reason] && !error && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl bg-azure-500/10 px-3.5 py-3 text-[13px] text-azure-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              {t(REASONS[reason])}
            </div>
          )}
          <div className="grid gap-4">
            <Input
              label={T('Login', 'Логин')}
              icon={User}
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              autoFocus
            />
            <PasswordInput
              label={T('Parol', 'Пароль')}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-coral-400/10 px-3.5 py-3 text-[13px] text-coral-400" role="alert">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {error}
                {wait > 0 && (
                  <b className="ml-1 tabular-nums">
                    {t(T('Qayta urinish:', 'Повтор через'))} {fmtWait(wait)}
                  </b>
                )}
              </span>
            </div>
          )}

          <Btn type="submit" variant="primary" size="lg" className="mt-6 w-full" loading={busy} disabled={wait > 0} icon={LogIn}>
            {wait > 0 ? `${t(T('Kuting', 'Подождите'))} ${fmtWait(wait)}` : t(T('Kirish', 'Войти'))}
          </Btn>

          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
            <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0" />
            {t(
              T(
                'Login va parolni texnopark administratori beradi. 5 marta xato kiritilsa, akkaunt 15 daqiqaga bloklanadi.',
                'Логин и пароль выдаёт администратор технопарка. После 5 неверных попыток аккаунт блокируется на 15 минут.'
              )
            )}
          </p>
        </form>

        <div className="mt-6 flex justify-center gap-1">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLang(l.code)}
              className={cx('rounded-lg px-2.5 py-1 text-xs font-medium transition', lang === l.code ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white')}
            >
              {l.label}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
