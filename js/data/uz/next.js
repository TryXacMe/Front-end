/* "Keyingi qadam" sahifasi */
window.NEXT = {
  title: "Keyingi qadam",
  summary: "Kurs tugadi. Endi bilimni ishga aylantirish kerak: portfolio, rezyume, ariza va muntazam o'rganish.",
  sections: [
    {
      title: "Kuzatish uchun manbalar",
      body: `Front-end tez o'zgaradi, lekin hamma yangilikni quvish shart emas. Haftasiga bir marta 30 daqiqa ajratib, 2–3 ta manbani ko'rib chiqish yetarli.

- **Hujjat**: MDN va react.dev. Savol chiqsa, birinchi shu yerdan qidir
- **Yangilik**: web.dev bloqi, JavaScript Weekly va Frontend Focus haftalik xatlari
- **Mashq**: Frontend Mentor (tayyor dizaynni kodga aylantirish), Codewars, LeetCode
- **Jamoa**: GitHub dagi ochiq loyihalar, Stack Overflow, shahringdagi IT uchrashuvlar`,
      why: "Yangi kutubxona haqida o'qiganda uch savol ber: qaysi muammoni yechadi, menda shu muammo bormi, bir yildan keyin ham yashaydimi? Javob yo'q bo'lsa, shunchaki nomini eslab qol.",
      links: [["MDN Web Docs", "https://developer.mozilla.org/"], ["React blogi", "https://react.dev/blog"], ["web.dev", "https://web.dev/"], ["JavaScript Weekly", "https://javascriptweekly.com/"], ["Frontend Mentor", "https://www.frontendmentor.io/"]]
    },
    {
      title: "Ish topish yo'llari: O'zbekiston va MDH",
      body: `Bitta yo'lga tayanma, bir vaqtda bir nechtasini ishlat.

- **hh.uz** (Qozog'iston, Rossiya va boshqa davlatlarda hh.kz, hh.ru): "frontend", "верстальщик", "junior", "стажёр" so'zlari bilan qidir va obuna och
- **Talent Park**: IT Park Uzbekistan ning nomzodlar bazasi. Rezyume qoldirasan, mos vakansiya chiqsa, kompaniyalarga yuborilishi mumkin. Bu ishga kirishni kafolatlamaydi
- **LinkedIn**: xalqaro va masofaviy ishlar uchun
- **Telegram kanallar**: IT vakansiyalar tez chiqadi, lekin kompaniyani alohida tekshir
- **Tanishlar**: kursdoshlar, uchrashuvlar, sobiq hamkasblar. Birinchi ish ko'pincha tavsiya orqali topiladi
- **Kichik buyurtmalar**: tanish do'kon yoki o'quv markaziga sayt. Haqiqiy mijoz bilan ishlash rezyumega yoziladi`,
      why: "Stajirovka (amaliyot) ham to'laqonli boshlanish. E'lon talablarining 60–70 foizi mos kelsa, ariza yubor. Har arizada nima uchun aynan shu kompaniya ekanini 2–3 gapda yoz: bir xil matnni 100 joyga yuborishdan foydaliroq.",
      code: `Assalomu alaykum!

Junior front-end dasturchi vakansiyasi bo'yicha yozyapman.
React va Redux Toolkit bilan kitob do'koni ilovasini yozganman:
filtr, savat, kirish tizimi va testlari bor.

Ishlab turgan sayt: [havola]
Kod: [GitHub havolasi]

Saytingizdagi mahsulot sahifasi telefonda tez ochilishi yoqdi,
shunday jamoada tajriba orttirmoqchiman.
Suhbat uchun ish kunlari 15:00 dan keyin bo'shman.`,
      lang: 'text',
      mistake: { lang: 'text', bad: "Ishga kirish uchun oldindan pul, pasport nusxasi yoki karta raqamini yuborish", good: "Kompaniya nomini, saytini va sharhlarini tekshirish, shartnomani o'qish", why: "Halol ish beruvchi \"o'qitish\" yoki \"rasmiylashtirish\" uchun oldindan pul so'ramaydi. Ulkan hajmli bepul test topshirig'i ham shubhali: odatda sinov ishi bir necha soatdan oshmaydi." },
      links: [["hh.uz", "https://hh.uz/"], ["IT Park Uzbekistan", "https://www.it-park.uz/"], ["LinkedIn Jobs", "https://www.linkedin.com/jobs/"]]
    },
    {
      title: "Rezyume tuzish",
      body: `Rezyumeni birinchi marta ko'rib chiqishga juda oz vaqt ajratiladi. Shuning uchun bir bet, eng muhimi tepada.

Tajribang bo'lmasa, uning o'rniga **loyihalar** turadi: nima, qaysi texnologiya, qanday natija. "Mas'uliyatli, jamoada ishlay olaman" degan umumiy gaplar o'rniga dalil yoz.`,
      why: "Fayl nomi ham ko'rinadi: rezyume-ism-frontend.pdf. PDF yubor: Word fayl har kompyuterda boshqacha ochiladi. Ingliz tilidagi nusxasini ham tayyorlab qo'y.",
      code: `ISM FAMILIYA
Junior Front-end dasturchi
[shahar]  |  [email]  |  [telefon]
GitHub: [havola]  |  LinkedIn: [havola]  |  Portfolio: [havola]

QISQACHA
HTML, CSS, JavaScript va React bilan moslashuvchan ilovalar yozaman.
Besh oyda 4 ta loyihani internetga joyladim, eng kattasi testlangan.

KO'NIKMALAR
Asosiy:     HTML5, CSS3 (Flex, Grid), Sass, JavaScript (ES6+), React
Qo'shimcha: Redux Toolkit, React Router, TypeScript asoslari, Jest
Vositalar:  Git, GitHub Actions, Vite, Figma, Postman

LOYIHALAR
Kitobxon: kitob do'koni                         [sayt] [kod]
React, Redux Toolkit, React Router, TypeScript
- Filtr, qidiruv va sahifalash manzilda saqlanadi, havolani ulashsa bo'ladi
- Ikki til, och va to'q tema; klaviatura bilan to'liq boshqariladi
- Narx va savat hisobi uchun 14 ta test, GitHub Actions da ishlaydi

Ob-havo                                         [sayt] [kod]
JavaScript, Open-Meteo API
- Qidiruvda debounce: 5 ta o'rniga 1 ta so'rov ketadi

TA'LIM
[O'quv yurti, yo'nalish, yillar]
Front-end kursi, 60 dars, 2026

TILLAR
O'zbek (ona tili), rus ([daraja]), ingliz ([daraja])`,
      lang: 'text',
      checks: ["Bir betga sig'adi va PDF formatda", "Lavozim nomi e'londagiga mos", "Har loyihada ishlab turgan havola va kod bor", "Har bandda nima qilganing va natijasi yozilgan", "Ko'nikmalar ro'yxatida faqat savolga javob bera oladiganlaring", "Imlo xatosi yo'q: boshqa odamga o'qitib ko'rding", "Havolalar bosiladi va ochiladi", "Rasm, yosh, oilaviy ahvol kabi keraksiz ma'lumot yo'q"]
    },
    {
      title: "LinkedIn profilni rivojlantirish",
      body: `LinkedIn — professional tarmoq. Ish beruvchilar nomzodni kalit so'z bilan qidiradi, shuning uchun profil topiladigan bo'lsin.

- **Surat**: yuz aniq, fon sokin
- **Headline** (ism tagidagi qator): "Front-end Developer | React, JavaScript, TypeScript"
- **About**: 3–5 gap. Nima yozasan, qaysi loyihang bor, qanday ish qidiryapsan
- **Featured**: eng yaxshi 2–3 loyihang havola va rasm bilan
- **Skills**: rezyumedagi bilan bir xil
- **Faollik**: haftada bitta post: nima o'rganding, qaysi xatoni qanday tuzatding`,
      why: "Tanimagan odamga so'rov yuborsang, bir gaplik izoh qo'sh: \"Siz ishlaydigan jamoaning ochiq loyihasini o'rganyapman, tarmog'ingizda bo'lsam xursand bo'lardim\". Birinchi xabardayoq ish so'rama.",
      code: `Bu hafta o'rgangan narsam: React da ro'yxat key i.

Muammo: ro'yxat boshiga element qo'shsam, yozilgan matnlar
boshqa qatorga o'tib ketardi.

Sabab: key sifatida indeks ishlatgan ekanman. Tartib o'zgarganda
React elementlarni adashtiradi.

Yechim: key={item.id}. Kod va jonli misol: [havola]`,
      lang: 'text',
      checks: ["Headline da lavozim va asosiy texnologiyalar bor", "About bo'limi to'ldirilgan", "Profil manzili qisqartirilgan: linkedin.com/in/ism-familiya", "GitHub va portfolio havolasi bor", "Ingliz tilidagi varianti tayyor", "\"Open to work\" sozlamasi ko'rib chiqilgan"]
    },
    {
      title: "Maktab va platformalar",
      body: `**RS School** — Rolling Scopes jamoasining 2013-yildan beri ishlayotgan bepul onlayn maktabi. JavaScript/Front-end, React va boshqa yo'nalishlar bor. Dars ingliz va rus tillarida, vazifalarni mentorlar va o'quvchilar tekshiradi. Joylar soni va qabul vaqti cheklangan bo'ladi.

**School 21** — bepul, o'qituvchisiz, o'quvchilar bir-biridan o'rganadigan maktab. Fransiyadagi 42 maktabi g'oyasidan ilhomlangan. O'zbekistonda Toshkent va Samarqandda kampusi bor, 18 yoshdan qabul qilinadi. Avval 26 kunlik saralash intensivi — "basseyn". Dastur C tilidagi asosiy dasturlashdan boshlanadi, front-end keyingi yo'nalishlardan biri.

**42** — xuddi shu usuldagi xalqaro maktablar tarmog'i, bir necha mamlakatda kampuslari bor.

**Educative** — pullik, matnli va brauzerning o'zida kod yoziladigan platforma. Bir nechta bepul kursi ham bor. Intervyu va tizim dizayniga tayyorlanishda foydali, noldan boshlash uchun bepul manbalar yetarli.`,
      why: "Qabul vaqti, shart va narxlar o'zgarib turadi: ariza topshirishdan oldin rasmiy saytidan tekshir. Bu ma'lumot 2026-yil dekabrda ko'rib chiqilgan.",
      links: [["RS School", "https://rs.school/"], ["School 21 O'zbekiston", "https://21-school.uz/"], ["42 tarmog'i", "https://42.fr/en/homepage/"], ["Educative", "https://www.educative.io/"]]
    },
    {
      title: "Keyin nimalarni o'rganish kerak",
      body: `Hammasini birdan boshlama. Tartib shunday bo'lsa, har biri oldingisiga tayanadi.

- **1. TypeScript** (3–4 hafta): mavjud loyihangni .tsx ga o'tkaz. E'lonlarning ko'pida so'raladi
- **2. Next.js** (1–2 oy): server component, SSR, metadata. Blog yoki do'kon yoz
- **3. Backend asoslari** (2–3 oy): Node.js, Express yoki NestJS, PostgreSQL. Front-end uchun API qanday tug'ilishini ko'rasan
- **4. WebSocket**: doimiy ochiq aloqa, chat va jonli narxlar uchun. Oddiy so'rovdan farqi: server ham o'zi xabar yubora oladi
- **5. GraphQL**: bitta manzil, kerakli maydonlarni o'zing so'raysan. Katta jamoalarda uchraydi
- **6. React Native**: React bilimi bilan telefon ilovasi`,
      why: "Birinchi ikkitasi deyarli hammaga kerak. Qolganini maqsadga qarab tanla: ilova yozmoqchi bo'lsang React Native, to'liq mahsulot qilmoqchi bo'lsang backend. Loyihasiz o'rganilgan texnologiya bir oyda unutiladi.",
      code: `REST: ikki so'rov, ortiqcha maydonlar bilan
GET /kitob/7            → { id, nomi, narx, tavsif, sana, ... }
GET /muallif/3          → { id, ism, tarjimai_hol, ... }

GraphQL: bitta so'rov, faqat kerakligi
query {
  kitob(id: 7) {
    nomi
    muallif { ism }
  }
}

WebSocket: server o'zi xabar yuboradi
const ws = new WebSocket("wss://chat.example.com");
ws.addEventListener("message", (e) => chiz(JSON.parse(e.data)));`,
      lang: 'text',
      links: [["TypeScript", "https://www.typescriptlang.org/docs/"], ["Next.js Learn", "https://nextjs.org/learn"], ["Node.js Learn", "https://nodejs.org/en/learn"], ["React Native", "https://reactnative.dev/"], ["GraphQL", "https://graphql.org/learn/"], ["MDN: WebSocket", "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"]]
    },
    {
      title: "Birinchi 90 kun rejasi",
      body: `Reja oddiy va o'lchanadigan bo'lsin. Har hafta oxirida bajarilganini belgilab chiq.`,
      checks: ["1–4-hafta: yakuniy loyiha TypeScript da tugadi va internetda", "4-hafta: rezyume va LinkedIn tayyor, ikki kishi ko'rib berdi", "5-hafta: 20 ta mos vakansiya ro'yxati tuzildi", "5–12-hafta: haftada 5 tadan sifatli ariza", "Har hafta: 3 ta algoritm masalasi va 1 ta intervyu savoliga yozma javob", "8-hafta: bitta sinov intervyusi (do'st yoki mentor bilan)", "Har rad javobdan keyin: nimani bilmaganing yozib olindi va o'rganildi", "12-hafta: natija ko'rib chiqildi, reja yangilandi"]
    }
  ]
};
