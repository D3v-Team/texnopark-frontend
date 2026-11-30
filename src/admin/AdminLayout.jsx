import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity, BarChart3, Building2, ClipboardList, ExternalLink, Inbox, LayoutDashboard, LogOut, Menu, Trophy, Users, X,
} from 'lucide-react';
import logo from '../assets/logo.jpg';
import { LANGS, useLang } from '../i18n/LangContext';
import { useAuth, useCounts } from './context';
import { T, cx } from './lib';
import { Avatar, CountBadge, IconBtn, useToast } from './ui';

function useNav() {
  const { isSuper } = useAuth();
  const { counts } = useCounts();
  const main = [
    { to: '/admin', end: true, icon: LayoutDashboard, label: T('Bosh sahifa', 'Главная') },
    isSuper && {
      to: '/admin/inbox',
      icon: Inbox,
      label: T('Kelib tushganlar', 'Входящие'),
      badge: counts?.new,
      hint: T('Hali yuborilmagan murojaatlar', 'Ещё не направленные'),
    },
    {
      to: '/admin/appeals',
      icon: ClipboardList,
      label: isSuper ? T('Barcha murojaatlar', 'Все заявки') : T('Murojaatlar', 'Заявки'),
      badge: isSuper ? undefined : counts?.assigned,
      badgeTone: 'violet',
    },
  ].filter(Boolean);
  const analytics = [
    { to: '/admin/statistics', end: true, icon: BarChart3, label: T('Statistika', 'Статистика') },
    isSuper && { to: '/admin/statistics/roles', icon: Trophy, label: T('Tashkilotlar reytingi', 'Рейтинг организаций') },
    isSuper && { to: '/admin/statistics/visits', icon: Activity, label: T('Sayt tashriflari', 'Посещаемость сайта') },
  ].filter(Boolean);
  const manage = isSuper
    ? [
        { to: '/admin/roles', icon: Building2, label: T('Tashkilotlar', 'Организации') },
        { to: '/admin/users', icon: Users, label: T('Foydalanuvchilar', 'Пользователи') },
      ]
    : [];
  return [
    { title: null, items: main },
    { title: T('Tahlil', 'Аналитика'), items: analytics },
    manage.length && { title: T('Boshqaruv', 'Управление'), items: manage },
  ].filter(Boolean);
}

function NavItem({ item, onNavigate }) {
  const { t } = useLang();
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      title={item.hint ? t(item.hint) : undefined}
      className={({ isActive }) =>
        cx(
          'group flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-medium transition',
          isActive ? 'bg-white/[0.08] text-white' : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon className={cx('h-[18px] w-[18px] shrink-0', isActive ? 'text-cyanx-300' : 'text-slate-500 group-hover:text-slate-300')} />
          <span className="flex-1 truncate">{t(item.label)}</span>
          <CountBadge value={item.badge} tone={item.badgeTone || 'blue'} />
        </>
      )}
    </NavLink>
  );
}

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-inset ring-white/[0.06]">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          title={l.label}
          className={cx('rounded-md px-2 py-1 text-[11px] font-semibold transition', lang === l.code ? 'bg-white/[0.12] text-white' : 'text-slate-500 hover:text-white')}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}

function Sidebar({ onNavigate }) {
  const { t } = useLang();
  const { user, isSuper, logout } = useAuth();
  const groups = useNav();
  return (
    <div className="flex h-full flex-col">
      <Link to="/admin" onClick={onNavigate} className="flex items-center gap-3 px-5 pb-5 pt-5">
        <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-white">
          <img src={logo} alt="" className="h-[118%] w-[118%] max-w-none object-cover object-[50%_38%]" width="40" height="40" />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate font-display text-[14px] font-semibold text-white">Texnopark</span>
          <span className="block truncate text-[11px] text-slate-500">{t(T('Murojaatlar paneli', 'Панель заявок'))}</span>
        </span>
      </Link>

      <div className="mx-4 mb-4 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5">
        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          {t(isSuper ? T('Kabinet', 'Кабинет') : T('Tashkilot kabineti', 'Кабинет организации'))}
        </div>
        <div className="mt-0.5 flex items-center gap-1.5 truncate text-[13px] font-semibold text-white">
          <span className={cx('h-1.5 w-1.5 shrink-0 rounded-full', isSuper ? 'bg-amberx-400' : 'bg-leaf-400')} />
          <span className="truncate">{user?.role?.name}</span>
        </div>
      </div>

      <nav className="no-scrollbar flex-1 overflow-y-auto px-3" aria-label="Admin">
        {groups.map((g, i) => (
          <div key={i} className={cx(i > 0 && 'mt-5')}>
            {g.title && <div className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600">{t(g.title)}</div>}
            <div className="grid gap-0.5">
              {g.items.map((it) => (
                <NavItem key={it.to} item={it} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/[0.06] p-3">
        <div className="mb-2 flex items-center justify-between gap-2 px-2">
          <LangSwitch />
          <a href="/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-white">
            {t(T('Sayt', 'Сайт'))}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <div className="flex items-center gap-1">
          <NavLink
            to="/admin/profile"
            onClick={onNavigate}
            className={({ isActive }) =>
              cx('flex min-w-0 flex-1 items-center gap-2.5 rounded-xl px-2 py-2 transition', isActive ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]')
            }
          >
            <Avatar name={user?.full_name} size={32} />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13px] font-medium text-white">{user?.full_name}</span>
              <span className="block truncate text-[11px] text-slate-500">@{user?.username}</span>
            </span>
          </NavLink>
          <IconBtn icon={LogOut} label={t(T('Chiqish', 'Выйти'))} onClick={() => logout()} />
        </div>
      </div>
    </div>
  );
}

/** Yangi murojaat tushsa — bildirishnoma va sarlavhada son */
function useArrivalNotice() {
  const { isSuper } = useAuth();
  const { counts, newSince, clearNew } = useCounts();
  const toast = useToast();
  useEffect(() => {
    if (newSince <= 0) return;
    toast.info(
      isSuper
        ? T(`Yangi murojaat tushdi: +${newSince}`, `Поступила новая заявка: +${newSince}`)
        : T(`Sizga yangi murojaat yuborildi: +${newSince}`, `Вам направлена новая заявка: +${newSince}`)
    );
    clearNew();
  }, [newSince, isSuper, toast, clearNew]);
  const pending = isSuper ? counts?.new : counts?.assigned;
  return pending ? `(${pending}) ` : '';
}

export default function AdminLayout({ children }) {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const prefix = useArrivalNotice();

  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  return (
    <div className="min-h-screen bg-ink-950 text-slate-200">
      <Helmet>
        <title>{`${prefix}Texnopark · Panel`}</title>
      </Helmet>
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(1200px_600px_at_80%_-10%,rgba(91,127,255,.08),transparent),radial-gradient(800px_500px_at_0%_110%,rgba(63,224,245,.05),transparent)]" />

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] border-r border-white/[0.06] bg-ink-950/90 backdrop-blur lg:block">
        <Sidebar />
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-white/[0.06] bg-ink-950/90 px-3 backdrop-blur lg:hidden">
        <IconBtn icon={Menu} label="Menu" onClick={() => setOpen(true)} />
        <span className="font-display text-sm font-semibold text-white">Texnopark</span>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="absolute inset-y-0 left-0 w-[280px] border-r border-white/10 bg-ink-900"
            >
              <IconBtn icon={X} label="Close" className="absolute right-2 top-3" onClick={() => setOpen(false)} />
              <Sidebar onNavigate={() => setOpen(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative lg:pl-[264px]">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
      </main>
    </div>
  );
}
