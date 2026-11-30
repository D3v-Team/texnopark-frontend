import { Clock, Eye, FileText, Repeat, TrendingUp, Users } from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import { api } from '../../lib/api';
import { T, fmtNum, fmtPct, fromApiLabel, useQuery } from '../lib';
import { SERIES } from '../meta';
import { BarList, Columns, Heatmap, LineChart } from '../charts';
import { PeriodBar, usePeriod } from '../parts';
import { Card, CardHead, Empty, ErrorBox, PageHeader, Skeleton, StatTile } from '../ui';
import { fmtPoint } from './Dashboard';

const WEEKDAYS = [
  T('Du', 'Пн'), T('Se', 'Вт'), T('Ch', 'Ср'), T('Pa', 'Чт'), T('Ju', 'Пт'), T('Sh', 'Сб'), T('Ya', 'Вс'),
];
const LANG_NAMES = { lat: 'Oʻzbekcha (lotin)', cyr: 'Ўзбекча (кирилл)', ru: 'Русский' };
const DEVICE = { desktop: T('Kompyuter', 'Компьютер'), mobile: T('Telefon', 'Телефон'), tablet: T('Planshet', 'Планшет') };

const shareItems = (list, nameOf) => (list || []).map((x) => ({ id: x.value, label: nameOf ? nameOf(x.value) : x.value || '—', value: x.visits, share: x.share, unique: x.unique_visitors }));

export default function Visits() {
  const { t, lang } = useLang();
  const period = usePeriod('30d');
  const { range, groupBy } = period;
  const q = useQuery(
    () => api('/admin/statistics/visits', { query: { from: range.from, to: range.to, group_by: groupBy } }),
    [range.from, range.to, groupBy],
    { enabled: range.from <= range.to }
  );
  const d = q.data;
  const tt = d?.totals;
  const g = d?.previous_period?.growth || {};
  const unit = d?.period?.unit || groupBy;
  const shareExtra = (it) => (it.share !== undefined ? `· ${fmtPct(it.share, lang, 0)}` : '');

  return (
    <>
      <PageHeader
        title={T('Sayt tashriflari', 'Посещаемость сайта')}
        sub={T('Saytga qancha kirilgani, qaysi sahifalar o‘qilgani va tashrifdan arizaga o‘tish. Botlar hisobga olinmaydi.', 'Сколько заходят на сайт, что читают и как визиты превращаются в заявки. Боты не учитываются.')}
      />
      <PeriodBar period={period} />
      <ErrorBox error={q.error} onRetry={q.reload} className="mb-5" />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {!tt ? (
          Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-[118px] rounded-2xl" />)
        ) : (
          <>
            <StatTile label={T('Tashriflar', 'Визиты')} value={fmtNum(tt.visits, lang)} icon={Eye} accent={SERIES[0]} delta={g.visits_percent} />
            <StatTile label={T('Noyob tashrif buyuruvchilar', 'Уникальные посетители')} value={fmtNum(tt.unique_visitors, lang)} icon={Users} accent={SERIES[1]} delta={g.unique_visitors_percent} />
            <StatTile label={T('Kuniga o‘rtacha', 'В среднем в день')} value={fmtNum(tt.average_visits_per_day, lang, 1)} icon={TrendingUp} />
            <StatTile label={T('Bir kishiga sahifa', 'Страниц на посетителя')} value={fmtNum(tt.pages_per_visitor, lang, 1)} icon={FileText} hint={T(`${fmtNum(tt.pages_visited, lang)} xil sahifa`, `${fmtNum(tt.pages_visited, lang)} разных страниц`)} />
            <StatTile label={T('Qaytib kelganlar', 'Вернувшиеся')} value={fmtNum(tt.returning_visitors, lang)} icon={Repeat} hint={T('bir necha kun kirgan', 'заходили в разные дни')} />
            <StatTile label={T('Tashrifdan arizaga', 'Визит → заявка')} value={fmtPct(tt.visit_to_appeal_rate, lang)} icon={Clock} hint={T(`${fmtNum(tt.appeals, lang)} ta ariza`, `${fmtNum(tt.appeals, lang)} заявок`)} />
          </>
        )}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <CardHead title={T('Dinamika', 'Динамика')} />
          <div className="px-5 pb-5 pt-4">
            {!d ? (
              <Skeleton className="h-[260px]" />
            ) : (
              <LineChart
                data={d.dynamics || []}
                series={[
                  { key: 'visits', label: T('Tashriflar', 'Визиты'), color: SERIES[0] },
                  { key: 'unique_visitors', label: T('Noyob', 'Уникальные'), color: SERIES[1] },
                ]}
                totals={{ visits: tt?.visits, unique_visitors: tt?.unique_visitors }}
                formatX={(v) => fmtPoint(v, unit, lang)}
                formatTitle={(v) => fmtPoint(v, unit, lang)}
              />
            )}
          </div>
        </Card>
        <Card>
          <CardHead title={T('Eng faol vaqt', 'Пиковое время')} />
          <div className="grid gap-3 px-5 pb-5 pt-4">
            {!d ? (
              <Skeleton className="h-24" />
            ) : d.peak?.hour || d.peak?.weekday ? (
              <>
                <div className="rounded-xl bg-white/[0.03] px-4 py-3">
                  <div className="text-xs text-slate-500">{t(T('Soat', 'Час'))}</div>
                  <div className="font-display text-xl font-semibold text-white">{d.peak?.hour?.label || '—'}</div>
                  <div className="text-xs text-slate-500">
                    {fmtNum(d.peak?.hour?.visits, lang)} {t(T('tashrif', 'визитов'))}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] px-4 py-3">
                  <div className="text-xs text-slate-500">{t(T('Hafta kuni', 'День недели'))}</div>
                  <div className="font-display text-xl font-semibold text-white">{t(fromApiLabel(d.peak?.weekday?.name)) || '—'}</div>
                  <div className="text-xs text-slate-500">
                    {fmtNum(d.peak?.weekday?.visits, lang)} {t(T('tashrif', 'визитов'))}
                  </div>
                </div>
              </>
            ) : (
              <Empty title={T('Ma’lumot yo‘q', 'Нет данных')} className="py-6" />
            )}
          </div>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHead title={T('Hafta kuni × soat', 'День недели × час')} sub={T('Qaysi paytda saytga ko‘proq kirishadi (Toshkent vaqti)', 'Когда чаще заходят на сайт (ташкентское время)')} />
        <div className="px-5 pb-5 pt-4">{!d ? <Skeleton className="h-48" /> : <Heatmap cells={d.heatmap} weekdays={WEEKDAYS} />}</div>
      </Card>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHead title={T('Kun soatlari', 'Часы суток')} />
          <div className="px-5 pb-5 pt-4">
            {!d ? (
              <Skeleton className="h-40" />
            ) : (
              <Columns data={d.by_hour || []} series={[{ key: 'visits', label: T('Tashriflar', 'Визиты'), color: SERIES[0] }]} formatLabel={(_, r) => r.hour} formatTitle={(r) => r.label} labelEvery={3} height={170} />
            )}
          </div>
        </Card>
        <Card>
          <CardHead title={T('Hafta kunlari', 'Дни недели')} />
          <div className="px-5 pb-5 pt-4">
            {!d ? (
              <Skeleton className="h-40" />
            ) : (
              <Columns
                data={(d.by_weekday || []).map((w) => ({ ...w, label: fromApiLabel(w.name) }))}
                series={[{ key: 'visits', label: T('Tashriflar', 'Визиты'), color: SERIES[0] }]}
                formatLabel={(l) => String(t(l)).slice(0, 2)}
                labelEvery={1}
                height={170}
              />
            )}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Card>
          <CardHead title={T('Eng ko‘p ochilgan sahifalar', 'Популярные страницы')} sub={T('Top 20', 'Топ-20')} />
          <div className="px-2 pb-3 pt-2">
            {!d ? (
              <Skeleton className="m-3 h-40" />
            ) : !d.top_pages?.length ? (
              <Empty title={T('Ma’lumot yo‘q', 'Нет данных')} className="py-8" />
            ) : (
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="text-[11px] uppercase tracking-[0.08em] text-slate-500">
                    <th className="px-3 py-2 font-medium">{t(T('Sahifa', 'Страница'))}</th>
                    <th className="px-3 py-2 text-right font-medium">{t(T('Tashrif', 'Визиты'))}</th>
                    <th className="px-3 py-2 text-right font-medium">{t(T('Noyob', 'Уник.'))}</th>
                  </tr>
                </thead>
                <tbody>
                  {d.top_pages.map((p) => (
                    <tr key={p.path} className="border-t border-white/[0.04]">
                      <td className="max-w-[280px] truncate px-3 py-2">
                        <a href={p.path} target="_blank" rel="noreferrer" className="font-mono text-[12.5px] text-slate-200 hover:text-cyanx-300">
                          {p.path}
                        </a>
                      </td>
                      <td className="px-3 py-2 text-right font-medium tabular-nums text-white">{fmtNum(p.visits, lang)}</td>
                      <td className="px-3 py-2 text-right tabular-nums text-slate-400">{fmtNum(p.unique_visitors, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </Card>
        <Card>
          <CardHead title={T('Qayerdan kelishdi', 'Источники')} sub={T('Boshqa saytlardan o‘tishlar', 'Переходы с других сайтов')} />
          <div className="px-5 pb-5 pt-4">
            {!d ? <Skeleton className="h-40" /> : <BarList items={shareItems(d.referrers)} limit={8} color={SERIES[2]} empty={T('To‘g‘ridan-to‘g‘ri kirishlar', 'Только прямые заходы')} />}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <ShareCard title={T('Qurilmalar', 'Устройства')} items={d && shareItems(d.devices, (v) => DEVICE[v] || v)} extra={shareExtra} />
        <ShareCard title={T('Brauzerlar', 'Браузеры')} items={d && shareItems(d.browsers)} extra={shareExtra} />
        <ShareCard title={T('Operatsion tizimlar', 'ОС')} items={d && shareItems(d.operating_systems)} extra={shareExtra} />
        <ShareCard title={T('Sayt tili', 'Язык сайта')} items={d && shareItems(d.languages, (v) => LANG_NAMES[v] || v)} extra={shareExtra} />
      </div>
    </>
  );
}

function ShareCard({ title, items, extra }) {
  return (
    <Card>
      <CardHead title={title} />
      <div className="px-5 pb-5 pt-4">{!items ? <Skeleton className="h-28" /> : <BarList items={items} limit={5} extra={extra} />}</div>
    </Card>
  );
}
