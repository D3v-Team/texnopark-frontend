import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle, Check, CheckCircle2, ChevronLeft, ChevronRight, Copy, Eye, EyeOff, Info, LoaderCircle, RefreshCw, X,
} from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { STATUS } from './meta';
import { T, cx, errorText, fmtNum, fmtPct, initials } from './lib';

/* ───────────── Buttons ───────────── */

const BTN = {
  base: 'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-150 whitespace-nowrap select-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx-400/60',
  size: { xs: 'h-8 px-2.5 text-xs', sm: 'h-9 px-3 text-[13px]', md: 'h-10 px-4 text-sm', lg: 'h-11 px-5 text-[15px]' },
  variant: {
    primary: 'bg-azure-500 text-white hover:bg-azure-400 shadow-[0_8px_24px_-10px_rgba(91,127,255,.8)]',
    secondary: 'bg-white/[0.06] text-slate-100 ring-1 ring-inset ring-white/10 hover:bg-white/[0.1]',
    ghost: 'text-slate-300 hover:bg-white/[0.06] hover:text-white',
    success: 'bg-leaf-500 text-ink-950 hover:bg-leaf-400',
    danger: 'bg-coral-500/90 text-white hover:bg-coral-500',
    'danger-ghost': 'text-coral-400 hover:bg-coral-400/10',
  },
};

export function Btn({ variant = 'secondary', size = 'md', loading, icon: Icon, className, children, ...rest }) {
  return (
    <button type="button" className={cx(BTN.base, BTN.size[size], BTN.variant[variant], className)} disabled={loading || rest.disabled} {...rest}>
      {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : Icon ? <Icon className="h-4 w-4 shrink-0" /> : null}
      {children}
    </button>
  );
}

export function IconBtn({ icon: Icon, label, className, size = 'md', ...rest }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cx(
        'grid shrink-0 place-items-center rounded-xl text-slate-400 transition-colors hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx-400/60 disabled:opacity-40',
        size === 'sm' ? 'h-8 w-8' : 'h-10 w-10',
        className
      )}
      {...rest}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

/* ───────────── Surfaces ───────────── */

export function Card({ className, children, as: As = 'div', ...rest }) {
  return (
    <As className={cx('rounded-2xl border border-white/[0.07] bg-ink-900/80 shadow-[0_1px_0_0_rgba(255,255,255,.04)_inset]', className)} {...rest}>
      {children}
    </As>
  );
}

export function CardHead({ title, sub, actions, className }) {
  const { t } = useLang();
  return (
    <div className={cx('flex flex-wrap items-start justify-between gap-3 px-5 pt-5', className)}>
      <div className="min-w-0">
        <h3 className="text-[15px] font-semibold text-white">{t(title)}</h3>
        {sub && <p className="mt-0.5 text-[13px] text-slate-400">{t(sub)}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}

export function PageHeader({ title, sub, actions, back, children }) {
  const { t } = useLang();
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {back}
        <h1 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[28px]">{t(title)}</h1>
        {sub && <p className="mt-1.5 max-w-2xl text-sm text-slate-400">{t(sub)}</p>}
        {children}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

/* ───────────── Badges ───────────── */

export function StatusBadge({ status, size = 'md', className }) {
  const { t } = useLang();
  const s = STATUS[status];
  if (!s) return null;
  const Icon = s.icon;
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-medium ring-1 ring-inset',
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
        s.pill,
        className
      )}
    >
      <Icon className={size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
      {t(s.label)}
    </span>
  );
}

export function Pill({ children, tone = 'neutral', className }) {
  const tones = {
    neutral: 'bg-white/[0.06] text-slate-300 ring-white/10',
    blue: 'bg-azure-500/[0.14] text-azure-300 ring-azure-400/25',
    green: 'bg-leaf-400/[0.12] text-leaf-300 ring-leaf-400/25',
    red: 'bg-coral-400/[0.12] text-coral-400 ring-coral-400/25',
    amber: 'bg-amberx-400/[0.12] text-amberx-300 ring-amberx-400/25',
  };
  return (
    <span className={cx('inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset', tones[tone], className)}>
      {children}
    </span>
  );
}

export function CountBadge({ value, tone = 'blue', className }) {
  if (!value) return null;
  return (
    <span
      className={cx(
        'inline-grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] font-semibold tabular-nums',
        tone === 'blue' && 'bg-azure-500 text-white',
        tone === 'violet' && 'bg-[#9085e9] text-white',
        tone === 'muted' && 'bg-white/10 text-slate-300',
        className
      )}
    >
      {value > 99 ? '99+' : value}
    </span>
  );
}

export function Avatar({ name, size = 36, className }) {
  const hue = [...String(name || '')].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return (
    <span
      className={cx('grid shrink-0 place-items-center rounded-full font-semibold text-white', className)}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, hsl(${hue} 55% 45%), hsl(${(hue + 40) % 360} 60% 35%))`,
      }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

/** O'sish foizi: null → «—» */
export function Delta({ value, goodWhenUp = true, suffix, className }) {
  const { lang, t } = useLang();
  if (value === null || value === undefined) {
    return <span className={cx('text-xs text-slate-500', className)}>— {suffix && t(suffix)}</span>;
  }
  const up = value > 0;
  const flat = value === 0;
  const good = flat ? null : up === goodWhenUp;
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 text-xs font-medium tabular-nums',
        flat ? 'text-slate-400' : good ? 'text-leaf-300' : 'text-coral-400',
        className
      )}
    >
      <span aria-hidden>{flat ? '→' : up ? '↑' : '↓'}</span>
      {up ? '+' : ''}
      {fmtPct(value, lang)}
      {suffix && <span className="font-normal text-slate-500">{t(suffix)}</span>}
    </span>
  );
}

export function StatTile({ label, value, delta, deltaGoodWhenUp, deltaSuffix, hint, icon: Icon, accent, onClick, className }) {
  const { t } = useLang();
  const As = onClick ? 'button' : 'div';
  return (
    <Card
      as={As}
      onClick={onClick}
      className={cx('relative flex flex-col gap-2 p-4 text-left sm:p-5', onClick && 'transition hover:border-white/15 hover:bg-ink-850', className)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] text-slate-400">{t(label)}</span>
        {Icon && (
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.05]" style={accent ? { color: accent } : undefined}>
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <div className="font-display text-[26px] font-semibold leading-none tracking-tight text-white tabular-nums">{value}</div>
      <div className="flex min-h-[18px] flex-wrap items-center gap-x-2 gap-y-1">
        {delta !== undefined && <Delta value={delta} goodWhenUp={deltaGoodWhenUp} suffix={deltaSuffix} />}
        {hint && <span className="text-xs text-slate-500">{t(hint)}</span>}
      </div>
    </Card>
  );
}

/* ───────────── Form controls ───────────── */

export const inputCls =
  'w-full rounded-xl border border-white/10 bg-ink-950/60 px-3.5 text-sm text-white placeholder:text-slate-500 transition hover:border-white/20 focus:border-cyanx-400/70 focus:outline-none focus:ring-4 focus:ring-cyanx-400/10 aria-[invalid=true]:border-coral-400/70 disabled:opacity-60';

export function Field({ label, required, error, hint, children, className, htmlFor, aside }) {
  const { t } = useLang();
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      {(label || aside) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={htmlFor} className="text-[13px] font-medium text-slate-300">
              {t(label)}
              {required && <span className="ml-0.5 text-cyanx-400">*</span>}
            </label>
          )}
          {aside}
        </div>
      )}
      {children}
      {error ? (
        <p className="text-xs text-coral-400" role="alert">
          {t(error)}
        </p>
      ) : hint ? (
        <p className="text-xs text-slate-500">{t(hint)}</p>
      ) : null}
    </div>
  );
}

export function Input({ label, required, error, hint, className, inputClassName, placeholder, aside, icon: Icon, ...props }) {
  const id = useId();
  const { t } = useLang();
  return (
    <Field label={label} required={required} error={error} hint={hint} className={className} htmlFor={id} aside={aside}>
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />}
        <input id={id} aria-invalid={!!error} placeholder={t(placeholder)} className={cx(inputCls, 'h-10', Icon && 'pl-9', inputClassName)} {...props} />
      </div>
    </Field>
  );
}

export function PasswordInput({ label, error, hint, className, ...props }) {
  const id = useId();
  const { t } = useLang();
  const [show, setShow] = useState(false);
  return (
    <Field label={label} error={error} hint={hint} className={className} htmlFor={id} required={props.required}>
      <div className="relative">
        <input id={id} type={show ? 'text' : 'password'} aria-invalid={!!error} className={cx(inputCls, 'h-10 pr-10')} {...props} />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-1 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 hover:text-white"
          aria-label={t(show ? T('Yashirish', 'Скрыть') : T('Ko‘rsatish', 'Показать'))}
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </Field>
  );
}

export function Textarea({ label, required, error, hint, className, placeholder, maxLength = 2000, value, rows = 4, ...props }) {
  const id = useId();
  const { t } = useLang();
  return (
    <Field
      label={label}
      required={required}
      error={error}
      hint={hint}
      className={className}
      htmlFor={id}
      aside={maxLength ? <span className="text-[11px] tabular-nums text-slate-500">{(value || '').length}/{maxLength}</span> : null}
    >
      <textarea
        id={id}
        rows={rows}
        aria-invalid={!!error}
        placeholder={t(placeholder)}
        maxLength={maxLength}
        value={value}
        className={cx(inputCls, 'resize-y py-2.5 leading-relaxed')}
        {...props}
      />
    </Field>
  );
}

/** Native select — mobil va klaviatura uchun eng qulay */
export function Select({ label, required, error, hint, options, value, onChange, placeholder, className, selectClassName, disabled }) {
  const id = useId();
  const { t } = useLang();
  return (
    <Field label={label} required={required} error={error} hint={hint} className={className} htmlFor={id}>
      <div className="relative">
        <select
          id={id}
          value={value ?? ''}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          className={cx(inputCls, 'h-10 appearance-none pr-9', !value && 'text-slate-400', selectClassName)}
        >
          {placeholder !== false && <option value="">{t(placeholder || T('Tanlang…', 'Выберите…'))}</option>}
          {options.map((o) => (
            <option key={o.id} value={o.id} disabled={o.disabled} className="bg-ink-900 text-white">
              {t(o.label)}
            </option>
          ))}
        </select>
        <ChevronRight className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-slate-500" />
      </div>
    </Field>
  );
}

export function Toggle({ checked, onChange, label, disabled }) {
  const { t } = useLang();
  return (
    <label className={cx('inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-300', disabled && 'cursor-not-allowed opacity-50')}>
      <span className={cx('relative h-5 w-9 rounded-full transition', checked ? 'bg-leaf-500' : 'bg-white/15')}>
        <span className={cx('absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all', checked ? 'left-[18px]' : 'left-0.5')} />
      </span>
      <input type="checkbox" className="sr-only" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      {label && t(label)}
    </label>
  );
}

/* ───────────── Segmented tabs ───────────── */

export function Segmented({ options, value, onChange, size = 'md', className }) {
  const { t } = useLang();
  return (
    <div className={cx('inline-flex rounded-xl bg-white/[0.04] p-1 ring-1 ring-inset ring-white/[0.07]', className)} role="tablist">
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={o.disabled}
            title={o.title ? t(o.title) : undefined}
            onClick={() => onChange(o.id)}
            className={cx(
              'rounded-lg font-medium transition disabled:cursor-not-allowed disabled:opacity-40',
              size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-[13px]',
              active ? 'bg-white/[0.1] text-white shadow-sm' : 'text-slate-400 hover:text-white'
            )}
          >
            {t(o.label)}
          </button>
        );
      })}
    </div>
  );
}

/** Holat tablari — gorizontal aylanadi, har birida son */
export function Tabs({ tabs, value, onChange }) {
  const { t, lang } = useLang();
  return (
    <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 pb-1" role="tablist">
      {tabs.map((tab) => {
        const active = tab.id === value;
        const s = STATUS[tab.id];
        return (
          <button
            key={tab.id || 'all'}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cx(
              'group inline-flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-medium transition',
              active ? 'bg-white/[0.09] text-white ring-1 ring-inset ring-white/15' : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
            )}
          >
            {s && <span className="h-2 w-2 rounded-full" style={{ background: s.dot }} aria-hidden />}
            {t(tab.label)}
            {tab.count !== undefined && (
              <span
                className={cx(
                  'rounded-md px-1.5 py-px text-[11px] tabular-nums',
                  active ? 'bg-white/15 text-white' : 'bg-white/[0.06] text-slate-400',
                  tab.highlight && tab.count > 0 && 'bg-azure-500 text-white'
                )}
              >
                {fmtNum(tab.count, lang)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ───────────── States ───────────── */

export function Spinner({ className }) {
  return <LoaderCircle className={cx('h-5 w-5 animate-spin text-slate-400', className)} />;
}

export function PageLoader() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/10 border-t-cyanx-400" />
    </div>
  );
}

export function Skeleton({ className }) {
  return <div className={cx('animate-pulse rounded-lg bg-white/[0.06]', className)} />;
}

export function Empty({ icon: Icon = Info, title, text, action, className }) {
  const { t } = useLang();
  return (
    <div className={cx('flex flex-col items-center justify-center px-6 py-14 text-center', className)}>
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.05] text-slate-400">
        <Icon className="h-6 w-6" />
      </span>
      <div className="mt-4 text-[15px] font-semibold text-white">{t(title)}</div>
      {text && <p className="mt-1 max-w-sm text-sm text-slate-400">{t(text)}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorBox({ error, onRetry, className }) {
  const { t } = useLang();
  if (!error) return null;
  return (
    <div className={cx('flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-coral-400/30 bg-coral-400/[0.08] px-4 py-3', className)} role="alert">
      <div className="flex items-start gap-2.5 text-sm text-coral-400">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{errorText(error, t)}</span>
      </div>
      {onRetry && (
        <Btn size="sm" variant="ghost" icon={RefreshCw} onClick={() => onRetry()}>
          {t(T('Qayta urinish', 'Повторить'))}
        </Btn>
      )}
    </div>
  );
}

export function Pagination({ page, totalPages, total, onChange, className }) {
  const { t, lang } = useLang();
  if (!totalPages || totalPages <= 1) {
    return total ? <div className={cx('text-xs text-slate-500', className)}>{t(T('Jami', 'Всего'))}: {fmtNum(total, lang)}</div> : null;
  }
  const pages = [];
  const add = (p) => pages.push(p);
  const win = 1;
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= win) add(p);
    else if (pages[pages.length - 1] !== '…') add('…');
  }
  return (
    <div className={cx('flex flex-wrap items-center justify-between gap-3', className)}>
      <span className="text-xs text-slate-500">
        {t(T('Jami', 'Всего'))}: {fmtNum(total, lang)}
      </span>
      <div className="flex items-center gap-1">
        <IconBtn size="sm" icon={ChevronLeft} label={t(T('Oldingi', 'Назад'))} disabled={page <= 1} onClick={() => onChange(page - 1)} />
        {pages.map((p, i) =>
          p === '…' ? (
            <span key={`e${i}`} className="px-1 text-xs text-slate-500">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onChange(p)}
              aria-current={p === page ? 'page' : undefined}
              className={cx(
                'h-8 min-w-8 rounded-lg px-2 text-[13px] tabular-nums transition',
                p === page ? 'bg-white/[0.1] font-semibold text-white' : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
              )}
            >
              {p}
            </button>
          )
        )}
        <IconBtn size="sm" icon={ChevronRight} label={t(T('Keyingi', 'Вперёд'))} disabled={page >= totalPages} onClick={() => onChange(page + 1)} />
      </div>
    </div>
  );
}

export function CopyButton({ value, label, className }) {
  const { t } = useLang();
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        navigator.clipboard?.writeText(value).then(() => {
          setOk(true);
          setTimeout(() => setOk(false), 1400);
        });
      }}
      className={cx('inline-grid h-7 w-7 place-items-center rounded-lg text-slate-500 transition hover:bg-white/[0.07] hover:text-white', className)}
      title={t(label || T('Nusxa olish', 'Копировать'))}
      aria-label={t(label || T('Nusxa olish', 'Копировать'))}
    >
      {ok ? <Check className="h-3.5 w-3.5 text-leaf-400" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}

/* ───────────── Modal ───────────── */

export function Modal({ open, onClose, title, sub, children, footer, size = 'md', busy }) {
  const { t } = useLang();
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape' && !busy) closeRef.current?.();
    };
    window.addEventListener('keydown', onKey);
    const focusT = setTimeout(() => {
      const el = panelRef.current?.querySelector('input:not([type=hidden]),textarea,select,button[data-autofocus]');
      el?.focus();
    }, 60);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      clearTimeout(focusT);
    };
  }, [open, busy]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          role="dialog"
          aria-modal="true"
          aria-label={t(title)}
        >
          <div className="absolute inset-0 bg-ink-950/75 backdrop-blur-[2px]" onClick={() => !busy && onClose?.()} />
          <motion.div
            ref={panelRef}
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={cx(
              'relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-ink-900 shadow-2xl sm:rounded-2xl',
              size === 'sm' ? 'sm:max-w-md' : size === 'lg' ? 'sm:max-w-2xl' : 'sm:max-w-lg'
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] px-5 py-4">
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-white">{t(title)}</h2>
                {sub && <p className="mt-0.5 text-[13px] text-slate-400">{typeof sub === 'object' && !sub.$$typeof ? t(sub) : sub}</p>}
              </div>
              <IconBtn icon={X} size="sm" label={t(T('Yopish', 'Закрыть'))} onClick={() => !busy && onClose?.()} />
            </div>
            <div className="overflow-y-auto px-5 py-5">{children}</div>
            {footer && <div className="flex flex-wrap items-center justify-end gap-2 border-t border-white/[0.07] bg-ink-950/30 px-5 py-3.5">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/**
 * Tasdiqlash / sabab so'rash oynasi.
 * `note`: undefined — matn maydoni yo'q; 'optional' | 'required' — izoh maydoni.
 */
export function ConfirmDialog({ open, onClose, onConfirm, title, text, confirmLabel, tone = 'primary', note, noteLabel, notePlaceholder, minNote = 1, children }) {
  const { t } = useLang();
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (open) {
      setValue('');
      setError(null);
      setBusy(false);
    }
  }, [open]);

  const trimmed = value.trim();
  const invalid = note === 'required' && trimmed.length < minNote;

  async function submit(e) {
    e?.preventDefault();
    if (invalid) {
      setError(minNote > 1 ? T(`Kamida ${minNote} belgi yozing`, `Напишите минимум ${minNote} символа`) : T('Sababni yozing', 'Укажите причину'));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await onConfirm(trimmed);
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
      title={title}
      busy={busy}
      size="sm"
      footer={
        <>
          <Btn variant="ghost" onClick={onClose} disabled={busy}>
            {t(T('Bekor qilish', 'Отмена'))}
          </Btn>
          <Btn variant={tone} loading={busy} onClick={submit} data-autofocus>
            {t(confirmLabel || T('Tasdiqlash', 'Подтвердить'))}
          </Btn>
        </>
      }
    >
      <form onSubmit={submit} className="grid gap-4">
        {text && <p className="text-sm leading-relaxed text-slate-300">{typeof text === 'object' && !text.$$typeof ? t(text) : text}</p>}
        {children}
        {note && (
          <Textarea
            label={noteLabel || (note === 'required' ? T('Sabab', 'Причина') : T('Izoh (ixtiyoriy)', 'Комментарий (необязательно)'))}
            required={note === 'required'}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit(e);
            }}
            placeholder={notePlaceholder}
            rows={3}
          />
        )}
        {error && (
          <p className="rounded-xl bg-coral-400/10 px-3 py-2 text-sm text-coral-400" role="alert">
            {typeof error === 'object' ? t(error) : error}
          </p>
        )}
      </form>
    </Modal>
  );
}

/* ───────────── Toasts ───────────── */

const ToastCtx = createContext(null);

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const remove = useCallback((id) => setItems((xs) => xs.filter((x) => x.id !== id)), []);
  const push = useCallback(
    (kind, text, ms = 3800) => {
      const id = Math.random().toString(36).slice(2);
      setItems((xs) => [...xs.slice(-3), { id, kind, text }]);
      setTimeout(() => remove(id), ms);
    },
    [remove]
  );
  const api = useMemo(
    () => ({
      success: (text) => push('success', text),
      error: (text) => push('error', text, 6000),
      info: (text) => push('info', text),
    }),
    [push]
  );
  return (
    <ToastCtx.Provider value={api}>
      {children}
      <ToastViewport items={items} onClose={remove} />
    </ToastCtx.Provider>
  );
}

function ToastViewport({ items, onClose }) {
  const { t } = useLang();
  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[90] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:right-6 sm:left-auto sm:items-end" aria-live="polite">
      <AnimatePresence initial={false}>
        {items.map((it) => (
          <motion.div
            key={it.id}
            layout
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-white/10 bg-ink-850/95 px-4 py-3 text-sm text-slate-100 shadow-2xl backdrop-blur"
          >
            {it.kind === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-400" />
            ) : it.kind === 'error' ? (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-coral-400" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-azure-300" />
            )}
            <span className="flex-1 leading-snug">{typeof it.text === 'object' ? t(it.text) : it.text}</span>
            <button type="button" onClick={() => onClose(it.id)} className="text-slate-500 hover:text-white" aria-label="Close">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>,
    document.body
  );
}

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}

/* ───────────── Key/value ───────────── */

export function KV({ label, children, className }) {
  const { t } = useLang();
  return (
    <div className={cx('grid gap-0.5', className)}>
      <dt className="text-xs text-slate-500">{t(label)}</dt>
      <dd className="text-sm text-slate-100">{children ?? <span className="text-slate-500">—</span>}</dd>
    </div>
  );
}
