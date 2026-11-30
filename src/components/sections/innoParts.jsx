import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Coins, MapPin, TrendingUp, Users } from 'lucide-react';
import { L, useLang } from '../../i18n/LangContext';
import { Badge, TiltCard, cx } from '../ui';
import { Icon } from '../../lib/icons';
import { INNO_DISTRICTS, INNO_SECTORS, INNO_STATUS, INNO_TYPES } from '../../data/innovationProjects';

export const innoHref = (p) => `/yonalishlar/ilm-fan/loyiha/${p.n}`;
export const sectorOfInno = (id) => INNO_SECTORS.find((s) => s.id === id);
export const districtOfInno = (id) => INNO_DISTRICTS.find((d) => d.id === id);
export const MLN = L('млн сўм', 'млн сум');

/** 12345.6 → «12 345,6» */
export function nf(n, digits = 1) {
  if (n == null || Number.isNaN(n)) return '—';
  const fixed = Number(n).toFixed(digits).replace(/\.0+$/, '');
  const [i, d] = fixed.split('.');
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? `,${d}` : '');
}

export function InnoCard({ p }) {
  const { t } = useLang();
  const type = INNO_TYPES[p.type];
  const sector = sectorOfInno(p.sector);
  const status = INNO_STATUS[p.status];
  const share = p.total ? Math.round((p.agency / p.total) * 100) : 0;
  return (
    <TiltCard className="card group flex h-full flex-col p-5" max={4}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-slate-300">№ {p.n}</span>
          <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ color: type.color, background: `${type.color}1a` }}>
            {t(type.label)}
          </span>
        </div>
        <Badge tone={status.tone} dot className="shrink-0">
          {t(status.label)}
        </Badge>
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: sector?.color }}>
        <Icon name={sector?.icon} className="h-3.5 w-3.5" />
        {t(sector?.label)}
      </div>
      <h3 className="mt-2 line-clamp-3 font-display text-[15px] font-semibold leading-snug text-white">{t(p.title)}</h3>
      <div className="mt-3 grid gap-1 text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <Building2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{t({ uz: p.company })}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          {t(districtOfInno(p.district)?.label)} · {p.period}
        </span>
      </div>
      {p.technopark && (
        <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#a78bfa]/40 bg-[#a78bfa]/10 px-2.5 py-1 text-[11px] font-semibold text-[#c4b5fd]">
          {t(L('Гулистон ёшлар технопарки', 'Гулистанский молодёжный технопарк'))}
        </span>
      )}
      <div className="mt-auto pt-5" style={{ marginTop: 'auto' }}>
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="font-display text-2xl font-semibold text-white">
              {nf(p.total)} <span className="text-xs text-slate-400">{t(MLN)}</span>
            </div>
            <div className="text-[11px] text-slate-500">{t(L('умумий қиймат', 'общая стоимость'))}</div>
          </div>
          <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
        </div>
        <div className="mt-3 flex h-1.5 overflow-hidden rounded-full bg-white/[0.06]" title={`${share}%`}>
          <span className="bg-[#34d399]" style={{ width: `${share}%` }} />
          <span className="bg-azure-500/70" style={{ width: `${100 - share}%` }} />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
          <span>
            {t(L('Агентлик', 'Агентство'))} {share}%
          </span>
          <span>
            {t(L('Ўз маблағи', 'Собств.'))} {100 - share}%
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/[0.06] pt-3 text-xs">
          <span className="flex items-center gap-1.5 text-slate-400">
            <Users className="h-3.5 w-3.5" />
            <b className="text-white">{p.jobs}</b> {t(L('иш ўрни', 'раб. мест'))}
          </span>
          <span className="flex items-center gap-1.5 text-slate-400">
            <TrendingUp className="h-3.5 w-3.5" />
            <b className="text-white">{nf(p.sales)}</b> {t(L('млн сотув', 'млн продаж'))}
          </span>
        </div>
      </div>
      <Link to={innoHref(p)} className="absolute inset-0 rounded-3xl" aria-label={t(p.title)} />
    </TiltCard>
  );
}

export function MoneyTile({ icon: Ico = Coins, k, v, u, sub, accent }) {
  const { t } = useLang();
  return (
    <div className={cx('rounded-2xl border p-4', accent ? 'border-leaf-400/30 bg-leaf-400/[0.06]' : 'border-white/[0.07] bg-white/[0.02]')}>
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-500">
        <Ico className="h-3.5 w-3.5" />
        {t(k)}
      </div>
      <div className="mt-1.5 font-display text-xl font-semibold text-white">
        {v} {u && <span className="text-xs font-normal text-slate-400">{t(u)}</span>}
      </div>
      {sub && <div className="mt-0.5 text-[11px] text-slate-500">{t(sub)}</div>}
    </div>
  );
}
