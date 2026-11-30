import { Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../../i18n/LangContext';
import { T } from '../lib';
import { Btn, Card, Empty } from '../ui';

export default function Forbidden() {
  const { t } = useLang();
  const navigate = useNavigate();
  return (
    <Card>
      <Empty
        icon={Lock}
        title={T('Bu bo‘lim faqat super admin uchun', 'Раздел доступен только супер-админу')}
        text={T('Sizning kabinetingizda bu sahifa ko‘rinmaydi.', 'В вашем кабинете эта страница недоступна.')}
        action={
          <Btn variant="primary" onClick={() => navigate('/admin')}>
            {t(T('Bosh sahifaga', 'На главную'))}
          </Btn>
        }
      />
    </Card>
  );
}
