import { useMemo, useState } from 'react';
import { Award, MapPin, Users } from 'lucide-react';
import { L, useLang } from '../../i18n/LangContext';
import { Reveal, SectionHead, cx } from '../ui';
import { VORISLAR, VORISLAR_DISTRICTS, VORISLAR_PARTICIPANTS, VORISLAR_WINNERS } from '../../data/vorislar2026';

const AMBER = '#ffc53d';

/** Jadval: ustunlar — [sarlavha, (qator) => qiymat, className] */
function Table({ rows, cols, minWidth = 860 }) {
  const { t } = useLang();
  return (
    <div className="overflow-hidden rounded-3xl border border-white/[0.08]">
      <div className="no-scrollbar overflow-x-auto" data-lenis-prevent>
        <table className="w-full text-left text-sm" style={{ minWidth }}>
          <thead className="bg-ink-900 text-[11px] uppercase tracking-[0.12em] text-slate-400">
            <tr>
              {cols.map(([h], i) => (
                <th key={i} className="px-4 py-3.5">
                  {t(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {rows.map((r) => (
              <tr key={`${r.n}-${r.name}`} className="bg-ink-900/40 transition hover:bg-white/[0.04]">
                {cols.map(([, get, cls], i) => (
                  <td key={i} className={cx('px-4 py-3', cls)}>
                    {get(r)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** 1-yo'nalish: «Mirzo Ulug‘bek vorislari — 2026» — g'oliblar va tumanlar bo'yicha ishtirokchilar */
export default function Vorislar() {
  const { t, lang } = useLang();
  const [district, setDistrict] = useState('all');
  const name = (s) => (lang === 'cyr' ? t({ lat: s }) : s);
  const place = (s) => (lang === 'cyr' ? t({ lat: s }) : s);
  const participants = useMemo(
    () => VORISLAR_PARTICIPANTS.filter((p) => district === 'all' || p.district === district),
    [district]
  );

  const base = [
    [L('Т/р', '№'), (r) => r.n, 'text-slate-500'],
    [L('Ф.И.Ш', 'Ф.И.О.'), (r) => name(r.name), 'font-medium text-white'],
    [L('Туман / шаҳар', 'Район / город'), (r) => place(r.district), 'whitespace-nowrap text-slate-300'],
  ];
  const tail = [
    [L('Таълим муассасаси', 'Учебное заведение'), (r) => <span className="line-clamp-2">{r.school || '—'}</span>, 'max-w-[260px] text-slate-400'],
    [L('Лойиҳа номи', 'Название проекта'), (r) => <span className="line-clamp-2">{r.project || '—'}</span>, 'max-w-[320px] text-slate-200'],
  ];
  const winnerCols = [...base, [L('Ёш тоифаси', 'Возрастная группа'), (r) => <span className="whitespace-nowrap rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-slate-300">{r.age}</span>], ...tail];
  const facts = [
    { icon: Award, v: VORISLAR_WINNERS.length, l: L('2-босқич ғолиби', 'победителей 2-го этапа') },
    { icon: Users, v: VORISLAR_PARTICIPANTS.length, l: L('иштирокчи', 'участников') },
    { icon: MapPin, v: VORISLAR_DISTRICTS.length, l: L('туман ва шаҳар', 'районов и городов') },
  ];

  return (
    <section id="vorislar" className="section scroll-mt-24">
      <div className="container">
        <SectionHead
          eyebrow={L('Ёшлар куни · 2026', 'День молодёжи · 2026')}
          title={VORISLAR.title}
          text={L(
            'Сирдарё вилоятидаги ёшларнинг инновацион лойиҳалари танлови: 2-босқич ғолиблари ва туманлар бўйича иштирокчилар рўйхати.',
            'Конкурс инновационных проектов молодёжи Сырдарьинской области: победители 2-го этапа и участники по районам.'
          )}
        />

        <Reveal delay={0.1}>
          <div className="glass mt-10 grid grid-cols-3 overflow-hidden rounded-3xl">
            {facts.map((f, i) => (
              <div key={i} className={cx('px-4 py-6 sm:px-7', i > 0 && 'border-l border-white/[0.07]')}>
                <f.icon className="h-5 w-5" style={{ color: AMBER }} />
                <div className="mt-3 font-display text-2xl font-semibold text-white sm:text-4xl">{f.v}</div>
                <div className="mt-1 text-xs text-slate-400 sm:text-sm">{t(f.l)}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* G'OLIBLAR */}
        <div id="goliblar" className="mt-14 scroll-mt-24">
          <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-white sm:text-2xl">
            <Award className="h-6 w-6" style={{ color: AMBER }} />
            {t(L('2-босқич ғолиблари', 'Победители 2-го этапа'))}
          </h3>
          <Reveal delay={0.1}>
            <div className="mt-6">
              <Table rows={VORISLAR_WINNERS} cols={winnerCols} minWidth={960} />
            </div>
          </Reveal>
        </div>

        {/* ISHTIROKCHILAR */}
        <div id="ishtirokchilar" className="mt-14 scroll-mt-24">
          <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-white sm:text-2xl">
            <Users className="h-6 w-6" style={{ color: AMBER }} />
            {t(L('Туманлар бўйича иштирокчилар', 'Участники по районам'))}
          </h3>
          <div className="no-scrollbar -mx-1 mt-6 flex gap-2 overflow-x-auto px-1">
            <button type="button" className="chip shrink-0" data-active={district === 'all'} onClick={() => setDistrict('all')}>
              {t(L('Барчаси', 'Все'))}
              <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{VORISLAR_PARTICIPANTS.length}</span>
            </button>
            {VORISLAR_DISTRICTS.map((dname) => (
              <button key={dname} type="button" className="chip shrink-0" data-active={district === dname} onClick={() => setDistrict(dname)}>
                {place(dname)}
                <span className="rounded-full bg-white/10 px-1.5 text-[11px]">{VORISLAR_PARTICIPANTS.filter((p) => p.district === dname).length}</span>
              </button>
            ))}
          </div>
          <div className="mt-4">
            <Table rows={participants} cols={[...base, ...tail]} />
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          {t(L('Маълумотлар танлов ташкилотчиларининг рўйхатларидан олинган. Иштирокчиларнинг шахсий маълумотлари (туғилган сана, паспорт, телефон) эълон қилинмайди.', 'Данные взяты из списков организаторов конкурса. Личные данные участников (дата рождения, паспорт, телефон) не публикуются.'))}
        </p>
      </div>
    </section>
  );
}
