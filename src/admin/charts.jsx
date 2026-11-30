import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../i18n/LangContext';
import { SEQ } from './meta';
import { cx, fmtNum } from './lib';

/*
 * Yengil SVG grafiklar (kutubxonasiz). Qoidalar: 2px chiziq, 10% maydon, ingichka ustunlar (≤24px)
 * 4px yumaloq uchi bilan, sezilmas to'r, har doim hover-tooltip; matn hech qachon seriya rangida emas.
 */

function useWidth() {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => setW(Math.floor(e.contentRect.width)));
    ro.observe(el);
    setW(Math.floor(el.getBoundingClientRect().width));
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

function niceMax(v) {
  if (v <= 4) return 4;
  const exp = 10 ** Math.floor(Math.log10(v));
  const f = v / exp;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return nice * exp;
}

function compact(n, lang) {
  if (Math.abs(n) >= 10000) return `${fmtNum(n / 1000, lang, 1)}K`;
  return fmtNum(n, lang);
}

function Tooltip({ x, y, width, children }) {
  const left = Math.min(Math.max(x, 8), Math.max(8, width - 8));
  const flip = x > width * 0.62;
  return (
    <div
      className="pointer-events-none absolute z-10 min-w-[140px] rounded-xl border border-white/10 bg-ink-850/95 px-3 py-2 text-xs shadow-2xl backdrop-blur"
      style={{ left, top: y, transform: `translate(${flip ? 'calc(-100% - 12px)' : '12px'}, -50%)` }}
    >
      {children}
    </div>
  );
}

function Swatch({ color, line }) {
  return line ? (
    <span className="inline-block h-[3px] w-3.5 shrink-0 rounded-full" style={{ background: color }} aria-hidden />
  ) : (
    <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: color }} aria-hidden />
  );
}

export function Legend({ series, totals, line = true, className }) {
  const { t, lang } = useLang();
  return (
    <div className={cx('flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400', className)}>
      {series.map((s) => (
        <span key={s.key} className="inline-flex items-center gap-1.5">
          <Swatch color={s.color} line={line} />
          {t(s.label)}
          {totals && <b className="font-semibold text-slate-200 tabular-nums">{fmtNum(totals[s.key], lang)}</b>}
        </span>
      ))}
    </div>
  );
}

/* ───────────── Line / area ───────────── */

export function LineChart({ data, series, xKey = 'date', height = 240, formatX, formatTitle, legend = true, totals }) {
  const { t, lang } = useLang();
  const [ref, width] = useWidth();
  const [hover, setHover] = useState(null);
  const pad = { l: 36, r: 12, t: 10, b: 24 };
  const n = data?.length || 0;

  const { yMax, ticks } = useMemo(() => {
    let max = 0;
    (data || []).forEach((d) => series.forEach((s) => (max = Math.max(max, Number(d[s.key]) || 0))));
    const m = niceMax(max);
    return { yMax: m, ticks: [0, m / 4, m / 2, (3 * m) / 4, m] };
  }, [data, series]);

  const iw = Math.max(0, width - pad.l - pad.r);
  const ih = height - pad.t - pad.b;
  const xAt = (i) => pad.l + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw);
  const yAt = (v) => pad.t + ih - (v / yMax) * ih;

  const paths = useMemo(() => {
    if (!width || !n) return [];
    return series.map((s) => {
      const pts = data.map((d, i) => [xAt(i), yAt(Number(d[s.key]) || 0)]);
      const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
      const area = `${line}L${pts[pts.length - 1][0].toFixed(1)},${pad.t + ih}L${pts[0][0].toFixed(1)},${pad.t + ih}Z`;
      return { ...s, line, area, last: pts[pts.length - 1] };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, series, width, yMax]);

  const labelEvery = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(iw / 72))));

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left - pad.l;
    const i = n <= 1 ? 0 : Math.round((x / iw) * (n - 1));
    setHover(Math.min(n - 1, Math.max(0, i)));
  }

  return (
    <div>
      {legend && series.length > 1 && <Legend series={series} totals={totals} className="mb-3" />}
      <div ref={ref} className="relative w-full select-none" style={{ height }}>
        {width > 0 && (
          <svg width={width} height={height} className="block overflow-visible" role="img">
            {ticks.map((tk) => (
              <g key={tk}>
                <line x1={pad.l} x2={width - pad.r} y1={yAt(tk)} y2={yAt(tk)} stroke="rgba(255,255,255,.06)" strokeWidth="1" />
                <text x={pad.l - 8} y={yAt(tk)} dy="0.32em" textAnchor="end" className="fill-slate-500 text-[10px] tabular-nums">
                  {compact(tk, lang)}
                </text>
              </g>
            ))}
            {data.map((d, i) =>
              i % labelEvery === 0 || i === n - 1 ? (
                <text
                  key={i}
                  x={xAt(i)}
                  y={height - 6}
                  textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}
                  className={cx('fill-slate-500 text-[10px]', i !== n - 1 && i > n - 1 - labelEvery && 'hidden')}
                >
                  {formatX ? formatX(d[xKey], i) : d[xKey]}
                </text>
              ) : null
            )}
            {paths[0] && <path d={paths[0].area} fill={paths[0].color} opacity="0.1" />}
            {paths.map((p) => (
              <path key={p.key} d={p.line} fill="none" stroke={p.color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            ))}
            {hover === null &&
              paths.map((p) => <circle key={p.key} cx={p.last[0]} cy={p.last[1]} r="4" fill={p.color} stroke="#0A1229" strokeWidth="2" />)}
            {hover !== null && (
              <g>
                <line x1={xAt(hover)} x2={xAt(hover)} y1={pad.t} y2={pad.t + ih} stroke="rgba(255,255,255,.22)" strokeWidth="1" />
                {series.map((s) => (
                  <circle key={s.key} cx={xAt(hover)} cy={yAt(Number(data[hover][s.key]) || 0)} r="4.5" fill={s.color} stroke="#0A1229" strokeWidth="2" />
                ))}
              </g>
            )}
            <rect
              x={pad.l - 6}
              y={0}
              width={iw + 12}
              height={height}
              fill="transparent"
              onPointerMove={onMove}
              onPointerLeave={() => setHover(null)}
            />
          </svg>
        )}
        {hover !== null && width > 0 && (
          <Tooltip x={xAt(hover)} y={pad.t + ih / 2} width={width}>
            <div className="mb-1.5 font-medium text-slate-200">{formatTitle ? formatTitle(data[hover][xKey], data[hover]) : data[hover][xKey]}</div>
            <div className="grid gap-1">
              {series.map((s) => (
                <div key={s.key} className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <Swatch color={s.color} line />
                    {t(s.label)}
                  </span>
                  <b className="font-semibold text-white tabular-nums">{fmtNum(data[hover][s.key], lang)}</b>
                </div>
              ))}
            </div>
          </Tooltip>
        )}
      </div>
    </div>
  );
}

/* ───────────── Vertical columns (bir yoki ikki seriya) ───────────── */

export function Columns({ data, series, height = 200, labelKey = 'label', formatLabel, formatTitle, labelEvery: every, legend = true }) {
  const { t, lang } = useLang();
  const [ref, width] = useWidth();
  const [hover, setHover] = useState(null);
  const pad = { l: 32, r: 6, t: 10, b: 22 };
  const n = data?.length || 0;

  const yMax = useMemo(() => {
    let m = 0;
    (data || []).forEach((d) => series.forEach((s) => (m = Math.max(m, Number(d[s.key]) || 0))));
    return niceMax(m);
  }, [data, series]);

  const iw = Math.max(0, width - pad.l - pad.r);
  const ih = height - pad.t - pad.b;
  const band = n ? iw / n : 0;
  const gap = 2;
  const bw = Math.max(2, Math.min(24, (band * 0.7 - gap * (series.length - 1)) / series.length));
  const yAt = (v) => pad.t + ih - (v / yMax) * ih;
  const labelEvery = every || Math.max(1, Math.ceil(n / Math.max(2, Math.floor(iw / 34))));

  const bar = (x, v, color, key) => {
    const h = Math.max(0, (v / yMax) * ih);
    if (h <= 0) return <rect key={key} x={x} y={pad.t + ih - 1} width={bw} height={1} fill="rgba(255,255,255,.08)" />;
    const r = Math.min(4, bw / 2, h);
    const y = pad.t + ih - h;
    // yuqori burchaklar yumaloq, pastki — to'g'ri
    const d = `M${x},${pad.t + ih}V${y + r}Q${x},${y} ${x + r},${y}H${x + bw - r}Q${x + bw},${y} ${x + bw},${y + r}V${pad.t + ih}Z`;
    return <path key={key} d={d} fill={color} />;
  };

  return (
    <div>
      {legend && series.length > 1 && <Legend series={series} line={false} className="mb-3" />}
      <div ref={ref} className="relative w-full select-none" style={{ height }}>
        {width > 0 && (
          <svg width={width} height={height} className="block" role="img">
            {[0, yMax / 2, yMax].map((tk) => (
              <g key={tk}>
                <line x1={pad.l} x2={width - pad.r} y1={yAt(tk)} y2={yAt(tk)} stroke="rgba(255,255,255,.06)" />
                <text x={pad.l - 7} y={yAt(tk)} dy="0.32em" textAnchor="end" className="fill-slate-500 text-[10px] tabular-nums">
                  {compact(tk, lang)}
                </text>
              </g>
            ))}
            {data.map((d, i) => {
              const groupW = bw * series.length + gap * (series.length - 1);
              const x0 = pad.l + band * i + (band - groupW) / 2;
              return (
                <g key={i} opacity={hover === null || hover === i ? 1 : 0.45}>
                  {series.map((s, k) => bar(x0 + k * (bw + gap), Number(d[s.key]) || 0, s.color, s.key))}
                  {i % labelEvery === 0 && (
                    <text x={pad.l + band * i + band / 2} y={height - 6} textAnchor="middle" className="fill-slate-500 text-[10px]">
                      {formatLabel ? formatLabel(d[labelKey], d, i) : t(d[labelKey])}
                    </text>
                  )}
                  <rect
                    x={pad.l + band * i}
                    y={0}
                    width={band}
                    height={height}
                    fill="transparent"
                    onPointerEnter={() => setHover(i)}
                    onPointerLeave={() => setHover(null)}
                  />
                </g>
              );
            })}
          </svg>
        )}
        {hover !== null && width > 0 && (
          <Tooltip x={pad.l + band * hover + band / 2} y={pad.t + ih / 2} width={width}>
            <div className="mb-1.5 font-medium text-slate-200">{formatTitle ? formatTitle(data[hover]) : t(data[hover][labelKey])}</div>
            <div className="grid gap-1">
              {series.map((s) => (
                <div key={s.key} className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <Swatch color={s.color} />
                    {t(s.label)}
                  </span>
                  <b className="font-semibold text-white tabular-nums">{fmtNum(data[hover][s.key], lang)}</b>
                </div>
              ))}
            </div>
          </Tooltip>
        )}
      </div>
    </div>
  );
}

/* ───────────── Horizontal bar list ───────────── */

export function BarList({ items, color = '#3987e5', limit = 8, valueLabel, extra, onItemClick, empty }) {
  const { t, lang } = useLang();
  const [all, setAll] = useState(false);
  const sorted = useMemo(() => [...(items || [])].sort((a, b) => (b.value || 0) - (a.value || 0)), [items]);
  const shown = all ? sorted : sorted.slice(0, limit);
  const max = Math.max(1, ...sorted.map((i) => i.value || 0));
  if (!sorted.length || sorted.every((i) => !i.value)) {
    return <div className="py-6 text-center text-sm text-slate-500">{t(empty || { lat: 'Hozircha ma’lumot yo‘q', ru: 'Пока нет данных' })}</div>;
  }
  return (
    <div className="grid gap-2.5">
      {shown.map((it) => {
        const Row = onItemClick ? 'button' : 'div';
        return (
          <Row
            key={it.id}
            type={onItemClick ? 'button' : undefined}
            onClick={onItemClick ? () => onItemClick(it) : undefined}
            className={cx('group grid gap-1 text-left', onItemClick && 'cursor-pointer')}
            title={`${t(it.label)}: ${fmtNum(it.value, lang)}`}
          >
            <div className="flex items-baseline justify-between gap-3 text-[13px]">
              <span className="truncate text-slate-300 group-hover:text-white">{t(it.label)}</span>
              <span className="shrink-0 tabular-nums">
                <b className="font-semibold text-white">{fmtNum(it.value, lang)}</b>
                {extra && <span className="ml-1.5 text-xs text-slate-500">{extra(it)}</span>}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
              <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${((it.value || 0) / max) * 100}%`, background: color }} />
            </div>
          </Row>
        );
      })}
      {sorted.length > limit && (
        <button type="button" onClick={() => setAll((a) => !a)} className="justify-self-start text-xs font-medium text-azure-300 hover:text-white">
          {all ? t({ lat: 'Yig‘ish', ru: 'Свернуть' }) : `${t({ lat: 'Barchasi', ru: 'Показать все' })} (${sorted.length})`}
        </button>
      )}
      {valueLabel && <div className="text-[11px] text-slate-500">{t(valueLabel)}</div>}
    </div>
  );
}

/* ───────────── Segmented whole (holatlar ulushi) ───────────── */

export function SegmentBar({ items, total, onItemClick }) {
  const { t, lang } = useLang();
  const sum = total ?? items.reduce((a, b) => a + (b.value || 0), 0);
  const [hover, setHover] = useState(null);
  return (
    <div>
      <div className="flex h-3 w-full gap-[2px] overflow-hidden rounded-full bg-white/[0.05]">
        {sum > 0 &&
          items
            .filter((i) => i.value > 0)
            .map((i) => (
              <div
                key={i.id}
                className="h-full transition-opacity first:rounded-l-full last:rounded-r-full"
                style={{ width: `${(i.value / sum) * 100}%`, background: i.color, opacity: hover && hover !== i.id ? 0.4 : 1 }}
                title={`${t(i.label)}: ${fmtNum(i.value, lang)}`}
                onPointerEnter={() => setHover(i.id)}
                onPointerLeave={() => setHover(null)}
              />
            ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
        {items.map((i) => {
          const Row = onItemClick ? 'button' : 'div';
          return (
            <Row
              key={i.id}
              type={onItemClick ? 'button' : undefined}
              onClick={onItemClick ? () => onItemClick(i) : undefined}
              onPointerEnter={() => setHover(i.id)}
              onPointerLeave={() => setHover(null)}
              className={cx('flex items-center gap-2 rounded-lg text-left text-[13px]', onItemClick && 'hover:text-white')}
            >
              <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: i.color }} aria-hidden />
              <span className="min-w-0 flex-1 truncate text-slate-400">{t(i.label)}</span>
              <b className="font-semibold text-white tabular-nums">{fmtNum(i.value, lang)}</b>
              <span className="w-10 text-right text-xs text-slate-500 tabular-nums">{sum ? `${Math.round((i.value / sum) * 100)}%` : '—'}</span>
            </Row>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────── Heatmap: hafta kuni × soat ───────────── */

export function Heatmap({ cells, weekdays }) {
  const { t, lang } = useLang();
  const [hover, setHover] = useState(null);
  const grid = useMemo(() => {
    const g = Array.from({ length: 7 }, () => Array(24).fill(0));
    (cells || []).forEach((c) => {
      const w = (c.weekday || 1) - 1;
      if (g[w] && c.hour >= 0 && c.hour < 24) g[w][c.hour] = c.visits ?? c.count ?? 0;
    });
    return g;
  }, [cells]);
  const max = Math.max(1, ...grid.flat());
  const colorOf = (v) => (v <= 0 ? 'rgba(255,255,255,.04)' : SEQ[Math.min(SEQ.length - 1, 1 + Math.floor((v / max) * (SEQ.length - 1.01)))]);

  return (
    <div className="relative">
      <div className="no-scrollbar overflow-x-auto">
        <div className="min-w-[560px]">
          <div className="grid grid-cols-[34px_repeat(24,1fr)] gap-[3px]">
            <span />
            {Array.from({ length: 24 }, (_, h) => (
              <span key={h} className="text-center text-[9px] text-slate-500 tabular-nums">
                {h % 3 === 0 ? h : ''}
              </span>
            ))}
            {grid.map((row, w) => (
              <Row key={w} w={w} row={row} label={weekdays?.[w]} colorOf={colorOf} setHover={setHover} />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-slate-500">
        <span className="min-h-[16px]">
          {hover ? (
            <>
              {t(weekdays?.[hover.w])}, {String(hover.h).padStart(2, '0')}:00–{String(hover.h + 1).padStart(2, '0')}:00 —{' '}
              <b className="text-slate-200">{fmtNum(hover.v, lang)}</b>
            </>
          ) : null}
        </span>
        <span className="flex items-center gap-1">
          0
          {SEQ.slice(1).map((c) => (
            <span key={c} className="h-2.5 w-4 rounded-sm" style={{ background: c }} />
          ))}
          {fmtNum(max, lang)}
        </span>
      </div>
    </div>
  );
}

function Row({ w, row, label, colorOf, setHover }) {
  const { t } = useLang();
  return (
    <>
      <span className="self-center pr-1 text-[10px] text-slate-500">{t(label)}</span>
      {row.map((v, h) => (
        <span
          key={h}
          className="aspect-square rounded-[4px] transition-transform hover:scale-110"
          style={{ background: colorOf(v) }}
          onPointerEnter={() => setHover({ w, h, v })}
          onPointerLeave={() => setHover(null)}
        />
      ))}
    </>
  );
}

/** Ulush ko'rsatkichi (meter): bajarish foizi uchun */
export function Meter({ value, className }) {
  const v = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className={cx('h-1.5 w-full overflow-hidden rounded-full bg-[#184f95]/40', className)}>
      <div className="h-full rounded-full bg-[#3987e5]" style={{ width: `${v}%` }} />
    </div>
  );
}
