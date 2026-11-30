import { L } from '../i18n/LangContext';

/**
 * 2-yo'nalish: «Startap va innovatsion tanlovlar» — 2026 yil startap loyihalari.
 * Manbalar: «Sirdaryo Taqdimot.pdf» (20 ta loyiha slaydi), loyiha pasportlari (.docx)
 * va «Topshirgani.docx» — «Bo'lajak olim» tanloviga topshirilganlar ro'yxati.
 * Shaxsiy ma'lumotlar (telefon, tug'ilgan sana, manzil) ataylab kiritilmagan.
 * Matnlar {lat} — o'zbek lotin (asl), kirill avtomatik, rus tilida faqat nomlar tarjima qilingan.
 */
export const PROJECT_CATS = [
  { id: 'agro', label: L('Қишлоқ хўжалиги ва агро', 'Сельское хозяйство и агро'), color: '#4FE08A', icon: 'Wheat' },
  { id: 'eco', label: L('Экология ва қайта ишлаш', 'Экология и переработка'), color: '#34d399', icon: 'Sprout' },
  { id: 'food', label: L('Озиқ-овқат', 'Пищевая промышленность'), color: '#FFC24D', icon: 'ShoppingCart' },
  { id: 'energy', label: L('Энергетика ва биогаз', 'Энергетика и биогаз'), color: '#3FE0F5', icon: 'Zap' },
  { id: 'it', label: L('IT ва рақамли платформалар', 'IT и цифровые платформы'), color: '#a78bfa', icon: 'Monitor' },
  { id: 'cosmetics', label: L('Табиий косметика', 'Натуральная косметика'), color: '#f472b6', icon: 'FlaskConical' },
  // InnoX 2026 · 1-mavsum loyihalari uchun qo'shimcha yo'nalishlar
  { id: 'health', label: L('Соғлиқ ва фармацевтика', 'Здоровье и фармацевтика'), color: '#fb7185', icon: 'Stethoscope' },
  { id: 'edu', label: L('Таълим', 'Образование'), color: '#FFC24D', icon: 'GraduationCap' },
  { id: 'culture', label: L('Маданият ва дизайн', 'Культура и дизайн'), color: '#ff9f43', icon: 'Shirt' },
];

export const CONTEST_INFO = {
  name: 'Bo‘lajak olim',
  period: L('30 октябр — 5 ноябр 2026', '30 октября — 5 ноября 2026'),
  region: L('Сирдарё вилояти, Боёвут тумани', 'Сырдарьинская область, Баяутский район'),
  regulation: L(
    'Вазирлар Маҳкамасининг 2020 йил 9 мартдаги 133-сон қарори билан тасдиқланган «Стартап лойиҳаларни тасдиқлаш, молиялаштириш ва амалга ошириш тартиби тўғрисида»ги Низом',
    'Положение «О порядке утверждения, финансирования и реализации стартап-проектов», утверждённое постановлением Кабмина № 133 от 9 марта 2020 года'
  ),
  agency: L('Ўзбекистон Республикаси Инновацион ривожланиш агентлиги', 'Агентство инновационного развития Республики Узбекистан'),
  stages: [
    L('Биринчи босқич — қурилмани йиғиш учун инвентар ва техника олиб келинади', 'Этап 1 — закупка инвентаря и техники для сборки установки'),
    L('Иккинчи босқич — қурилманинг эҳтиёт қисмлари ва хомашё материаллари сотиб олинади', 'Этап 2 — закупка запчастей и сырья'),
    L('Учинчи босқич — бошқа харажатлар', 'Этап 3 — прочие расходы'),
  ],
};

export const PROJECTS_2026 = [
  {
    "id": "L01",
    "n": 1,
    "cat": "eco",
    "title": {
      "lat": "Plastik chiqindilarni qayta ishlab, qurilish uchun ekologik plitka va bordyurlar ishlab chiqarish",
      "ru": "Переработка пластиковых отходов в экологичную плитку и бордюры для строительства"
    },
    "leader": "Abdumalikova Sevinch Abdushohid qizi",
    "presenter": null,
    "direction": "Qayta ishlash",
    "funding": 300,
    "stageAmounts": [
      100,
      100,
      100
    ],
    "goal": {
      "lat": "Plastik chiqindilarni qayta ishlab, ekologik toza, mustahkam va iqtisodiy jihatdan samarali qurilish plitkalari hamda bordyurlar ishlab chiqarish orqali chiqindilar hajmini kamaytirish, atrof-muhitni muhofaza qilish va mahalliy qurilish materiallari ishlab chiqarishni rivojlantirish."
    },
    "results": [
      {
        "lat": "Plastik chiqindilarni kamaytirish va qayta ishlash hajmini oshirish."
      },
      {
        "lat": "Ekologik toza va mustahkam plitka hamda bordyurlar ishlab chiqarish."
      },
      {
        "lat": "Yangi ish o‘rinlari yaratish va mahalliy ishlab chiqarishni rivojlantirish"
      }
    ],
    "image": "/media/loyihalar/p01.jpg",
    "contest": {
      "no": 1,
      "name": "Bo‘lajak olim",
      "date": "31.10.2026",
      "app": "9810"
    },
    "short": {
      "lat": "Polietilen paket, plastik idish va boshqa plastik chiqindilarni yig‘ib, qayta ishlash orqali qurilishda foydalaniladigan plitka, bordyur va boshqa mahsulotlar ishlab chiqarish."
    },
    "content": {
      "lat": "Ushbu loyiha plastik chiqindilarni yig‘ish, saralash va qayta ishlash orqali ekologik toza qurilish plitkalari va bordyurlar ishlab chiqarishni yo‘lga qo‘yishga qaratilgan. Loyiha plastik chiqindilarni kamaytirish bilan birga, qurilish sohasi uchun arzon, mustahkam va qayta ishlangan xomashyodan tayyorlangan mahsulotlar ishlab chiqarish imkonini beradi."
    },
    "impact": {
      "lat": "Loyiha hududdagi plastik chiqindilarni kamaytirib, atrof-muhitni muhofaza qilishga xizmat qiladi. Qayta ishlash orqali yangi mahsulot ishlab chiqarish, yangi ish o‘rinlari yaratish, mahalliy xomashyodan samarali foydalanish va qurilish materiallari ishlab chiqarish hajmini oshirishga imkon beradi. Natijada hudud iqtisodiy faolligi va aholining daromadlari oshadi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Ekologiya / Ishlab chiqarish"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish."
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "Plastik chiqindilar"
      },
      {
        "lat": "qayta ishlash"
      },
      {
        "lat": "ekologiya"
      },
      {
        "lat": "plastik chiqindilarni saralash"
      },
      {
        "lat": "plastikni maydalash"
      },
      {
        "lat": "qayta ishlangan xomashyo"
      },
      {
        "lat": "qurilish plitkalari"
      },
      {
        "lat": "bordyur"
      },
      {
        "lat": "ekologik qurilish materiallari"
      },
      {
        "lat": "chiqindisiz ishlab chiqarish"
      },
      {
        "lat": "atrof-muhitni muhofaza qilish"
      },
      {
        "lat": "ikkilamchi xomashyo"
      },
      {
        "lat": "resurslarni tejash"
      },
      {
        "lat": "yashil iqtisodiyot"
      },
      {
        "lat": "yangi ish o‘rinlari"
      }
    ],
    "equipment": [
      {
        "lat": "Plastik chiqindilarni maydalash uchun sanoat shredder uskunasi"
      },
      {
        "lat": "Plastik chiqindilarni yuvish va tozalash qurilmasi"
      },
      {
        "lat": "Plastik materiallarni quritish uskunasi"
      },
      {
        "lat": "Plastikni eritish va granulalash qurilmasi"
      },
      {
        "lat": "Ekologik plitka ishlab chiqarish uchun gidravlik press"
      },
      {
        "lat": "Bordyur ishlab chiqarish uchun qoliplash uskunasi"
      },
      {
        "lat": "Aralashtirish mikseri"
      },
      {
        "lat": "Tayyor mahsulotlarni kesish va ishlov berish uskunasi"
      },
      {
        "lat": "Elektron tarozi va o‘lchov jihozlari"
      },
      {
        "lat": "Ventilyatsiya va changni tozalash tizimi"
      },
      {
        "lat": "Ishlab chiqarish stollari, javonlar va yordamchi inventarlar"
      },
      {
        "lat": "Yong‘in xavfsizligi va mehnat muhofazasi jihozlari"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Ekologik qurilish plitkasi"
        },
        "sum": 300000.0
      },
      {
        "name": {
          "lat": "Ekologik bordyur"
        },
        "sum": 150000.0
      }
    ],
    "revenue": 450.0,
    "netProfit": 282.5,
    "smeta": {
      "salary": 40.0,
      "tax": 4.8,
      "materials": 55.0,
      "equipment": 190.2,
      "other": 10.0
    }
  },
  {
    "id": "L02",
    "n": 2,
    "cat": "agro",
    "title": {
      "lat": "Meva-sabzavot chiqindilaridan organik o‘g‘it va biologik kompost ishlab chiqarish",
      "ru": "Органическое удобрение и биокомпост из плодоовощных отходов"
    },
    "leader": "Yo‘ldasheva Gulzoda Muxtorjon qizi",
    "presenter": null,
    "direction": "Qishloq xo‘jaligi",
    "funding": 150,
    "stageAmounts": [
      50,
      50,
      50
    ],
    "goal": {
      "lat": "Meva-sabzavot chiqindilarini qayta ishlab, organik o‘g‘it va biologik kompost ishlab chiqarish orqali chiqindilarni kamaytirish, atrof-muhitni muhofaza qilish va tuproq unumdorligini oshirish."
    },
    "results": [
      {
        "lat": "Meva-sabzavot chiqindilari hajmi kamayadi."
      },
      {
        "lat": "Sifatli organik o‘g‘it va biologik kompost ishlab chiqariladi."
      },
      {
        "lat": "Tuproq unumdorligi oshib, ekologik qishloq xo‘jaligi rivojlanadi."
      }
    ],
    "image": "/media/loyihalar/p02.jpg",
    "contest": {
      "no": 2,
      "name": "Bo‘lajak olim",
      "date": "03.11.2026",
      "app": "9836"
    },
    "short": {
      "lat": "Meva, sabzavot, barg, somon va boshqa organik chiqindilarni qayta ishlab, fermer xo‘jaliklari uchun ekologik toza kompost va organik o‘g‘it tayyorlash."
    },
    "content": {
      "lat": "Ushbu loyiha meva-sabzavot va boshqa organik chiqindilarni qayta ishlab, ekologik toza organik o‘g‘it va biologik kompost ishlab chiqarishga qaratilgan. Loyiha chiqindilarni kamaytirish, tuproq unumdorligini oshirish va qishloq xo‘jaligida tabiiy o‘g‘itlardan foydalanishni kengaytirishga xizmat qiladi."
    },
    "impact": {
      "lat": "Loyiha hududdagi organik chiqindilarni kamaytirib, ularni foydali o‘g‘itga aylantirish orqali qishloq xo‘jaligi samaradorligini oshiradi. Yangi ish o‘rinlari yaratiladi, fermerlar uchun mahalliy va arzon organik o‘g‘it yetkazib beriladi hamda tuproq unumdorligini yaxshilashga yordam beradi. Natijada hududning ekologik holati va iqtisodiy faolligi yaxshilanadi"
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Qishloq xo‘jaligi"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish."
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "Meva-sabzavot chiqindilari"
      },
      {
        "lat": "organik o‘g‘it"
      },
      {
        "lat": "biologik kompost"
      },
      {
        "lat": "chiqindilarni qayta ishlash"
      },
      {
        "lat": "ekologiya"
      },
      {
        "lat": "qishloq xo‘jaligi"
      },
      {
        "lat": "tuproq unumdorligi"
      },
      {
        "lat": "tabiiy o‘g‘it"
      },
      {
        "lat": "organik dehqonchilik"
      },
      {
        "lat": "kompostlash"
      },
      {
        "lat": "ekologik toza mahsulot"
      },
      {
        "lat": "chiqindisiz ishlab chiqarish"
      },
      {
        "lat": "yashil iqtisodiyot"
      },
      {
        "lat": "fermer xo‘jaliklari"
      },
      {
        "lat": "hosildorlikni oshirish"
      }
    ],
    "equipment": [
      {
        "lat": "Meva-sabzavot chiqindilarini maydalash qurilmasi"
      },
      {
        "lat": "Organik chiqindilarni aralashtirish mikseri"
      },
      {
        "lat": "Kompostlash va aeratsiya qurilmasi"
      },
      {
        "lat": "Tayyor kompostni elash/saralash qurilmasi"
      },
      {
        "lat": "Elektron tarozi"
      },
      {
        "lat": "Namlik va harorat o‘lchash moslamalari"
      },
      {
        "lat": "Qadoqlash va qoplarni yopish uskunasi"
      },
      {
        "lat": "Kompostlash uchun yordamchi inventarlar va konteynerlar"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Biologik kompost"
        },
        "sum": 75000.0
      },
      {
        "name": {
          "lat": "Organik o‘g‘it"
        },
        "sum": 75000.0
      }
    ],
    "revenue": 150.0,
    "netProfit": 67.0,
    "smeta": {
      "salary": 24.0,
      "tax": 2.88,
      "materials": 30.0,
      "equipment": 88.0,
      "other": 5.12
    }
  },
  {
    "id": "L03",
    "n": 3,
    "cat": "food",
    "title": {
      "lat": "Mahalliy meva va rezavorlardan tabiiy quritilgan mevali mahsulotlar ishlab chiqarish",
      "ru": "Натуральные сушёные фрукты и ягоды из местного сырья"
    },
    "leader": "Farmonqulova Nozima Ilhom qizi",
    "presenter": null,
    "direction": "Oziq ovqat",
    "funding": 250,
    "stageAmounts": [
      100,
      100,
      50
    ],
    "goal": {
      "lat": "Mahalliy meva va rezavorlarni zamonaviy texnologiyalar asosida quritib, tabiiy, sifatli va uzoq muddat saqlanadigan mevali mahsulotlar ishlab chiqarish."
    },
    "results": [
      {
        "lat": "Tabiiy quritilgan meva va rezavor mahsulotlari ishlab chiqariladi."
      },
      {
        "lat": "Mahalliy mevalarning isrof bo‘lishi kamayadi va qo‘shimcha qiymat yaratiladi."
      },
      {
        "lat": "Yangi ish o‘rinlari yaratiladi va mahalliy mahsulotlar bozori kengayadi."
      }
    ],
    "image": "/media/loyihalar/p03.jpg",
    "contest": {
      "no": 3,
      "name": "Bo‘lajak olim",
      "date": "03.11.2026",
      "app": "9851"
    },
    "short": {
      "lat": "O‘zbekistonda yetishtiriladigan olma, o‘rik, uzum, olxo‘ri va boshqa mevalarni zamonaviy quritish texnologiyasi orqali uzoq muddat saqlanadigan mahsulotga aylantirish."
    },
    "content": {
      "lat": "Ushbu loyiha mahalliy meva va rezavorlarni zamonaviy texnologiyalar asosida quritib, tabiiy, sifatli va uzoq muddat saqlanadigan mevali mahsulotlar ishlab chiqarishga qaratilgan. Loyiha mahalliy xomashyodan samarali foydalanish, mevalarning isrof bo‘lishini kamaytirish va yangi daromad manbalarini yaratishga xizmat qiladi."
    },
    "impact": {
      "lat": "Loyiha hududdagi mahalliy meva va rezavorlarni qayta ishlash orqali qishloq xo‘jaligi mahsulotlarining isrof bo‘lishini kamaytiradi va fermerlar uchun qo‘shimcha bozor yaratadi. Yangi ish o‘rinlari tashkil etilib, aholining daromadi oshadi. Shuningdek, mahalliy oziq-ovqat mahsulotlarini ishlab chiqarish va sotish hajmini kengaytirishga xizmat qiladi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Oziq-ovqat sanoati"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "Meva va rezavorlar"
      },
      {
        "lat": "meva quritish"
      },
      {
        "lat": "tabiiy mahsulot"
      },
      {
        "lat": "quritilgan mevalar"
      },
      {
        "lat": "qayta ishlash"
      },
      {
        "lat": "mahalliy xomashyo"
      },
      {
        "lat": "oziq-ovqat sanoati"
      },
      {
        "lat": "tabiiy quritish"
      },
      {
        "lat": "ekologik toza mahsulot"
      },
      {
        "lat": "mahsulotni saqlash"
      },
      {
        "lat": "meva-sabzavotlarni qayta ishlash"
      },
      {
        "lat": "qishloq xo‘jaligi"
      },
      {
        "lat": "fermer xo‘jaliklari"
      },
      {
        "lat": "eksport"
      },
      {
        "lat": "qo‘shimcha daromad"
      }
    ],
    "equipment": [
      {
        "lat": "Meva-sabzavotlarni yuvish va saralash qurilmasi"
      },
      {
        "lat": "Mevalarni kesish va maydalash qurilmasi"
      },
      {
        "lat": "Konveksion meva quritgich"
      },
      {
        "lat": "Vakuum qadoqlash uskunasi"
      },
      {
        "lat": "Elektron tarozi"
      },
      {
        "lat": "Meva uchun zanglamaydigan metall stollar va inventarlar"
      },
      {
        "lat": "Tayyor mahsulotni saqlash uchun sovutkich/shkaf"
      },
      {
        "lat": "Qadoqlash va markirovka uchun yordamchi jihozlar"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Tabiiy quritilgan mevalar"
        },
        "sum": 375000.0
      },
      {
        "name": {
          "lat": "Tabiiy quritilgan rezavor mevalar"
        },
        "sum": 150000.0
      }
    ],
    "revenue": 525.0,
    "netProfit": 359.7,
    "smeta": {
      "salary": 36.0,
      "tax": 4.32,
      "materials": 55.0,
      "equipment": 145.0,
      "other": 9.68
    }
  },
  {
    "id": "L04",
    "n": 4,
    "cat": "agro",
    "title": {
      "lat": "Mahalliy xomashyodan chorva hayvonlari uchun to‘yimli yem ishlab chiqarish",
      "ru": "Питательные корма для скота из местного сырья"
    },
    "leader": "Kenjayeva Dilnoza Alisher qizi",
    "presenter": null,
    "direction": "Chorvachilik",
    "funding": 350,
    "stageAmounts": [
      100,
      150,
      100
    ],
    "goal": {
      "lat": "Mahalliy xomashyodan foydalanib, chorva hayvonlari uchun to‘yimli, sifatli va arzon yem ishlab chiqarish hamda chorvachilik samaradorligini oshirish."
    },
    "results": [
      {
        "lat": "Sifatli va to‘yimli yem mahsulotlari ishlab chiqariladi."
      },
      {
        "lat": "Chorva mahsuldorligi oshib, yem xarajatlari kamayadi."
      },
      {
        "lat": "Mahalliy xomashyo samarali qayta ishlanib, yangi ish o‘rinlari yaratiladi."
      }
    ],
    "image": "/media/loyihalar/p04.jpg",
    "contest": {
      "no": 4,
      "name": "Bo‘lajak olim",
      "date": "03.11.2026",
      "app": "9837"
    },
    "short": {
      "lat": "Somon, kepak, makkajo‘xori, beda va boshqa mahalliy xomashyolar asosida chorva uchun balanslashtirilgan yem mahsulotlarini ishlab chiqarish."
    },
    "content": {
      "lat": "Ushbu loyiha mahalliy xomashyolar — makkajo‘xori, bug‘doy, kepak, beda va boshqa ozuqa mahsulotlarini qayta ishlab, chorva hayvonlari uchun to‘yimli va sifatli yem ishlab chiqarishga qaratilgan. Loyiha chorvachilikda yem ta’minotini yaxshilash va mahsuldorlikni oshirishga xizmat qiladi."
    },
    "impact": {
      "lat": "Loyiha mahalliy xomashyodan foydalanib, chorvachilik uchun sifatli va arzon yem ishlab chiqarishni ta’minlaydi. Yangi ish o‘rinlari yaratiladi, fermerlarning xarajatlari kamayadi va chorva mahsuldorligi oshadi. Natijada hududda chorvachilik rivojlanib, aholining daromadlari va mahalliy iqtisodiy faollik oshadi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Chorvachilik"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish."
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "Chorvachilik"
      },
      {
        "lat": "to‘yimli yem"
      },
      {
        "lat": "yem ishlab chiqarish"
      },
      {
        "lat": "mahalliy xomashyo"
      },
      {
        "lat": "makkajo‘xori"
      },
      {
        "lat": "bug‘doy"
      },
      {
        "lat": "kepak"
      },
      {
        "lat": "beda"
      },
      {
        "lat": "ozuqa mahsulotlari"
      },
      {
        "lat": "yemni qayta ishlash"
      },
      {
        "lat": "chorva mahsuldorligi"
      },
      {
        "lat": "sifatli ozuqa"
      },
      {
        "lat": "fermer xo‘jaliklari"
      },
      {
        "lat": "qishloq xo‘jaligi"
      },
      {
        "lat": "mahalliy ishlab chiqarish"
      },
      {
        "lat": "yem ta’minoti"
      },
      {
        "lat": "tannarxni kamaytirish"
      }
    ],
    "equipment": [
      {
        "lat": "Don va yem xomashyosini maydalash qurilmasi"
      },
      {
        "lat": "Yem komponentlarini aralashtirish mikseri"
      },
      {
        "lat": "Granulalash (pellet) qurilmasi"
      },
      {
        "lat": "Yemni maydalash va fraksiyalash qurilmasi"
      },
      {
        "lat": "Konveyer va xomashyo uzatish tizimi"
      },
      {
        "lat": "Avtomatik qadoqlash va qop yopish uskunasi"
      },
      {
        "lat": "Elektron tarozi va namlik o‘lchash moslamalari"
      },
      {
        "lat": "Xomashyo va tayyor mahsulot uchun metall konteynerlar"
      },
      {
        "lat": "Ishlab chiqarish inventarlari va yordamchi jihozlar"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Granulalangan to‘yimli chorva yemi"
        },
        "sum": 350000.0
      },
      {
        "name": {
          "lat": "Konsentrlangan vitamin-mineral yem aralashmasi"
        },
        "sum": 150000.0
      }
    ],
    "revenue": 500.0,
    "netProfit": 289.9,
    "smeta": {
      "salary": 48.0,
      "tax": 5.76,
      "equipment": 200.0,
      "other": 11.24
    }
  },
  {
    "id": "L05",
    "n": 5,
    "cat": "energy",
    "title": {
      "lat": "Quyosh energiyasi yordamida qishloq xo‘jaligi suv nasoslarini ishlatish tizimini yaratish",
      "ru": "Система сельхоз-насосов на солнечной энергии"
    },
    "leader": "Xudoynazarov Sanjar Egamkul o‘g‘li",
    "presenter": null,
    "direction": "Energetika",
    "funding": 200,
    "stageAmounts": [
      100,
      50,
      50
    ],
    "goal": {
      "lat": "Quyosh energiyasidan foydalanib, qishloq xo‘jaligi suv nasoslarini elektr energiyasi bilan ta’minlash, sug‘orish xarajatlarini kamaytirish va energiya tejamkor sug‘orish tizimini yaratish."
    },
    "results": [
      {
        "lat": "Quyosh energiyasida ishlaydigan suv nasoslari tizimi yaratiladi."
      },
      {
        "lat": "Sug‘orish uchun elektr energiyasi va xarajatlar kamayadi."
      },
      {
        "lat": "Qishloq xo‘jaligida suvdan samarali foydalanish ta’minlanadi."
      }
    ],
    "image": "/media/loyihalar/p05.jpg",
    "contest": {
      "no": 5,
      "name": "Bo‘lajak olim",
      "date": "03.11.2026",
      "app": "9856"
    },
    "short": {
      "lat": "Quyosh panellari yordamida elektr energiyasi ishlab chiqarib, ayniqsa qishloq xo‘jaligida suv chiqarish va sug‘orish nasoslarini elektr bilan ta’minlash."
    },
    "content": {
      "lat": "Ushbu loyiha qishloq hududlarida quyosh panellari yordamida elektr energiyasi ishlab chiqarish va suv nasoslarini quyosh energiyasi orqali ishlatish tizimini yaratishga qaratilgan. Loyiha elektr energiyasi va sug‘orish xarajatlarini kamaytirib, qishloq xo‘jaligida energiya tejamkorligini ta’minlashga xizmat qiladi."
    },
    "impact": {
      "lat": "Loyiha qishloq hududlarida arzon va qayta tiklanuvchi quyosh energiyasidan foydalanishni kengaytiradi. Elektr energiyasi va sug‘orish xarajatlari kamayib, fermerlarning daromadi oshadi. Shuningdek, yangi ish o‘rinlari yaratiladi, qishloq xo‘jaligida suv va energiyadan samarali foydalanish hamda ekologik barqarorlik ta’minlanadi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Energetika"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish."
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "Quyosh energiyasi"
      },
      {
        "lat": "quyosh panellari"
      },
      {
        "lat": "qayta tiklanuvchi energiya"
      },
      {
        "lat": "elektr energiyasi ishlab chiqarish"
      },
      {
        "lat": "suv nasoslari"
      },
      {
        "lat": "quyosh nasosi"
      },
      {
        "lat": "qishloq xo‘jaligi"
      },
      {
        "lat": "sug‘orish tizimi"
      },
      {
        "lat": "energiya tejamkorligi"
      },
      {
        "lat": "suvni tejash"
      },
      {
        "lat": "ekologik toza energiya"
      },
      {
        "lat": "fermer xo‘jaliklari"
      },
      {
        "lat": "yashil energetika"
      },
      {
        "lat": "muqobil energiya"
      },
      {
        "lat": "elektr xarajatlarini kamaytirish"
      }
    ],
    "equipment": [
      {
        "lat": "Quyosh fotoelektr panellari"
      },
      {
        "lat": "Qishloq xo‘jaligi suv nasosi"
      },
      {
        "lat": "Quyosh energiyasi invertori"
      },
      {
        "lat": "Akkumulyator batareyalari"
      },
      {
        "lat": "Nasosni avtomatik boshqarish va nazorat qurilmasi"
      },
      {
        "lat": "Quyosh paneli uchun metall tayanch konstruksiyasi"
      },
      {
        "lat": "Elektr o‘lchov va monitoring qurilmalari"
      },
      {
        "lat": "Montaj va texnik xizmat ko‘rsatish inventarlari"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Quyosh energiyasida ishlovchi suv nasoslari tizimi"
        },
        "sum": 150000.0
      },
      {
        "name": {
          "lat": "Quyosh panellari va nasoslarni boshqarish tizimi"
        },
        "sum": 50000.0
      }
    ],
    "revenue": 200.0,
    "netProfit": 94.6,
    "smeta": {
      "salary": 24.0,
      "tax": 2.88,
      "materials": 36.4,
      "equipment": 130.0,
      "other": 6.72
    }
  },
  {
    "id": "L06",
    "n": 6,
    "cat": "eco",
    "title": {
      "lat": "Mato chiqindilarini qayta ishlab, ekologik sumka va uy-ro‘zg‘or mahsulotlari ishlab chiqarish",
      "ru": "Экосумки и товары для дома из текстильных отходов"
    },
    "leader": "Sherbutayeva Gulnora Berdimurat qizi",
    "presenter": null,
    "direction": "To‘qimachilik",
    "funding": 180,
    "stageAmounts": [
      50,
      50,
      80
    ],
    "goal": {
      "lat": "Mato chiqindilarini qayta ishlab, ekologik sumkalar va uy-ro‘zg‘or buyumlari ishlab chiqarish orqali chiqindilarni kamaytirish, tabiiy resurslardan samarali foydalanish va ekologik toza mahsulotlar yaratish."
    },
    "results": [
      {
        "lat": "Mato chiqindilarini qayta ishlash hajmi oshadi."
      },
      {
        "lat": "Ekologik sumka va uy-ro‘zg‘or mahsulotlari ishlab chiqariladi."
      },
      {
        "lat": "Yangi ish o‘rinlari yaratiladi va ekologik mahsulotlar bozori kengayadi."
      }
    ],
    "image": "/media/loyihalar/p06.jpg",
    "contest": {
      "no": 6,
      "name": "Bo‘lajak olim",
      "date": "31.10.2026",
      "app": "9811"
    },
    "short": {
      "lat": "Tikuvchilik va to‘qimachilik chiqindilarini tashlab yubormasdan, ularni qayta ishlab ko‘p marotaba ishlatiladigan sumka, savat, gilamcha va boshqa mahsulotlarga aylantirish."
    },
    "content": {
      "lat": "Ushbu loyiha to‘qimachilik korxonalaridan chiqadigan mato qoldiqlarini yig‘ish va qayta ishlash orqali ekologik sumka, savat, gilamcha va boshqa uy-ro‘zg‘or mahsulotlarini ishlab chiqarishga qaratilgan. Loyiha chiqindilarni kamaytirish, mahalliy xomashyodan samarali foydalanish va qayta ishlangan mahsulotlar ishlab chiqarishni rivojlantirishga xizmat qiladi."
    },
    "impact": {
      "lat": "Loyiha to‘qimachilik chiqindilarini kamaytirib, mato qoldiqlaridan yangi va foydali mahsulotlar ishlab chiqarish imkonini beradi. Yangi ish o‘rinlari yaratiladi, mahalliy xomashyodan samarali foydalaniladi va aholiga ekologik mahsulotlar taklif etiladi. Natijada to‘qimachilik tarmog‘i rivojlanib, hududning iqtisodiy faolligi va aholi daromadlari oshadi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "To‘qimachilik"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish."
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "To‘qimachilik chiqindilari"
      },
      {
        "lat": "mato qoldiqlari"
      },
      {
        "lat": "qayta ishlash"
      },
      {
        "lat": "ekologik sumka"
      },
      {
        "lat": "uy-ro‘zg‘or mahsulotlari"
      },
      {
        "lat": "ikkilamchi xomashyo"
      },
      {
        "lat": "chiqindisiz ishlab chiqarish"
      },
      {
        "lat": "ekologik mahsulot"
      },
      {
        "lat": "tikuvchilik"
      },
      {
        "lat": "to‘qimachilik sanoati"
      },
      {
        "lat": "mahalliy xomashyo"
      },
      {
        "lat": "qayta ishlangan mahsulot"
      },
      {
        "lat": "yashil iqtisodiyot"
      },
      {
        "lat": "atrof-muhitni muhofaza qilish"
      },
      {
        "lat": "yangi ish o‘rinlari"
      }
    ],
    "equipment": [
      {
        "lat": "Sanoat tikuv mashinasi"
      },
      {
        "lat": "Overlok tikuv mashinasi"
      },
      {
        "lat": "Mato kesish mashinasi"
      },
      {
        "lat": "Mato maydalash/qayta ishlash uskunasi"
      },
      {
        "lat": "Dazmollash uskunasi"
      },
      {
        "lat": "Ish stoli va tikuvchilik jihozlari"
      },
      {
        "lat": "Mato saqlash stellajlari"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Ekologik sumkalar"
        },
        "sum": 100000.0
      },
      {
        "name": {
          "lat": "Uy-ro‘zg‘or uchun qayta ishlangan mato mahsulotlari"
        },
        "sum": 60000.0
      },
      {
        "name": {
          "lat": "Qayta ishlangan matodan xo‘jalik buyumlari"
        },
        "sum": 20000.0
      }
    ],
    "revenue": 180.0,
    "netProfit": 84.3,
    "smeta": {
      "salary": 21.6,
      "tax": 2.52,
      "materials": 32.76,
      "equipment": 117.0,
      "other": 6.12
    }
  },
  {
    "id": "L07",
    "n": 7,
    "cat": "it",
    "title": {
      "lat": "Ekinlarni sug‘orish va parvarish qilishni avtomatik boshqaruvchi aqlli tizim yaratish",
      "ru": "Умная система автоматического полива и ухода за посевами"
    },
    "leader": "Ergasheva Dildora Ulug‘bek qizi",
    "presenter": null,
    "direction": "IT/ Agrotexnologiya",
    "funding": 120,
    "stageAmounts": [
      40,
      40,
      40
    ],
    "goal": {
      "lat": "Ekinlarni sug‘orish va parvarish qilish jarayonlarini avtomatlashtirish, tuproq va ob-havo holatini nazorat qilish hamda suv va boshqa resurslardan samarali foydalanishni ta’minlash."
    },
    "results": [
      {
        "lat": "Ekinlarni avtomatik sug‘orish va nazorat qilish tizimi yaratiladi."
      },
      {
        "lat": "Suv va mehnat xarajatlari kamayadi."
      },
      {
        "lat": "Ekinlarning hosildorligi va parvarish samaradorligi oshadi."
      }
    ],
    "image": "/media/loyihalar/p07.jpg",
    "contest": {
      "no": 7,
      "name": "Bo‘lajak olim",
      "date": "31.10.2026",
      "app": "9813"
    },
    "short": {
      "lat": "Ushbu loyiha ekinlarni avtomatik sug‘orish va parvarish qilish uchun mo‘ljallangan aqlli tizimdir. Sensorlar tuproq namligini aniqlaydi va zarur bo‘lganda o‘simliklarni avtomatik sug‘oradi. Tizim suvni tejash, mehnatni kamaytirish va ekinlarning yaxshi o‘sishini ta’minlashga yordam beradi."
    },
    "content": {
      "lat": "Ushbu loyiha ekinlarni sug‘orish va parvarish qilish jarayonlarini avtomatlashtirishga qaratilgan. Tizim tuproq namligini sensorlar orqali aniqlab, ekinlarni zarur vaqtda avtomatik sug‘oradi. Loyiha suv va mehnat xarajatlarini kamaytirish, ekinlarni samarali parvarish qilish hamda hosildorlikni oshirishga xizmat qiladi."
    },
    "impact": {
      "lat": "Loyiha qishloq xo‘jaligida suv va mehnat resurslaridan samarali foydalanishga yordam beradi. Ekinlarning hosildorligini oshirish, suv sarfini kamaytirish va zamonaviy texnologiyalarni joriy etish orqali hudud iqtisodiy rivojiga hissa qo‘shadi. Shuningdek, yangi ish o‘rinlari yaratish va fermer xo‘jaliklarining daromadini oshirishga xizmat qiladi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "IT / Agrotexnologiya"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan jihozlarni harid qilish uchun shartnomalar imzolash."
      },
      {
        "lat": "Dasturlash uchun mutaxassislar jab qilib platformaning ilk prototipini ishlab chiqish."
      },
      {
        "lat": "Marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Xizmat ko‘rsatish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish."
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "aqlli sug‘orish"
      },
      {
        "lat": "avtomatlashtirish"
      },
      {
        "lat": "ekinlarni parvarish qilish"
      },
      {
        "lat": "tuproq namligi"
      },
      {
        "lat": "sensorlar"
      },
      {
        "lat": "suvni tejash"
      },
      {
        "lat": "qishloq xo‘jaligi"
      },
      {
        "lat": "hosildorlik"
      },
      {
        "lat": "smart texnologiyalar"
      },
      {
        "lat": "agrotexnologiya"
      }
    ],
    "equipment": [
      {
        "lat": "Aqlli boshqaruv moduli (mikrokontroller)"
      },
      {
        "lat": "Suv nasosi"
      },
      {
        "lat": "Avtomatik suv klapani"
      },
      {
        "lat": "Quyosh paneli"
      },
      {
        "lat": "Akkumulyator va zaryadlash qurilmasi"
      },
      {
        "lat": "Ma’lumotlarni uzatish moduli (Wi-Fi/GSM)"
      },
      {
        "lat": "Noutbuk"
      },
      {
        "lat": "Montaj va sinov uchun asbob-uskunalar to‘plami"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Aqlli sug‘orish tizimi komplekti"
        },
        "sum": 80000.0
      },
      {
        "name": {
          "lat": "Avtomatik parvarish va monitoring moduli"
        },
        "sum": 30000.0
      },
      {
        "name": {
          "lat": "Sensor va masofaviy nazorat xizmati"
        },
        "sum": 10000.0
      }
    ],
    "revenue": 120.0,
    "netProfit": 42.8,
    "smeta": {
      "salary": 14.4,
      "tax": 1.68,
      "materials": 21.84,
      "equipment": 78.0,
      "other": 4.08
    }
  },
  {
    "id": "L08",
    "n": 8,
    "cat": "agro",
    "title": {
      "lat": "Asalarichilik mahsulotlarini qayta ishlab, asal, mum va tabiiy kosmetika mahsulotlari ishlab chiqarish",
      "ru": "Переработка продуктов пчеловодства: мёд, воск и натуральная косметика"
    },
    "leader": "Begmuratova Uljonoy Nematulla qizi",
    "presenter": null,
    "direction": "Qishloq xo‘jaligi",
    "funding": 180,
    "stageAmounts": [
      100,
      40,
      40
    ],
    "goal": {
      "lat": "Asalarichilik mahsulotlarini qayta ishlab, tabiiy asal, mum va asalari mahsulotlari asosida ekologik toza kosmetika mahsulotlarini ishlab chiqarish."
    },
    "results": [
      {
        "lat": "Tabiiy asal, mum va kosmetika mahsulotlari ishlab chiqariladi. Ishlanmani amaliyotga joriy etish uchun xarajatlar smetasi"
      },
      {
        "lat": "Asalarichilik mahsulotlaridan samarali va qo‘shimcha qiymatli mahsulotlar olinadi."
      },
      {
        "lat": "Mahalliy ekologik mahsulotlar ishlab chiqarish va yangi ish o‘rinlari ko‘payadi."
      }
    ],
    "image": "/media/loyihalar/p08.jpg",
    "contest": {
      "no": 8,
      "name": "Bo‘lajak olim",
      "date": "31.10.2026",
      "app": "9812"
    },
    "short": {
      "lat": "Ushbu loyiha asalarichilik mahsulotlarini qayta ishlash va ulardan asal, mum hamda tabiiy kosmetika mahsulotlarini ishlab chiqarishga qaratilgan. Loyiha mahalliy xomashyodan samarali foydalanish, tabiiy va sifatli mahsulotlar ishlab chiqarish hamda yangi ish o‘rinlari yaratishga xizmat qiladi.."
    },
    "content": {
      "lat": "Ushbu loyiha asalarichilik mahsulotlarini qayta ishlab, asal, mum va tabiiy kosmetika mahsulotlarini ishlab chiqarish hamda sotishga qaratilgan. Loyiha mahalliy xomashyodan samarali foydalanib, sifatli va tabiiy mahsulotlar orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha mahalliy asalarichilikni rivojlantirish, yangi ish o‘rinlari yaratish va aholi daromadini oshirishga xizmat qiladi. Tabiiy mahsulotlar ishlab chiqarishni kengaytirish orqali hudud iqtisodiyotiga va oziq-ovqat hamda kosmetika tarmog‘ining rivojiga ijobiy ta’sir ko‘rsatadi.."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Asalarichilik"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "asalarichilik"
      },
      {
        "lat": "asal"
      },
      {
        "lat": "asal mahsulotlari"
      },
      {
        "lat": "mum"
      },
      {
        "lat": "tabiiy kosmetika"
      },
      {
        "lat": "qayta ishlash"
      },
      {
        "lat": "tabiiy mahsulot"
      },
      {
        "lat": "ekologik mahsulot"
      },
      {
        "lat": "mahalliy xomashyo"
      },
      {
        "lat": "oziq-ovqat mahsulotlari"
      },
      {
        "lat": "kosmetika"
      },
      {
        "lat": "tadbirkorlik"
      },
      {
        "lat": "yangi ish o‘rinlari"
      },
      {
        "lat": "daromad"
      },
      {
        "lat": "innovatsion ishlab chiqarish"
      }
    ],
    "equipment": [
      {
        "lat": "Asalni ajratib olish uchun elektr medogonka"
      },
      {
        "lat": "Asalni filtrlash va tozalash uskunasi"
      },
      {
        "lat": "Asalni qadoqlash va quyish uskunasi"
      },
      {
        "lat": "Mum eritish va qayta ishlash uskunasi"
      },
      {
        "lat": "Kosmetik mahsulotlarni aralashtirish mikseri"
      },
      {
        "lat": "Kosmetik mahsulotlarni qadoqlash uskunasi"
      },
      {
        "lat": "Sovutkich va saqlash shkafi"
      },
      {
        "lat": "Asalarichilik mahsulotlarini qayta ishlash uchun ish stollari va inventarlar"
      },
      {
        "lat": "Elektron tarozi va o‘lchov uskunalari"
      },
      {
        "lat": "Asal va kosmetika mahsulotlarini saqlash uchun stellajlar"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Tabiiy asal"
        },
        "sum": 100000.0
      },
      {
        "name": {
          "lat": "Asalari mumi mahsulotlari"
        },
        "sum": 20000.0
      },
      {
        "name": {
          "lat": "Tabiiy kosmetika mahsulotlari"
        },
        "sum": 60000.0
      }
    ],
    "revenue": 180.0,
    "netProfit": 85.4,
    "smeta": {
      "salary": 21.6,
      "tax": 2.52,
      "materials": 32.76,
      "equipment": 117.0,
      "other": 6.12
    }
  },
  {
    "id": "L09",
    "n": 9,
    "cat": "eco",
    "title": {
      "lat": "Qishloq xo‘jaligi va yog‘och chiqindilaridan ekologik qurilish materiallari ishlab chiqarish",
      "ru": "Экологичные стройматериалы из сельхоз- и древесных отходов"
    },
    "leader": "Abdushukurova Sadoqat Faxriddin qizi",
    "presenter": null,
    "direction": "Qurilish",
    "funding": 400,
    "stageAmounts": [
      100,
      150,
      150
    ],
    "goal": {
      "lat": "Qishloq xo‘jaligi va yog‘och chiqindilarini qayta ishlab, ekologik toza, mustahkam va iqtisodiy samarali qurilish materiallari ishlab chiqarish."
    },
    "results": [
      {
        "lat": "Qishloq xo‘jaligi va yog‘och chiqindilari qayta ishlanadi."
      },
      {
        "lat": "Ekologik qurilish materiallari ishlab chiqariladi."
      },
      {
        "lat": "Chiqindilar kamayib, yangi ish o‘rinlari yaratiladi."
      }
    ],
    "image": "/media/loyihalar/p09.jpg",
    "contest": {
      "no": 9,
      "name": "Bo‘lajak olim",
      "date": "03.11.2026",
      "app": "9839"
    },
    "short": {
      "lat": "Ushbu loyiha qishloq xo‘jaligi va yog‘och chiqindilarini qayta ishlab, ekologik toza qurilish materiallarini ishlab chiqarishga qaratilgan. Loyiha chiqindilarni kamaytirish, mahalliy xomashyodan samarali foydalanish va arzon hamda ekologik qurilish mahsulotlarini ishlab chiqarishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha qishloq xo‘jaligi va yog‘och chiqindilarini qayta ishlab, ekologik qurilish materiallarini ishlab chiqarish va sotishga qaratilgan. Loyiha chiqindilardan samarali foydalanish orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha chiqindilarni kamaytirish, yangi ish o‘rinlari yaratish va mahalliy xomashyodan samarali foydalanishga xizmat qiladi. Shuningdek, ekologik qurilish materiallari ishlab chiqarishni rivojlantirib, hudud iqtisodiyotiga ijobiy ta’sir ko‘rsatadi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Qurilish"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "Qishloq xo‘jaligi chiqindilari"
      },
      {
        "lat": "yog‘och chiqindilari"
      },
      {
        "lat": "qayta ishlash"
      },
      {
        "lat": "ekologik qurilish materiallari"
      },
      {
        "lat": "ekologik mahsulot"
      },
      {
        "lat": "mahalliy xomashyo"
      },
      {
        "lat": "chiqindilarni kamaytirish"
      },
      {
        "lat": "qurilish"
      },
      {
        "lat": "innovatsion texnologiya"
      },
      {
        "lat": "yashil iqtisodiyot"
      },
      {
        "lat": "energiya tejamkorlik"
      },
      {
        "lat": "tadbirkorlik"
      },
      {
        "lat": "yangi ish o‘rinlari"
      },
      {
        "lat": "barqaror rivojlanish"
      }
    ],
    "equipment": [
      {
        "lat": "Qishloq xo‘jaligi va yog‘och chiqindilarini maydalash uskunasi"
      },
      {
        "lat": "Xomashyoni aralashtirish mikseri"
      },
      {
        "lat": "Qurilish materiallarini presslash uskunasi"
      },
      {
        "lat": "Quritish kamerasi"
      },
      {
        "lat": "Kesish va shakllantirish stanogi"
      },
      {
        "lat": "Elektr payvandlash va montaj jihozlari"
      },
      {
        "lat": "Elektron tarozi va o‘lchov uskunalari"
      },
      {
        "lat": "Ish stollari va ishlab chiqarish inventarlari"
      },
      {
        "lat": "Tayyor mahsulotlarni saqlash stellajlari"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Ekologik qurilish plitkalari"
        },
        "sum": 240000.0
      },
      {
        "name": {
          "lat": "Ekologik qurilish bloklari"
        },
        "sum": 150000.0
      },
      {
        "name": {
          "lat": "Yog‘och va agrochiqindilardan bordyurlar"
        },
        "sum": 100000.0
      }
    ],
    "revenue": 490.0,
    "netProfit": 249.4,
    "smeta": {
      "salary": 48.0,
      "tax": 5.6,
      "materials": 72.8,
      "equipment": 260.0,
      "other": 13.6
    }
  },
  {
    "id": "L10",
    "n": 10,
    "cat": "food",
    "title": {
      "lat": "Mahalliy sut mahsulotlarini qayta ishlab, yogurt, qatiq va pishloq ishlab chiqarish",
      "ru": "Переработка местного молока: йогурт, катык и сыр"
    },
    "leader": "Berdiyev Obidjon Akbar o‘g‘li",
    "presenter": "Husanova Gulinoza Umarqul qizi",
    "direction": "Oziq- ovqat",
    "funding": 300,
    "stageAmounts": [
      100,
      100,
      100
    ],
    "goal": {
      "lat": "Mahalliy sutni qayta ishlab, tabiiy va sifatli yogurt, qatiq hamda pishloq mahsulotlarini ishlab chiqarish orqali mahalliy oziq-ovqat ishlab chiqarishni rivojlantirish."
    },
    "results": [
      {
        "lat": "Sifatli yogurt, qatiq va pishloq ishlab chiqariladi. Ishlanmani amaliyotga joriy etish uchun xarajatlar smetasi"
      },
      {
        "lat": "Mahalliy sut xomashyosidan samarali foydalaniladi."
      },
      {
        "lat": "Yangi ish o‘rinlari yaratiladi va mahalliy mahsulotlar ulushi oshadi."
      }
    ],
    "image": "/media/loyihalar/p10.jpg",
    "contest": {
      "no": 10,
      "name": "Bo‘lajak olim",
      "date": "04.11.2026",
      "app": "9916"
    },
    "short": {
      "lat": "Ushbu loyiha mahalliy sutni qayta ishlab, yogurt, qatiq va pishloq kabi tabiiy va sifatli sut mahsulotlarini ishlab chiqarishga qaratilgan. Loyiha mahalliy xomashyodan samarali foydalanish, aholiga sifatli mahsulot yetkazib berish va yangi ish o‘rinlari yaratishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha mahalliy sutni qayta ishlab, yogurt, qatiq va pishloq ishlab chiqarish hamda sotishga qaratilgan. Loyiha sifatli sut mahsulotlari ishlab chiqarish orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha mahalliy sutni qayta ishlashdagi muammolarni hal qilib, sut mahsulotlarini saqlash va sotish imkoniyatlarini kengaytiradi. Yangi ish o‘rinlari yaratish, aholi daromadini oshirish va sifatli sut mahsulotlari ishlab chiqarishni rivojlantirishga xizmat qiladi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Oziq-ovqat"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "sut mahsulotlari"
      },
      {
        "lat": "yogurt"
      },
      {
        "lat": "qatiq"
      },
      {
        "lat": "pishloq"
      },
      {
        "lat": "sutni qayta ishlash"
      },
      {
        "lat": "mahalliy xomashyo"
      },
      {
        "lat": "tabiiy mahsulot"
      },
      {
        "lat": "oziq-ovqat"
      },
      {
        "lat": "sut ishlab chiqarish"
      },
      {
        "lat": "sifatli mahsulot"
      },
      {
        "lat": "tadbirkorlik"
      },
      {
        "lat": "yangi ish o‘rinlari"
      },
      {
        "lat": "aholi daromadi"
      },
      {
        "lat": "oziq-ovqat xavfsizligi"
      }
    ],
    "equipment": [
      {
        "lat": "Sutni qabul qilish va sovutish vannasi"
      },
      {
        "lat": "Sut pasterizatsiya qurilmasi"
      },
      {
        "lat": "Sutni gomogenizatsiya qilish qurilmasi"
      },
      {
        "lat": "Yogurt va qatiq tayyorlash fermentatsiya qurilmasi"
      },
      {
        "lat": "Pishloq ishlab chiqarish vannasi va pressi"
      },
      {
        "lat": "Sovutish va saqlash kamerasi"
      },
      {
        "lat": "Qadoqlash va markirovkalash uskunasi"
      },
      {
        "lat": "Elektron tarozi va laboratoriya o‘lchov jihozlari"
      },
      {
        "lat": "Zanglamaydigan po‘latdan ishlab chiqarish stollari va inventarlar"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Yogurt"
        },
        "sum": 75000.0
      },
      {
        "name": {
          "lat": "Qatiq"
        },
        "sum": 48000.0
      },
      {
        "name": {
          "lat": "Pishloq"
        },
        "sum": 75000.0
      }
    ],
    "revenue": 198.0,
    "netProfit": 22.7
  },
  {
    "id": "L11",
    "n": 11,
    "cat": "agro",
    "title": {
      "lat": "Suv sarfini kamaytiruvchi aqlli tomchilatib sug‘orish tizimini ishlab chiqish",
      "ru": "Умная капельная система полива, снижающая расход воды"
    },
    "leader": "Tursunqulov Azizbek Uyg‘un o‘g‘li",
    "presenter": "Sayfulloyeva Intizor Toshtemir qizi",
    "direction": "Agrotexnologiya",
    "funding": 150,
    "stageAmounts": [
      50,
      50,
      50
    ],
    "goal": {
      "lat": "Suv sarfini kamaytirish va ekinlarni optimal sug‘orishni ta’minlash uchun tuproq namligi hamda ob-havo ko‘rsatkichlarini nazorat qiluvchi aqlli tomchilatib sug‘orish tizimini ishlab chiqish."
    },
    "results": [
      {
        "lat": "Suv sarfi 30–50% gacha kamayadi."
      },
      {
        "lat": "Ekinlarni avtomatik va me’yorida sug‘orish ta’minlanadi."
      },
      {
        "lat": "Hosildorlik oshib, mehnat xarajatlari kamayadi."
      }
    ],
    "image": "/media/loyihalar/p11.jpg",
    "contest": {
      "no": 11,
      "name": "Bo‘lajak olim",
      "date": "05.11.2026",
      "app": "9926"
    },
    "short": {
      "lat": "Ushbu loyiha suv sarfini kamaytirish va ekinlarni samarali sug‘orishga mo‘ljallangan aqlli tomchilatib sug‘orish tizimini ishlab chiqishga qaratilgan. Tizim tuproq namligini nazorat qilib, ekinlarga kerakli miqdorda suv yetkazib beradi. Loyiha suvni tejash, hosildorlikni oshirish va sug‘orish xarajatlarini kamaytirishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha suv sarfini kamaytiruvchi aqlli tomchilatib sug‘orish tizimini ishlab chiqish, o‘rnatish va sotishga qaratilgan. Loyiha suvni tejash va sug‘orish samaradorligini oshirish orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha suv tanqisligi va sug‘orishda suvning ortiqcha sarflanishi muammosini hal qilishga yordam beradi. Suvni tejash, hosildorlikni oshirish va fermerlarning xarajatlarini kamaytirish orqali qishloq xo‘jaligi samaradorligini oshiradi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Agrotexnologiya"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "aqlli sug‘orish"
      },
      {
        "lat": "tomchilatib sug‘orish"
      },
      {
        "lat": "suvni tejash"
      },
      {
        "lat": "suv sarfini kamaytirish"
      },
      {
        "lat": "tuproq namligi"
      },
      {
        "lat": "sensorlar"
      },
      {
        "lat": "avtomatlashtirish"
      },
      {
        "lat": "qishloq xo‘jaligi"
      },
      {
        "lat": "hosildorlik"
      },
      {
        "lat": "agrotexnologiya"
      },
      {
        "lat": "suv resurslari"
      },
      {
        "lat": "zamonaviy texnologiyalar"
      },
      {
        "lat": "samarali sug‘orish"
      },
      {
        "lat": "ekologik samaradorlik"
      }
    ],
    "equipment": [
      {
        "lat": "Avtomatik sug‘orish boshqaruv kontrolleri"
      },
      {
        "lat": "Tuproq namligini o‘lchovchi aqlli sensorlar"
      },
      {
        "lat": "Suv nasosi"
      },
      {
        "lat": "Suv oqimi va bosimini nazorat qiluvchi sensorlar"
      },
      {
        "lat": "Dasturlash va monitoring qurilmasi"
      },
      {
        "lat": "Elektr ta’minoti va boshqaruv bloki"
      },
      {
        "lat": "Sensorlarni himoyalash va o‘rnatish qutilari"
      },
      {
        "lat": "Montaj va texnik xizmat ko‘rsatish inventarlari"
      },
      {
        "lat": "O‘lchash va sinov qurilmalari"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Aqlli tomchilatib sug‘orish tizimi"
        },
        "sum": 100000.0
      },
      {
        "name": {
          "lat": "Tuproq namligini nazorat qiluvchi sensorli sug‘orish moduli"
        },
        "sum": 25000.0
      },
      {
        "name": {
          "lat": "Avtomatik sug‘orish boshqaruv qurilmasi"
        },
        "sum": 15000.0
      }
    ],
    "revenue": 140.0,
    "netProfit": 54.5
  },
  {
    "id": "L12",
    "n": 12,
    "cat": "agro",
    "title": {
      "lat": "Dorivor o‘simliklarni yetishtirish, qayta ishlash va tabiiy fitomahsulotlar ishlab chiqarish",
      "ru": "Выращивание и переработка лекарственных растений, фитопродукция"
    },
    "leader": "Sayibnazarov Nuriddin Hamdamqul o‘g‘li",
    "presenter": "Karimqulova Go‘zal Sobirjon qizi",
    "direction": "Qishloq xo‘jaligi",
    "funding": 200,
    "stageAmounts": [
      100,
      50,
      50
    ],
    "goal": {
      "lat": "Dorivor o‘simliklarni yetishtirish va zamonaviy texnologiyalar asosida qayta ishlab, tabiiy hamda sifatli fitomahsulotlar ishlab chiqarish."
    },
    "results": [
      {
        "lat": "Dorivor o‘simliklardan tabiiy fitomahsulotlar ishlab chiqariladi."
      },
      {
        "lat": "Mahalliy dorivor o‘simliklardan samarali foydalaniladi."
      },
      {
        "lat": "Yangi ish o‘rinlari yaratiladi va ekologik mahsulotlar ishlab chiqarish rivojlanadi."
      }
    ],
    "image": "/media/loyihalar/p12.jpg",
    "contest": {
      "no": 12,
      "name": "Bo‘lajak olim",
      "date": "05.11.2026",
      "app": "9948"
    },
    "short": {
      "lat": "Ushbu loyiha dorivor o‘simliklarni yetishtirish, qayta ishlash va ulardan tabiiy fitomahsulotlar ishlab chiqarishga qaratilgan. Loyiha mahalliy xomashyodan samarali foydalanish, tabiiy mahsulotlar ishlab chiqarish va yangi ish o‘rinlari yaratishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha dorivor o‘simliklarni yetishtirish, qayta ishlash va tabiiy fitomahsulotlarni ishlab chiqarish hamda sotishga qaratilgan. Loyiha mahalliy xomashyodan foydalanib, sifatli tabiiy mahsulotlar orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha dorivor o‘simliklarni yetishtirish va qayta ishlashni rivojlantirib, yangi ish o‘rinlari yaratish va aholi daromadini oshirishga xizmat qiladi. Shuningdek, mahalliy xomashyodan foydalanish va tabiiy fitomahsulotlar ishlab chiqarishni kengaytirishga yordam beradi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Qishloq xo‘jaligi"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "dorivor o‘simliklar"
      },
      {
        "lat": "fitomahsulotlar"
      },
      {
        "lat": "o‘simlik yetishtirish"
      },
      {
        "lat": "qayta ishlash"
      },
      {
        "lat": "tabiiy mahsulot"
      },
      {
        "lat": "mahalliy xomashyo"
      },
      {
        "lat": "ekologik mahsulot"
      },
      {
        "lat": "fitoterapiya"
      },
      {
        "lat": "o‘simlik ekstraktlari"
      },
      {
        "lat": "tabiiy choylar"
      },
      {
        "lat": "sog‘lom turmush"
      },
      {
        "lat": "innovatsion ishlab chiqarish"
      },
      {
        "lat": "tadbirkorlik"
      },
      {
        "lat": "yangi ish o‘rinlari"
      },
      {
        "lat": "yashil iqtisodiyot"
      }
    ],
    "equipment": [
      {
        "lat": "Dorivor o‘simliklarni quritish qurilmasi"
      },
      {
        "lat": "O‘simliklarni maydalash va elash uskunasi"
      },
      {
        "lat": "O‘simlik xomashyosini saralash va tozalash uskunasi"
      },
      {
        "lat": "Fitomahsulotlarni qadoqlash uskunasi"
      },
      {
        "lat": "Elektron tarozi va o‘lchov jihozlari"
      },
      {
        "lat": "Dorivor o‘simliklarni saqlash uchun quritish va saqlash shkafi"
      },
      {
        "lat": "Zanglamaydigan po‘latdan ishlab chiqarish stollari va inventarlar"
      },
      {
        "lat": "Namlik va haroratni o‘lchash qurilmalari"
      },
      {
        "lat": "Mayda qishloq xo‘jaligi inventarlari"
      },
      {
        "lat": "Fitomahsulotlarni saqlash konteynerlari"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Quritilgan dorivor o‘simliklar"
        },
        "sum": 50000.0
      },
      {
        "name": {
          "lat": "Tabiiy fitoyig‘malar va o‘simlik choylari"
        },
        "sum": 40000.0
      },
      {
        "name": {
          "lat": "Dorivor o‘simliklardan tayyorlangan tabiiy fitomahsulotlar"
        },
        "sum": 30000.0
      },
      {
        "name": {
          "lat": "O‘simlik kukuni va maydalangan xomashyo"
        },
        "sum": 20000.0
      }
    ],
    "revenue": 140.0,
    "netProfit": 29.9
  },
  {
    "id": "L13",
    "n": 13,
    "cat": "food",
    "title": {
      "lat": "Don va dukkakli ekinlardan foydali va tez tayyorlanadigan oziq-ovqat mahsulotlari ishlab chiqarish",
      "ru": "Полезные продукты быстрого приготовления из зерновых и бобовых"
    },
    "leader": "Azimova Marjona Zoirjon qizi",
    "presenter": null,
    "direction": "Oziq - ovqat",
    "funding": 280,
    "stageAmounts": [
      100,
      100,
      80
    ],
    "goal": {
      "lat": "Don va dukkakli ekinlarni qayta ishlab, foydali, to‘yimli va tez tayyorlanadigan zamonaviy oziq-ovqat mahsulotlarini ishlab chiqarish."
    },
    "results": [
      {
        "lat": "Tez tayyorlanadigan va to‘yimli oziqovqat mahsulotlari ishlab chiqariladi."
      },
      {
        "lat": "Mahalliy don va dukkakli ekinlardan samarali foydalaniladi."
      },
      {
        "lat": "Sifatli, foydali mahsulotlar turi kengayib, yangi ish o‘rinlari yaratiladi."
      }
    ],
    "image": "/media/loyihalar/p13.jpg",
    "contest": {
      "no": 13,
      "name": "Bo‘lajak olim",
      "date": "03.11.2026",
      "app": "9842"
    },
    "short": {
      "lat": "Ushbu loyiha don va dukkakli ekinlarni qayta ishlab, foydali va tez tayyorlanadigan oziq-ovqat mahsulotlarini ishlab chiqarishga qaratilgan. Loyiha mahalliy xomashyodan samarali foydalanish, aholiga sifatli va qulay oziq-ovqat mahsulotlarini taklif etish hamda yangi ish o‘rinlari yaratishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha don va dukkakli ekinlarni qayta ishlab, foydali va tez tayyorlanadigan oziq-ovqat mahsulotlarini ishlab chiqarish va sotishga qaratilgan. Loyiha mahalliy xomashyodan foydalanib, sifatli mahsulotlar orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha mahalliy don va dukkakli ekinlarni qayta ishlashni rivojlantirib, yangi ish o‘rinlari yaratish va aholi daromadini oshirishga xizmat qiladi. Shuningdek, sifatli va foydali oziq-ovqat mahsulotlarini ishlab chiqarish orqali oziq-ovqat sanoati rivojiga ijobiy ta’sir ko‘rsatadi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Oziq-ovqat sanoati"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "don mahsulotlari"
      },
      {
        "lat": "dukkakli ekinlar"
      },
      {
        "lat": "oziq-ovqat"
      },
      {
        "lat": "qayta ishlash"
      },
      {
        "lat": "tez tayyorlanadigan mahsulotlar"
      },
      {
        "lat": "foydali oziq-ovqat"
      },
      {
        "lat": "mahalliy xomashyo"
      },
      {
        "lat": "sog‘lom ovqatlanish"
      },
      {
        "lat": "oziq-ovqat sanoati"
      },
      {
        "lat": "tabiiy mahsulot"
      },
      {
        "lat": "innovatsion ishlab chiqarish"
      },
      {
        "lat": "tadbirkorlik"
      },
      {
        "lat": "yangi ish o‘rinlari"
      },
      {
        "lat": "mahsulot ishlab chiqarish"
      },
      {
        "lat": "oziq-ovqat xavfsizligi"
      }
    ],
    "equipment": [
      {
        "lat": "Don va dukkakli ekinlarni saralash va tozalash qurilmasi"
      },
      {
        "lat": "Don va dukkakli mahsulotlarni maydalash qurilmasi (maydalagich)"
      },
      {
        "lat": "Aralashtirish va qorish qurilmasi"
      },
      {
        "lat": "Quritish va termik ishlov berish qurilmasi"
      },
      {
        "lat": "Tayyor mahsulotlarni qadoqlash uskunasi"
      },
      {
        "lat": "Elektron tarozi va yordamchi ishlab chiqarish inventarlari to‘plami"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Don va dukkakli ekinlardan tayyorlangan tez tayyorlanadigan oziq-ovqat mahsuloti"
        },
        "sum": 300000.0
      },
      {
        "name": {
          "lat": "Don va dukkakli ekinlar asosidagi foydali quruq aralashma"
        },
        "sum": 150000.0
      }
    ],
    "revenue": 450.0,
    "netProfit": 286.1,
    "smeta": {
      "salary": 35.0,
      "tax": 4.2,
      "materials": 51.8,
      "equipment": 179.0,
      "other": 10.0
    }
  },
  {
    "id": "L14",
    "n": 14,
    "cat": "it",
    "title": {
      "lat": "Qishloq turizmi va milliy hunarmandchilik xizmatlarini birlashtiruvchi raqamli platforma yaratish",
      "ru": "Цифровая платформа сельского туризма и народных ремёсел"
    },
    "leader": "Turanova Dilorom Tojiqul qizi",
    "presenter": null,
    "direction": "IT / Turizm",
    "funding": 100,
    "stageAmounts": [
      50,
      30,
      20
    ],
    "goal": {
      "lat": "Qishloq turizmi va milliy hunarmandchilik xizmatlarini yagona raqamli platformaga birlashtirib, sayyohlarga qulay xizmat ko‘rsatish, mahalliy hunarmandlar va tadbirkorlarni keng auditoriyaga olib chiqish."
    },
    "results": [
      {
        "lat": "Qishloq turizmi va hunarmandchilik xizmatlari yagona platformaga birlashtiriladi."
      },
      {
        "lat": "Mahalliy hunarmandlar va turizm xizmatlarining mijozlari ko‘payadi."
      },
      {
        "lat": "Hududlarda turizm rivojlanib, yangi daromad manbalari va ish o‘rinlari yaratiladi."
      }
    ],
    "image": "/media/loyihalar/p14.jpg",
    "contest": {
      "no": 14,
      "name": "Bo‘lajak olim",
      "date": "03.11.2026",
      "app": "9845"
    },
    "short": {
      "lat": "Ushbu loyiha qishloq turizmi va milliy hunarmandchilik xizmatlarini birlashtiruvchi raqamli platforma yaratishga qaratilgan. Platforma orqali sayyohlar qishloqdagi turistik maskanlar, hunarmandchilik mahsulotlari va xizmatlar haqida ma’lumot olishi hamda ularni onlayn buyurtma qilishi mumkin. Loyiha mahalliy turizmni rivojlantirish, hunarmandlar daromadini oshirish va yangi ish o‘rinlari yaratishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha qishloq turizmi va milliy hunarmandchilik xizmatlarini birlashtiruvchi raqamli platformani yaratish va xizmatlarni onlayn taqdim etishga qaratilgan. Loyiha turistik xizmatlar va hunarmandchilik mahsulotlarini targ‘ib qilish orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha qishloq turizmi va milliy hunarmandchilikni rivojlantirib, mahalliy aholi va hunarmandlar uchun yangi daromad manbalarini yaratadi. Shuningdek, yangi ish o‘rinlari yaratish va hududning turistik salohiyatini oshirishga xizmat qiladi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "IT / Turizm"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo’lgan jixozlarni harid qilish uchun shartnomalar imzolash."
      },
      {
        "lat": "Loyihani amalga oshirish uchun mutaxassislar jalb qilgan holda platforma ishlab chiqish."
      },
      {
        "lat": "Marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Xizmat ko‘rsatish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish."
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "qishloq turizmi"
      },
      {
        "lat": "milliy hunarmandchilik"
      },
      {
        "lat": "raqamli platforma"
      },
      {
        "lat": "turizm xizmatlari"
      },
      {
        "lat": "hunarmandchilik mahsulotlari"
      },
      {
        "lat": "onlayn xizmatlar"
      },
      {
        "lat": "elektron savdo"
      },
      {
        "lat": "mahalliy turizm"
      },
      {
        "lat": "sayyohlik"
      },
      {
        "lat": "turistik xizmatlar"
      },
      {
        "lat": "raqamlashtirish"
      },
      {
        "lat": "tadbirkorlik"
      },
      {
        "lat": "yangi ish o‘rinlari"
      },
      {
        "lat": "mahalliy aholi daromadi"
      },
      {
        "lat": "turistik salohiyat"
      }
    ],
    "equipment": [
      {
        "lat": "Dasturlash va platformani boshqarish uchun noutbuk"
      },
      {
        "lat": "Kontent yaratish uchun professional kamera"
      },
      {
        "lat": "Foto va video uchun yoritish uskunalari to‘plami"
      },
      {
        "lat": "Foto/video yozuv uchun mikrofon va audio jihozlar"
      },
      {
        "lat": "Grafik dizayn va kontent tayyorlash uchun planshet"
      },
      {
        "lat": "Router, tarmoq va internet uskunalari"
      },
      {
        "lat": "Tashqi xotira va ma’lumotlarni saqlash qurilmalari"
      },
      {
        "lat": "Printer va ko‘p funksiyali qurilma"
      },
      {
        "lat": "Ofis uchun kompyuter aksessuarlari va yordamchi inventarlar"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Qishloq turizmi bo‘yicha turistik xizmatlarni platforma orqali bron qilish"
        },
        "sum": 100000.0
      },
      {
        "name": {
          "lat": "Milliy hunarmandchilik mahsulotlarini platforma orqali sotish xizmati"
        },
        "sum": 150000.0
      },
      {
        "name": {
          "lat": "Hunarmandlar va turistik obyektlar uchun platformada pullik reklama joylashtirish"
        },
        "sum": 50000.0
      },
      {
        "name": {
          "lat": "Turistik yo‘nalishlar va maxsus sayohat paketlarini sotish"
        },
        "sum": 100000.0
      },
      {
        "name": {
          "lat": "Hunarmandchilik bo‘yicha onlayn master-klass va mahorat darslari"
        },
        "sum": 50000.0
      }
    ],
    "revenue": 450.0,
    "netProfit": 357.6,
    "smeta": {
      "salary": 30.0,
      "tax": 3.6,
      "materials": 12.0,
      "equipment": 44.4,
      "other": 10.0
    }
  },
  {
    "id": "L15",
    "n": 15,
    "cat": "cosmetics",
    "title": {
      "lat": "Mahalliy dorivor o’simliklardan tabiiy sovun, krem va kosmetik mahsulotlar ishlab chiqarish",
      "ru": "Натуральное мыло, кремы и косметика из местных лекарственных растений"
    },
    "leader": "Xolmuratova Maxsuda Uktamjon qizi",
    "presenter": null,
    "direction": "Kosmetika",
    "funding": 220,
    "stageAmounts": [
      120,
      50,
      50
    ],
    "goal": {
      "lat": "Mahalliy dorivor o‘simliklardan foydalanib, tabiiy sovun, krem va boshqa ekologik toza kosmetik mahsulotlar ishlab chiqarish."
    },
    "results": [
      {
        "lat": "Tabiiy sovun, krem va kosmetika mahsulotlari ishlab chiqariladi."
      },
      {
        "lat": "Mahalliy dorivor o‘simliklardan samarali foydalaniladi."
      },
      {
        "lat": "Ekologik toza mahsulotlar turi kengayib, yangi ish o‘rinlari yaratiladi."
      }
    ],
    "image": "/media/loyihalar/p15.jpg",
    "contest": {
      "no": 15,
      "name": "Bo‘lajak olim",
      "date": "03.11.2026",
      "app": "9846"
    },
    "short": {
      "lat": "Ushbu loyiha mahalliy dorivor o‘simliklardan foydalanib, tabiiy sovun, krem va boshqa kosmetik mahsulotlar ishlab chiqarishga qaratilgan. Loyiha mahalliy xomashyodan samarali foydalanish, tabiiy kosmetika mahsulotlarini ishlab chiqarish va yangi ish o‘rinlari yaratishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha mahalliy dorivor o‘simliklardan tabiiy sovun, krem va kosmetik mahsulotlar ishlab chiqarish hamda sotishga qaratilgan. Loyiha tabiiy xomashyodan foydalanib, sifatli mahsulotlar orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha mahalliy dorivor o‘simliklardan foydalanishni kengaytirib, tabiiy kosmetika ishlab chiqarishni rivojlantiradi. Yangi ish o‘rinlari yaratish, aholi daromadini oshirish va mahalliy xomashyoga bo‘lgan talabni ko‘paytirishga xizmat qiladi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Kosmetika"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "dorivor o‘simliklar"
      },
      {
        "lat": "tabiiy kosmetika"
      },
      {
        "lat": "tabiiy sovun"
      },
      {
        "lat": "krem"
      },
      {
        "lat": "kosmetik mahsulotlar"
      },
      {
        "lat": "mahalliy xomashyo"
      },
      {
        "lat": "ekologik mahsulot"
      },
      {
        "lat": "o‘simlik ekstraktlari"
      },
      {
        "lat": "tabiiy ingredientlar"
      },
      {
        "lat": "kosmetika ishlab chiqarish"
      },
      {
        "lat": "qayta ishlash"
      },
      {
        "lat": "innovatsion mahsulot"
      },
      {
        "lat": "tadbirkorlik"
      },
      {
        "lat": "yangi ish o‘rinlari"
      },
      {
        "lat": "yashil iqtisodiyot"
      }
    ],
    "equipment": [
      {
        "lat": "Kosmetik mahsulotlar uchun aralashtirish va gomogenizatsiya qurilmasi"
      },
      {
        "lat": "Sovun ishlab chiqarish va qoliplash uskunasi"
      },
      {
        "lat": "Krem va kosmetik mahsulotlarni ishlab chiqarish uchun mikser-emulgator"
      },
      {
        "lat": "Kosmetik mahsulotlarni to‘ldirish va qadoqlash qurilmasi"
      },
      {
        "lat": "Quritish shkafi"
      },
      {
        "lat": "Elektron tarozilar to‘plami"
      },
      {
        "lat": "Kosmetik mahsulotlar uchun laboratoriya jihozlari to‘plami"
      },
      {
        "lat": "Sovutish va saqlash uchun muzlatkich"
      },
      {
        "lat": "Ishlab chiqarish stollari, javonlar va yordamchi inventarlar"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Mahalliy dorivor o‘simliklardan tayyorlangan tabiiy sovun"
        },
        "sum": 250000.0
      },
      {
        "name": {
          "lat": "Dorivor o‘simliklar asosidagi tabiiy krem"
        },
        "sum": 175000.0
      },
      {
        "name": {
          "lat": "Tabiiy o‘simlik ekstraktlari asosidagi kosmetik mahsulotlar"
        },
        "sum": 90000.0
      },
      {
        "name": {
          "lat": "Tabiiy kosmetik mahsulotlar to‘plami"
        },
        "sum": 50000.0
      }
    ],
    "revenue": 565.0,
    "netProfit": 412.8,
    "smeta": {
      "salary": 35.0,
      "tax": 4.2,
      "materials": 45.0,
      "equipment": 125.8,
      "other": 10.0
    }
  },
  {
    "id": "L16",
    "n": 16,
    "cat": "energy",
    "title": {
      "lat": "Chorvachilik chiqindilaridan biogaz va organik o‘g‘it olish texnologiyasini yo‘lga qo‘yish",
      "ru": "Биогаз и органическое удобрение из отходов животноводства"
    },
    "leader": "Xakimova Gulbahor Ibrohim qizi",
    "presenter": null,
    "direction": "Biotexnologiya",
    "funding": 500,
    "stageAmounts": [
      200,
      150,
      150
    ],
    "goal": {
      "lat": "Chorvachilik chiqindilarini qayta ishlab, biogaz va organik o‘g‘it olish texnologiyasini joriy etish orqali chiqindilarni foydali resursga aylantirish, toza energiya ishlab chiqarish va tuproq unumdorligini oshirish."
    },
    "results": [
      {
        "lat": "Chorvachilik chiqindilaridan biogaz va organik o‘g‘it olinadi."
      },
      {
        "lat": "Toza energiya ishlab chiqarilib, chiqindilar hajmi kamayadi."
      },
      {
        "lat": "Tuproq unumdorligi oshib, qishloq xo‘jaligi samaradorligi yaxshilanadi."
      }
    ],
    "image": "/media/loyihalar/p16.jpg",
    "contest": {
      "no": 16,
      "name": "Bo‘lajak olim",
      "date": "30.10.2026",
      "app": "9800"
    },
    "short": {
      "lat": "Ushbu loyiha chorvachilik chiqindilarini qayta ishlab, biogaz va organik o‘g‘it olish texnologiyasini yo‘lga qo‘yishga qaratilgan. Loyiha chiqindilarni kamaytirish, qayta tiklanuvchi energiya olish va tabiiy o‘g‘it ishlab chiqarish orqali ekologik hamda iqtisodiy samaradorlikni oshirishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha chorvachilik chiqindilarini qayta ishlab, biogaz va organik o‘g‘it ishlab chiqarish hamda sotishga qaratilgan. Loyiha chiqindilardan samarali foydalanish orqali energiya va daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha chorvachilik chiqindilarini qayta ishlash muammosini hal qilib, atrof-muhit ifloslanishini kamaytiradi. Biogaz va organik o‘g‘it ishlab chiqarish orqali energiya xarajatlarini kamaytirish, yangi ish o‘rinlari yaratish va qishloq xo‘jaligi samaradorligini oshirishga xizmat qiladi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Biotexnologiya"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "chorvachilik chiqindilari"
      },
      {
        "lat": "biogaz"
      },
      {
        "lat": "organik o‘g‘it"
      },
      {
        "lat": "qayta ishlash"
      },
      {
        "lat": "bioenergiya"
      },
      {
        "lat": "qayta tiklanuvchi energiya"
      },
      {
        "lat": "ekologik toza texnologiya"
      },
      {
        "lat": "chiqindilarni kamaytirish"
      },
      {
        "lat": "qishloq xo‘jaligi"
      },
      {
        "lat": "tabiiy o‘g‘it"
      },
      {
        "lat": "energiya tejamkorlik"
      },
      {
        "lat": "atrof-muhit muhofazasi"
      },
      {
        "lat": "yashil iqtisodiyot"
      },
      {
        "lat": "yangi ish o‘rinlari"
      },
      {
        "lat": "barqaror rivojlanish"
      }
    ],
    "equipment": [
      {
        "lat": "Biogaz ishlab chiqarish uchun anaerob bioreaktor (metantenk)"
      },
      {
        "lat": "Biogazni yig‘ish va saqlash uchun gazgolder"
      },
      {
        "lat": "Biogazni tozalash va quritish qurilmasi"
      },
      {
        "lat": "Biogazni elektr va issiqlik energiyasiga aylantirish uchun kogeneratsiya qurilmasi"
      },
      {
        "lat": "Organik o‘g‘itni ajratish va qayta ishlash qurilmasi"
      },
      {
        "lat": "Organik o‘g‘itni quritish uskunasi"
      },
      {
        "lat": "Nasoslar va quvurlar tizimi"
      },
      {
        "lat": "Elektron tarozi va laboratoriya nazorat jihozlari"
      },
      {
        "lat": "Ishlab chiqarish uchun yordamchi inventar va xavfsizlik jihozlari"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Biogaz"
        },
        "sum": 200000.0
      },
      {
        "name": {
          "lat": "Organik o‘g‘it"
        },
        "sum": 300000.0
      },
      {
        "name": {
          "lat": "Qadoqlangan organik o‘g‘it"
        },
        "sum": 100000.0
      },
      {
        "name": {
          "lat": "Biogaz ishlab chiqarishdan hosil bo‘ladigan suyuq bioo‘g‘it"
        },
        "sum": 100000.0
      }
    ],
    "revenue": 700.0,
    "netProfit": 453.9,
    "smeta": {
      "salary": 60.0,
      "tax": 7.2,
      "materials": 80.0,
      "equipment": 332.8,
      "other": 20.0
    }
  },
  {
    "id": "L17",
    "n": 17,
    "cat": "eco",
    "title": {
      "lat": "Tabiiy xomashyolardan ekologik qadoqlash mahsulotlari va biologik parchalanadigan idishlar ishlab chiqarish",
      "ru": "Экологичная упаковка и биоразлагаемая посуда из натурального сырья"
    },
    "leader": "Omonkulova Gulmira Shavkat qizi",
    "presenter": null,
    "direction": "Sanoat",
    "funding": 300,
    "stageAmounts": [
      100,
      100,
      100
    ],
    "goal": {
      "lat": "Tabiiy xomashyolardan ekologik qadoqlash mahsulotlari va biologik parchalanadigan idishlar ishlab chiqarish orqali plastik chiqindilarni kamaytirish va atrof-muhitga zarar yetkazmaydigan mahsulotlar yaratish."
    },
    "results": [
      {
        "lat": "Biologik parchalanadigan qadoqlash va idishlar ishlab chiqariladi."
      },
      {
        "lat": "Plastik chiqindilar kamayib, ekologik toza mahsulotlar ulushi oshadi."
      },
      {
        "lat": "Mahalliy xomashyodan samarali foydalanilib, yangi ish o‘rinlari yaratiladi."
      }
    ],
    "image": "/media/loyihalar/p17.jpg"
  },
  {
    "id": "L18",
    "n": 18,
    "cat": "agro",
    "title": {
      "lat": "Meva va sabzavotlarni uzoq muddat saqlash uchun energiya tejamkor sovutish omborlarini tashkil etish",
      "ru": "Энергоэффективные холодильные склады для хранения фруктов и овощей"
    },
    "leader": "Xolmuratova Go‘zal Odil qizi",
    "presenter": null,
    "direction": "Agro - sanoat",
    "funding": 600,
    "stageAmounts": [
      250,
      250,
      100
    ],
    "goal": {
      "lat": "Meva va sabzavotlarni uzoq muddat sifatini saqlagan holda saqlash uchun energiya tejamkor, zamonaviy sovutish omborlarini tashkil etish va mahsulot yo‘qotilishini kamaytirish."
    },
    "results": [
      {
        "lat": "Meva va sabzavotlarni uzoq muddat saqlash imkoniyati yaratiladi"
      },
      {
        "lat": "Energiya sarfi va mahsulotlarning nobud bo‘lishi kamayadi."
      },
      {
        "lat": "Saqlash muddati uzayib, mahsulotlarni yil davomida sotish imkoniyati oshadi."
      }
    ],
    "image": "/media/loyihalar/p18.jpg",
    "contest": {
      "no": 17,
      "name": "Bo‘lajak olim",
      "date": "04.11.2026",
      "app": "9887"
    },
    "short": {
      "lat": "Ushbu loyiha meva va sabzavotlarni uzoq muddat sifatli saqlash uchun energiya tejamkor sovutish omborlarini tashkil etishga qaratilgan. Loyiha mahsulotlarning buzilib, isrof bo‘lishini kamaytirish, saqlash muddatini uzaytirish va fermerlarning daromadini oshirishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha meva va sabzavotlarni saqlash uchun energiya tejamkor sovutish omborlarini tashkil etish va saqlash xizmatlarini ko‘rsatishga qaratilgan. Loyiha mahsulotlarni uzoq muddat saqlash orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha meva va sabzavotlarni saqlashdagi yo‘qotishlar va mahsulot isrofi muammosini kamaytirishga yordam beradi. Fermerlar daromadini oshirish, mahsulotlarni yil davomida saqlash va sotish imkoniyatini kengaytirish hamda yangi ish o‘rinlari yaratishga xizmat qiladi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Agro-sanoat"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,,,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "sovutish ombori"
      },
      {
        "lat": "energiya tejamkorlik"
      },
      {
        "lat": "meva-sabzavot"
      },
      {
        "lat": "mahsulotlarni saqlash"
      },
      {
        "lat": "uzoq muddat saqlash"
      },
      {
        "lat": "mahsulot isrofi"
      },
      {
        "lat": "sovutish texnologiyasi"
      },
      {
        "lat": "qishloq xo‘jaligi"
      },
      {
        "lat": "fermer xo‘jaliklari"
      },
      {
        "lat": "oziq-ovqat mahsulotlari"
      },
      {
        "lat": "mahsulot sifati"
      },
      {
        "lat": "saqlash xizmatlari"
      },
      {
        "lat": "innovatsion texnologiya"
      },
      {
        "lat": "yangi ish o‘rinlari"
      },
      {
        "lat": "daromadni oshirish"
      }
    ],
    "equipment": [
      {
        "lat": "Energiya tejamkor sanoat sovutish kamerasi"
      },
      {
        "lat": "Sovutish agregati va kompressor tizimi"
      },
      {
        "lat": "Sovutish kameralarini avtomatik boshqarish va monitoring tizimi"
      },
      {
        "lat": "Energiya tejamkor ventilyatsiya va havo aylantirish tizimi"
      },
      {
        "lat": "Meva-sabzavotlarni saralash va kalibrlash uskunasi"
      },
      {
        "lat": "Elektron platformali tarozi"
      },
      {
        "lat": "Ombor ichida mahsulot tashish uchun gidravlik aravacha"
      },
      {
        "lat": "Zaxira elektr ta’minoti uchun generator"
      },
      {
        "lat": "Harorat va namlikni nazorat qilish sensorlari"
      },
      {
        "lat": "Ombor javonlari va yordamchi inventarlar"
      },
      {
        "lat": "Yong‘in xavfsizligi va himoya vositalari"
      },
      {
        "lat": "Sovutish uskunalarini o‘rnatish va ishga tushirish uchun yordamchi jihozlar"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Sovutilgan holda saqlanadigan olma"
        },
        "sum": 3000000.0
      },
      {
        "name": {
          "lat": "Sovutilgan holda saqlanadigan kartoshka"
        },
        "sum": 1000000.0
      },
      {
        "name": {
          "lat": "Sovutilgan holda saqlanadigan piyoz"
        },
        "sum": 1000000.0
      },
      {
        "name": {
          "lat": "Sovutilgan holda saqlanadigan sabzi va boshqa sabzavotlar"
        },
        "sum": 1000000.0
      }
    ],
    "revenue": 6000.0,
    "netProfit": 5214.0,
    "smeta": {
      "salary": 60.0,
      "tax": 7.2,
      "materials": 90.0,
      "equipment": 422.8,
      "other": 20.0
    }
  },
  {
    "id": "L19",
    "n": 19,
    "cat": "it",
    "title": {
      "lat": "Qishloq yoshlari uchun kasb-hunar va IT ko‘nikmalarini masofadan o‘rgatuvchi ta’lim platformasini yaratish",
      "ru": "Онлайн-платформа обучения профессиям и IT для сельской молодёжи"
    },
    "leader": "Umirova O‘g‘iloy Nematjon qizi",
    "presenter": null,
    "direction": "IT / Ta’lim",
    "funding": 100,
    "stageAmounts": [
      35,
      35,
      30
    ],
    "goal": {
      "lat": "Qishloq yoshlariga kasb-hunar va zamonaviy IT ko‘nikmalarini masofadan o‘rgatish, ularning bilim va malakasini oshirish hamda bandligini ta’minlash."
    },
    "results": [
      {
        "lat": "Yoshlar zamonaviy kasb-hunar va IT ko‘nikmalarini egallaydi."
      },
      {
        "lat": "Masofaviy ta’lim orqali sifatli bilim olish imkoniyati kengayadi."
      },
      {
        "lat": "Yoshlarning bandligi va daromad topish imkoniyatlari oshadi."
      }
    ],
    "image": "/media/loyihalar/p19.jpg",
    "contest": {
      "no": 18,
      "name": "Bo‘lajak olim",
      "date": "04.11.2026",
      "app": "9893"
    },
    "short": {
      "lat": "Ushbu loyiha qishloq yoshlariga kasb-hunar va IT ko‘nikmalarini masofadan o‘rgatishga mo‘ljallangan ta’lim platformasini yaratishga qaratilgan. Platforma orqali yoshlar zamonaviy kasblarni onlayn o‘rganib, yangi bilim va ko‘nikmalarga ega bo‘lishlari mumkin. Loyiha yoshlar bandligini oshirish va masofaviy ta’lim imkoniyatlarini kengaytirishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha qishloq yoshlari uchun kasb-hunar va IT ko‘nikmalarini masofadan o‘rgatuvchi ta’lim platformasini yaratish va pullik ta’lim xizmatlarini ko‘rsatishga qaratilgan. Loyiha ta’lim xizmatlari orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha qishloq yoshlarining kasb-hunar va IT bo‘yicha bilim olish imkoniyatlarini kengaytiradi. Yoshlar bandligini oshirish, masofadan ishlash imkoniyatlarini yaratish va hududdagi malakali kadrlar yetishmovchiligi muammosini kamaytirishga xizmat qiladi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "IT / Ta’lim"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan jihozlarni harid qilish uchun shartnomalar imzolash."
      },
      {
        "lat": "Dasturlash uchun mutaxassislar jab qilib platformaning ilk prototipini ishlab chiqish."
      },
      {
        "lat": "Marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Xizmat ko‘rsatish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish."
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "qishloq yoshlari"
      },
      {
        "lat": "kasb-hunar"
      },
      {
        "lat": "IT ko‘nikmalar"
      },
      {
        "lat": "masofaviy ta’lim"
      },
      {
        "lat": "onlayn ta’lim"
      },
      {
        "lat": "ta’lim platformasi"
      },
      {
        "lat": "raqamli ta’lim"
      },
      {
        "lat": "zamonaviy kasblar"
      },
      {
        "lat": "yoshlar bandligi"
      },
      {
        "lat": "malaka oshirish"
      },
      {
        "lat": "raqamli ko‘nikmalar"
      },
      {
        "lat": "IT ta’lim"
      },
      {
        "lat": "masofadan ishlash"
      },
      {
        "lat": "innovatsion ta’lim"
      },
      {
        "lat": "yangi ish o‘rinlari"
      }
    ],
    "equipment": [
      {
        "lat": "Dasturlash va platformani boshqarish uchun noutbuk"
      },
      {
        "lat": "Video darslar tayyorlash uchun kamera"
      },
      {
        "lat": "Video va audio kontent uchun mikrofon va ovoz yozish jihozlari"
      },
      {
        "lat": "Yoritish va videodarslar uchun studiya jihozlari"
      },
      {
        "lat": "Ta’lim platformasi uchun server va tarmoq uskunalari"
      },
      {
        "lat": "Elektron ta’lim uchun planshet"
      },
      {
        "lat": "Printer va skaner qurilmasi"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "IT bo‘yicha onlayn o‘quv kurslari"
        },
        "sum": 150000.0
      },
      {
        "name": {
          "lat": "Kasb-hunar bo‘yicha onlayn o‘quv kurslari"
        },
        "sum": 80000.0
      },
      {
        "name": {
          "lat": "Amaliy kasb-hunar bo‘yicha videodarslar va o‘quv dasturlari"
        },
        "sum": 40000.0
      },
      {
        "name": {
          "lat": "Sertifikatlash va yakuniy imtihon xizmatlari"
        },
        "sum": 30000.0
      },
      {
        "name": {
          "lat": "Tashkilotlar uchun maxsus onlayn ta’lim paketlari"
        },
        "sum": 50000.0
      }
    ],
    "revenue": 350.0,
    "netProfit": 270.3,
    "smeta": {
      "salary": 25.0,
      "tax": 3.0,
      "materials": 8.0,
      "equipment": 54.0,
      "other": 10.0
    }
  },
  {
    "id": "L20",
    "n": 20,
    "cat": "eco",
    "title": {
      "lat": "Eski avtomobil shinalarini qayta ishlab, sport maydonchalari uchun rezina qoplamalar ishlab chiqarish",
      "ru": "Резиновые покрытия для спортплощадок из старых автошин"
    },
    "leader": "O‘rolova Moxichehra Xidiyar qizi",
    "presenter": "Abduhakimova Hilola Shodmonqul qizi",
    "direction": "Sanoat / Qayta ishlash",
    "funding": 350,
    "stageAmounts": [
      150,
      100,
      100
    ],
    "goal": {
      "lat": "Eski avtomobil shinalarini qayta ishlab, sport maydonchalari uchun mustahkam, xavfsiz va ekologik rezina qoplamalar ishlab chiqarish orqali chiqindilarni kamaytirish."
    },
    "results": [
      {
        "lat": "Eski shinalar ayta ishlanib, rezina qoplamalar ishlab chiqariladi."
      },
      {
        "lat": "Sport maydonchalari uchun xavfsiz va mustahkam qoplamalar yaratiladi."
      },
      {
        "lat": "Atrof-muhit ifloslanishi kamayib, yangi ish o‘rinlari yaratiladi."
      }
    ],
    "image": "/media/loyihalar/p20.jpg",
    "contest": {
      "no": 19,
      "name": "Bo‘lajak olim",
      "date": "05.11.2026",
      "app": "9924"
    },
    "short": {
      "lat": "Ushbu loyiha eski avtomobil shinalarini qayta ishlab, sport maydonchalari uchun rezina qoplamalar ishlab chiqarishga qaratilgan. Loyiha chiqindilarni kamaytirish, qayta ishlashni rivojlantirish va xavfsiz hamda ekologik qoplamalar ishlab chiqarishga xizmat qiladi."
    },
    "content": {
      "lat": "Ushbu loyiha eski avtomobil shinalarini qayta ishlab, sport maydonchalari uchun rezina qoplamalar ishlab chiqarish va sotishga qaratilgan. Loyiha chiqindilarni qayta ishlash orqali daromad olishni ko‘zda tutadi."
    },
    "impact": {
      "lat": "Loyiha eski shinalarni qayta ishlash orqali chiqindilarni kamaytirish va atrof-muhitni muhofaza qilishga xizmat qiladi. Shuningdek, yangi ish o‘rinlari yaratish, sport infratuzilmasini rivojlantirish va hudud iqtisodiyotiga ijobiy ta’sir ko‘rsatadi."
    },
    "region": {
      "lat": "Sirdaryo viloyati, Boyovut tumani"
    },
    "activity": {
      "lat": "Sanoat / Qayta ishlash"
    },
    "model": [
      "B2B2C — Business to Business to Consumer",
      "B2B — Business to Business",
      "B2C — Business to Consumer"
    ],
    "steps": [
      {
        "lat": "Loyiha uchun zarur bo‘lgan uskuna va jihozlarni sotib olish."
      },
      {
        "lat": "Uskunalarni o‘rnatish, ishlab chiqarishni tashkil qilish."
      },
      {
        "lat": "Xom ashyo yig‘ish uni qayta ishlash va ishlab chiqarilgan maxsulotlarni maxalliy bozorlarga yetkazib berish, marketing ishlarini amalga oshirish."
      },
      {
        "lat": "Ishlab chiqarish maxsulotlarini to‘liq xajimda sotuvini tashkil qilish.,"
      }
    ],
    "payback": {
      "lat": "1 yil"
    },
    "keywords": [
      {
        "lat": "eski avtomobil shinalari"
      },
      {
        "lat": "rezina qoplama"
      },
      {
        "lat": "qayta ishlash"
      },
      {
        "lat": "chiqindilarni kamaytirish"
      },
      {
        "lat": "sport maydonchalari"
      },
      {
        "lat": "ekologik mahsulot"
      },
      {
        "lat": "rezina mahsulotlar"
      },
      {
        "lat": "chiqindi shinalar"
      },
      {
        "lat": "qayta ishlash texnologiyasi"
      },
      {
        "lat": "atrof-muhit muhofazasi"
      },
      {
        "lat": "sport infratuzilmasi"
      },
      {
        "lat": "yashil iqtisodiyot"
      },
      {
        "lat": "mahalliy ishlab chiqarish"
      },
      {
        "lat": "yangi ish o‘rinlari"
      },
      {
        "lat": "barqaror rivojlanish"
      }
    ],
    "equipment": [
      {
        "lat": "Avtomobil shinalarini maydalash uchun shredder qurilmasi"
      },
      {
        "lat": "Rezina granulalar ishlab chiqarish uchun maydalagich"
      },
      {
        "lat": "Rezina granulalarini elash va fraksiyalash qurilmasi"
      },
      {
        "lat": "Rezina qoplamalarni presslash va vulkanizatsiya qilish uskunasi"
      },
      {
        "lat": "Rezina qoplamalarni aralashtirish mikseri"
      },
      {
        "lat": "Rezina qoplamalarni kesish va shakllantirish uskunasi"
      },
      {
        "lat": "Elektron tarozi va o‘lchov jihozlari"
      },
      {
        "lat": "Ventilyatsiya va changni tozalash tizimi"
      },
      {
        "lat": "Ishlab chiqarish stollari, javonlar va yordamchi inventarlar"
      },
      {
        "lat": "Yong‘in xavfsizligi va mehnat muhofazasi jihozlari"
      }
    ],
    "products": [
      {
        "name": {
          "lat": "Sport maydonchalari uchun rezina plitkalar"
        },
        "sum": 400000.0
      },
      {
        "name": {
          "lat": "Rezina rulon qoplamalar"
        },
        "sum": 200000.0
      },
      {
        "name": {
          "lat": "Bolalar maydonchalari uchun yumshoq rezina qoplama"
        },
        "sum": 135000.0
      },
      {
        "name": {
          "lat": "Sport maydonchalari uchun rezina bordyur va yo‘lak elementlari"
        },
        "sum": 50000.0
      }
    ],
    "revenue": 785.0,
    "netProfit": 577.3,
    "smeta": {
      "salary": 45.0,
      "tax": 5.4,
      "materials": 65.0,
      "equipment": 224.6,
      "other": 10.0
    }
  }
];
