import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, Building2, CalendarClock, CircleDashed, Download, FileText, Inbox, Mail, MessageSquare, Paperclip, Phone,
  PlayCircle, Send, ShieldAlert, Trash2, Undo2, UserRound,
} from 'lucide-react';
import { useLang } from '../../i18n/LangContext';
import { api } from '../../lib/api';
import { useAuth, useCounts, useOptions } from '../context';
import { T, cx, errorText, fmtBytes, fmtDateTime, fmtRelative, useQuery } from '../lib';
import { EVENT_TEXT, STATUS, STATUS_ACTION, isClosed } from '../meta';
import { AssignDialog } from '../parts';
import { Avatar, Btn, Card, CardHead, ConfirmDialog, CopyButton, ErrorBox, KV, PageLoader, Pill, StatusBadge, useToast } from '../ui';

function prettyPhone(p) {
  const d = String(p || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('998')) return `+998 ${d.slice(3, 5)} ${d.slice(5, 8)} ${d.slice(8, 10)} ${d.slice(10)}`;
  return p;
}
function tgHandle(v) {
  const s = String(v || '').trim();
  const m = /(?:t\.me\/)?@?([A-Za-z0-9_]{3,})$/i.exec(s);
  return m ? m[1] : null;
}

const STATUS_DIALOG = {
  in_progress: {
    title: T('Jarayonga olish', 'Взять в работу'),
    text: T('Murojaat «Jarayonda» holatiga o‘tadi.', 'Заявка перейдёт в статус «В работе».'),
    tone: 'primary',
  },
  pending: {
    title: T('Kutishga qo‘yish', 'Поставить в ожидание'),
    text: T('Mijoz javobi yoki hujjat kutilayotgan bo‘lsa. Nimani kutayotganingizni yozib qo‘ying.', 'Если ждёте ответа клиента или документов. Напишите, чего ждёте.'),
    tone: 'primary',
  },
  done: {
    title: T('Bajarildi deb yopish', 'Закрыть как выполненную'),
    text: T('Murojaat yopiladi. Natijani qisqacha yozib qo‘ying — tarixda saqlanadi.', 'Заявка будет закрыта. Кратко опишите результат — он сохранится в истории.'),
    tone: 'success',
  },
  rejected: {
    title: T('Rad etish', 'Отклонить'),
    text: T('Murojaat rad etilgan holda yopiladi. Sabab majburiy.', 'Заявка будет закрыта как отклонённая. Причина обязательна.'),
    tone: 'danger',
  },
};

export default function AppealDetail() {
  const { id } = useParams();
  const { t, lang } = useLang();
  const { isSuper } = useAuth();
  const { reload: reloadCounts } = useCounts();
  const { label } = useOptions();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const q = useQuery(() => api(`/admin/appeals/${id}`), [id]);
  const a = q.data;

  const [dialog, setDialog] = useState(null); // 'assign' | 'return' | 'delete' | status
  const [starting, setStarting] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const backTo = location.state?.from || (isSuper && a?.status === 'new' ? '/admin/inbox' : '/admin/appeals');

  // Topilmadi yoki boshqa tashkilotga tegishli — ro'yxatga qaytaramiz
  useEffect(() => {
    if (q.error?.status === 404) {
      toast.error(T('Murojaat topilmadi yoki sizga tegishli emas', 'Заявка не найдена или вам не принадлежит'));
      navigate(backTo, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q.error]);

  function applied(res, msg) {
    if (res && res.id) q.setData(res);
    reloadCounts();
    if (msg) toast.success(msg);
  }

  function handleActionError(err) {
    if (err?.status === 404) {
      toast.error(T('Murojaat endi sizga tegishli emas', 'Заявка вам больше не принадлежит'));
      navigate(backTo, { replace: true });
      return true;
    }
    return false;
  }

  async function changeStatus(status, note) {
    const body = { status };
    if (note) body.note = note;
    try {
      const res = await api(`/admin/appeals/${id}/status`, { method: 'PATCH', body });
      applied(res, T(`Holat: ${t(STATUS[status].label)}`, `Статус: ${t(STATUS[status].label)}`));
    } catch (err) {
      if (!handleActionError(err)) throw err;
    }
  }

  async function startWork() {
    setStarting(true);
    try {
      await changeStatus('in_progress');
    } catch (err) {
      toast.error(errorText(err, t));
    } finally {
      setStarting(false);
    }
  }

  async function download() {
    setDownloading(true);
    try {
      const blob = await api(`/admin/appeals/${id}/attachment`, { as: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = Object.assign(document.createElement('a'), { href: url, download: a.attachment_name || `${a.number}` });
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch (err) {
      if (!handleActionError(err)) toast.error(errorText(err, t));
    } finally {
      setDownloading(false);
    }
  }

  if (q.loading && !a) return <PageLoader />;
  if (!a) {
    return (
      <div className="grid gap-4">
        <BackLink to={backTo} />
        <ErrorBox error={q.error} onRetry={q.reload} />
      </div>
    );
  }

  const closed = isClosed(a.status);
  const statusTargets =
    a.status === 'new' ? (isSuper ? ['done', 'rejected'] : []) : ['in_progress', 'pending', 'done', 'rejected'].filter((s) => s !== a.status);
  const canReturn = !isSuper && !closed;
  const S = STATUS[a.status];

  const problemTypes = Array.isArray(a.problem_types) ? a.problem_types : [];

  return (
    <>
      <BackLink to={backTo} />

      {/* Sarlavha */}
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-slate-400">
        <span className="inline-flex items-center gap-0.5 font-mono text-slate-200">
          {a.number}
          <CopyButton value={a.number} />
        </span>
        <StatusBadge status={a.status} />
        <span title={fmtDateTime(a.created_at, lang)}>
          {fmtDateTime(a.created_at, lang)} · {fmtRelative(a.created_at, lang)}
        </span>
      </div>
      <h1 className="mt-3 font-display text-2xl font-semibold leading-tight text-white sm:text-[28px]">{a.title}</h1>
      <p className="mt-2 text-sm text-slate-400">
        {a.company} · {t(label('sectors', a.sector))} · {t(label('districts', a.district))}
      </p>

      {/* Rol uchun: yangi topshiriq */}
      {!isSuper && a.status === 'assigned' && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#9085e9]/30 bg-[#9085e9]/[0.08] px-4 py-3.5">
          <div className="flex items-start gap-3">
            <Send className="mt-0.5 h-5 w-5 shrink-0 text-[#C9C1FF]" />
            <div>
              <div className="text-sm font-semibold text-white">{t(T('Bu murojaat sizga yuborildi', 'Эта заявка направлена вам'))}</div>
              <div className="text-[13px] text-slate-400">
                {t(T('Ko‘rib chiqing va ishni boshlang. Tegishli bo‘lmasa — super adminga qaytaring.', 'Изучите и начните работу. Если не по профилю — верните супер-админу.'))}
              </div>
            </div>
          </div>
          <Btn variant="primary" icon={PlayCircle} loading={starting} onClick={startWork}>
            {t(T('Ishni boshlash', 'Начать работу'))}
          </Btn>
        </div>
      )}

      {/* Super admin: yangi murojaat */}
      {isSuper && a.status === 'new' && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-azure-400/30 bg-azure-500/[0.08] px-4 py-3.5">
          <div className="flex items-start gap-3">
            <Inbox className="mt-0.5 h-5 w-5 shrink-0 text-azure-300" />
            <div>
              <div className="text-sm font-semibold text-white">{t(T('Murojaat hali hech kimga yuborilmagan', 'Заявка ещё никому не направлена'))}</div>
              <div className="text-[13px] text-slate-400">
                {t(T('Muammoni o‘qing va mos tashkilotga (universitet, bo‘lim) yuboring.', 'Прочитайте проблему и направьте в подходящую организацию (вуз, отдел).'))}
              </div>
            </div>
          </div>
          <Btn variant="primary" icon={Send} onClick={() => setDialog('assign')}>
            {t(T('Tashkilotga yuborish', 'Направить в организацию'))}
          </Btn>
        </div>
      )}

      {/* Amallar */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {isSuper && a.status !== 'new' && (
          <Btn icon={Send} onClick={() => setDialog('assign')}>
            {t(T('Boshqa tashkilotga yuborish', 'Направить в другую'))}
          </Btn>
        )}
        {statusTargets
          .filter((s) => !(s === 'in_progress' && a.status === 'assigned' && !isSuper))
          .map((s) => {
            const Icon = STATUS[s].icon;
            return (
              <Btn
                key={s}
                icon={Icon}
                variant={s === 'rejected' ? 'danger-ghost' : 'secondary'}
                onClick={() => setDialog(s)}
              >
                {s === 'in_progress' && closed ? t(T('Qayta ochish', 'Открыть снова')) : t(STATUS_ACTION[s])}
              </Btn>
            );
          })}
        {canReturn && (
          <Btn variant="ghost" icon={Undo2} onClick={() => setDialog('return')}>
            {t(T('Super adminga qaytarish', 'Вернуть супер-админу'))}
          </Btn>
        )}
        {isSuper && (
          <Btn variant="danger-ghost" icon={Trash2} className="sm:ml-auto" onClick={() => setDialog('delete')}>
            {t(T('O‘chirish', 'Удалить'))}
          </Btn>
        )}
      </div>

      <div className="mt-6 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid min-w-0 gap-5">
          <Card>
            <CardHead title={T('Muammo tavsifi', 'Описание проблемы')} />
            <div className="px-5 pb-5 pt-3">
              <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-slate-200">{a.description}</p>
              {problemTypes.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {problemTypes.map((p) => (
                    <Pill key={p} tone="blue">
                      {t(label('problem_types', p))}
                    </Pill>
                  ))}
                </div>
              )}
              <dl className="mt-5 grid gap-4 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
                <KV label={T('Muammo qachondan beri', 'Как давно')}>{a.problem_age ? t(label('problem_age', a.problem_age)) : null}</KV>
                <KV label={T('Qiziqtirgan yechim', 'Интересующее решение')}>{a.solution_interest || null}</KV>
                <KV label={T('Kutilayotgan natija', 'Ожидаемый результат')} className="sm:col-span-2">
                  {a.expected ? <span className="whitespace-pre-wrap">{a.expected}</span> : null}
                </KV>
                <KV label={T('Avval nima qilib ko‘rilgan', 'Что уже пробовали')} className="sm:col-span-2">
                  {a.attempts ? <span className="whitespace-pre-wrap">{a.attempts}</span> : null}
                </KV>
              </dl>
            </div>
          </Card>

          <Card>
            <CardHead title={T('Shartlar', 'Условия')} />
            <dl className="grid gap-4 px-5 pb-5 pt-3 sm:grid-cols-3">
              <KV label={T('Byudjet', 'Бюджет')}>{t(label('budgets', a.budget))}</KV>
              <KV label={T('Muddat', 'Срок')}>{a.urgency ? t(label('urgency', a.urgency)) : null}</KV>
              <KV label={T('Pilot sinov', 'Пилот')}>{a.pilot ? t(label('pilot', a.pilot)) : null}</KV>
              <KV label={T('Muammolar bankida e’lon', 'Публикация в банке задач')}>
                {a.publish ? <Pill tone="green">{t(T('Rozi', 'Согласен'))}</Pill> : <Pill>{t(T('Yo‘q', 'Нет'))}</Pill>}
              </KV>
              <KV label="NDA">
                {a.nda ? <Pill tone="amber">{t(T('Kerak', 'Требуется'))}</Pill> : <Pill>{t(T('Shart emas', 'Не нужно'))}</Pill>}
              </KV>
            </dl>
          </Card>

          {a.has_attachment && (
            <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-slate-300">
                  <Paperclip className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-white">{a.attachment_name || t(T('Fayl', 'Файл'))}</div>
                  <div className="text-xs text-slate-500">{fmtBytes(a.attachment_size)}</div>
                </div>
              </div>
              <Btn icon={Download} loading={downloading} onClick={download}>
                {t(T('Yuklab olish', 'Скачать'))}
              </Btn>
            </Card>
          )}

          <Timeline appeal={a} onComment={(res) => applied(res)} onError={handleActionError} />
        </div>

        <aside className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-1">
          <Card>
            <CardHead title={T('Mijoz', 'Клиент')} />
            <div className="grid gap-4 px-5 pb-5 pt-3">
              <div className="flex items-center gap-3">
                <Avatar name={a.name} size={40} />
                <div className="min-w-0">
                  <div className="truncate font-semibold text-white">{a.name}</div>
                  <div className="truncate text-xs text-slate-500">{a.position || t(T('Lavozim ko‘rsatilmagan', 'Должность не указана'))}</div>
                </div>
              </div>
              <div className="grid gap-1.5">
                <ContactRow icon={Phone} href={`tel:${a.phone}`} value={prettyPhone(a.phone)} copy={a.phone} preferred={a.contact_method === 'phone'} />
                {a.telegram && tgHandle(a.telegram) && (
                  <ContactRow
                    icon={Send}
                    href={`https://t.me/${tgHandle(a.telegram)}`}
                    value={`@${tgHandle(a.telegram)}`}
                    copy={`@${tgHandle(a.telegram)}`}
                    external
                    preferred={a.contact_method === 'telegram'}
                  />
                )}
                {a.email && <ContactRow icon={Mail} href={`mailto:${a.email}`} value={a.email} copy={a.email} preferred={a.contact_method === 'email'} />}
                {a.contact_method === 'visit' && (
                  <div className="flex items-center gap-2 rounded-xl bg-leaf-400/[0.07] px-3 py-2 text-[13px] text-leaf-300">
                    <CalendarClock className="h-4 w-4" />
                    {t(T('Uchrashuvni afzal ko‘radi', 'Предпочитает встречу'))}
                  </div>
                )}
              </div>
            </div>
          </Card>

          <Card>
            <CardHead title={T('Korxona', 'Компания')} />
            <dl className="grid gap-3.5 px-5 pb-5 pt-3">
              <KV label={T('Nomi', 'Название')}>{a.company}</KV>
              <KV label={T('Soha', 'Сфера')}>{t(label('sectors', a.sector))}</KV>
              <KV label={T('Hudud', 'Район')}>{t(label('districts', a.district))}</KV>
              <KV label={T('Xodimlar soni', 'Сотрудников')}>{a.size ? t(label('company_sizes', a.size)) : null}</KV>
            </dl>
          </Card>

          <Card>
            <CardHead title={T('Ijro', 'Исполнение')} />
            <div className="grid gap-3.5 px-5 pb-5 pt-3">
              <div className="flex items-start gap-3 rounded-xl bg-white/[0.03] px-3 py-2.5">
                <S.icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: S.dot }} />
                <div>
                  <div className="text-sm font-medium text-white">{t(S.label)}</div>
                  <div className="text-xs text-slate-500">{t(S.hint)}</div>
                </div>
              </div>
              <dl className="grid gap-3.5">
                <KV label={T('Tashkilot', 'Организация')}>
                  {a.assigned_role ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-slate-500" />
                      {a.assigned_role.name}
                      {!a.assigned_role.is_active && <Pill tone="red">{t(T('faol emas', 'неактивна'))}</Pill>}
                    </span>
                  ) : (
                    <span className="text-slate-500">{t(T('Yuborilmagan', 'Не направлена'))}</span>
                  )}
                </KV>
                {a.assigned_at && <KV label={T('Yuborilgan vaqt', 'Направлена')}>{fmtDateTime(a.assigned_at, lang)}</KV>}
                {a.closed_at && <KV label={T('Yopilgan vaqt', 'Закрыта')}>{fmtDateTime(a.closed_at, lang)}</KV>}
                <KV label={T('Oxirgi o‘zgarish', 'Изменена')}>{fmtRelative(a.updated_at, lang)}</KV>
              </dl>
              {isSuper && (
                <Btn variant={a.status === 'new' ? 'primary' : 'secondary'} icon={Send} className="w-full" onClick={() => setDialog('assign')}>
                  {a.assigned_role ? t(T('Boshqa tashkilotga yuborish', 'Направить в другую')) : t(T('Tashkilotga yuborish', 'Направить в организацию'))}
                </Btn>
              )}
            </div>
          </Card>
        </aside>
      </div>

      {/* Oynalar */}
      {isSuper && <AssignDialog open={dialog === 'assign'} appeal={a} onClose={() => setDialog(null)} onDone={(res) => applied(res)} />}

      {Object.entries(STATUS_DIALOG).map(([s, d]) => (
        <ConfirmDialog
          key={s}
          open={dialog === s}
          onClose={() => setDialog(null)}
          title={s === 'in_progress' && closed ? T('Qayta ochish', 'Открыть снова') : d.title}
          text={s === 'in_progress' && closed ? T('Yopilgan murojaat yana «Jarayonda» holatiga o‘tadi.', 'Закрытая заявка снова перейдёт в статус «В работе».') : d.text}
          tone={d.tone}
          confirmLabel={s === 'in_progress' && closed ? T('Qayta ochish', 'Открыть снова') : STATUS_ACTION[s]}
          note={s === 'rejected' ? 'required' : 'optional'}
          noteLabel={s === 'done' ? T('Natija (ixtiyoriy)', 'Результат (необязательно)') : undefined}
          notePlaceholder={
            s === 'rejected'
              ? T('Masalan: Spam / takroriy murojaat / mijoz javob bermadi', 'Например: спам / дубликат / клиент не отвечает')
              : s === 'done'
                ? T('Masalan: Tomchilatib sug‘orish tizimi o‘rnatildi', 'Например: установлена система капельного полива')
                : null
          }
          onConfirm={(note) => changeStatus(s, note)}
        />
      ))}

      <ConfirmDialog
        open={dialog === 'return'}
        onClose={() => setDialog(null)}
        title={T('Super adminga qaytarish', 'Вернуть супер-админу')}
        text={T(
          'Murojaat super adminning «Kelib tushganlar» qutisiga qaytadi va sizning ro‘yxatingizdan chiqadi. Nima uchun qaytarayotganingizni yozing.',
          'Заявка вернётся во «Входящие» супер-админа и исчезнет из вашего списка. Напишите, почему возвращаете.'
        )}
        tone="primary"
        confirmLabel={T('Qaytarish', 'Вернуть')}
        note="required"
        minNote={3}
        notePlaceholder={T('Masalan: Bu energetika yo‘nalishi — bizga tegishli emas', 'Например: это энергетика — не наш профиль')}
        onConfirm={async (note) => {
          try {
            await api(`/admin/appeals/${id}/return`, { method: 'POST', body: { note } });
          } catch (err) {
            if (!handleActionError(err)) throw err;
            return;
          }
          reloadCounts();
          toast.success(T('Murojaat super adminga qaytarildi', 'Заявка возвращена супер-админу'));
          navigate('/admin/appeals', { replace: true });
        }}
      />

      <ConfirmDialog
        open={dialog === 'delete'}
        onClose={() => setDialog(null)}
        title={T('Murojaatni butunlay o‘chirish', 'Удалить заявку навсегда')}
        tone="danger"
        confirmLabel={T('Ha, o‘chirish', 'Да, удалить')}
        text={
          <>
            <span className="mb-2 flex items-start gap-2 text-coral-400">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              {t(T('Bu amalni qaytarib bo‘lmaydi.', 'Это действие нельзя отменить.'))}
            </span>
            {t(
              T(
                `${a.number} murojaati, uning tarixi va fayli o‘chadi va statistikadan chiqadi. Spam bo‘lmasa, o‘chirish o‘rniga «Rad etish» qiling.`,
                `Заявка ${a.number}, её история и файл будут удалены и исчезнут из статистики. Если это не спам — лучше «Отклонить».`
              )
            )}
          </>
        }
        onConfirm={async () => {
          await api(`/admin/appeals/${id}`, { method: 'DELETE' });
          reloadCounts();
          toast.success(T('Murojaat o‘chirildi', 'Заявка удалена'));
          navigate(backTo.startsWith('/admin/appeals/') ? '/admin/appeals' : backTo, { replace: true });
        }}
      />
    </>
  );
}

function BackLink({ to }) {
  const { t } = useLang();
  return (
    <Link to={to} className="inline-flex items-center gap-1.5 text-[13px] text-slate-400 transition hover:text-white">
      <ArrowLeft className="h-4 w-4" />
      {t(T('Ro‘yxatga qaytish', 'К списку'))}
    </Link>
  );
}

function ContactRow({ icon: Icon, href, value, copy, preferred, external }) {
  const { t } = useLang();
  return (
    <div className={cx('group flex items-center gap-2 rounded-xl px-3 py-2', preferred ? 'bg-azure-500/[0.08] ring-1 ring-inset ring-azure-400/20' : 'bg-white/[0.03]')}>
      <Icon className="h-4 w-4 shrink-0 text-slate-500" />
      <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className="min-w-0 flex-1 truncate text-sm text-white hover:text-cyanx-300">
        {value}
      </a>
      {preferred && <span className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-azure-300">{t(T('qulay', 'удобно'))}</span>}
      <CopyButton value={copy} />
    </div>
  );
}

/* ───────────── Tarix (timeline) va izoh ───────────── */

function Timeline({ appeal, onComment, onError }) {
  const { t, lang } = useLang();
  const toast = useToast();
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const events = appeal.events || [];

  async function send(e) {
    e?.preventDefault();
    const v = text.trim();
    if (!v) return;
    setBusy(true);
    try {
      const res = await api(`/admin/appeals/${appeal.id}/comments`, { method: 'POST', body: { text: v } });
      setText('');
      onComment(res);
    } catch (err) {
      if (!onError(err)) toast.error(errorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardHead title={T('Tarix va izohlar', 'История и комментарии')} sub={T('Kim, qachon va nima qilgani', 'Кто, когда и что сделал')} />
      <ol className="relative mx-5 mt-4 grid gap-5 border-l border-white/[0.08] pb-2 pl-6">
        {events.map((ev) => (
          <EventItem key={ev.id} ev={ev} lang={lang} />
        ))}
      </ol>
      <form onSubmit={send} className="m-5 mt-4 rounded-2xl border border-white/10 bg-ink-950/50 focus-within:border-cyanx-400/50">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send(e);
          }}
          rows={2}
          maxLength={2000}
          placeholder={t(T('Izoh yozing: qo‘ng‘iroq natijasi, kelishuv, keyingi qadam…', 'Комментарий: итог звонка, договорённость, следующий шаг…'))}
          className="block w-full resize-y rounded-2xl bg-transparent px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none"
        />
        <div className="flex items-center justify-between gap-2 px-3 pb-3">
          <span className="text-[11px] text-slate-500">
            {text.length}/2000 · Ctrl+Enter
          </span>
          <Btn type="submit" size="sm" variant="primary" icon={MessageSquare} loading={busy} disabled={!text.trim()}>
            {t(T('Izoh qo‘shish', 'Добавить'))}
          </Btn>
        </div>
      </form>
    </Card>
  );
}

function EventItem({ ev, lang }) {
  const { t } = useLang();
  const to = STATUS[ev.to_status];
  let Icon = CircleDashed;
  let color = '#94a3b8';
  let title = t(EVENT_TEXT[ev.type] || T(ev.type, ev.type));
  let body = null;

  if (ev.type === 'created') {
    Icon = Inbox;
    color = STATUS.new.dot;
  } else if (ev.type === 'assigned') {
    Icon = Send;
    color = STATUS.assigned.dot;
    title = (
      <>
        {t(T('Yuborildi:', 'Направлена:'))} <b className="font-semibold text-white">«{ev.role_name}»</b>
      </>
    );
  } else if (ev.type === 'status') {
    Icon = to?.icon || CircleDashed;
    color = to?.dot || color;
    title = (
      <span className="inline-flex flex-wrap items-center gap-1.5">
        {ev.from_status && <StatusBadge status={ev.from_status} size="sm" />}
        <span className="text-slate-500">→</span>
        <StatusBadge status={ev.to_status} size="sm" />
      </span>
    );
  } else if (ev.type === 'comment') {
    Icon = MessageSquare;
    color = '#e2e8f0';
  } else if (ev.type === 'returned') {
    Icon = Undo2;
    color = '#FFC24D';
    title = (
      <>
        {t(T('Qaytarildi', 'Возвращена'))} {ev.role_name && <span className="text-slate-400">({ev.role_name})</span>}
      </>
    );
  }

  if (ev.text) {
    body = (
      <div
        className={cx(
          'mt-2 whitespace-pre-wrap rounded-xl px-3.5 py-2.5 text-sm leading-relaxed',
          ev.type === 'comment' ? 'bg-white/[0.05] text-slate-100' : ev.type === 'returned' ? 'bg-amberx-400/[0.08] text-amberx-300' : ev.to_status === 'rejected' ? 'bg-coral-400/[0.08] text-slate-200' : 'bg-white/[0.03] text-slate-300'
        )}
      >
        {ev.type === 'assigned' && <span className="mb-0.5 block text-[11px] uppercase tracking-wide text-slate-500">{t(T('Topshiriq', 'Поручение'))}</span>}
        {ev.text}
      </div>
    );
  }

  return (
    <li className="relative">
      <span className="absolute -left-[37px] top-0 grid h-6 w-6 place-items-center rounded-full border border-white/10 bg-ink-900" style={{ color }}>
        <Icon className="h-3.5 w-3.5" />
      </span>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate-300">
        <span>{title}</span>
      </div>
      <div className="mt-1 flex flex-wrap items-center gap-x-1.5 text-xs text-slate-500">
        {ev.actor_name ? (
          <span className="inline-flex items-center gap-1">
            <UserRound className="h-3 w-3" />
            <span className="text-slate-400">{ev.actor_name}</span>
            {ev.actor_role && <span>· {ev.actor_role}</span>}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1">
            <FileText className="h-3 w-3" />
            {t(T('Sayt formasi', 'Форма сайта'))}
          </span>
        )}
        <span>·</span>
        <span title={fmtDateTime(ev.created_at, lang)}>{fmtDateTime(ev.created_at, lang)}</span>
      </div>
      {body}
    </li>
  );
}
