import { L } from '../i18n/LangContext';

/**
 * 1-yo'nalish «Yoshlar kuni»: «Mirzo Ulug‘bek vorislari — 2026» tanlovi, Sirdaryo viloyati.
 * Manbalar: «Sirdaryo vil. Mirzo Ulug‘bek vorislari 2026» (tumanlar bo'yicha ishtirokchilar) va
 * «Mirzo Ulug‘bek vorislari 2-bosqich g‘oliblari ro‘yxati» (Excel).
 * Ataylab KIRITILMAGAN: tug‘ilgan sana, pasport seriyasi, telefon raqami, futbolka o'lchami.
 * Ism, loyiha va ta'lim muassasasi nomlari jadvaldagidek (lotin), kirill rejimida avtomatik o'giriladi.
 */
export const VORISLAR = {
  name: 'Mirzo Ulug‘bek vorislari — 2026',
  title: L('«Mirzo Ulug‘bek vorislari — 2026» танлови', 'Конкурс «Mirzo Ulug‘bek vorislari — 2026»'),
  region: L('Сирдарё вилояти', 'Сырдарьинская область'),
};

/** 2-bosqich g'oliblari */
export const VORISLAR_WINNERS = [
  { n: 1, name: "Vahhobov Sardor Akbar o‘g‘li", district: "Boyovut tumani", age: "20-25", school: "TATU", project: "Braille display-keyboard" },
  { n: 2, name: "Hayitboyev Jamshidbek", district: "Boyovut tumani", age: "20-25", school: "Namangan muhandislik-texnologiya instituti", project: "Termoreaktiv polimer (bmc) chiqindilardan to‘ldiruvchi sifatida foydalanib qurilish materiallari ishlab chiqarish" },
  { n: 3, name: "Jalilov Shamshodbek Zokirjon o‘g‘li", district: "Boyovut tumani", age: "20-25", school: "Toshkent tibbiyot akademiyasi", project: "Hamyondagi shifokor" },
  { n: 4, name: "Shuhratov Anvarbek", district: "Mirzaobod tumani", age: "16-19", school: "Xalqaro qishloq xo‘jaligi universiteti", project: "Biorefine" },
  { n: 5, name: "G‘aniyev Temurbek Komiljon o‘g‘li", district: "Mirzaobod tumani", age: "20-25", school: "Guliston davlat pedadogogika instituti o‘qituvchisi", project: "Amaliyoffice" },
  { n: 6, name: "Erbo‘tayev Doniyor Shavkat o‘g‘li", district: "Mirzaobod tumani", age: "20-25", school: "Guliston davlat universiteti", project: "Zardob ishlab chiqarish" },
  { n: 7, name: "Toshboyev Oybek O‘tkir o‘g‘li", district: "Guliston tumani", age: "20-25", school: "Toshkent arxitektura qurilish universiteti", project: "Eshik harakatidan tok olish" },
  { n: 8, name: "Toshtemirov Akmaljon", district: "Guliston tumani", age: "16-19", school: "Guliston davlat universiteti", project: "Water tree" },
  { n: 9, name: "Irisqulova Kamola Normat qizi", district: "Oqoltin tumani", age: "20-25", school: "Toshkent davlat transport universiteti", project: "Early morning" },
  { n: 10, name: "Raimberdiyeva Nilufar Toshqul qizi", district: "Sardoba tumani", age: "16-19", school: "Samarqand agroinnovatsiyalar va tadqiqotlsr instituti", project: "Qo‘y tikan o‘simligidan yod olish" },
  { n: 11, name: "Isakov Ravshanbek", district: "Sardoba tumani", age: "20-25", school: "Webster Universiteti", project: "Ideal Quiz" },
  { n: 12, name: "Sariboyev Samandar Nasriddin o‘g‘li", district: "Sardoba tumani", age: "20-25", school: "Tadbirkor", project: "Suhbatchi" },
  { n: 13, name: "Po‘latova Ganjina Rashid qizi", district: "Sayxunobod tumani", age: "20-25", school: "Guliston davlat universiteti", project: "Innovatsion soyabon" },
  { n: 14, name: "Toshqulov Shohruzbek Temur o‘g‘li", district: "Sirdaryo tumani", age: "16-19", school: "Namangan muhandislik-texnologiya instituti", project: "Climate control" },
  { n: 15, name: "Xoliqov QurbonAli Qahramon o‘g‘li", district: "Xovos tumani", age: "16-19", school: "Guliston davlat universiteti", project: "Eco system" },
  { n: 16, name: "Botirova Durdigul Rustam qizi", district: "Xovos tumani", age: "20-25", school: "\"Toshkent irrigatsiya va qishloq xo‘jaligini mexanizatsiyalash muhandislari instituti\" Milliy tadqiqot universiteti", project: "Eco char" },
  { n: 17, name: "Baratova Sitora Tolib qizi", district: "Yangiyer shahri", age: "20-25", school: "Toshkent kimyo texnologiya instituti Yangiyer filiali", project: "Polimer ishlab chiqarish" },
  { n: 18, name: "Alijonov Jasurbek Rustambek", district: "Guliston shahri", age: "20-25", school: "Guliston davlat universiteti", project: "3D printer uchun PET lenta ishlab chiqarish" },
  { n: 19, name: "Yuldashev Muhammad Utkir o‘g‘li", district: "Guliston shahri", age: "20-25", school: "Samarqand agro innovatsiyalar va tatqiqotlar instituti", project: "Uzdehqon platformasi" },
  { n: 20, name: "Avazov Sunnatbek O‘ktam o‘g‘li", district: "Guliston shahri", age: "16-19", school: "Guliston davlat universiteti", project: "urug‘ni magnet maydon yordamida yetishtirish" },
];

/** Tumanlar bo'yicha ishtirokchilar (har tumandan 5 nafar) */
export const VORISLAR_PARTICIPANTS = [
  { n: 1, name: "Berdiyev Usmon Tolib o‘g‘li", district: "Sirdaryo tumani", school: "Toshkent kimyo texnologiya instituti Yangiyer filiali", project: "Metro tunelida metro harakatidan hosil bo‘luvchi shamoldan energiya olish" },
  { n: 2, name: "Ilasheva Guljaxon Tulqin qizi", district: "Sirdaryo tumani", school: "O‘zMU", project: "Bek and Lola’s First English Advanture" },
  { n: 3, name: "Esonboyev Dilyorbek Rustamovich", district: "Sirdaryo tumani", school: "Guliston tuman ixtisoslashtirilgan maktab internati", project: "Arduinium loyihasi" },
  { n: 4, name: "Xamdamxonova Marg‘iyonaxon Doniyorxon qizi", district: "Sirdaryo tumani", school: "Guliston davlat pedagogika instituti", project: "Quvnoq bolalar radiostudiosi" },
  { n: 5, name: "Toshqulov Shohruzbek Temur o‘g‘li", district: "Sirdaryo tumani", school: "Namangan davlat texnologiya universiteti", project: "Labaratoriya robot assistant loyihasi" },
  { n: 6, name: "Abduraxmonova Shaxrizoda Ikrom qizi", district: "Sayxunobod tumani", school: "O‘zbekiston Milliy Universititeti", project: "Bio pump loyihasi" },
  { n: 7, name: "Lapasov Qobiljon Olimjon o‘g‘li", district: "Sayxunobod tumani", school: "Toshkent shahridagi Turin politexnika universiteti", project: "Dron manipulyator loyihasi" },
  { n: 8, name: "Muzaffarov Zufar Zafarovich", district: "Sayxunobod tumani", school: "O‘zbekiston milliy universiteti", project: "Easy app ilovasi" },
  { n: 9, name: "To‘rayeva Marjona Yo‘lchi qizi", district: "Sayxunobod tumani", school: "Toshkent kimyo-texnologiya instituti Yangiyer filiali", project: "Style Weather loyihasi" },
  { n: 10, name: "Xayrullayeva Rayxona", district: "Sayxunobod tumani", school: "Guliston davlat pedagogika instituti", project: "X top mobil ilovasi" },
  { n: 11, name: "Jaloliddinov Bekzodxon Fazliddin o‘g‘li", district: "Mirzaobod tumani", school: "Guliston davlat pedagogika instituti", project: "Ilmo.uz o‘quv markazlarni boshqarish platformasi" },
  { n: 12, name: "Erbo‘tayev Doniyor Shavkat o‘g‘li", district: "Mirzaobod tumani", school: "Guliston davlat pedagogika instituti", project: "“Lab Center” loyihasi" },
  { n: 13, name: "Imomov Olimjon Shuhrat o‘g‘li", district: "Mirzaobod tumani", school: "Belarus-O‘zbekiston qo‘shma tarmoqlararo amaliy texnik kvalifikatsiyalar insituti", project: "Aqlli geroskopik aravacha loyihasi" },
  { n: 14, name: "Safarboyev Nodir Faxriddin o‘g‘li", district: "Mirzaobod tumani", school: "Namangan davlat texnika universiteti", project: "Termoreaktiv polimer chqindilardan toldiruvchi sifatida foydalanb gazablok ishlab chiqarish" },
  { n: 15, name: "Xoshimjonova Sevinch Shavkatjon qizi", district: "Mirzaobod tumani", school: "Farmatsevtika ta’lim va tadqiqot instituti", project: "Trio Herbal soch o‘stiruvchi vosita" },
  { n: 16, name: "Shohjahon Abduhamidov", district: "Guliston shahri", school: "Guliston Prezident maktabi", project: "Marsilino" },
  { n: 17, name: "Ko‘chiboyev Samandar Ismatilla o‘g‘li", district: "Guliston shahri", school: "Guliston davlat unversiteti", project: "Zip stitch" },
  { n: 18, name: "Mavlonbek Jamolov Hoshimjon o‘g‘li", district: "Guliston shahri", school: "Guliston Prezident maktabi", project: "MyCounselor" },
  { n: 19, name: "Berdiqulov Samandar Anvar o‘g‘li", district: "Guliston shahri", school: "Guliston davlat universiteti", project: "UzGo Travel" },
  { n: 20, name: "Egamberdiyeva Ra’no Suyun qizi", district: "Guliston shahri", school: "Guliston davlat universiteti", project: "InnoLab Edu. Virtual laboratoriya" },
  { n: 21, name: "Komiljonova Nigora Bahodir qizi", district: "Oqoltin tumani", school: "Guliston davlat pedagogika instituti", project: "SOF milliy futbolka" },
  { n: 22, name: "Mirqurbonova Dilnavo Ismoiljon qizi", district: "Oqoltin tumani", school: "O‘zbekiston Milliy universiteti", project: "Eko-T" },
  { n: 23, name: "Nozimjon Mo‘ydinov Botirali o‘g‘li", district: "Oqoltin tumani", school: "Guliston davlat pedagogika instituti", project: "Chqindini pulga aylantrish" },
  { n: 24, name: "Husanov Jasurbek Adxam o‘g‘li", district: "Oqoltin tumani", school: "Oqoltin tuman 7- maktab", project: "\"Aqualoop Dashboard\" (Suv isrofi monitori)" },
  { n: 25, name: "Komilova Nozimaxon", district: "Oqoltin tumani", school: "Samarqand agroinnovatsiyalar va tadqiqotlar instituti", project: "Funksional biologik qo‘shimchalar olish texnologiyasini ishlab chiqish" },
  { n: 26, name: "Xudoyqulova Sevinch Sherali qizi", district: "Sardoba tumani", school: "Guliston davlat universiteti", project: "“SpeedBump” loyihasi" },
  { n: 27, name: "Rayimberdiyeva Nilufar Toshqul qizi", district: "Sardoba tumani", school: "Samarqand agroinnovatsiyalar va tadqiqotlar instituti.", project: "Innovatsion bio o‘g‘it ishlab chiqarish loyihasi" },
  { n: 28, name: "Bo‘riyev O‘g‘abek Nasriddin o‘g‘li", district: "Sardoba tumani", school: "Guliston davlat universiteti", project: "“SafeAi” mobil ilovasi" },
  { n: 29, name: "Fayziyev O‘ktam Qahhor o‘g‘li", district: "Sardoba tumani", school: "Toshkent davlat tibbiyot universiteti", project: "“Antistress chamadon” loyihasi" },
  { n: 30, name: "Jaynaqova Mohirabonu Yo‘lchi qizi", district: "Sardoba tumani", school: "Toshkent davlat tibbiyot universiteti", project: "Gipertoniya kasalligiga qarshi innovatsion davolash usuli loyihasi" },
  { n: 31, name: "G‘oziyeva Musallam Lutfullo qizi", district: "Xovos tumani", school: "TTYSI", project: "Textile Bridge platformasi" },
  { n: 32, name: "Alibekova Hafiza Suvon qizi", district: "Xovos tumani", school: "Kelajak markazi", project: "Fitrat (Iste’dod) camp" },
  { n: 33, name: "Abduraimova Dilrabo Hamroqul qizi", district: "Xovos tumani", school: "UzaSMI", project: "TeachPro platformasi" },
  { n: 34, name: "Sodiqov Shoxrux Ravshanqul o‘g‘li", district: "Xovos tumani", school: "Toshkent davlat iqtisodiyot universiteti", project: "Examarena.uz platformasi" },
  { n: 35, name: "Xolmatova Hilola", district: "Xovos tumani", school: "YIA", project: "Aqljon loyihasi" },
  { n: 36, name: "Abduvaliyeva Hilola Rahim qizi", district: "Yangiyer shahri", school: "Toshkent kimyo-texnologiya instituti Yangiyer filiali", project: "Retwins loyihasi" },
  { n: 37, name: "Qarshiboyeva Diyora Xusanboy qizi", district: "Yangiyer shahri", school: "Toshkent kimyo texnologiya instituti Yangiyer filiali", project: "\"Kelajak Kimyo\" laboratoriyasi" },
  { n: 38, name: "Hazratqulova Ro‘zigul Qurbonali qizi", district: "Yangiyer shahri", school: "Toshkent kimyo texnalogiya instituti Yangiyer filiali", project: "Aqqli qishloq loyihasi" },
  { n: 39, name: "Karimova Dilzoda Orif qizi", district: "Yangiyer shahri", school: "Toshkent davlat agrar universiteti", project: "Agroconnect.uz ai loyihasi" },
  { n: 40, name: "Sherzodov Nazarbek Sherzod o‘g‘li", district: "Yangiyer shahri", school: "Toshkent kimyo texnologiya instituti Yangiyer filiali", project: "Edu CRM platformasi" },
  { n: 41, name: "Yo‘ldoshev Abror Alisher o‘g‘li", district: "Boyovut tumani", school: "12-maktab o‘qituvchi", project: "“Green House” loyihasi" },
  { n: 42, name: "Xidoyatov Abror Dusbek o‘g‘li", district: "Boyovut tumani", school: "O‘R HX va MU QQI", project: "“Ko‘rinmas Qalqon” loyihasi" },
  { n: 43, name: "Rustamova Dildora Jamshid qizi", district: "Boyovut tumani", school: "Toshkent davlat agrar universiteti", project: "Universal harakatlanuvchi mini issiqxona" },
  { n: 44, name: "Toshpo‘latov Bekzod Mahkam o‘g‘li", district: "Boyovut tumani", school: "Toshkent davlat tibbiyot universiteti", project: "Immun APP loyihasi" },
  { n: 45, name: "Ustemirova Gulruh Bulsin qizi", district: "Boyovut tumani", school: "Farmatsevtika ta’lim va tadqiqot instituti", project: "Loil Soft baby wipes loyihasi" },
  { n: 46, name: "Abdujalilov Asrorbek Abror o‘g‘li", district: "Guliston tumani", school: "Guliston shahridagi Prezident maktabi", project: "Econovda platformasi" },
  { n: 47, name: "Arslonova Muslimaxon", district: "Guliston tumani", school: "Guliston davlat universiteti", project: "Tibbiy tomir topish uskunasi Vein" },
  { n: 48, name: "Esonova Mehriniso Umidjon qizi", district: "Guliston tumani", school: "O‘zbekiston xalqaro islomshunoslik akademiyasi", project: "Precheck Legal platformasi" },
  { n: 49, name: "Minavvarxonova Maxsumaxon Zafarxon qizi", district: "Guliston tumani", school: "Guliston davlat universtiteti", project: "Mental arifmetika platformasi" },
  { n: 50, name: "Toshtemirov Akmaljon To‘lqinjon o‘g‘li", district: "Guliston tumani", school: "Guliston davlat universiteti", project: "Minigidra loyihasi" },
  { n: 51, name: "Po‘latova Sevara Shuhrat qizi", district: "Shirin shahri", school: "SamATI", project: "Strawberry drying technology" },
  { n: 52, name: "Shokirova Sitora", district: "Shirin shahri", school: "Guliston davlat universiteti", project: "Yashinmethod platformasi" },
  { n: 53, name: "Berdiyeva Ezoza Narzulla qizi", district: "Shirin shahri", school: "Guliston davlat pedagogika instituti", project: "\"Natural food\" platformasi" },
  { n: 54, name: "Boyxo‘rozov Azizbek Xazratqul o‘g‘li", district: "Shirin shahri", school: "Guliston Prezident maktabi", project: "NextAlumni.uz platformasi" },
  { n: 55, name: "Davronboyev Sardor Halimjon o‘g‘li", district: "Shirin shahri", school: "Turin politexnika universisteti", project: "\"Semurg‘\" dron konsepsiyasi" },
];

/** Tumanlar ro'yxati (ishtirokchilar jadvalidagi tartibda) */
export const VORISLAR_DISTRICTS = [...new Set(VORISLAR_PARTICIPANTS.map((p) => p.district))];
