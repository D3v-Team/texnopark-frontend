import { CircleCheckBig, CircleDashed, Clock3, Inbox, Send, XCircle } from 'lucide-react';
import { T } from './lib';

/**
 * Holatlar — nomi, rangi va belgisi. Rang hech qachon yolg'iz ishlatilmaydi: har doim nom + belgi bilan.
 */
export const STATUS = {
  new: {
    label: T('Yangi', 'Новая'),
    hint: T('Hali hech kimga yuborilmagan', 'Ещё никому не направлена'),
    icon: Inbox,
    dot: '#7D9BFF',
    pill: 'bg-azure-500/[0.14] text-azure-300 ring-azure-400/30',
  },
  assigned: {
    label: T('Yuborilgan', 'Назначена'),
    hint: T('Tashkilotga yuborildi, ish boshlanmagan', 'Направлена, работа не начата'),
    icon: Send,
    dot: '#A99BF5',
    pill: 'bg-[#9085e9]/[0.16] text-[#C9C1FF] ring-[#9085e9]/35',
  },
  in_progress: {
    label: T('Jarayonda', 'В работе'),
    hint: T('Ustida ishlanmoqda', 'Идёт работа'),
    icon: CircleDashed,
    dot: '#3FE0F5',
    pill: 'bg-cyanx-400/[0.12] text-cyanx-300 ring-cyanx-400/30',
  },
  pending: {
    label: T('Kutilmoqda', 'Ожидание'),
    hint: T('Mijoz javobi yoki hujjat kutilmoqda', 'Ждём ответа клиента или документов'),
    icon: Clock3,
    dot: '#FFC24D',
    pill: 'bg-amberx-400/[0.12] text-amberx-300 ring-amberx-400/30',
  },
  done: {
    label: T('Bajarildi', 'Выполнена'),
    hint: T('Yopildi — muammo hal qilindi', 'Закрыта — проблема решена'),
    icon: CircleCheckBig,
    dot: '#4FE08A',
    pill: 'bg-leaf-400/[0.12] text-leaf-300 ring-leaf-400/30',
  },
  rejected: {
    label: T('Rad etildi', 'Отклонена'),
    hint: T('Yopildi — sababi bilan', 'Закрыта с причиной'),
    icon: XCircle,
    dot: '#FF7A7A',
    pill: 'bg-coral-400/[0.12] text-coral-400 ring-coral-400/30',
  },
};

export const STATUS_ORDER = ['new', 'assigned', 'in_progress', 'pending', 'done', 'rejected'];
export const CLOSED = ['done', 'rejected'];
export const isClosed = (s) => CLOSED.includes(s);

/** Holat tugmalari matni (fe'l shaklida) */
export const STATUS_ACTION = {
  in_progress: T('Jarayonga olish', 'Взять в работу'),
  pending: T('Kutishga qo‘yish', 'Поставить в ожидание'),
  done: T('Bajarildi', 'Выполнено'),
  rejected: T('Rad etish', 'Отклонить'),
};

/** Grafik ranglari — dataviz validatoridan o'tgan (qorong'i fon #0c1530) */
export const SERIES = ['#3987e5', '#d95926', '#199e70'];
export const SEQ = ['#16244a', '#184f95', '#256abf', '#3987e5', '#6da7ec', '#9ec5f4'];

export const EVENT_TEXT = {
  created: T('Saytdan murojaat tushdi', 'Заявка поступила с сайта'),
  assigned: T('Tashkilotga yuborildi', 'Направлена в организацию'),
  status: T('Holat o‘zgardi', 'Статус изменён'),
  comment: T('Izoh', 'Комментарий'),
  returned: T('Super adminga qaytarildi', 'Возвращена супер-админу'),
};
