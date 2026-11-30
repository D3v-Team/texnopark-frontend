# Sirdaryo viloyati Yoshlar texnoparki — rasmiy sayt

Сайт молодёжного технопарка Сырдарьинской области: стартапы, лаборатории, инвесторы и главная функция — **бизнесмены оставляют проблемы своих предприятий, технопарк предлагает инновационное решение**.

**Стек:** React 18 · Vite 5 · Tailwind CSS 3 · Three.js (@react-three/fiber + drei) · Motion · Lenis
**Языки:** узбекский (латиница), узбекский (кириллица), русский — у каждого свой адрес (`/`, `/cyr`, `/ru`).

## Страницы

| Путь | Что там |
| --- | --- |
| `/` | Главная: 3D-герой, статистика, блок для бизнеса, 4 направления, дорожная карта, 3D-здание, банк задач, кейсы, финансирование, события, FAQ |
| `/biznes` | **Для бизнеса**: 5 шагов работы, форма заявки из 4 шагов (с автосохранением черновика и номером заявки), каталог готовых решений, кейсы, FAQ |
| `/muammolar` | **Банк задач (Muammolar banki)**: поиск и фильтры, карточка задачи, форма «Предложить решение» для стартапов и учёных |
| `/startaplar` | Программы (преинкубация, инкубация, акселерация), самооценка идеи по 6 критериям, pitch deck, IP, SMM, заявка |
| `/infratuzilma` | Интерактивная 3D-модель здания (клик по помещению), карточки лабораторий, бронирование |
| `/investorlar` | Бизнес-клуб инвесторов, поток капитала, механизмы финансирования, календарь, заявка |
| `/haqida` | О технопарке, экосистема, KPI, контакты, карта, форма обратной связи |

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # сборка в dist/ + SEO-страницы, sitemap.xml, robots.txt
```

В режиме разработки формы (кроме «Biznes muammosi», которая идёт в backend) не отправляются на сервер — данные выводятся в консоль браузера.

## ⚙️ Что заменить перед запуском

Весь контент хранится в `src/data/` — менять код страниц не нужно.

- `src/data/site.js` — **телефон, e-mail, Telegram, соцсети, адрес, координаты карты, статистика** (сейчас там заглушки и примерные цифры).
- `src/data/challenges.js` — задачи в «Банке задач» (сейчас примерные).
- `src/data/business.js` — кейсы (`CASES`), каталог решений (`SOLUTIONS`), FAQ для бизнеса.
- `src/data/rooms.js` — помещения и оборудование.
- `src/data/content.js` — программы, события (`EVENTS`), FAQ и прочие тексты.

Тексты пишутся парой `L('узбекский кириллицей', 'русский')`; латиница формируется автоматически (`src/i18n/translit.js`).

## SEO

Домен сайта задаётся в одном месте — `SITE.url` в `src/data/site.js` (сейчас `https://gulistontechnopark.uz`). От него строятся canonical, hreflang, Open Graph, JSON-LD, `sitemap.xml` и `robots.txt`.

- **Тексты для поиска** (title, description, h1 каждой страницы) — `src/seo/pages.js`. Title: 50–65 знаков, ключевое слово в начале; description: 140–190 знаков.
- **Языки в адресе**: `/biznes` — узбекский (латиница), `/cyr/biznes` — кириллица, `/ru/biznes` — русский. Каждая версия индексируется отдельно и связана через `hreflang`. Переключатель языка меняет адрес.
- **`npm run build`** после сборки Vite запускает `scripts/prerender.mjs`: для каждой страницы × 3 языка создаётся готовый HTML (`dist/biznes/index.html`, `dist/ru/biznes/index.html` …) со своими мета-тегами, JSON-LD и текстом, который виден без JavaScript; там же генерируются `dist/sitemap.xml` и `dist/robots.txt`. Список страниц — `src/seo/routes.js` (новые проекты и резиденты попадают туда автоматически из `src/data/`).
- В `index.html` не удаляйте комментарии-метки `<!--seo:…-->` — по ним скрипт вставляет теги.

### Настройка сервера (nginx)

Чтобы сервер отдавал готовые HTML-страницы, а не один `index.html` на все адреса, в `location /` нужна такая строка:

```nginx
location / {
    try_files $uri $uri/index.html /index.html;
}
```

Без неё сайт работает как раньше (теги выставляет JavaScript — Google их увидит), но Yandex, Bing и превью ссылок в Telegram/Facebook для внутренних страниц будут показывать данные главной. Желательно также сделать 301-редирект с `www.gulistontechnopark.uz` на адрес без `www`.

### После публикации

1. [Google Search Console](https://search.google.com/search-console) и [Яндекс Вебмастер](https://webmaster.yandex.ru): добавить `gulistontechnopark.uz`, подтвердить права (код Яндекса — в `index.html`, там оставлено место) и отправить `https://gulistontechnopark.uz/sitemap.xml`.
2. Заменить контакты-заглушки в `src/data/site.js` на настоящие и поставить `contactsVerified: true` — тогда телефон, e-mail и соцсети попадут в JSON-LD организации.
3. Завести карточку организации в Google Business Profile и Яндекс Бизнес с тем же названием и адресом.

## Backend и панель `/admin`

Форма «Biznes muammosi» (`/biznes`) отправляет заявки в backend: `POST /appeals` (`src/lib/appeals.js`). Каждая смена страницы пишет визит `POST /visits` (`src/lib/visits.js`; в `npm run dev` выключено, включить — `VITE_TRACK_VISITS=true`).

Панель — `/admin` (тот же сайт, отдельный lazy-чанк, `noindex`):

- **Super admin** — «Kelib tushganlar» (новые заявки) → направляет в организацию (вуз, отдел), все заявки, статистика, рейтинг организаций, посещаемость сайта, организации (роли) и логины.
- **Кабинет организации** (любая роль с `is_super: false`) — только свои заявки: взять в работу, ожидание, выполнено, отклонить, комментарии, вернуть супер-админу; своя статистика.

API: `src/lib/api.js`. В dev запросы идут через Vite-прокси `/api` → `https://dev.gulistontechnopark.uz` (чтобы refresh-cookie работала на localhost); в production — напрямую, адрес меняется через `VITE_API_URL`. Access-токен хранится только в памяти, refresh — httpOnly cookie; при `401` токен обновляется один раз даже при нескольких вкладках (Web Locks).

> Панель должна открываться с домена из CORS-списка backend (`https://gulistontechnopark.uz`). Для другого домена (например, `*.netlify.app`) попросите backend добавить origin.

## Заявки: куда они приходят

Сайт рассчитан на хостинг **Netlify** (настройки в `netlify.toml`). Остальные формы (кроме «Biznes muammosi») пока работают через **Netlify Forms**:

1. Задеплойте сайт на Netlify (Build command: `npm run build`, Publish directory: `dist`).
2. Заявки появятся в панели Netlify → **Forms** (`biznes-muammo`, `yechim-taklifi`, `startap-ariza`, `xona-bron`, `investor-ariza`, `aloqa`). Там же можно включить уведомления на e-mail.
3. **Уведомления в Telegram** (по желанию): создайте бота через @BotFather, добавьте его в группу сотрудников и задайте в Netlify → Site configuration → Environment variables:
   - `TELEGRAM_BOT_TOKEN` — токен бота
   - `TELEGRAM_CHAT_ID` — ID группы (например `-1001234567890`)

   Функция `netlify/functions/submission-created.js` будет пересылать каждую новую заявку в эту группу.

> Если меняете поля форм в `src/components/forms/*`, обновите и скрытые формы в `index.html` — по ним Netlify определяет поля.
