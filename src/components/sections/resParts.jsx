import { Link } from 'react-router-dom';
import { ArrowUpRight, Hash, Rocket, User } from 'lucide-react';
import { L, useLang } from '../../i18n/LangContext';
import { Badge, TiltCard } from '../ui';
import { Icon } from '../../lib/icons';
import { RES_SECTORS, RES_STATUS } from '../../data/residents';
import { INNO_PROJECTS } from '../../data/innovationProjects';

export const resHref = (r) => `/yonalishlar/tadbirkorlar/rezident/${r.stir}`;
export const sectorOfRes = (id) => RES_SECTORS.find((s) => s.id === id) || RES_SECTORS[RES_SECTORS.length - 1];
export const projectsOfRes = (r) => r.projects.map((n) => INNO_PROJECTS.find((p) => p.n === n)).filter(Boolean);

/** Ism: kirill bo'lsa {uz}, lotin bo'lsa {lat} — har ikki yozuvda to'g'ri chiqadi */
export function usePerson() {
  const { t } = useLang();
  return (s) => {
    const nice = /[А-Яа-яЁёЎўҚқҒғҲҳ]/.test(s) ? s : s.toLowerCase().replace(/(^|[\s-])(\S)/g, (m, a, b) => a + b.toUpperCase()).replace(/ O‘g‘li/i, ' o‘g‘li');
    return /[А-Яа-яЁёЎўҚқҒғҲҳ]/.test(nice) ? t({ uz: nice }) : t({ lat: nice });
  };
}

export const companyTitle = (r) => `«${r.name}» ${r.form}`;
export const initials = (name) =>
  name
    .replace(/[^A-Za-zА-Яа-я0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

export function ResCard({ r }) {
  const { t } = useLang();
  const person = usePerson();
  const sector = sectorOfRes(r.sector);
  const status = RES_STATUS[r.status];
  const projects = projectsOfRes(r);
  return (
    <TiltCard className="card group flex h-full flex-col p-5" max={5}>
      <div className="flex items-start justify-between gap-3">
        <span
          className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl font-display text-lg font-semibold text-white ring-1 ring-white/10"
          style={{ background: `linear-gradient(135deg, ${sector.color}55, ${sector.color}14)` }}
        >
          {initials(r.name)}
        </span>
        <Badge tone={status.tone} dot className="shrink-0">
          {t(status.label)}
        </Badge>
      </div>
      <h3 className="mt-4 font-display text-[17px] font-semibold leading-snug text-white">{companyTitle(r)}</h3>
      <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: sector.color }}>
        <Icon name={sector.icon} className="h-3.5 w-3.5" />
        {t(sector.label)}
      </div>
      <div className="mt-3 grid gap-1.5 text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <User className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{person(r.director)}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Hash className="h-3.5 w-3.5 shrink-0" />
          {t(L('СТИР', 'ИНН'))}: <b className="font-mono text-slate-200">{r.stir}</b>
        </span>
      </div>
      <div className="mt-auto pt-5" style={{ marginTop: 'auto' }}>
        {projects.length > 0 ? (
          <div className="rounded-2xl border border-leaf-400/25 bg-leaf-400/[0.06] px-3.5 py-2.5 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-leaf-300">
              <Rocket className="h-3.5 w-3.5" />
              {t(L('Инновацион лойиҳаси бор', 'Есть инновационный проект'))}
            </div>
            <div className="mt-1 line-clamp-2 text-slate-300">{t(projects[0].title)}</div>
          </div>
        ) : r.profile ? (
          <div className="rounded-2xl border border-azure-400/25 bg-azure-500/[0.06] px-3.5 py-2.5 text-xs text-azure-300">
            {t(L('Батафсил корхона профили мавжуд', 'Доступен подробный профиль компании'))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/[0.06] px-3.5 py-2.5 text-xs text-slate-500">{t(L('Технопарк резиденти', 'Резидент технопарка'))}</div>
        )}
        <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-white">
          {t(L('Профилни очиш', 'Открыть профиль'))}
          <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
      <Link to={resHref(r)} className="absolute inset-0 rounded-3xl" aria-label={companyTitle(r)} />
    </TiltCard>
  );
}
