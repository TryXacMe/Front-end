/* 3-OY darslari. Matn ichida: [[kod]] kod ko'rinishi, **matn** qalin. */
window.COURSE.push(
{
  id: "3-1",
  month: 3,
  day: 1,
  duration: "80 daqiqa",
  title: "JavaScript ga kirish",
  summary: "HTML va CSS bilimingni mustahkamlaysan va birinchi JavaScript kodingni ishga tushirasan.",
  goals: [
    "HTML yozishning yaxshi odatlarini aytasan",
    "Ko'p beriladigan HTML/CSS intervyu savollariga javob berasan",
    "JavaScript qayerda ishlashini bilasan",
    "Script ulab, console.log bilan ishlaysan"
  ],
  sections: [
    {
      title: "HTML best practices",
      body: `Yaxshi HTML uch narsaga tayanadi: ma'noli teglar, to'g'ri tuzilish va hamma foydalana olishi (**accessibility** — sayt ko'zi ojiz yoki sichqonchasiz odam uchun ham ishlashi).

- Bitta h1, sarlavhalar bosqichma-bosqich
- Rasmda alt, maydonda label
- Tugma uchun button, o'tish uchun a
- [[lang]] atributi va validator tekshiruvi`,
      analogy: "Uy qurishda poydevor: ko'rinmaydi, lekin qiyshiq bo'lsa, ustiga qurilgan hammasi qiyshayadi.",
      why: "Endi HTML ga JavaScript qo'shamiz. Tuzilish toza bo'lsa, elementni topish va boshqarish oson.",
      code: `<article>
  <h2>Choynak</h2>
  <img src="tog.jpg" alt="Ko'k choynak" width="160" height="107">
  <p>85 000 so'm</p>
  <button type="button">Savatga qo'shish</button>
  <a href="/choynak">Batafsil</a>
</article>`,
      lang: "html",
      demo: true,
      mistake: {
        lang: "html",
        bad: `<div onclick="savat()">Savatga</div>
<a href="#" onclick="och()">Oynani ochish</a>`,
        good: `<button type="button">Savatga</button>
<button type="button">Oynani ochish</button>`,
        why: "Oddiy qoida: boshqa manzilga olib borsa [[a]], shu sahifada ish bajarsa [[button]]. div klaviaturada umuman ishlamaydi."
      }
    },
    {
      title: "HTML/CSS intervyu savollari",
      body: `Ishga kirishda odatda shu mavzular so'raladi. Javobni yodlama, o'z so'zing bilan va misol bilan ayt.

- Semantik teg nima va nega kerak?
- block, inline, inline-block farqi?
- Box model va [[box-sizing]]?
- Specificity qanday hisoblanadi?
- Flex va grid ni qachon tanlaysan?
- [[display: none]] va [[visibility: hidden]] farqi?
- em va rem farqi?`,
      analogy: "Haydovchilik imtihoni: qoidani aytib berish yetmaydi, nega shunday ekanini ham tushuntirasan.",
      why: `Yaxshi javob uch bo'lakdan: ta'rif, misol, qachon ishlatganing. "Loyihamda modal parda uchun shuni ishlatganman" degan gap yodlangan ta'rifdan kuchliroq.`,
      code: `Savol: position: absolute nimaga nisbatan turadi?

Yaxshi javob:
"Position i static bo'lmagan eng yaqin otaga nisbatan.
 Masalan, kartaga relative, yorliqqa absolute berib,
 uni burchakka qo'yganman. Bunday ota bo'lmasa,
 sahifaga nisbatan turadi."`,
      lang: "text",
      result: `Ta'rif  → bir gap
Misol   → o'z loyihangdan
Chekka  → "agar bo'lmasa..." holati ham aytildi`,
      mistake: {
        lang: "text",
        bad: `Bilmagan savolga: "Bilaman, lekin esimda yo'q"`,
        good: `Bilmagan savolga: "Bu bilan ishlamaganman. Taxminim shunday...,
MDN dan tekshirib olaman"`,
        why: "Intervyuda halollik va o'ylash usuli baholanadi. To'qib chiqarilgan javob darhol bilinadi."
      }
    },
    {
      title: "Dasturlash va JavaScript tarixi",
      body: `Dasturlash — kompyuterga aniq qadamlar ketma-ketligini yozib berish. Bu ketma-ketlik **algoritm** deyiladi.

JavaScript ni 1995-yilda Netscape kompaniyasida Brendan Eich o'n kunda yaratgan. Uning rasmiy standarti — **ECMAScript** (ES). 2015-yilgi ES6 tilni zamonaviylashtirdi, hozir har yili yangi versiya chiqadi. Java bilan nomidan boshqa umumiyligi deyarli yo'q.`,
      analogy: `Retsept — algoritm: "suvni qaynat, tuz sol, 10 daqiqa kut". Tartibi o'zgarsa, natija ham boshqa.`,
      why: "Bugun JavaScript brauzerdan tashqari serverda (Node.js), telefon ilovasida (React Native) va kompyuter dasturlarida ham ishlaydi. VS Code ning o'zi ham shu til oilasida yozilgan.",
      code: `1995  JavaScript yaratildi
1997  ECMAScript standarti
2009  Node.js: JavaScript serverda
2015  ES6: let, const, arrow function, class
2016+ har yili kichik yangilanish`,
      lang: "text",
      result: `Eski darsda "var" va "function" ko'p bo'lsa,
u ES6 dan oldingi davr kodi bo'lishi mumkin.`,
      illustration: "js-place",
      mistake: {
        lang: "text",
        bad: `"Java bilsam, JavaScript ni ham bilaman"`,
        good: `"Bular ikki boshqa til, faqat nomi o'xshash"`,
        why: "Nomi o'sha paytdagi Java shuhrati uchun tanlangan. Ish e'lonlarida ham ular boshqa-boshqa kasblar."
      }
    },
    {
      title: "Script ulash va console.log()",
      body: `JavaScript sahifaga [[<script src="js/main.js" defer>]] bilan ulanadi. [[defer]] — "HTML to'liq o'qilgach ishga tushir" degani.

**Console** — DevTools dagi xabarlar oynasi. [[console.log()]] istalgan qiymatni u yerga chiqaradi. Vergul bilan bir nechtasini berish mumkin.`,
      analogy: "Avtomobil asboblar paneli: dvigatel ichini ko'rmaysan, lekin ko'rsatkichlardan nima bo'layotganini bilasan.",
      why: "Har kuni ishlatasan: qiymat kutilgandekmi, kod shu joyga yetib keldimi, tekshirasan. Tayyor saytda keraksiz loglarni olib tashla.",
      code: `console.log("Salom, dunyo!");
console.log(2 + 3);
console.log("Yosh:", 20, "Talaba:", true);

console.warn("Bu ogohlantirish");     // sariq
console.error("Bu xato xabari");      // qizil`,
      lang: "js",
      result: `Salom, dunyo!
5
Yosh: 20 Talaba: true
Bu ogohlantirish
Bu xato xabari`,
      mistake: {
        lang: "html",
        bad: `<head>
  <script src="main.js"></script>
</head>`,
        good: `<head>
  <title>Mening sahifam</title>
  <script src="main.js" defer></script>
</head>`,
        why: "defer bo'lmasa, skript tugmalar yaratilishidan oldin ishlaydi va ularni topa olmaydi. Ikkinchi yo'l — script ni [[</body>]] dan oldin qo'yish."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Konsolga uch qator chiqar: isming, shahring va 365 * 24 ning natijasi.",
      solution: `console.log("Aziza");
console.log("Samarqand");
console.log("Bir yilda soat:", 365 * 24);`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "[[index.html]] va [[js/main.js]] ni to'g'ri ulangan holda yoz. Skript head da bo'lsin, lekin HTML dan keyin ishlasin.",
      solution: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>JS kirish</title>
  <script src="js/main.js" defer></script>
</head>
<body>
  <h1>Konsolni och: F12</h1>
</body>
</html>`
    },
    {
      level: "Qiyin",
      lang: "text",
      task: `Choy damlash algoritmini 6–8 qadamda yoz. Kamida bitta shart ("agar ... bo'lsa") va bitta takrorlash ("... guncha") bo'lsin.`,
      solution: `1. Choynakka suv sol
2. Gazni yoq
3. Suv qaynaguncha kut          (takrorlash)
4. Agar choy ko'k bo'lsa, suvni 80 darajagacha sovit   (shart)
5. Damlagichga choy sol
6. Suvni quy
7. 5 daqiqa kut
8. Piyolaga quy`,
      note: "Dasturlashdagi hamma kod shu uchtadan yig'iladi: ketma-ketlik, shart, takrorlash."
    }
  ],
  homework: {
    task: "Yangi [[js-asoslari]] repo och. Unda oy davomida har dars uchun alohida papka bo'ladi. Birinchi papkada salomlashuv skriptini yoz.",
    checklist: [
      "Skript alohida .js faylda va defer bilan ulangan",
      "Konsolda xato yo'q",
      "10 ta intervyu savoliga o'z so'zing bilan yozma javob berding",
      "Repo GitHubda, README bor"
    ]
  },
  quiz: [
    {
      q: "defer nima qiladi?",
      options: [
        ["Skriptni HTML o'qilib bo'lgach ishga tushiradi", "Elementlar tayyor bo'ladi."],
        ["Skriptni o'chiradi", "Skript ishlaydi, faqat keyinroq."],
        ["Skriptni ikki marta ishlatadi", "Bir marta ishlaydi."]
      ],
      answer: 0
    },
    {
      q: "JavaScript va Java munosabati?",
      options: [
        ["Ikki alohida til", "Faqat nomi o'xshash."],
        ["JavaScript Java ning yengil versiyasi", "Bu keng tarqalgan xato fikr."],
        ["Java brauzer uchun, JavaScript server uchun", "Teskarisiga yaqinroq."]
      ],
      answer: 0
    },
    {
      q: "ECMAScript nima?",
      options: [
        ["JavaScript ning rasmiy standarti", "Til qoidalari shu yerda yoziladi."],
        ["Brauzer nomi", "Brauzer shu standartni bajaradi."],
        ["CSS kutubxonasi", "CSS ga aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "Shu sahifada oyna ochadigan element uchun teg?",
      options: [
        ["[[<button>]]", "U shu sahifada ish bajaradi."],
        [`[[<a href="#">]]`, "Havola boshqa manzil uchun."],
        ["[[<div>]]", "Klaviatura bilan bosib bo'lmaydi."]
      ],
      answer: 0
    },
    {
      q: "console.log natijasi qayerda ko'rinadi?",
      options: [
        ["DevTools dagi Console da", "F12 bilan ochasan."],
        ["Sahifaning tepasida", "Foydalanuvchi uni ko'rmaydi."],
        ["HTML faylda", "Fayl o'zgarmaydi."]
      ],
      answer: 0
    }
  ],
  recap: "Skriptni defer bilan ula, qiymatlarni console.log bilan tekshir. Algoritm — aniq qadamlar ketma-ketligi.",
  links: [
    ["MDN: JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
    ["javascript.info", "https://javascript.info/"],
    ["MDN: Accessibility", "https://developer.mozilla.org/en-US/docs/Web/Accessibility"]
  ],
  terms: [
    ["algoritm", "Vazifani bajaradigan aniq qadamlar ketma-ketligi."],
    ["ECMAScript (ES)", "JavaScript ning rasmiy standarti."],
    ["accessibility", "Saytdan hamma, jumladan imkoniyati cheklanganlar foydalana olishi."],
    ["console", "DevTools dagi xabarlar oynasi."],
    ["defer", "Skriptni HTML dan keyin ishga tushiradigan atribut."],
    ["Node.js", "JavaScript ni brauzersiz ishga tushiradigan dastur."]
  ],
  playground: {
    task: "JavaScript oynasiga o'tib, ismingni va tug'ilgan yilingni konsolga chiqar. Keyin [[console.log]] so'zini ataylab xato yoz va xato xabarini o'qi.",
    html: "<h2>Konsol pastda ko'rinadi</h2>",
    js: `console.log("Dastur boshlandi");
console.log("2 + 2 =", 2 + 2);`
  }
},

{
  id: "3-2",
  month: 3,
  day: 2,
  duration: "100 daqiqa",
  title: "O'zgaruvchilar va turlar",
  summary: "Qiymatlarni nomlab saqlaysan, hisoblaysan va ma'lumot turlarini ajratasan.",
  goals: [
    "O'zgaruvchi yaratasan va nomlaysan",
    "Ma'lumot turlarini sanab berasan",
    "Matnni songa aylantirasan",
    "Math bilan yaxlitlaysan va tasodifiy son olasan"
  ],
  sections: [
    {
      title: "Qiymat va o'zgaruvchi",
      body: `**Qiymat** — ma'lumotning o'zi: [[25]], [["Ali"]]. **O'zgaruvchi** (variable) — qiymatga berilgan nom. [[let]] bilan yaratsang, keyin almashtirish mumkin, [[const]] bilan yaratsang, yo'q.

[[=]] belgisi "teng" emas, "o'ng tomondagini chapdagi nomga yoz" degani.`,
      analogy: "Yorliqli quti: yorliqda nomi, ichida qiymati. let — ichini almashtirsa bo'ladigan quti, const — muhrlangani.",
      why: "Bir qiymat ko'p joyda kerak bo'lsa yoki uning ma'nosi tushunarli bo'lsin desang. [[0.12]] nima ekani noma'lum, [[qqsFoizi]] esa hammasini aytadi.",
      code: `const ism = "Aziza";
let yosh = 19;

console.log(ism, yosh);

yosh = 20;            // let ni almashtirish mumkin
yosh = yosh + 1;      // eski qiymatidan foydalanish ham
console.log(yosh);`,
      lang: "js",
      result: `Aziza 19
21`,
      illustration: "var-boxes",
      mistake: {
        lang: "js",
        bad: `let 2ism = "Ali";
let mening ismim = "Ali";
let x = 85000;`,
        good: `let ism2 = "Ali";
let meningIsmim = "Ali";
let choynakNarxi = 85000;`,
        why: "Nom raqamdan boshlanmaydi va bo'sh joy bo'lmaydi. So'zlar camelCase da qo'shiladi: ikkinchi so'zdan boshlab katta harf."
      }
    },
    {
      title: "Data types: ma'lumot turlari",
      body: `JavaScript da yettita oddiy tur bor: [[string]] matn, [[number]] son, [[boolean]] true/false, [[undefined]] qiymat berilmagan, [[null]] ataylab bo'sh, [[bigint]] juda katta son, [[symbol]] noyob belgi. Qolgan hammasi — [[object]].

[[typeof]] qiymatning turini aytadi.`,
      analogy: "Oshxona idishlari: suyuqlikka banka, donga xalta. Tur qiymat bilan nima qilish mumkinligini belgilaydi: matnni ko'paytirib bo'lmaydi.",
      why: `Forma maydonidan kelgan [["5"]] matn, son emas. Turni bilmasang, hisob-kitobda kutilmagan natija chiqadi.`,
      code: `console.log(typeof "Salom");
console.log(typeof 42);
console.log(typeof 3.14);        // kasr ham number
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof 10n);         // bigint
console.log(typeof null);        // tilning eski xatosi!
console.log(typeof [1, 2]);`,
      lang: "js",
      result: `string
number
number
boolean
undefined
bigint
object
object`,
      illustration: "data-types",
      mistake: {
        lang: "js",
        bad: `const telefon = 901234567;
const yosh = "20";`,
        good: `const telefon = "+998901234567";
const yosh = 20;`,
        why: "Telefon raqami bilan hisob-kitob qilinmaydi va boshidagi nol yoki plus yo'qolmasligi kerak, shuning uchun u matn. Yosh esa solishtiriladi, u son."
      }
    },
    {
      title: "alert() va prompt()",
      body: `[[alert()]] — xabar oynasi. [[prompt()]] — savol berib, javobni qaytaradi. Javob doim **matn** bo'ladi, "Bekor qilish" bosilsa [[null]].

[[confirm()]] esa Ha/Yo'q so'raydi va true yoki false qaytaradi.`,
      analogy: "alert — eshikdan baland ovozda e'lon qilish: hamma ishini to'xtatib quloq soladi.",
      why: "Faqat o'rganish va tez sinov uchun. Ular sahifani to'xtatib qo'yadi va ko'rinishini bezab bo'lmaydi. Haqiqiy saytda forma va modal ishlatiladi.",
      code: `const ism = prompt("Isming nima?");
const yosh = Number(prompt("Yoshing nechada?"));

alert("Salom, " + ism + "!");
console.log("Kelasi yil", yosh + 1, "yoshga kirasan");`,
      lang: "js",
      result: `Foydalanuvchi "Ali" va "19" deb yozsa:

[oyna]  Salom, Ali!
Kelasi yil 20 yoshga kirasan`,
      mistake: {
        lang: "js",
        bad: `const yosh = prompt("Yoshing?");
console.log(yosh + 1);   // "19" + 1 = "191"`,
        good: `const yosh = Number(prompt("Yoshing?"));
console.log(yosh + 1);   // 20`,
        why: "prompt matn qaytaradi. Matnga son qo'shilsa, ular yonma-yon yopishadi."
      }
    },
    {
      title: "Sintaksis",
      body: `Sintaksis — tilning yozilish qoidalari. JavaScript katta-kichik harfni farqlaydi: [[yosh]] va [[Yosh]] — ikki nom. Izoh [[//]] bilan bir qatorga, [[/* */]] bilan ko'p qatorga yoziladi.

Matn uch xil qo'shtirnoqda: [[""]], [['']] va **backtick** (teskari qo'shtirnoq). Backtick ichiga [[\${}]] bilan qiymat qo'yiladi — bu **template literal**.`,
      analogy: "Grammatika: nuqta va katta harf noto'g'ri bo'lsa, odam tushunadi, kompyuter esa to'xtaydi.",
      why: "Template literal matn va qiymatni aralashtirishda eng qulay: plyus belgilari kerak emas va yangi qator ham ishlaydi.",
      code: `const ism = "Ali";
const narx = 85000;

console.log("Salom, " + ism + "!");      // eski usul
console.log(\`Salom, \${ism}!\`);           // template literal
console.log(\`2 ta choynak: \${narx * 2} so'm\`);
console.log('U "salom" dedi');           // ichida boshqa qo'shtirnoq`,
      lang: "js",
      result: `Salom, Ali!
Salom, Ali!
2 ta choynak: 170000 so'm
U "salom" dedi`,
      mistake: {
        lang: "js",
        bad: `Console.log("salom");
console.log("Bu Alining o'yini);`,
        good: `console.log("salom");
console.log("Bu Alining o'yini");`,
        why: "Katta harfli [[Console]] boshqa nom hisoblanadi. Ikkinchi qatorda qo'shtirnoq yopilmagan: butun fayl ishlamay qoladi."
      }
    },
    {
      title: "Arifmetik amallar, Number() va -0",
      body: `[[+ - * /]] tanish. [[%]] — bo'lishdagi **qoldiq**, [[**]] — daraja. [[Number("5")]] matnni songa aylantiradi, bo'lmasa [[NaN]] (Not a Number, son emas) chiqadi.

JavaScript da manfiy nol ([[-0]]) ham bor: [[0 === -0]] true, lekin [[Object.is]] ularni farqlaydi. Amalda u deyarli uchramaydi, yaxlitlashda chiqib qolishi mumkin.`,
      analogy: "Qoldiq — konfet bo'lish: 7 ta konfetni 3 bolaga tenglab bo'lsang, 1 tasi ortadi. 7 % 3 = 1.",
      why: "Qoldiq juda ko'p ishlatiladi: juftlikni tekshirish ([[n % 2 === 0]]), har uchinchi element, soniyadan daqiqa olish.",
      code: `console.log(7 / 2, 7 % 2, 2 ** 3);
console.log(Number("12") + 3);
console.log(Number("12px"));       // aylantirib bo'lmadi
console.log("8" - 0);              // qisqa usul: 0 ni ayirish
console.log(0.1 + 0.2);            // kasr aniq saqlanmaydi
console.log((0.1 + 0.2).toFixed(2));
console.log(Object.is(0, -0), Math.round(-0.2));`,
      lang: "js",
      result: `3.5 1 8
15
NaN
8
0.30000000000000004
0.30
false -0`,
      mistake: {
        lang: "js",
        bad: `if (0.1 + 0.2 === 0.3) console.log("teng");`,
        good: `const farq = Math.abs(0.1 + 0.2 - 0.3);
if (farq < 0.0001) console.log("teng");`,
        why: "Kompyuter kasrni ikkilik sanoqda saqlaydi va mayda xato qoladi. Pul bilan ishlaganda eng kichik birlikda (tiyinda) butun son sifatida hisobla."
      }
    },
    {
      title: "Increment, decrement va qisqa yozuvlar",
      body: `[[i++]] — bittaga oshirish (increment), [[i--]] — kamaytirish (decrement). [[son += 5]] — [[son = son + 5]] ning qisqasi.

[[i++]] avval eski qiymatni beradi, keyin oshiradi. [[++i]] avval oshiradi.`,
      analogy: "Turniket: odam o'tgani sari hisoblagich bittaga oshadi.",
      why: "Sikllarda va hisoblagichlarda. Bir qatorda boshqa amal bilan aralashtirma: alohida qatorda yozsang, i++ va ++i farqi muhim bo'lmaydi.",
      code: `let ball = 10;
ball++;
ball += 5;
ball *= 2;
console.log(ball);

let i = 5;
console.log(i++, i);   // avval 5 ni berdi, keyin 6 bo'ldi
console.log(++i, i);   // avval 7 bo'ldi`,
      lang: "js",
      result: `32
5 6
7 7`,
      mistake: {
        lang: "js",
        bad: `let son = 5;
son = son++;
console.log(son);   // 5: oshmadi`,
        good: `let son = 5;
son++;
console.log(son);   // 6`,
        why: "[[son++]] eski qiymatni qaytaradi va u yana son ga yoziladi. Shunchaki [[son++]] yetarli."
      }
    },
    {
      title: "Math va bitwise",
      body: `[[Math]] — tayyor matematik funksiyalar: [[round]] yaxlitlash, [[floor]] pastga, [[ceil]] yuqoriga, [[max]], [[min]], [[random]] 0 dan 1 gacha tasodifiy.

**Bitwise** (qo'shimcha mavzu) amallar sonning ikkilik raqamlari ustida ishlaydi: [[&]], [[|]], [[<<]]. Kundalik ishda kam uchraydi.`,
      analogy: "Kalkulyatordagi maxsus tugmalar: ildiz, foiz. Formulasini yozmaysan, tugmasini bosasan.",
      why: "a dan b gacha tasodifiy butun son: [[Math.floor(Math.random() * (b - a + 1)) + a]]. Buni o'yin va mashqlarda ko'p yozasan.",
      code: `console.log(Math.round(4.5), Math.floor(4.9), Math.ceil(4.1));
console.log(Math.max(3, 9, 5), Math.min(3, 9, 5));
console.log(Math.sqrt(81), Math.abs(-7), Math.trunc(-4.7));

const zar = Math.floor(Math.random() * 6) + 1;
console.log(zar >= 1 && zar <= 6);

// Bitwise: 5 = 101, 3 = 011
console.log(5 & 3, 5 | 3, 1 << 3);
console.log((5).toString(2));`,
      lang: "js",
      result: `5 4 5
9 3
9 7 -4
true
1 7 8
101`,
      mistake: {
        lang: "js",
        bad: "const zar = Math.round(Math.random() * 6);",
        good: "const zar = Math.floor(Math.random() * 6) + 1;",
        why: "Birinchisi 0 ni ham beradi va chetdagi sonlar ikki baravar kam tushadi. floor + 1 da har son teng imkoniyatga ega."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Radiusi 7 bo'lgan doiraning yuzini hisobla va ikki xonagacha yaxlitla.",
      solution: `const r = 7;
const yuza = Math.PI * r ** 2;
console.log(yuza.toFixed(2));   // 153.94`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "7384 soniya necha soat, daqiqa va soniya? Qoldiq amalidan foydalan.",
      solution: `const jami = 7384;
const soat = Math.floor(jami / 3600);
const daqiqa = Math.floor((jami % 3600) / 60);
const soniya = jami % 60;
console.log(\`\${soat} soat \${daqiqa} daqiqa \${soniya} soniya\`);
// 2 soat 3 daqiqa 4 soniya`
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Uch xonali sonning raqamlari yig'indisini matnga aylantirmasdan top (masalan 482 → 14). Keyin ikki o'zgaruvchi qiymatini almashtir.",
      solution: `const son = 482;
const birlik = son % 10;
const onlik = Math.floor(son / 10) % 10;
const yuzlik = Math.floor(son / 100);
console.log(birlik + onlik + yuzlik);   // 14

let a = 1;
let b = 2;
[a, b] = [b, a];      // almashtirish
console.log(a, b);    // 2 1`,
      note: "Uchinchi o'zgaruvchi bilan ham almashtirish mumkin: [[let t = a; a = b; b = t;]]."
    }
  ],
  homework: {
    task: `"Oylik xarajat" skriptini yoz: 5 ta xarajat o'zgaruvchisi, jami, o'rtacha kunlik xarajat va jamg'arma foizi.`,
    checklist: [
      "O'zgarmaydigan qiymatlar const da",
      "Nomlar camelCase va tushunarli",
      "Natija template literal bilan chiqadi",
      "Kasrlar yaxlitlangan",
      "Kamida bir marta % ishlatilgan"
    ]
  },
  quiz: [
    {
      q: `[["5" + 2]] nima beradi?`,
      options: [
        [`[["52"]]`, "Matn bor joyda plyus ulaydi."],
        ["[[7]]", `Buning uchun [[Number("5") + 2]] kerak.`],
        ["Xato", "Xato chiqmaydi, shuning uchun xavfli."]
      ],
      answer: 0
    },
    {
      q: "[[17 % 5]] nechaga teng?",
      options: [
        ["[[2]]", "5 * 3 = 15, qoldiq 2."],
        ["[[3.4]]", "Bu oddiy bo'lish natijasi."],
        ["[[3]]", "Bu butun qismi."]
      ],
      answer: 0
    },
    {
      q: "Telefon raqami qaysi turda saqlanadi?",
      options: [
        ["string", "Boshidagi + va nollar saqlanadi."],
        ["number", "Plyus va boshidagi nol yo'qoladi."],
        ["boolean", "Bu faqat true yoki false."]
      ],
      answer: 0
    },
    {
      q: "[[typeof null]] nima?",
      options: [
        [`[["object"]]`, "Tilning eski, tuzatilmagan xatosi."],
        [`[["null"]]`, "Shunday bo'lishi kerak edi, lekin emas."],
        [`[["undefined"]]`, "undefined alohida tur."]
      ],
      answer: 0
    },
    {
      q: "NaN qachon chiqadi?",
      options: [
        ["Songa aylantirib bo'lmaganda", `Masalan [[Number("abc")]].`],
        ["Son juda katta bo'lganda", "Unda Infinity chiqadi."],
        ["O'zgaruvchi bo'sh bo'lganda", "Unda undefined bo'ladi."]
      ],
      answer: 0
    }
  ],
  recap: "Avval const, kerak bo'lsa let. Tashqaridan kelgan qiymat matn: uni Number bilan aylantir. Qoldiq va Math har kuni kerak.",
  links: [
    ["MDN: Ma'lumot turlari", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures"],
    ["MDN: Math", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math"],
    ["javascript.info: O'zgaruvchilar", "https://javascript.info/variables"]
  ],
  terms: [
    ["o'zgaruvchi (variable)", "Qiymatga berilgan nom."],
    ["string", "Matn turi."],
    ["number", "Son turi."],
    ["boolean", "Faqat true yoki false bo'ladigan tur."],
    ["undefined", "Qiymat berilmagan holat."],
    ["null", "Ataylab bo'sh qoldirilgan qiymat."],
    ["NaN", "Son emas degan maxsus qiymat."],
    ["template literal", "Backtick ichidagi, ${} bilan qiymat qo'yiladigan matn."],
    ["camelCase", "So'zlarni katta harf bilan ajratib yozish usuli."],
    ["increment", "Bittaga oshirish."],
    ["bitwise", "Sonning ikkilik raqamlari ustidagi amallar."]
  ],
  playground: {
    task: "Uch o'zgaruvchini o'zgartirib, umumiy narxni kuzat. Keyin 10% chegirma qo'sh va natijani [[toFixed(0)]] bilan yaxlitla.",
    html: "<h2>Hisob</h2>",
    js: `const mahsulot = "Kitob";
const narx = 45000;
const soni = 3;

const jami = narx * soni;
console.log(\`\${soni} ta \${mahsulot}: \${jami} so'm\`);`
  }
},

{
  id: "3-3",
  month: 3,
  day: 3,
  duration: "80 daqiqa",
  title: "Shartlar",
  summary: "Dastur vaziyatga qarab turlicha ishlaydigan bo'ladi.",
  goals: [
    "Turlarni ongli ravishda aylantirasan",
    "var, let va const farqini aytasan",
    "Solishtirish va mantiqiy amallarni yozasan",
    "if, else if, else bilan qaror qabul qildirasan",
    "Truthy va falsy qiymatlarni sanaysan"
  ],
  sections: [
    {
      title: "Type conversion va coercion",
      body: `**Conversion** — turni o'zing aylantirasan: [[Number(x)]], [[String(x)]], [[Boolean(x)]]. **Coercion** — JavaScript o'zi, so'ramasdan aylantiradi.

[[+]] da birorta matn bo'lsa, hammasi matnga aylanadi. [[-]], [[*]], [[/]] da esa songa.`,
      analogy: "Conversion — pulni bankda o'zing almashtirasan. Coercion — sotuvchi seni so'ramay o'z kursida almashtirib oladi.",
      why: "Tashqaridan kelgan qiymatni (forma, prompt) darhol o'zing aylantir, keyin ishlat. Shunda coercion ga joy qolmaydi.",
      code: `console.log(String(25), Number("25"), Boolean("matn"));

console.log("5" + 2);
console.log("5" - 2);
console.log("5" * "2");
console.log(1 + 2 + "3");       // chapdan o'ngga: 3, keyin "33"
console.log(true + 1);          // true → 1
console.log(Number(""), Number(null), Number(undefined));`,
      lang: "js",
      result: `25 25 true
52
3
10
33
2
0 0 NaN`,
      illustration: "coercion",
      mistake: {
        lang: "js",
        bad: `const a = "10", b = "9";
console.log(a > b);   // false: matn sifatida solishtirdi`,
        good: `const a = Number("10"), b = Number("9");
console.log(a > b);   // true`,
        why: `Ikki matn harfma-harf solishtiriladi: "1" belgisi "9" dan oldin keladi.`
      }
    },
    {
      title: "var, let, const",
      body: "[[const]] — qayta qiymat berilmaydi. [[let]] — beriladi. [[var]] — 2015-yilgacha yagona usul edi: u [[{}]] blok chegarasini tan olmaydi va qayta e'lon qilishga ruxsat beradi.",
      analogy: "const — tug'ilgan sana, let — manzil, var — eski telefon kitobi: ichidagi yozuv kimniki va qayerdan chiqqani noma'lum.",
      why: "Qoida: doim const dan boshla, almashtirish kerak bo'lsa let ga o't, var ni yangi kodda ishlatma. Chuqur farqini 4-oyda ko'rasan.",
      code: `const PI = 3.14;
let hisob = 0;
hisob = 5;

if (true) {
  let ichki = "faqat shu blokda";
  var eski = "blokdan chiqib ketaman";
}
console.log(hisob, eski);

try {
  console.log(ichki);
} catch (xato) {
  console.log(xato.name + ": " + xato.message);
}`,
      lang: "js",
      result: `5 blokdan chiqib ketaman
ReferenceError: ichki is not defined`,
      mistake: {
        lang: "js",
        bad: `const ball = 0;
ball = 10;   // TypeError`,
        good: `let ball = 0;
ball = 10;`,
        why: "Const ga ikkinchi marta qiymat berilsa, dastur shu yerda to'xtaydi. Lekin const obyektning **ichini** o'zgartirish mumkin, buni 8-darsda ko'rasan."
      }
    },
    {
      title: "Solishtirish va mantiqiy operatorlar",
      body: `Solishtirish natijasi doim true yoki false: [[>]], [[<]], [[>=]], [[<=]], [[===]] teng, [[!==]] teng emas.

Mantiqiy amallar: [[&&]] (va) — ikkalasi ham true bo'lsa, [[||]] (yoki) — kamida bittasi, [[!]] (emas) — teskarisi.`,
      analogy: `Klub eshigi: "18 dan katta **va** chiptasi bor" — ikkalasi shart. "Naqd **yoki** karta" — bittasi yetadi.`,
      why: "Bir nechta shartni bitta if da birlashtirish uchun. && kuchi || dan baland, aralashtirsang, qavs qo'y.",
      code: `const yosh = 20;
const chipta = true;
const naqd = false;
const karta = true;

console.log(yosh >= 18, yosh === 21, yosh !== 21);
console.log(yosh >= 18 && chipta);
console.log(naqd || karta);
console.log(!chipta);
console.log((yosh < 18 || chipta) && karta);`,
      lang: "js",
      result: `true false true
true
true
false
true`,
      mistake: {
        lang: "js",
        bad: `const yosh = 70;

if (18 < yosh < 65) console.log("mos");`,
        good: `const yosh = 70;

if (yosh > 18 && yosh < 65) console.log("mos");`,
        why: "[[18 < yosh]] avval true beradi, keyin [[true < 65]] ya'ni [[1 < 65]] doim true bo'ladi. Har chegarani alohida yoz."
      }
    },
    {
      title: "if, else if, else",
      body: "[[if]] qavsdagi shart true bo'lsa, blokni bajaradi. [[else if]] — keyingi shart, [[else]] — hech biri mos kelmasa. Faqat **birinchi** mos kelgan blok ishlaydi.",
      analogy: "Svetofor: yashil bo'lsa yur, sariq bo'lsa sekinla, aks holda to'xta. Bir vaqtda faqat bittasi.",
      why: "Shartlar tartibi muhim: eng qat'iysi tepada tursin. Baholarda avval 90 dan yuqorisini tekshirasan.",
      code: `const ball = 74;
let baho;

if (ball >= 90) {
  baho = "a'lo";
} else if (ball >= 70) {
  baho = "yaxshi";
} else if (ball >= 50) {
  baho = "qoniqarli";
} else {
  baho = "qayta topshirish";
}
console.log(ball, baho);`,
      lang: "js",
      result: "74 yaxshi",
      illustration: "if-flow",
      mistake: {
        lang: "js",
        bad: `let holat = "yopiq";
if (holat = "ochiq") console.log("Kiring");`,
        good: `let holat = "yopiq";
if (holat === "ochiq") console.log("Kiring");`,
        why: "Bitta [[=]] solishtirmaydi, qiymat **yozadi**. Shart doim bajariladi va o'zgaruvchi ham buziladi."
      }
    },
    {
      title: "Truthy va falsy",
      body: `if ichiga istalgan qiymat qo'yish mumkin, u boolean ga aylanadi. **Falsy** (yolg'onga teng) qiymatlar oz: [[false]], [[0]], [[""]], [[null]], [[undefined]], [[NaN]] (shuningdek [[-0]] va [[0n]]). Qolgan hammasi **truthy**.`,
      analogy: `Quti tekshiruvi: "ichida biror narsa bormi?" Bo'sh quti, yo'q quti — "yo'q". Qolgani — "bor".`,
      why: "Maydon to'ldirilganmi, ma'lumot keldimi — qisqa tekshirasan: [[if (ism)]]. Lekin 0 to'g'ri qiymat bo'lishi mumkin bo'lsa, aniq solishtir.",
      code: `const qiymatlar = [0, "", null, undefined, NaN, "0", " ", [], {}];

for (const q of qiymatlar) {
  console.log(JSON.stringify(q) ?? "undefined", "→", Boolean(q));
}`,
      lang: "js",
      result: `0 → false
"" → false
null → false
undefined → false
null → false
"0" → true
" " → true
[] → true
{} → true`,
      mistake: {
        lang: "js",
        bad: `const soni = 0;
if (!soni) console.log("Son kiritilmagan");`,
        good: `const soni = 0;
if (soni === undefined) console.log("Son kiritilmagan");
else console.log("Soni:", soni);`,
        why: `0 — haqiqiy javob: "nol dona". Uni bo'sh deb hisoblash xato. Bo'sh massiv va obyekt esa truthy, bu ham ko'pchilikni adashtiradi.`
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Son juft yoki toq, musbat, manfiy yoki nol ekanini chiqar.",
      solution: `const son = -7;

if (son % 2 === 0) console.log("juft");
else console.log("toq");

if (son > 0) console.log("musbat");
else if (son < 0) console.log("manfiy");
else console.log("nol");`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Kabisa yilini aniqla: 4 ga bo'linadi, lekin 100 ga bo'linmaydi; yoki 400 ga bo'linadi.",
      solution: `const yil = 2028;
const kabisa = (yil % 4 === 0 && yil % 100 !== 0) || yil % 400 === 0;
console.log(yil, kabisa ? "kabisa" : "oddiy");`,
      note: "2000 kabisa, 1900 esa oddiy yil. Shu ikkisi bilan albatta tekshirib ko'r."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Uch tomon berilgan. Uchburchak bo'la oladimi? Bo'lsa: teng tomonli, teng yonli yoki turli tomonli ekanini ayt.",
      solution: `const a = 5, b = 5, c = 8;

if (a + b <= c || a + c <= b || b + c <= a) {
  console.log("Uchburchak emas");
} else if (a === b && b === c) {
  console.log("Teng tomonli");
} else if (a === b || b === c || a === c) {
  console.log("Teng yonli");
} else {
  console.log("Turli tomonli");
}`,
      note: "Avval noto'g'ri holat ajratiladi, keyin eng qat'iy shart, oxirida umumiysi."
    }
  ],
  homework: {
    task: `"Yetkazib berish narxi" skriptini yoz: masofa, og'irlik va tezkorlik bo'yicha narx chiqsin. Noto'g'ri qiymatlar (manfiy, matn) alohida ushlansin.`,
    checklist: [
      "Kamida 4 ta tarmoqli if bor",
      "&& va || ikkalasi ishlatilgan",
      "Noto'g'ri kiritish uchun tushunarli xabar bor",
      "Chegara qiymatlar (0, aniq 10 km) tekshirilgan",
      "var ishlatilmagan"
    ]
  },
  quiz: [
    {
      q: `[["5" - 2]] nima beradi?`,
      options: [
        ["[[3]]", "Ayirishda matn songa aylanadi."],
        [`[["52"]]`, "Bu faqat plyusda bo'ladi."],
        ["[[NaN]]", `"5" songa aylana oladi.`]
      ],
      answer: 0
    },
    {
      q: "Qaysi biri falsy?",
      options: [
        [`[[""]]`, "Bo'sh matn falsy."],
        [`[["0"]]`, "Bo'sh bo'lmagan matn, truthy."],
        ["[[[]]]", "Bo'sh massiv ham obyekt, truthy."]
      ],
      answer: 0
    },
    {
      q: "Yangi kodda birinchi nimani tanlaysan?",
      options: [
        ["const", "Kerak bo'lsa, keyin let ga o'tasan."],
        ["var", "U eskirgan usul."],
        ["let, har doim", "O'zgarmaydigan qiymat uchun const aniqroq."]
      ],
      answer: 0
    },
    {
      q: "if zanjirida ikki shart ham to'g'ri. Nechta blok ishlaydi?",
      options: [
        ["Faqat birinchisi", "Qolgan else if lar tekshirilmaydi."],
        ["Ikkalasi", "Buning uchun ikki alohida if kerak."],
        ["Oxirgisi", "Tepadan pastga tekshiriladi."]
      ],
      answer: 0
    },
    {
      q: "[[!true || true]] natijasi?",
      options: [
        ["[[true]]", "false yoki true — true."],
        ["[[false]]", "O'ng tomondagi true yetarli."],
        ["Xato", "Ifoda to'g'ri."]
      ],
      answer: 0
    }
  ],
  recap: `Turni o'zing aylantir, === bilan solishtir, const dan boshla. Falsy ro'yxatini yodla: false, 0, "", null, undefined, NaN.`,
  links: [
    ["MDN: if...else", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else"],
    ["MDN: Falsy", "https://developer.mozilla.org/en-US/docs/Glossary/Falsy"],
    ["javascript.info: Tur aylantirish", "https://javascript.info/type-conversions"]
  ],
  terms: [
    ["type conversion", "Turni dasturchi o'zi aylantirishi."],
    ["type coercion", "JavaScript turni o'zi aylantirishi."],
    ["operator", "Amal belgisi: +, ===, &&."],
    ["truthy", "Shartda true hisoblanadigan qiymat."],
    ["falsy", "Shartda false hisoblanadigan qiymat."],
    ["blok", "Jingalak qavs ichidagi kod."]
  ],
  playground: {
    task: `Yosh va chiptani o'zgartirib, hamma yo'lni sinab ko'r. Keyin "65 yoshdan kattalarga bepul" shartini qo'sh.`,
    html: "<h2>Kinoteatr</h2>",
    js: `const yosh = 15;
const chipta = true;

if (!chipta) {
  console.log("Avval chipta oling");
} else if (yosh < 16) {
  console.log("Bu film 16 yoshdan");
} else {
  console.log("Xush kelibsiz!");
}`
  }
},

{
  id: "3-4",
  month: 3,
  day: 4,
  duration: "100 daqiqa",
  title: "DOM bilan tanishuv",
  summary: "Sahifadagi elementlarni topasan, o'zgartirasan va foydalanuvchi harakatiga javob berasan.",
  goals: [
    "Elementni querySelector bilan topasan",
    "Matn, class va atributni o'zgartirasan",
    "Formadan qiymat olasan",
    "addEventListener bilan hodisani tinglaysan",
    "FizzBuzz masalasini yechasan"
  ],
  sections: [
    {
      title: "Elementni tanlash",
      body: `**DOM** (Document Object Model) — brauzer HTML dan qurgan obyektlar daraxti. JavaScript faylni emas, aynan shu daraxtni o'zgartiradi.

[[document.querySelector("selector")]] — birinchi mos element, topilmasa [[null]]. [[querySelectorAll]] — hammasi. Selector CSS dagidek yoziladi.`,
      analogy: `Sinf jurnali: "Ismi Aziza bo'lgan birinchi o'quvchi" yoki "5-A dagi hamma o'quvchilar".`,
      why: "Eski kodda [[getElementById]], [[getElementsByClassName]] ham uchraydi, ular ham ishlaydi. querySelector hammasining o'rnini bosadi.",
      code: `const sarlavha = document.querySelector("h2");
const birinchi = document.querySelector(".band");
const hammasi = document.querySelectorAll(".band");

sarlavha.textContent = \`Ro'yxatda \${hammasi.length} ta band\`;
birinchi.style.background = "#fbe9a8";`,
      lang: "js",
      demo: `<h2>...</h2><ul><li class="band">Non</li><li class="band">Sut</li><li class="band">Tuxum</li></ul>`,
      illustration: "dom-tree",
      mistake: {
        lang: "js",
        bad: `const btn = document.querySelector("btn");
btn.textContent = "Ok";   // TypeError: null`,
        good: `const btn = document.querySelector(".btn");
btn.textContent = "Ok";`,
        why: `Nuqta unutilgan: [[<btn>]] tegi yo'q, null qaytdi. "Cannot read properties of null" xatosi deyarli doim "element topilmadi" degani.`
      }
    },
    {
      title: "Tanlangan element bilan ishlash",
      body: `- [[textContent]] — ichidagi matn
- [[classList.add / remove / toggle / contains]] — class lar
- [[setAttribute]], [[getAttribute]] yoki to'g'ridan-to'g'ri: [[img.src]], [[a.href]]
- [[style.xususiyat]] — inline stil, nomi camelCase da: [[backgroundColor]]
- [[hidden]] — yashirish`,
      analogy: "Pult bilan televizorni boshqarish: ovozi, kanali, yorqinligi. Televizor bitta, tugmalari har xil.",
      why: "Ko'rinishni o'zgartirish uchun style emas, class almashtir: stil CSS da qoladi. style ni faqat hisoblangan qiymat uchun ishlat, masalan progress eni.",
      code: `const karta = document.querySelector(".karta");
const rasm = document.querySelector("img");
const chiziq = document.querySelector(".chiziq");

karta.classList.add("faol");
karta.classList.toggle("yangi");         // yo'q edi, qo'shildi
rasm.src = "shahar.jpg";
rasm.alt = "Kechki shahar";
chiziq.style.width = 25 + 40 + "%";      // hisoblangan qiymat
karta.querySelector("p").textContent = karta.className;`,
      lang: "js",
      demo: `<style>.karta{padding:12px;border:2px solid #ccc}.faol{border-color:#7c5b00;background:#fdf3cf}.chiziq{height:10px;background:#ecc02f;margin-top:10px}</style><div class="karta"><img src="tog.jpg" alt="Tog'" width="120"><p></p><div class="chiziq"></div></div>`,
      mistake: {
        lang: "js",
        bad: `karta.style.background-color = "red";
karta.className = "faol";      // eski class lar o'chdi`,
        good: `karta.style.backgroundColor = "red";
karta.classList.add("faol");`,
        why: "JavaScript da chiziqcha ayirish amali. className esa hamma class ni almashtirib yuboradi, classList faqat bittasini qo'shadi.",
        part: true
      }
    },
    {
      title: "addEventListener()",
      body: `**Event** (hodisa) — sahifada yuz bergan narsa: bosish, yozish, yuborish. [[el.addEventListener("click", funksiya)]] — "shu bo'lganda, buni bajar".

Funksiyaga [[event]] obyekti keladi: [[event.target]] — aynan qaysi element.`,
      analogy: "Eshik qo'ng'irog'i: bir marta o'rnatasan, keyin kim bossa ham jiringlaydi. Sen eshik oldida kutib turmaysan.",
      why: `Interaktiv saytning yuragi shu. Bitta elementga bir nechta tinglovchi qo'shish mumkin. HTML dagi [[onclick="..."]] eski usul: kod aralashib ketadi.`,
      code: `const tugma = document.querySelector("button");
const natija = document.querySelector("p");
let soni = 0;

tugma.addEventListener("click", function (event) {
  soni++;
  natija.textContent = \`Bosildi: \${soni} marta\`;
  event.target.textContent = "Yana bos";
});`,
      lang: "js",
      demo: `<button type="button">Bos</button><p>Hali bosilmadi</p>`,
      illustration: "event-flow",
      mistake: {
        lang: "js",
        bad: `tugma.addEventListener("click", salomlash());`,
        good: `tugma.addEventListener("click", salomlash);`,
        why: "Qavs bilan yozsang, funksiya **hozir** ishlab ketadi va tinglovchiga uning natijasi beriladi. Qavssiz — funksiyaning o'zi beriladi.",
        part: true
      }
    },
    {
      title: "input, form, select va trim()",
      body: `Maydon qiymati [[.value]] da va doim matn. Checkbox niki — [[.checked]] (true/false). Forma [[submit]] hodisasida [[event.preventDefault()]] kerak: aks holda sahifa yangilanib ketadi.

[[trim()]] matn boshi va oxiridagi bo'sh joylarni olib tashlaydi.`,
      analogy: "Pochta: xatni ochishdan oldin konvert chetini qirqasan (trim), ichida xat bormi, tekshirasan.",
      why: `Foydalanuvchi bilmasdan bo'sh joy bosib yuboradi: [["  "]] to'ldirilgandek ko'rinadi. submit tugma bosilganda ham, Enter bosilganda ham ishlaydi, shuning uchun click emas, submit ni tingla.`,
      code: `const forma = document.querySelector("form");
const javob = document.querySelector(".javob");

forma.addEventListener("submit", function (event) {
  event.preventDefault();                    // sahifa yangilanmasin
  const ism = forma.ism.value.trim();        // name bo'yicha olish
  const shahar = forma.shahar.value;
  const rozi = forma.rozi.checked;

  if (ism === "") {
    javob.textContent = "Ismni yoz";
    return;                                  // shu yerda to'xtaydi
  }
  javob.textContent = \`\${ism}, \${shahar}, rozilik: \${rozi}\`;
  forma.reset();
});`,
      lang: "js",
      demoH: 170,
      demo: `<form><label>Ism <input name="ism"></label> <label>Shahar <select name="shahar"><option>Toshkent</option><option>Buxoro</option></select></label> <label><input type="checkbox" name="rozi"> Roziman</label> <button type="submit">Yuborish</button></form><p class="javob">Formani to'ldir</p>`,
      mistake: {
        lang: "js",
        bad: `const ism = document.querySelector("#ism").value;
forma.addEventListener("submit", function () {
  console.log(ism);   // doim bo'sh
});`,
        good: `const maydon = document.querySelector("#ism");
forma.addEventListener("submit", function () {
  console.log(maydon.value);
});`,
        why: "Birinchisi qiymatni sahifa ochilganda, hali bo'sh paytda oldi. Qiymatni hodisa **ichida** o'qi.",
        part: true
      }
    },
    {
      title: "FizzBuzz",
      body: `Mashhur mashq: 1 dan 15 gacha chiqar. 3 ga bo'linsa "Fizz", 5 ga bo'linsa "Buzz", ikkalasiga ham bo'linsa "FizzBuzz".

Bu yerda [[for]] sikli ishlatilgan: u kodni takrorlaydi. Keyingi darsda batafsil o'rganasan.`,
      analogy: `Bolalar o'yini: aylana bo'lib sanashadi, 3 ga karrali son kelsa, son o'rniga "Fizz" deb baqirishadi.`,
      why: "Intervyularda beriladi, chunki shart tartibini tushunishingni tekshiradi: eng qat'iy shart birinchi turishi kerak.",
      code: `for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) {          // 3 ga ham, 5 ga ham
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}`,
      lang: "js",
      result: `1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz`,
      mistake: {
        lang: "js",
        bad: `for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0) console.log("Fizz");
  else if (i % 15 === 0) console.log("FizzBuzz");   // hech qachon ishlamaydi
}`,
        good: `for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
}`,
        why: `15 soni 3 ga ham bo'linadi, shuning uchun birinchi variantda "FizzBuzz" ga hech qachon navbat kelmaydi.`
      }
    },
    {
      title: "Masala yechish saytlari",
      body: "Dasturlash sport kabi: har kuni ozgina mashq. Masala beradigan bepul saytlar: **Codewars** (daraja va qisqa masalalar), **LeetCode** (intervyu masalalari), **Exercism** (yo'nalishli mashqlar), o'zbek tilida — **robocontest.uz**.",
      analogy: "Shaxmatchi har kuni jumboq yechadi: o'yinda aynan o'sha holat kelmasligi mumkin, lekin ko'zi o'rganadi.",
      why: "Kuniga 1–2 ta oson masala yetarli. 20 daqiqa o'ylab topolmasang, yechimini o'qi, ertasiga yoddan qayta yoz.",
      code: `// Masala: son juft bo'lsa "Even", toq bo'lsa "Odd" qaytar
function evenOrOdd(number) {
  if (number % 2 === 0) return "Even";
  return "Odd";
}
console.log(evenOrOdd(4), evenOrOdd(7), evenOrOdd(0));`,
      lang: "js",
      result: "Even Odd Even",
      mistake: {
        lang: "text",
        bad: "Masalani ko'rdim → darhol yechimini qidirdim",
        good: `1. Shartni o'z so'zim bilan yozdim
2. Qog'ozda misol yechdim
3. Kod yozdim, chekka holatni (0, bo'sh) tekshirdim
4. Keyin boshqalar yechimini o'qidim`,
        why: "Tayyor yechimni o'qish tushungandek his beradi, lekin qo'l o'rganmaydi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "html",
      task: "Tugma bosilganda paragraf yashirinsin, yana bosilganda ko'rinsin.",
      solution: `<button type="button">Ko'rsatish / yashirish</button>
<p>Sirli matn</p>
<script>
  const tugma = document.querySelector("button");
  const matn = document.querySelector("p");
  tugma.addEventListener("click", function () {
    matn.hidden = !matn.hidden;
  });
</script>`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Matn maydoniga yozilgan sari pastda belgilar soni ko'rinsin, 20 dan oshsa qizarsin.",
      solution: `<style>.ko-p { color: crimson; }</style>
<label>Xabar <input id="xabar"></label>
<p id="hisob">0 / 20</p>
<script>
  const xabar = document.querySelector("#xabar");
  const hisob = document.querySelector("#hisob");
  xabar.addEventListener("input", function () {
    const uzunlik = xabar.value.length;
    hisob.textContent = \`\${uzunlik} / 20\`;
    hisob.classList.toggle("ko-p", uzunlik > 20);
  });
</script>`,
      note: "toggle ning ikkinchi argumenti true bo'lsa qo'shadi, false bo'lsa olib tashlaydi."
    },
    {
      level: "Qiyin",
      lang: "html",
      task: "Valyuta hisoblagichi: summa va valyuta tanlanadi, natija darhol chiqadi. Bo'sh yoki manfiy summa uchun xabar bo'lsin (kursni o'zing belgila).",
      solution: `<form>
  <label>So'm <input name="summa" type="number" min="0"></label>
  <label>Valyuta
    <select name="kurs">
      <option value="12500">USD</option>
      <option value="13600">EUR</option>
    </select>
  </label>
</form>
<p id="natija">Summani kirit</p>
<script>
  const forma = document.querySelector("form");
  const natija = document.querySelector("#natija");

  // input hodisasi maydonlardan formaga ko'tariladi
  forma.addEventListener("input", function () {
    const summa = Number(forma.summa.value);
    const kurs = Number(forma.kurs.value);
    if (forma.summa.value.trim() === "" || summa < 0) {
      natija.textContent = "Musbat summa kirit";
      return;
    }
    const nomi = forma.kurs.selectedOptions[0].text;
    natija.textContent = \`\${(summa / kurs).toFixed(2)} \${nomi}\`;
  });
</script>`,
      note: "Kurslar namuna. Haqiqiy kursni serverdan olishni 4-oyda o'rganasan."
    }
  ],
  homework: {
    task: "1-oydagi aloqa formangni jonlantir: tekshiruv, xato xabarlari va muvaffaqiyat yozuvi JavaScript bilan chiqsin.",
    checklist: [
      "submit tinglanadi, preventDefault bor",
      "Har qiymat trim qilingan",
      "Xato xabari maydon yonida chiqadi",
      "Ko'rinish class orqali o'zgaradi",
      "Codewars da 3 ta masala yechding"
    ]
  },
  quiz: [
    {
      q: `[[querySelector(".yoq")]] topilmasa nima qaytaradi?`,
      options: [
        ["[[null]]", "Undan xususiyat olsang, TypeError chiqadi."],
        ["[[undefined]]", "DOM bu holatda null beradi."],
        ["Bo'sh massiv", "querySelectorAll bo'sh ro'yxat beradi."]
      ],
      answer: 0
    },
    {
      q: "Forma yuborilganda sahifa yangilanib ketmasligi uchun?",
      options: [
        ["[[event.preventDefault()]]", "Brauzerning odatiy harakatini to'xtatadi."],
        ["[[return]]", "Faqat funksiyadan chiqadi."],
        ["[[forma.stop()]]", "Bunday metod yo'q."]
      ],
      answer: 0
    },
    {
      q: "[[input.value]] qaysi turda?",
      options: [
        ["Doim string", `type="number" bo'lsa ham.`],
        ["Yozilgan narsaga qarab", "Raqam yozsang ham matn keladi."],
        ["number", "Number() bilan o'zing aylantirasan."]
      ],
      answer: 0
    },
    {
      q: "Class ni bor bo'lsa olib, yo'q bo'lsa qo'shadigan metod?",
      options: [
        ["[[classList.toggle]]", "Almashtirgich kabi."],
        ["[[classList.add]]", "Faqat qo'shadi."],
        ["[[classList.contains]]", "Faqat tekshiradi."]
      ],
      answer: 0
    },
    {
      q: `[[addEventListener("click", f())]] nega xato?`,
      options: [
        ["f darhol chaqirilib ketadi", "Funksiyaning o'zi berilishi kerak."],
        ["click katta harfda bo'lishi kerak", "Hodisa nomi kichik harfda."],
        ["f o'rniga matn kerak", "Funksiya kerak."]
      ],
      answer: 0
    }
  ],
  recap: "querySelector bilan top, class bilan o'zgartir, addEventListener bilan tingla. Formada submit, preventDefault va trim uchligini unutma.",
  links: [
    ["MDN: DOM ga kirish", "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction"],
    ["MDN: addEventListener", "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"],
    ["Codewars", "https://www.codewars.com/"],
    ["LeetCode", "https://leetcode.com/"]
  ],
  terms: [
    ["DOM", "Brauzer HTML dan quradigan obyektlar daraxti."],
    ["event (hodisa)", "Sahifada yuz bergan harakat: bosish, yozish."],
    ["event listener", "Hodisani kutib turadigan funksiya."],
    ["preventDefault", "Brauzerning odatiy harakatini to'xtatish."],
    ["trim()", "Matn chetidagi bo'sh joylarni olib tashlash."],
    ["classList", "Element class lari bilan ishlash vositasi."],
    ["FizzBuzz", "Shart va siklni tekshiradigan mashhur mashq."]
  ],
  playground: {
    task: `"−" tugmasini qo'sh va son 0 dan pastga tushmasin. Son 10 dan oshsa, rangi qizil bo'lsin ([[classList.toggle("kop", soni > 10)]]).`,
    html: `<h2>Savatda: <span id="son">0</span></h2>
<button type="button" id="qosh">+</button>`,
    h: 170,
    css: `#son { font-size: 2rem; }
.kop { color: crimson; }
button { font-size: 1.4rem; padding: 4px 18px; }`,
    js: `const ekran = document.querySelector("#son");
const qosh = document.querySelector("#qosh");
let soni = 0;

qosh.addEventListener("click", function () {
  soni++;
  ekran.textContent = soni;
});`
  }
},

{
  id: "3-5",
  month: 3,
  day: 5,
  duration: "100 daqiqa",
  title: "Funksiyalar",
  summary: "Kodni nomlangan bo'laklarga ajratasan va takrorlashni kompyuterga topshirasan.",
  goals: [
    "Asosiy hodisa turlarini bilasan",
    "=== ni nega tanlashni tushuntirasan",
    "Matnni metodlar bilan qayta ishlaysan",
    "for sikli yozasan",
    "Parametr va return li funksiya yaratasan"
  ],
  sections: [
    {
      title: "Event turlari",
      body: `Hodisalar ko'p, asosiylari:

- Sichqoncha: [[click]], [[dblclick]], [[mouseenter]], [[mouseleave]]
- Klaviatura: [[keydown]], [[keyup]]; [[event.key]] — qaysi tugma
- Maydon: [[input]] har harfda, [[change]] tugagach, [[focus]], [[blur]]
- Sahifa: [[submit]], [[scroll]], [[DOMContentLoaded]]`,
      analogy: "Uydagi datchiklar: eshik ochilsa biri, tutun chiqsa boshqasi ishlaydi. Kerakligini o'zing o'rnatasan.",
      why: "[[input]] — jonli qidiruv uchun, [[change]] — select va checkbox uchun, [[keydown]] — Escape bilan oynani yopish uchun.",
      code: `const maydon = document.querySelector("input");
const jurnal = document.querySelector("pre");

function yoz(matn) {
  jurnal.textContent = matn + "\\n" + jurnal.textContent;
}
maydon.addEventListener("focus", () => yoz("focus: kirding"));
maydon.addEventListener("keydown", (e) => yoz("keydown: " + e.key));
maydon.addEventListener("input", () => yoz("input: " + maydon.value));
maydon.addEventListener("change", () => yoz("change: tugatding"));`,
      lang: "js",
      demoH: 180,
      demo: `<input aria-label="Sinov maydoni" placeholder="Shu yerga yoz"><pre style="height:110px;overflow:auto;background:#fdf3cf;padding:8px"></pre>`,
      mistake: {
        lang: "js",
        bad: `maydon.addEventListener("onclick", f);`,
        good: `maydon.addEventListener("click", f);`,
        why: "[[on]] qo'shimchasi faqat HTML atributida ([[onclick]]) bo'ladi. addEventListener da hodisa nomi toza yoziladi, xato bo'lsa ham brauzer indamaydi.",
        part: true
      }
    },
    {
      title: "== va ===",
      body: `[[==]] solishtirishdan oldin turlarni aylantiradi, [[===]] esa turini ham solishtiradi. Doim [[===]] va [[!==]] ishlat.

Yagona foydali istisno: [[x == null]] — null ham, undefined ham mos keladi.`,
      analogy: `== — "taxminan o'sha odam", === — pasporti bilan tekshirish.`,
      why: `== qoidalari chalkash: [[0 == ""]] true, [[null == 0]] false. === da kutilmagan holat yo'q.`,
      code: `console.log(5 == "5", 5 === "5");
console.log(0 == "", 0 === "");
console.log(null == undefined, null === undefined);
console.log(NaN === NaN, Number.isNaN(NaN));   // NaN o'ziga ham teng emas`,
      lang: "js",
      result: `true false
true false
true false
false true`,
      mistake: {
        lang: "js",
        bad: `const yosh = "18";
const kir = () => console.log("kirdi");

if (yosh == "18") kir();`,
        good: `const yosh = "18";
const kir = () => console.log("kirdi");

if (Number(yosh) === 18) kir();`,
        why: "Turni ongli aylantir, keyin qat'iy solishtir. Shunda kodni o'qigan odam yosh matn bo'lib kelishini ham ko'radi."
      }
    },
    {
      title: "String metodlari",
      body: `Matnning ichida tayyor metodlari bor. Ular **yangi** matn qaytaradi, asli o'zgarmaydi.

- [[length]], [[at(-1)]] — uzunlik, belgi
- [[toUpperCase()]], [[toLowerCase()]]
- [[includes()]], [[startsWith()]], [[indexOf()]]
- [[slice(bosh, oxir)]] — kesib olish
- [[replace()]], [[replaceAll()]], [[repeat()]]`,
      analogy: "Matn — bosma varaq: uni o'chirib yozib bo'lmaydi, faqat tuzatilgan yangi nusxa chiqarasan.",
      why: "Ismni bosh harf bilan yozish, qidiruvda katta-kichik harfni tenglash, uzun matnni qisqartirish uchun.",
      code: `const matn = "Front-end kursi";

console.log(matn.length, matn[0], matn.at(-1));
console.log(matn.toUpperCase());
console.log(matn.includes("end"), matn.indexOf("k"));
console.log(matn.slice(0, 9), "|", matn.slice(-5));
console.log(matn.replace("kursi", "darsi"));

const ism = "aZIZA";
console.log(ism[0].toUpperCase() + ism.slice(1).toLowerCase());
console.log(matn);      // asli o'zgarmadi`,
      lang: "js",
      result: `15 F i
FRONT-END KURSI
true 10
Front-end | kursi
Front-end darsi
Aziza
Front-end kursi`,
      mistake: {
        lang: "js",
        bad: `let ism = "ali";
ism.toUpperCase();
console.log(ism);   // "ali"`,
        good: `let ism = "ali";
ism = ism.toUpperCase();
console.log(ism);   // "ALI"`,
        why: "Metod natijasini saqlamasang, u yo'qoladi. Matn metodlari asl matnni hech qachon o'zgartirmaydi."
      }
    },
    {
      title: "for sikli",
      body: `Sikl — kodni takrorlash. [[for (boshlash; shart; qadam)]]: boshlash bir marta, shart har aylanishdan oldin, qadam har aylanishdan keyin.

[[while (shart)]] — nechta marta aylanishi oldindan noma'lum bo'lganda.`,
      analogy: `Stadion atrofida yugurish: 0 dan boshlaysan, "5 dan kammi?" deb tekshirasan, yugurasan, hisobga bitta qo'shasan.`,
      why: "100 ta qator chiqarish, yig'indi hisoblash, massivni ko'rib chiqish uchun. i dan 0 bilan boshlash odat: massivda ham sanash 0 dan.",
      code: `let yigindi = 0;
for (let i = 1; i <= 5; i++) {
  yigindi += i;
  console.log(\`\${i}-qadam, yig'indi \${yigindi}\`);
}

let pul = 1000;
let yil = 0;
while (pul < 1500) {      // qancha yil kerakligi noma'lum
  pul *= 1.2;
  yil++;
}
console.log(yil, "yil");`,
      lang: "js",
      result: `1-qadam, yig'indi 1
2-qadam, yig'indi 3
3-qadam, yig'indi 6
4-qadam, yig'indi 10
5-qadam, yig'indi 15
3 yil`,
      illustration: "for-loop",
      mistake: {
        lang: "js",
        bad: `for (let i = 0; i < 5; i--) { }
while (true) { }`,
        good: "for (let i = 0; i < 5; i++) { }",
        why: "Shart hech qachon false bo'lmasa, sikl **cheksiz** aylanadi va brauzer oynasi qotib qoladi. Qadam shartga yaqinlashtirayotganini tekshir."
      }
    },
    {
      title: "Funksiya",
      body: `Funksiya — nomlangan kod bo'lagi. **Parametr** — kirish joyi, **argument** — berilgan haqiqiy qiymat, [[return]] — natijani qaytarib, funksiyadan chiqish.

return yozilmasa, funksiya [[undefined]] qaytaradi.`,
      analogy: `Kofe apparati: tugma (nomi), "shakar 2" (argument), ichida ish, piyoladagi kofe (return).`,
      why: "Kod ikki marta takrorlansa yoki bir ishning aniq nomi bo'lsa, funksiyaga chiqar. Bitta funksiya bitta ish qilsin va nomi fe'l bo'lsin: [[hisobla]], [[topKatta]].",
      code: `function chegirma(narx, foiz = 10) {     // foiz ning standart qiymati bor
  const ayirma = (narx * foiz) / 100;
  return narx - ayirma;
}

console.log(chegirma(200000));
console.log(chegirma(200000, 25));

const kitob = chegirma(50000, 20);       // natijani saqlash
console.log(\`Kitob: \${kitob} so'm\`);`,
      lang: "js",
      result: `180000
150000
Kitob: 40000 so'm`,
      illustration: "function-io",
      mistake: {
        lang: "js",
        bad: `function qoshish(a, b) {
  console.log(a + b);
}
const x = qoshish(2, 3) * 10;   // NaN`,
        good: `function qoshish(a, b) {
  return a + b;
}
const x = qoshish(2, 3) * 10;   // 50`,
        why: "console.log faqat ko'rsatadi, qiymat bermaydi. Natija keyin ishlatilsa, return kerak."
      }
    },
    {
      title: "Nuqta-vergul",
      body: "Har buyruq oxiriga [[;]] qo'yiladi. Qo'ymasang, JavaScript ko'pincha o'zi qo'shadi — bu **ASI** (automatic semicolon insertion). Lekin ba'zan u kutgandek ishlamaydi: keyingi qator [[(]] yoki [[[]] bilan boshlansa.",
      analogy: "Gap oxiridagi nuqta: qo'ymasang ham odam tushunadi, lekin ba'zan ikki gap yopishib, ma'nosi o'zgaradi.",
      why: "Jamoa bitta uslubni tanlaydi. Prettier saqlaganingda nuqta-vergulni o'zi qo'yadi, buni o'ylab o'tirmaysan.",
      code: `function xato() {
  return            // ASI shu yerga ; qo'yadi
  42;
}
console.log(xato());

function togri() {
  return (          // qavs shu qatorda ochilsa, davom etadi
    42
  );
}
console.log(togri());`,
      lang: "js",
      result: `undefined
42`,
      mistake: {
        lang: "js",
        bad: `const a = 5
[1, 2].forEach(console.log)`,
        good: `const a = 5;
[1, 2].forEach(console.log);`,
        why: "Birinchisi [[5[1, 2].forEach(...)]] deb o'qiladi va TypeError chiqadi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Ikki sonning kattasini qaytaradigan funksiya yoz ([[Math.max]] siz).",
      solution: `function kattasi(a, b) {
  if (a > b) return a;
  return b;
}
console.log(kattasi(3, 9));   // 9`
    },
    {
      level: "O'rta",
      lang: "js",
      task: `Matnni teskari qilib qaytaradigan va **palindrom** (ikki tomondan bir xil o'qiladigan, masalan "kiyik") ekanini tekshiradigan ikki funksiya yoz.`,
      solution: `function teskari(matn) {
  let natija = "";
  for (let i = matn.length - 1; i >= 0; i--) {
    natija += matn[i];
  }
  return natija;
}
function palindrommi(matn) {
  const toza = matn.toLowerCase().trim();
  return toza === teskari(toza);
}
console.log(teskari("salom"));        // molas
console.log(palindrommi("Kiyik"));    // true`,
      note: "Ikkinchi funksiya birinchisidan foydalanadi: kichik funksiyalardan kattasi yig'iladi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "[[tubmi(n)]] funksiyasini yoz (tub son faqat 1 ga va o'ziga bo'linadi). Keyin 1 dan 50 gacha hamma tub sonni bir qatorda chiqar.",
      solution: `function tubmi(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {     // ildizigacha tekshirish yetarli
    if (n % i === 0) return false;
  }
  return true;
}

let natija = "";
for (let i = 1; i <= 50; i++) {
  if (tubmi(i)) natija += i + " ";
}
console.log(natija.trim());
// 2 3 5 7 11 13 17 19 23 29 31 37 41 43 47`,
      note: "Bo'luvchi topilishi bilan return funksiyani to'xtatadi, qolganini tekshirish shart emas."
    }
  ],
  homework: {
    task: `"Asboblar" faylini yarat: kamida 6 ta foydali funksiya (narx formati, bosh harf, qisqartirish, tub son, foiz, tasodifiy son) va har biriga 3 tadan sinov.`,
    checklist: [
      "Har funksiya bitta ish qiladi va fe'l bilan nomlangan",
      "Natija return bilan qaytadi",
      "Kamida bittasida standart parametr bor",
      "Hamma solishtirish === bilan",
      "Chekka holatlar (bo'sh matn, 0) sinalgan"
    ]
  },
  quiz: [
    {
      q: "return siz funksiya nima qaytaradi?",
      options: [
        ["[[undefined]]", "Natija berilmagan."],
        ["[[null]]", "null ni o'zing qaytarishing kerak."],
        ["Oxirgi qator qiymatini", "JavaScript da bunday emas."]
      ],
      answer: 0
    },
    {
      q: "Parametr va argument farqi?",
      options: [
        ["Parametr — nom, argument — berilgan qiymat", "[[f(x)]] da x parametr, [[f(5)]] da 5 argument."],
        ["Farqi yo'q", "Kundalik nutqda aralashadi, lekin ma'nosi boshqa."],
        ["Argument faqat son bo'ladi", "Har qanday qiymat bo'lishi mumkin."]
      ],
      answer: 0
    },
    {
      q: `[[0 == ""]] natijasi?`,
      options: [
        ["[[true]]", "== ikkalasini songa aylantiradi. Shuning uchun === ishlat."],
        ["[[false]]", "Bu === natijasi."],
        ["Xato", "Xato chiqmaydi."]
      ],
      answer: 0
    },
    {
      q: "[[for (let i = 0; i < 4; i++)]] necha marta aylanadi?",
      options: [
        ["4 marta", "i: 0, 1, 2, 3."],
        ["5 marta", "4 da shart false bo'ladi."],
        ["3 marta", "0 ham hisobga kiradi."]
      ],
      answer: 0
    },
    {
      q: "Har harf yozilganda ishlaydigan hodisa?",
      options: [
        ["[[input]]", "Jonli qidiruv uchun qulay."],
        ["[[change]]", "Maydondan chiqqanda ishlaydi."],
        ["[[submit]]", "Forma yuborilganda."]
      ],
      answer: 0
    }
  ],
  recap: "=== ishlat, matn metodi natijasini saqla, takrorni siklga, ishni funksiyaga chiqar. Natija kerak bo'lsa, return yoz.",
  links: [
    ["MDN: Funksiyalar", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"],
    ["MDN: String", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String"],
    ["MDN: for", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for"]
  ],
  terms: [
    ["funksiya", "Nomlangan, qayta ishlatiladigan kod bo'lagi."],
    ["parametr", "Funksiya kirishidagi nom."],
    ["argument", "Funksiyaga berilgan haqiqiy qiymat."],
    ["return", "Natijani qaytarib, funksiyadan chiqish."],
    ["sikl (loop)", "Kodni takrorlash."],
    ["metod", "Obyekt yoki matnga tegishli funksiya."],
    ["ASI", "Nuqta-vergulni JavaScript o'zi qo'yishi."],
    ["palindrom", "Ikki tomondan bir xil o'qiladigan matn."]
  ],
  playground: {
    task: `[[narxFormat]] funksiyasi 1250000 ni "1 250 000 so'm" qilib chiqaryapti. Unga ikkinchi parametr — valyuta qo'sh. Keyin 1 dan 10 gacha ko'paytirish jadvali funksiyasini yoz.`,
    html: "<h2>Funksiyalar</h2>",
    js: `function narxFormat(son) {
  const matn = String(son);
  let natija = "";
  for (let i = 0; i < matn.length; i++) {
    // oxiridan sanaganda har 3 belgidan oldin bo'sh joy
    if (i > 0 && (matn.length - i) % 3 === 0) natija += " ";
    natija += matn[i];
  }
  return natija + " so'm";
}
console.log(narxFormat(1250000));
console.log(narxFormat(900));`
  }
},

{
  id: "3-6",
  month: 3,
  day: 6,
  duration: "90 daqiqa",
  title: "Switch va xatolar",
  summary: "Xato xabarini o'qib, sababini topasan. Sahifaga yangi element qo'shasan va tema almashtirasan.",
  goals: [
    "Uch asosiy xato turini farqlaysan",
    "switch bilan ko'p variantni tekshirasan",
    "Yangi element yaratib, sahifaga qo'shasan",
    "Light/dark rejim yasaysan",
    "Ternary operatorni o'rnida ishlatasan"
  ],
  sections: [
    {
      title: "Xato turlari",
      body: `Xato xabari uch qismdan: turi, sababi va qatori. Asosiy turlari:

- [[SyntaxError]] — yozuv buzilgan, fayl umuman ishlamaydi
- [[ReferenceError]] — bunday nom yo'q
- [[TypeError]] — qiymat turi bu amalga to'g'ri kelmaydi
- **Mantiqiy xato** — xabar yo'q, natija noto'g'ri`,
      analogy: `Shifokor: "qornim og'riyapti" yetmaydi, qayer va qachon ekanini so'raydi. Xato xabari aynan shu ma'lumotni beradi.`,
      why: "Xabarni qo'rqmay oxirigacha o'qi, [[main.js:14]] — 14-qator degani. Mantiqiy xatoda console.log yoki DevTools dagi **debugger** (kodni qadam-baqadam yurgizish) yordam beradi.",
      code: `function sina(nomi, f) {
  try {
    f();
  } catch (xato) {
    console.log(nomi, "→", xato.name + ":", xato.message);
  }
}
sina("nom yo'q", () => console.log(ism));
sina("funksiya emas", () => { const a = 5; a(); });
sina("null", () => { const el = null; el.textContent = "x"; });
sina("const", () => { const b = 1; b = 2; });`,
      lang: "js",
      result: `nom yo'q → ReferenceError: ism is not defined
funksiya emas → TypeError: a is not a function
null → TypeError: Cannot set properties of null (setting 'textContent')
const → TypeError: Assignment to constant variable.`,
      illustration: "error-types",
      mistake: {
        lang: "js",
        bad: `const user = null;
console.log(user.ism);        // TypeError
console.log("bu qator ishlamaydi");`,
        good: `const user = null;
if (user) console.log(user.ism);
console.log("davom etdi");`,
        why: "Ushlanmagan xato skriptning qolgan qismini to'xtatadi. Element yoki ma'lumot kelmasligi mumkin bo'lsa, avval tekshir."
      }
    },
    {
      title: "switch",
      body: `[[switch]] bitta qiymatni bir nechta aniq variant bilan solishtiradi (=== bilan). Har [[case]] oxirida [[break]] kerak, [[default]] — hech biri mos kelmasa.

Bir nechta case ni ketma-ket yozsang, ular bitta blokka tushadi.`,
      analogy: `Lift tugmalari: 1, 2, 3 — har biri aniq qavat. "5 dan katta qavatlar" degan tugma yo'q, buning uchun if kerak.`,
      why: "Variant 4 tadan oshsa va hammasi aniq qiymat bo'lsa, switch o'qishga oson. Oraliq tekshiruvi ([[ball > 70]]) uchun if qulay.",
      code: `function kunTuri(kun) {
  switch (kun) {
    case "shanba":
    case "yakshanba":
      return "dam olish";        // return bo'lsa, break shart emas
    case "juma":
      return "qisqa ish kuni";
    default:
      return "ish kuni";
  }
}
console.log(kunTuri("yakshanba"));
console.log(kunTuri("juma"));
console.log(kunTuri("seshanba"));`,
      lang: "js",
      result: `dam olish
qisqa ish kuni
ish kuni`,
      illustration: "switch-flow",
      mistake: {
        lang: "js",
        bad: `const rang = "qizil";

switch (rang) {
  case "qizil": console.log("to'xta");
  case "yashil": console.log("yur");
}`,
        good: `const rang = "qizil";

switch (rang) {
  case "qizil": console.log("to'xta"); break;
  case "yashil": console.log("yur"); break;
}`,
        why: `break bo'lmasa, mos case dan keyingi hammasi ham ishlaydi: qizilda "to'xta" va "yur" birga chiqadi.`
      }
    },
    {
      title: "Element yaratish",
      body: `Uch qadam: [[document.createElement("li")]] — yaratish, [[textContent]] va class — to'ldirish, [[ota.append(el)]] — sahifaga qo'yish. O'chirish — [[el.remove()]].

[[prepend]] boshiga, [[before]] va [[after]] yoniga qo'yadi.`,
      analogy: "Yangi stul: avval ustaxonada yasaladi (hech kim ko'rmaydi), bo'yaladi, keyin xonaga olib kiriladi.",
      why: "Ro'yxatga band qo'shish, xabar chiqarish, serverdan kelgan ma'lumotni ko'rsatish uchun. Foydalanuvchi matnini doim textContent bilan qo'y, [[innerHTML]] bilan emas.",
      code: `const forma = document.querySelector("form");
const royxat = document.querySelector("ul");

forma.addEventListener("submit", function (event) {
  event.preventDefault();
  const matn = forma.ish.value.trim();
  if (!matn) return;

  const li = document.createElement("li");
  li.textContent = matn + " ";

  const ochir = document.createElement("button");
  ochir.type = "button";
  ochir.textContent = "O'chirish";
  ochir.addEventListener("click", () => li.remove());

  li.append(ochir);
  royxat.append(li);
  forma.reset();
});`,
      lang: "js",
      demoH: 170,
      demo: `<form><input name="ish" aria-label="Yangi ish" placeholder="Yangi ish"> <button type="submit">Qo'shish</button></form><ul><li>Non olish</li></ul>`,
      illustration: "create-element",
      mistake: {
        lang: "js",
        bad: `royxat.innerHTML += "<li>" + maydon.value + "</li>";`,
        good: `const li = document.createElement("li");
li.textContent = maydon.value;
royxat.append(li);`,
        why: "innerHTML foydalanuvchi yozganini HTML deb bajaradi: begona kod kirib qolishi mumkin. Bu hujum **XSS** (cross-site scripting) deyiladi. Bundan tashqari, eski tugmalarning tinglovchilari ham yo'qoladi.",
        part: true
      }
    },
    {
      title: "Light/dark rejim",
      body: `Ranglar CSS o'zgaruvchilarida bo'lsa, tema almashtirish — bitta atribut yoki class ni almashtirish: [[document.documentElement.dataset.theme = "dark"]].

[[dataset]] — [[data-]] bilan boshlanadigan atributlarga yo'l: [[data-theme]] → [[dataset.theme]].`,
      analogy: "Xona chirog'i: mebelni almashtirmaysan, faqat chiroq rangini o'zgartirasan, hamma narsa boshqacha ko'rinadi.",
      why: "Tanlovni eslab qolish uchun 4-oyda [[localStorage]] ni qo'shasan. Tugma holatini [[aria-pressed]] bilan ham bildir.",
      code: `const tugma = document.querySelector("button");
const ildiz = document.documentElement;       // <html>

tugma.addEventListener("click", function () {
  const qorongi = ildiz.dataset.theme === "dark";
  ildiz.dataset.theme = qorongi ? "light" : "dark";
  tugma.textContent = qorongi ? "To'q tema" : "Och tema";
  tugma.setAttribute("aria-pressed", String(!qorongi));
});`,
      lang: "js",
      demoH: 130,
      demo: `<style>:root{--fon:#fff;--matn:#222}[data-theme=dark]{--fon:#18222a;--matn:#e6edf0}body{background:var(--fon);color:var(--matn)}</style><h3>Tema almashadi</h3><button type="button" aria-pressed="false">To'q tema</button>`,
      mistake: {
        lang: "js",
        bad: `document.body.style.background = "black";
document.querySelector("h1").style.color = "white";
document.querySelector("p").style.color = "white";`,
        good: `document.documentElement.dataset.theme = "dark";`,
        why: "Har elementni alohida bo'yasang, yangi element qo'shilganda unutasan. Bitta atribut va CSS o'zgaruvchilari hammasini qamraydi."
      }
    },
    {
      title: "Ternary operator",
      body: "[[shart ? agar_true : agar_false]] — if/else ning qisqa shakli. Farqi: u **qiymat** beradi, shuning uchun o'zgaruvchiga yozish yoki matn ichiga qo'yish mumkin.",
      analogy: `"Yomg'ir yog'yaptimi? Ha — zontik, yo'q — ko'zoynak." Bitta savol, ikki javob.`,
      why: "Ikki qisqa variant bo'lganda. Uch va undan ortiq shart bo'lsa, if yoz: ichma-ich ternary o'qilmaydi.",
      code: `const yosh = 20;
const narx = yosh < 12 ? 0 : 25000;
console.log(narx);

const soni = 1;
console.log(\`Savatda \${soni === 0 ? "hech narsa yo'q" : soni + " ta mahsulot"}\`);

const onlayn = false;
console.log(onlayn ? "Tarmoqda" : "Oflayn");`,
      lang: "js",
      result: `25000
Savatda 1 ta mahsulot
Oflayn`,
      mistake: {
        lang: "js",
        bad: `const x = 75;

const b = x > 90 ? "a" : x > 70 ? "b" : x > 50 ? "c" : "d";`,
        good: `const x = 75;

let b = "d";
if (x > 90) b = "a";
else if (x > 70) b = "b";
else if (x > 50) b = "c";`,
        why: "Kod qisqa bo'lgani bilan har o'qishda hisoblab chiqishga to'g'ri keladi. Tushunarli kod qisqa koddan afzal."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Oy raqami (1–12) bo'yicha faslni qaytaradigan switch yoz.",
      solution: `function fasl(oy) {
  switch (oy) {
    case 12: case 1: case 2: return "qish";
    case 3: case 4: case 5: return "bahor";
    case 6: case 7: case 8: return "yoz";
    case 9: case 10: case 11: return "kuz";
    default: return "bunday oy yo'q";
  }
}
console.log(fasl(12), fasl(4), fasl(13));`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Kalkulyator funksiyasi: ikki son va amal belgisi beriladi. Nolga bo'lish va noma'lum amal uchun matnli xabar qaytsin.",
      solution: `function hisobla(a, amal, b) {
  switch (amal) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? "Nolga bo'lib bo'lmaydi" : a / b;
    default: return "Noma'lum amal: " + amal;
  }
}
console.log(hisobla(8, "/", 2), hisobla(8, "/", 0), hisobla(2, "^", 3));`
    },
    {
      level: "Qiyin",
      lang: "html",
      task: "Xabarnoma funksiyasi: [[xabar(matn, turi)]] chaqirilganda sahifa pastida rangli xabar chiqsin, ustiga bosilsa yo'qolsin. Turi: ok, xato.",
      solution: `<style>
  .xabar { margin: 8px 0; padding: 12px; color: white; cursor: pointer; border: 0; display: block; width: 100%; text-align: left; }
  .xabar-ok { background: #1c6f36; }
  .xabar-xato { background: #a8281e; }
</style>
<button type="button" id="ok">Saqlash</button>
<button type="button" id="xato">O'chirish</button>
<div id="joy" aria-live="polite"></div>
<script>
  const joy = document.querySelector("#joy");

  function xabar(matn, turi = "ok") {
    const el = document.createElement("button");
    el.type = "button";
    el.className = \`xabar xabar-\${turi}\`;
    el.textContent = matn;
    el.addEventListener("click", () => el.remove());
    joy.append(el);
  }
  document.querySelector("#ok").addEventListener("click", () => xabar("Saqlandi"));
  document.querySelector("#xato").addEventListener("click", () => xabar("Ruxsat yo'q", "xato"));
</script>`,
      note: `[[aria-live="polite"]] — ekran o'quvchi yangi xabarni o'zi o'qib beradi.`
    }
  ],
  homework: {
    task: `Xaridlar ro'yxati ilovasini yoz: qo'shish, o'chirish, "olindi" deb belgilash va tema almashtirish.`,
    checklist: [
      "Elementlar createElement bilan yaratilgan",
      "Bo'sh matn qo'shilmaydi",
      "Olingan narsa class bilan ajraladi",
      "Tema bitta atribut orqali almashadi",
      "Konsolda xato yo'q"
    ]
  },
  quiz: [
    {
      q: `"Cannot read properties of null" qaysi tur?`,
      options: [
        ["TypeError", "null dan xususiyat olib bo'lmaydi."],
        ["SyntaxError", "Yozuv to'g'ri, qiymat noto'g'ri."],
        ["ReferenceError", "O'zgaruvchi bor, faqat ichi null."]
      ],
      answer: 0
    },
    {
      q: "switch da break unutilsa?",
      options: [
        ["Keyingi case lar ham bajariladi", "Bu fall-through deyiladi."],
        ["Xato chiqadi", "Xato chiqmaydi, shuning uchun topish qiyin."],
        ["switch to'xtaydi", "Aynan to'xtamaydi."]
      ],
      answer: 0
    },
    {
      q: "createElement dan keyin element ko'rinmayapti. Nega?",
      options: [
        ["append qilinmagan", "U hali faqat xotirada."],
        ["textContent bo'sh emas", "Matn bor bo'lsa ham sahifaga qo'yish kerak."],
        ["defer yo'q", "Skript ishlagan, muammo boshqa joyda."]
      ],
      answer: 0
    },
    {
      q: "Foydalanuvchi matnini sahifaga xavfsiz qo'yish?",
      options: [
        ["[[textContent]]", "Matn HTML sifatida bajarilmaydi."],
        ["[[innerHTML]]", "Begona kod ishlab ketishi mumkin."],
        ["[[eval]]", "Bu eng xavflisi."]
      ],
      answer: 0
    },
    {
      q: "Ternary ni qachon ishlatasan?",
      options: [
        ["Ikki qisqa qiymatdan birini tanlashda", "U qiymat qaytaradi."],
        ["Besh xil shart bo'lganda", "if yoki switch o'qishliroq."],
        ["Sikl o'rniga", "Ternary takrorlamaydi."]
      ],
      answer: 0
    }
  ],
  recap: "Xato xabarini oxirigacha o'qi: turi, sababi, qatori. switch da break, element uchun createElement + textContent + append.",
  links: [
    ["MDN: Xatolar ma'lumotnomasi", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors"],
    ["MDN: switch", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch"],
    ["MDN: createElement", "https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement"]
  ],
  terms: [
    ["SyntaxError", "Kod yozuvi buzilganda chiqadigan xato."],
    ["ReferenceError", "Mavjud bo'lmagan nom ishlatilganda chiqadigan xato."],
    ["TypeError", "Qiymat turi amalga mos kelmaganda chiqadigan xato."],
    ["debugger", "Kodni qadam-baqadam tekshirish vositasi."],
    ["switch", "Bitta qiymatni ko'p variant bilan solishtirish."],
    ["ternary", "shart ? a : b ko'rinishidagi qisqa tanlov."],
    ["dataset", "data- atributlariga JavaScript dan yo'l."],
    ["XSS", "Sahifaga begona kod kiritish hujumi."]
  ],
  playground: {
    task: `Ishlar ro'yxatiga hisoblagich qo'sh: "Jami: 3". Element qo'shilganda ham, o'chirilganda ham yangilansin ([[royxat.children.length]]).`,
    html: `<form>
  <input name="ish" aria-label="Yangi ish">
  <button type="submit">Qo'shish</button>
</form>
<ul></ul>
<p id="jami"></p>`,
    h: 180,
    js: `const forma = document.querySelector("form");
const royxat = document.querySelector("ul");

forma.addEventListener("submit", (event) => {
  event.preventDefault();
  const matn = forma.ish.value.trim();
  if (!matn) return;
  const li = document.createElement("li");
  li.textContent = matn;
  li.addEventListener("click", () => li.remove());
  royxat.append(li);
  forma.reset();
});`
  }
},

{
  id: "3-7",
  month: 3,
  day: 7,
  duration: "80 daqiqa",
  title: "Massiv",
  summary: "Ko'p qiymatni bitta o'zgaruvchida saqlaysan va boshqarasan.",
  goals: [
    "Massiv yaratib, elementiga murojaat qilasan",
    "Boshi va oxiriga qo'shib, o'chirasan",
    "Massivni sikl bilan ko'rib chiqasan",
    "split va join bilan matnni bo'lib, ulaysan"
  ],
  sections: [
    {
      title: "Array nima",
      body: `**Array** (massiv) — tartiblangan qiymatlar ro'yxati. Elementlar [[[]]] ichida vergul bilan yoziladi, **indeks** (tartib raqami) 0 dan boshlanadi.

[[length]] — uzunligi, oxirgi element — [[arr[arr.length - 1]]] yoki [[arr.at(-1)]].`,
      analogy: "Poyezd vagonlari: nollinchidan boshlab raqamlangan, har birida bitta yuk, oxiriga yangi vagon ulasa bo'ladi.",
      why: "Mahsulotlar, xabarlar, baholar — bir turdagi ko'p narsa bo'lsa, massiv. [[meva1]], [[meva2]], [[meva3]] kabi o'zgaruvchilar paydo bo'lsa, bu massiv kerakligining belgisi.",
      code: `const mevalar = ["olma", "anor", "uzum", "behi"];

console.log(mevalar[0], mevalar[2]);
console.log(mevalar.length, mevalar.at(-1));

mevalar[1] = "nok";              // almashtirish
console.log(mevalar);
console.log(mevalar[10]);        // bunday joy yo'q
console.log(Array.isArray(mevalar), typeof mevalar);`,
      lang: "js",
      result: `olma uzum
4 behi
[ 'olma', 'nok', 'uzum', 'behi' ]
undefined
true object`,
      illustration: "array-index",
      mistake: {
        lang: "js",
        bad: `const a = ["x", "y", "z"];
console.log(a[a.length]);   // undefined`,
        good: `const a = ["x", "y", "z"];
console.log(a[a.length - 1]);   // "z"`,
        why: "Uzunlik 3, lekin indekslar 0, 1, 2. Oxirgisi doim bitta kam."
      }
    },
    {
      title: "Qo'shish va o'chirish",
      body: `- [[push(x)]] — oxiriga qo'shadi, [[pop()]] — oxirgisini olib tashlaydi
- [[unshift(x)]] — boshiga qo'shadi, [[shift()]] — birinchisini oladi

pop va shift olib tashlangan elementni qaytaradi. push va unshift yangi uzunlikni.`,
      analogy: "Likopchalar uyumi: ustiga qo'yasan (push), ustidan olasan (pop). Navbat: oxiriga turasan (push), boshidan chaqirishadi (shift).",
      why: "Ko'p elementli massivda push va pop tez, shift va unshift sekinroq: hamma indeks siljiydi. Birlashtirish uchun **spread** (yoyish): [[[...a, ...b]]].",
      code: `const navbat = ["Ali", "Vali"];

navbat.push("Gani");
navbat.unshift("Shoshilinch");
console.log(navbat);

const birinchi = navbat.shift();
const oxirgi = navbat.pop();
console.log(birinchi, oxirgi, navbat);

const kechki = ["Sobir"];
const hammasi = [...navbat, ...kechki, "Lola"];   // yangi massiv
console.log(hammasi);`,
      lang: "js",
      result: `[ 'Shoshilinch', 'Ali', 'Vali', 'Gani' ]
Shoshilinch Gani [ 'Ali', 'Vali' ]
[ 'Ali', 'Vali', 'Sobir', 'Lola' ]`,
      mistake: {
        lang: "js",
        bad: `let a = [1, 2];
a = a.push(3);
console.log(a);   // 3`,
        good: `const a = [1, 2];
a.push(3);
console.log(a);   // [1, 2, 3]`,
        why: "push massivni o'zgartiradi va yangi **uzunlikni** qaytaradi. Uni qayta yozsang, massiv o'rnida son qoladi."
      }
    },
    {
      title: "Massivni ko'rib chiqish",
      body: "Eng oddiy yo'li — [[for]] va indeks. Yig'indi, eng katta, izlash — hammasi bitta qolip: tashqarida boshlang'ich qiymat, ichida yangilash.",
      analogy: "Kassir: tasmadagi har mahsulotni birma-bir o'tkazadi va umumiy hisobga qo'shib boradi.",
      why: "Bu qolipni tushunsang, 10-darsdagi [[reduce]] va [[filter]] nima qilayotganini darhol ko'rasan.",
      code: `const narxlar = [12000, 8500, 43000, 5000];

let jami = 0;
let engKatta = narxlar[0];        // 0 emas: hammasi manfiy bo'lishi ham mumkin

for (let i = 0; i < narxlar.length; i++) {
  jami += narxlar[i];
  if (narxlar[i] > engKatta) engKatta = narxlar[i];
}
console.log("Jami:", jami);
console.log("O'rtacha:", jami / narxlar.length);
console.log("Eng qimmati:", engKatta, Math.max(...narxlar));`,
      lang: "js",
      result: `Jami: 68500
O'rtacha: 17125
Eng qimmati: 43000 43000`,
      mistake: {
        lang: "js",
        bad: `const narxlar = [100, 200, 300];
let jami = 0;

for (let i = 0; i <= narxlar.length; i++) {
  jami += narxlar[i];   // oxirida NaN
}`,
        good: `const narxlar = [100, 200, 300];
let jami = 0;

for (let i = 0; i < narxlar.length; i++) {
  jami += narxlar[i];
}`,
        why: "[[<=]] bitta ortiqcha aylanadi: [[narxlar[4]]] undefined, songa undefined qo'shilsa NaN."
      }
    },
    {
      title: "split() va join()",
      body: `[[split(belgi)]] — matnni kesib massiv qiladi. [[join(belgi)]] — massivni ulab matn qiladi. [[split("")]] har harfni alohida beradi.`,
      analogy: "Non kesish va bo'laklarni ipga tizish: pichoq qayerga tegsa, o'sha belgi yo'qoladi.",
      why: `So'zlarni sanash, sanani bo'laklash, manzildan slug (havola uchun matn) yasash uchun. Ko'p matn masalasi "bo'l, o'zgartir, ula" qolipida yechiladi.`,
      code: `const gap = "men front end o'rganyapman";
const sozlar = gap.split(" ");
console.log(sozlar, sozlar.length);

const [kun, oy, yil] = "23.12.2026".split(".");   // darhol nomlab olish
console.log(yil, oy, kun);

console.log(sozlar.join("-"));
console.log("salom".split("").reverse().join(""));`,
      lang: "js",
      result: `[ 'men', 'front', 'end', "o'rganyapman" ] 4
2026 12 23
men-front-end-o'rganyapman
molas`,
      illustration: "split-join",
      mistake: {
        lang: "js",
        bad: `const s = "a,b,c";
s.split(",");
console.log(s[0], s.length);   // "a" 5`,
        good: `const s = "a,b,c";
const qismlar = s.split(",");
console.log(qismlar[0], qismlar.length);   // "a" 3`,
        why: "split yangi massiv qaytaradi, matn o'zi matnligicha qoladi. Natijani o'zgaruvchiga yoz."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Massivdagi juft sonlar nechtaligini top.",
      solution: `const sonlar = [3, 8, 12, 5, 6];
let soni = 0;
for (let i = 0; i < sonlar.length; i++) {
  if (sonlar[i] % 2 === 0) soni++;
}
console.log(soni);   // 3`
    },
    {
      level: "O'rta",
      lang: "js",
      task: `Har so'zning birinchi harfini katta qil: "toshkent shahri" → "Toshkent Shahri".`,
      solution: `function boshHarflar(gap) {
  const sozlar = gap.split(" ");
  for (let i = 0; i < sozlar.length; i++) {
    const s = sozlar[i];
    sozlar[i] = s.slice(0, 1).toUpperCase() + s.slice(1);
  }
  return sozlar.join(" ");
}
console.log(boshHarflar("toshkent shahri"));`,
      note: "[[slice(0, 1)]] bo'sh matnda ham xato bermaydi, [[s[0].toUpperCase()]] esa beradi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Massivni tayyor [[reverse]] siz, yangi massiv yaratmasdan (o'z joyida) teskari qil.",
      solution: `function teskari(arr) {
  let chap = 0;
  let ong = arr.length - 1;
  while (chap < ong) {
    [arr[chap], arr[ong]] = [arr[ong], arr[chap]];
    chap++;
    ong--;
  }
  return arr;
}
console.log(teskari([1, 2, 3, 4, 5]));   // [ 5, 4, 3, 2, 1 ]`,
      note: "Ikki ko'rsatkich qolipi: chetlardan markazga qarab almashtiriladi, o'rtadagisi joyida qoladi."
    }
  ],
  homework: {
    task: "Ishlar ro'yxatini massivga ko'chir: sahifa har doim massivdan qayta chizilsin ([[chiz()]] funksiyasi).",
    checklist: [
      "Ma'lumot massivda, DOM faqat ko'rsatadi",
      "Qo'shish push, o'chirish massivdan bajariladi",
      "chiz() avval ro'yxatni tozalaydi",
      "Bo'sh ro'yxatda tushunarli yozuv chiqadi",
      "Jami soni length dan olinadi"
    ]
  },
  quiz: [
    {
      q: `[[["a", "b", "c"]]] da [["c"]] ning indeksi?`,
      options: [
        ["[[2]]", "Sanash 0 dan boshlanadi."],
        ["[[3]]", "Bu uzunlik."],
        ["[[1]]", `Bu "b".`]
      ],
      answer: 0
    },
    {
      q: "Massiv oxiriga qo'shadigan metod?",
      options: [
        ["[[push]]", "Yangi uzunlikni qaytaradi."],
        ["[[unshift]]", "Boshiga qo'shadi."],
        ["[[pop]]", "Oxirgisini olib tashlaydi."]
      ],
      answer: 0
    },
    {
      q: `[["a-b-c".split("-").length]] nechaga teng?`,
      options: [
        ["[[3]]", "Uch bo'lak chiqadi."],
        ["[[5]]", "Bu matn uzunligi."],
        ["[[2]]", "Bu chiziqchalar soni."]
      ],
      answer: 0
    },
    {
      q: "Massivni tekshirishning to'g'ri yo'li?",
      options: [
        ["[[Array.isArray(x)]]", "Aniq javob beradi."],
        [`[[typeof x === "array"]]`, `typeof "object" qaytaradi.`],
        ["[[x.length > 0]]", "Matnda ham length bor."]
      ],
      answer: 0
    },
    {
      q: "[[const a = []; a.push(1)]] xato beradimi?",
      options: [
        ["Yo'q, const massivning ichini himoyalamaydi", "Faqat a ga yangi qiymat berib bo'lmaydi."],
        ["Ha, const o'zgarmaydi", "Bog'lanish o'zgarmaydi, ichi o'zgaradi."],
        ["Faqat strict rejimda", "Strict rejimda ham ishlaydi."]
      ],
      answer: 0
    }
  ],
  recap: "Indeks 0 dan, oxirgisi length - 1. push/pop oxirida, unshift/shift boshida. split bo'ladi, join ulaydi.",
  links: [
    ["MDN: Array", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array"],
    ["javascript.info: Massivlar", "https://javascript.info/array"]
  ],
  terms: [
    ["array (massiv)", "Tartiblangan qiymatlar ro'yxati."],
    ["indeks", "Elementning 0 dan boshlanadigan tartib raqami."],
    ["push / pop", "Massiv oxiriga qo'shish va oxiridan olish."],
    ["shift / unshift", "Massiv boshidan olish va boshiga qo'shish."],
    ["spread (...)", "Massiv yoki obyektni elementlarga yoyish."],
    ["slug", "Havolada ishlatiladigan, chiziqchali matn."]
  ],
  playground: {
    task: "Matndagi eng uzun so'zni topadigan kodni tugat. Keyin so'zlarni teskari tartibda ulab chiqar.",
    html: "<h2>So'zlar</h2>",
    js: `const gap = "Dasturlash sabr va muntazam mashq talab qiladi";
const sozlar = gap.split(" ");

let engUzun = "";
for (let i = 0; i < sozlar.length; i++) {
  // shart yoz: hozirgi so'z engUzun dan uzunmi?
  console.log(i, sozlar[i], sozlar[i].length);
}
console.log("Eng uzuni:", engUzun);`
  }
},

{
  id: "3-8",
  month: 3,
  day: 8,
  duration: "90 daqiqa",
  title: "Obyekt",
  summary: "Haqiqiy narsalarni kodda tasvirlaysan va qiymatlar xotirada qanday saqlanishini tushunasan.",
  goals: [
    "Obyekt yaratib, xususiyatini o'qiysan va o'zgartirasan",
    "Nuqta va kvadrat qavsli murojaatni farqlaysan",
    "Primitive va reference farqini chizib berasan",
    "parseInt va Number ni o'rnida ishlatasan"
  ],
  sections: [
    {
      title: "Object",
      body: `**Object** (obyekt) — nomlangan qiymatlar to'plami: [[{ kalit: qiymat }]]. Boshqa tillarda uni **dictionary** (lug'at) yoki **hash-table** (kalit bo'yicha tez topadigan jadval) deyishadi.

[[user.ism]] — nuqta bilan, [[user["ism"]]] — qavs bilan. Qavs ichiga o'zgaruvchi ham qo'yiladi.`,
      analogy: `Pasport: "Familiya: Karimova", "Tug'ilgan yil: 2006". Ma'lumotni tartib raqami bilan emas, nomi bilan topasan.`,
      why: "Bir narsaning turli xossalari bo'lsa — obyekt, bir xil narsalar ro'yxati bo'lsa — massiv. Ko'pincha birga keladi: obyektlar massivi.",
      code: `const user = {
  ism: "Aziza",
  yosh: 20,
  manzil: { shahar: "Samarqand" },      // ichma-ich
  salomlash() {                          // obyekt ichidagi funksiya: metod
    return \`Salom, men \${this.ism}\`;
  },
};

console.log(user.ism, user.manzil.shahar);
user.yosh = 21;                          // o'zgartirish
user.kasb = "dizayner";                  // yangi qo'shish
delete user.yosh;                        // o'chirish
console.log(user.salomlash());
console.log("kasb" in user, user.telefon);

const kalit = "ism";
console.log(user[kalit]);                // kalit o'zgaruvchida`,
      lang: "js",
      result: `Aziza Samarqand
Salom, men Aziza
true undefined
Aziza`,
      illustration: "object-dict",
      mistake: {
        lang: "js",
        bad: `const user = { ism: "Ali" };

const kalit = "ism";
console.log(user.kalit);   // undefined`,
        good: `const user = { ism: "Ali" };

const kalit = "ism";
console.log(user[kalit]);`,
        why: `[[user.kalit]] aynan "kalit" nomli xususiyatni qidiradi. O'zgaruvchi ichidagi nom kerak bo'lsa, qavs ishlat.`
      }
    },
    {
      title: "Obyektlar massivi",
      body: "Serverdan keladigan ma'lumotning ko'pi shu ko'rinishda: massiv ichida obyektlar. Ularni sikl bilan ko'rib, kerakli xususiyatini olasan.",
      analogy: "Kartoteka: har kartochka bitta kitob (obyekt), quti esa hamma kartochka (massiv).",
      why: "Mahsulotlar sahifasi, foydalanuvchilar jadvali, chat xabarlari — hammasi shu tuzilish. Har birida takrorlanmas [[id]] bo'lsin: o'chirish va topishda kerak.",
      code: `const kitoblar = [
  { id: 1, nomi: "O'tkan kunlar", narx: 45000, bor: true },
  { id: 2, nomi: "Shum bola", narx: 30000, bor: false },
  { id: 3, nomi: "Sariq devni minib", narx: 38000, bor: true },
];

let jami = 0;
for (let i = 0; i < kitoblar.length; i++) {
  const k = kitoblar[i];
  if (!k.bor) continue;              // yo'g'ini o'tkazib yuborish
  jami += k.narx;
  console.log(\`\${k.id}. \${k.nomi}\`);
}
console.log("Jami:", jami);
console.log(kitoblar[1].nomi);`,
      lang: "js",
      result: `1. O'tkan kunlar
3. Sariq devni minib
Jami: 83000
Shum bola`,
      mistake: {
        lang: "js",
        bad: `const nomlar = ["A", "B"];
const narxlar = [100, 200];   // alohida massivlar`,
        good: `const mahsulotlar = [
  { nomi: "A", narx: 100 },
  { nomi: "B", narx: 200 },
];`,
        why: "Ikki parallel massivdan bittasini saralasang yoki o'chirsang, ular bir-biriga mos kelmay qoladi."
      }
    },
    {
      title: "Primitive va reference",
      body: `Oddiy turlar (**primitive**) qiymati bilan nusxalanadi. Obyekt va massivda esa o'zgaruvchi **reference** (manzil) saqlaydi: nusxalasang, faqat manzil ko'chadi va ikkala nom bitta obyektga qaraydi.

Shu sababli [[{} === {}]] false: ikki alohida manzil.`,
      analogy: "Primitive — qog'ozga yozilgan raqam: ko'chirib olsang, seniki alohida. Reference — uy manzili: manzilni do'stingga bersang, u o'sha uyning devorini bo'yasa, senda ham bo'yalgan bo'ladi.",
      why: "Funksiyaga berilgan obyekt ichkarida o'zgartirilsa, tashqarida ham o'zgaradi — bu eng ko'p uchraydigan xatolardan. Nusxa olish uchun [[{ ...obj }]] yoki [[[...arr]]] ishlat.",
      code: `let a = 5;
let b = a;
b = 10;
console.log(a, b);              // a o'zgarmadi

const x = { yosh: 20 };
const y = x;                    // manzil nusxalandi
y.yosh = 21;
console.log(x.yosh);            // x ham o'zgardi!

const z = { ...x };             // yangi obyekt
z.yosh = 99;
console.log(x.yosh, z.yosh);

console.log({ n: 1 } === { n: 1 }, x === y);`,
      lang: "js",
      result: `5 10
21
21 99
false true`,
      illustration: "prim-ref",
      mistake: {
        lang: "js",
        bad: `function yoshQosh(user) {
  user.yosh++;            // asl obyektni o'zgartirdi
  return user;
}`,
        good: `function yoshQosh(user) {
  return { ...user, yosh: user.yosh + 1 };
}`,
        why: "Funksiya berilgan obyektni jimgina o'zgartirsa, uni chaqirgan odam bundan bexabar qoladi. Yangi nusxa qaytargan xavfsiz."
      }
    },
    {
      title: "parseInt va parseFloat",
      body: `[[parseInt("42px")]] matn boshidagi butun sonni oladi, [[parseFloat("3.5kg")]] kasrni. [[Number()]] esa butun matn son bo'lishini talab qiladi.

parseInt ning ikkinchi argumenti — sanoq sistemasi: [[parseInt("1010", 2)]] → 10.`,
      analogy: "Number — qattiqqo'l nazoratchi: bitta ortiqcha harf bo'lsa, o'tkazmaydi. parseInt — yumshoqroq: boshidagi raqamni olib, qolganini tashlab yuboradi.",
      why: `CSS dan kelgan [["16px"]] uchun parseInt, foydalanuvchi kiritgan son uchun Number qulay: "12abc" xato ekanini bildiradi.`,
      code: `console.log(parseInt("42px"), Number("42px"));
console.log(parseFloat("3.75 kg"), parseInt("3.75"));
console.log(parseInt("px42"));                // raqamdan boshlanmadi
console.log(parseInt("1010", 2), parseInt("ff", 16));
console.log(Number(""), parseInt(""));        // bo'sh matnga e'tibor ber`,
      lang: "js",
      result: `42 NaN
3.75 3
NaN
10 255
0 NaN`,
      mistake: {
        lang: "js",
        bad: `if (parseInt(maydon.value)) saqla();   // "0" va "12abc" muammo`,
        good: `const son = Number(maydon.value);
if (maydon.value.trim() !== "" && !Number.isNaN(son)) saqla();`,
        why: `0 falsy bo'lgani uchun o'tmay qoladi, "12abc" esa 12 bo'lib o'tib ketadi.`,
        part: true
      }
    },
    {
      title: "Tiplar bilan ishlash: typeof va tipizatsiya",
      body: `**Tipizatsiya** — til turlarga qanday munosabatda bo'lishi. JavaScript **dinamik**: bitta let ga avval son, keyin matn yozish mumkin. TypeScript kabi **statik** tilda esa tur oldindan belgilanadi.

[[typeof]] primitive uchun yaxshi. Massiv uchun [[Array.isArray]], null uchun [[=== null]] kerak.`,
      analogy: "Dinamik — har narsa solsa bo'ladigan xalta. Statik — tuxum qolipi: unga faqat tuxum sig'adi, xatoni solayotgan paytda bilasan.",
      why: "Tashqi ma'lumot bilan ishlaydigan funksiya boshida turini tekshirish xatoni erta ko'rsatadi. 5-oyda TypeScript buni avtomatik qiladi.",
      code: `function turi(q) {
  if (q === null) return "null";
  if (Array.isArray(q)) return "array";
  return typeof q;
}
console.log(turi(5), turi("a"), turi(null), turi([1]), turi({}), turi(turi));

let narsa = 5;
narsa = "endi matn";          // dinamik tipizatsiya
console.log(turi(narsa));`,
      lang: "js",
      result: `number string null array object function
string`,
      mistake: {
        lang: "js",
        bad: `const user = null;

if (typeof user === "object") console.log(user.ism);`,
        good: `const user = null;

if (user !== null && typeof user === "object") console.log(user.ism);`,
        why: `[[typeof null]] ham "object" beradi va keyingi qadamda TypeError chiqadi.`
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Telefon haqida obyekt yarat (nomi, narxi, xotirasi) va uni bir gapda chiqaradigan metod yoz.",
      solution: `const telefon = {
  nomi: "Model X",
  narx: 3500000,
  xotira: 128,
  tavsif() {
    return \`\${this.nomi}, \${this.xotira} GB, \${this.narx} so'm\`;
  },
};
console.log(telefon.tavsif());`
    },
    {
      level: "O'rta",
      lang: "js",
      task: `Matndagi har harf necha marta uchrashini obyektda sana: "banan" → [[{ b: 1, a: 2, n: 2 }]].`,
      solution: `function harfSana(matn) {
  const hisob = {};
  for (let i = 0; i < matn.length; i++) {
    const h = matn[i];
    if (hisob[h] === undefined) hisob[h] = 0;
    hisob[h]++;
  }
  return hisob;
}
console.log(harfSana("banan"));   // { b: 1, a: 2, n: 2 }`,
      note: "Obyekt aynan lug'at kabi ishladi: harf — kalit, soni — qiymat."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Ikki oddiy obyekt ichi bir xilmi, tekshir (ichma-ich obyektsiz). Kalitlar soni va har qiymati mos kelsin.",
      solution: `function tengmi(a, b) {
  const kalitlarA = Object.keys(a);     // kalitlar massivi
  const kalitlarB = Object.keys(b);
  if (kalitlarA.length !== kalitlarB.length) return false;
  for (let i = 0; i < kalitlarA.length; i++) {
    const k = kalitlarA[i];
    if (a[k] !== b[k]) return false;
  }
  return true;
}
console.log(tengmi({ x: 1, y: 2 }, { y: 2, x: 1 }));   // true
console.log(tengmi({ x: 1 }, { x: 1, y: 2 }));         // false`,
      note: "[[===]] faqat manzilni solishtiradi, shuning uchun ichini o'zimiz tekshiramiz."
    }
  ],
  homework: {
    task: `Kutubxona ilovasini yoz: kitoblar obyektlar massivida, sahifada kartalar bo'lib chiqsin, "o'qildi" holati almashsin.`,
    checklist: [
      "Har kitobda id, nomi, muallif, oqildi bor",
      "Kartalar massivdan chiziladi",
      "Holat o'zgarganda massiv ham, sahifa ham yangilanadi",
      "Kitob o'chirish id bo'yicha",
      "Asl obyekt bexosdan o'zgartirilmagan"
    ]
  },
  quiz: [
    {
      q: "[[const b = a]] (a — obyekt). b.x ni o'zgartirsang?",
      options: [
        ["a.x ham o'zgaradi", "Ikkalasi bitta manzilga qaraydi."],
        ["a o'zgarmaydi", "Bu faqat primitive da."],
        ["Xato chiqadi, b const", "const ichini himoyalamaydi."]
      ],
      answer: 0
    },
    {
      q: "Kalit nomi o'zgaruvchida. Qanday o'qiysan?",
      options: [
        ["[[obj[kalit]]]", "Qavs ichida o'zgaruvchi hisoblanadi."],
        ["[[obj.kalit]]", `Aynan "kalit" nomini qidiradi.`],
        ["[[obj->kalit]]", "Bunday yozuv yo'q."]
      ],
      answer: 0
    },
    {
      q: `[[parseInt("15 ta")]] natijasi?`,
      options: [
        ["[[15]]", "Boshidagi raqamni oladi."],
        ["[[NaN]]", "Bu Number niki."],
        [`[["15"]]`, "parseInt son qaytaradi."]
      ],
      answer: 0
    },
    {
      q: "[[[] === []]] nega false?",
      options: [
        ["Ikki alohida obyekt, manzillari har xil", "=== manzilni solishtiradi."],
        ["Bo'sh massivlar taqiqlangan", "Taqiq yo'q."],
        ["== ishlatish kerak edi", "== bilan ham false."]
      ],
      answer: 0
    },
    {
      q: "Obyektning yuzaki nusxasini olish?",
      options: [
        ["[[{ ...obj }]]", "Yangi obyekt yaratiladi."],
        ["[[const n = obj]]", "Faqat manzil ko'chadi."],
        ["[[obj.copy()]]", "Bunday metod yo'q."]
      ],
      answer: 0
    }
  ],
  recap: "Obyekt — kalit va qiymat, massiv — tartibli ro'yxat. Obyekt manzil bo'yicha uzatiladi, nusxa uchun spread ishlat.",
  links: [
    ["MDN: Obyektlar bilan ishlash", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects"],
    ["javascript.info: Reference", "https://javascript.info/object-copy"],
    ["MDN: parseInt", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt"]
  ],
  terms: [
    ["object (obyekt)", "Kalit va qiymatlar to'plami."],
    ["hash-table", "Qiymatni kalit bo'yicha tez topadigan jadval."],
    ["dictionary", "Lug'at: kalitli ma'lumot tuzilmasining boshqa nomi."],
    ["primitive", "Qiymati bilan nusxalanadigan oddiy tur."],
    ["reference", "Obyektning xotiradagi manzili."],
    ["dinamik tipizatsiya", "O'zgaruvchi turi ish paytida o'zgara olishi."],
    ["statik tipizatsiya", "Tur oldindan belgilanib, o'zgarmasligi."]
  ],
  playground: {
    task: "Savatga uchinchi mahsulot qo'sh va jami narxni hisobla ([[narx * soni]]). Keyin [[nusxa]] ni o'zgartirib, asl obyekt ham o'zgarish-o'zgarmasligini tekshir.",
    html: "<h2>Savat</h2>",
    js: `const savat = [
  { nomi: "Kitob", narx: 45000, soni: 2 },
  { nomi: "Ruchka", narx: 3000, soni: 5 },
];

let jami = 0;
for (let i = 0; i < savat.length; i++) {
  jami += savat[i].narx * savat[i].soni;
}
console.log("Jami:", jami);

const nusxa = savat[0];
nusxa.soni = 10;
console.log(savat[0].soni);`
  }
},

{
  id: "3-9",
  month: 3,
  day: 9,
  duration: "100 daqiqa",
  title: "Date va sikllar",
  summary: "Sana bilan ishlaysan, sikllarning qisqa turlarini va arrow function ni o'rganasan.",
  goals: [
    "Sanani yaratib, formatlaysan",
    "for...of va for...in farqini aytasan",
    "Arrow function yozasan",
    "forEach, includes va map ni ishlatasan"
  ],
  sections: [
    {
      title: "Date",
      body: `[[new Date()]] — hozirgi sana va vaqt. Ichida u 1970-yil 1-yanvardan beri o'tgan millisekundlar soni bo'lib saqlanadi, shuning uchun ikki sanani ayirish mumkin.

Tuzoq: [[getMonth()]] 0 dan boshlanadi (yanvar — 0), [[getDay()]] — hafta kuni (yakshanba — 0), [[getDate()]] — oyning kuni.`,
      analogy: "Sekundomer 1970-yilda yoqilgan va to'xtamagan. Sana — undagi raqam, kalendar esa uni odam tilida ko'rsatadi.",
      why: "Yosh hisoblash, qolgan kunlar, xabar vaqti uchun. Chiroyli chiqarishga [[toLocaleDateString()]] bor, murakkab ishda date-fns kabi kutubxona olinadi.",
      code: `const sana = new Date(2026, 11, 23, 9, 5);   // 11 = dekabr!

console.log(sana.getFullYear(), sana.getMonth() + 1, sana.getDate());
console.log(sana.getHours(), sana.getMinutes(), "hafta kuni:", sana.getDay());

const yangiYil = new Date(2027, 0, 1);
const farq = yangiYil - sana;                // millisekund
console.log("Qoldi:", Math.floor(farq / (1000 * 60 * 60 * 24)), "kun");`,
      lang: "js",
      result: `2026 12 23
9 5 hafta kuni: 3
Qoldi: 8 kun`,
      mistake: {
        lang: "js",
        bad: "const oy = new Date(2026, 12, 1);   // 2027-yil yanvar!",
        good: "const dekabr = new Date(2026, 11, 1);",
        why: "Oylar 0–11. 12 yozsang, xato chiqmaydi, sana keyingi yilga o'tib ketadi."
      }
    },
    {
      title: "padStart",
      body: "[[matn.padStart(uzunlik, belgi)]] — matn kerakli uzunlikka yetguncha **boshiga** belgi qo'shadi. [[padEnd]] — oxiriga.",
      analogy: `Mehmonxona xona raqamlari: 5-xona o'rniga "005" yoziladi, hammasi bir xil uzunlikda turadi.`,
      why: "Soat va sana ko'rsatishda: 9:5 emas, 09:05. padStart faqat matnda bor, shuning uchun sonni avval [[String()]] qil.",
      code: `function ikkiXona(son) {
  return String(son).padStart(2, "0");
}
const soat = 9, daqiqa = 5;
console.log(\`\${ikkiXona(soat)}:\${ikkiXona(daqiqa)}\`);

console.log("7".padStart(3, "0"), "abc".padEnd(6, ".") + "|");

const karta = "8600123456784417";
console.log(karta.slice(-4).padStart(karta.length, "*"));`,
      lang: "js",
      result: `09:05
007 abc...|
************4417`,
      mistake: {
        lang: "js",
        bad: `const son = 5;
console.log(son.padStart(2, "0"));   // TypeError`,
        good: `const son = 5;
console.log(String(son).padStart(2, "0"));`,
        why: "Son turida padStart metodi yo'q."
      }
    },
    {
      title: "for...of va for...in",
      body: `[[for (const x of massiv)]] — qiymatlar bo'ylab: massiv, matn. [[for (const k in obyekt)]] — kalitlar bo'ylab: obyekt.

Indeks ham kerak bo'lsa: [[for (const [i, x] of massiv.entries())]].`,
      analogy: "of — sumkadagi narsalarni birma-bir olish. in — sumkadagi cho'ntak nomlarini o'qish.",
      why: "Qisqa eslab qolish: **o**f — **o**biektlar emas, massiv; **i**n — obyekt **i**chidagi kalit. Massivda in ishlatma: indekslar matn bo'lib keladi.",
      code: `const ranglar = ["qizil", "yashil"];
for (const rang of ranglar) console.log(rang);

for (const [i, rang] of ranglar.entries()) console.log(i, rang);

const user = { ism: "Ali", yosh: 20 };
for (const kalit in user) console.log(kalit, "=", user[kalit]);

for (const i in ranglar) console.log(i, typeof i);   // shuning uchun ishlatma`,
      lang: "js",
      result: `qizil
yashil
0 qizil
1 yashil
ism = Ali
yosh = 20
0 string
1 string`,
      illustration: "for-of-in",
      mistake: {
        lang: "js",
        bad: "for (const x of { a: 1 }) console.log(x);   // TypeError",
        good: "for (const k in { a: 1 }) console.log(k);",
        why: `Oddiy obyekt of bilan yurilmaydi ("is not iterable"). [[Object.entries(obj)]] orqali ham yurish mumkin, uni 4-oyda ko'rasan.`
      }
    },
    {
      title: "Arrow function",
      body: `Strelkali funksiya — qisqa yozuv: [[(a, b) => a + b]]. Tana bitta ifoda bo'lsa, qavs va return kerak emas. Jingalak qavs ochsang, return ni yozishing shart.

Bitta parametrda oddiy qavs ixtiyoriy: [[x => x * 2]].`,
      analogy: "To'liq rasmiy xat o'rniga SMS: ma'no o'sha, ortiqcha so'z yo'q.",
      why: "Boshqa funksiyaga beriladigan kichik funksiyalar uchun qulay: map, addEventListener. Obyekt metodi uchun oddiy funksiya yoz: arrow da [[this]] boshqacha ishlaydi (4-oy).",
      code: `const kvadrat = (x) => x * x;
const salom = () => "Salom!";
const toliq = (ism, familiya) => {
  const natija = \`\${familiya} \${ism}\`;
  return natija;                     // jingalak qavsda return shart
};
const obyekt = (id) => ({ id, holat: "yangi" });   // obyekt qavs ichida

console.log(kvadrat(7), salom(), toliq("Aziza", "Karimova"));
console.log(obyekt(1));`,
      lang: "js",
      result: `49 Salom! Karimova Aziza
{ id: 1, holat: 'yangi' }`,
      mistake: {
        lang: "js",
        bad: `const kvadrat = (x) => { x * x };
console.log(kvadrat(3));   // undefined`,
        good: `const kvadrat = (x) => x * x;
console.log(kvadrat(3));   // 9`,
        why: "Jingalak qavs — funksiya tanasi, unda return kerak. Obyekt qaytarmoqchi bo'lsang, uni oddiy qavsga ol."
      }
    },
    {
      title: "forEach() va includes()",
      body: `[[forEach(funksiya)]] — har element uchun funksiyani chaqiradi. Funksiyaga uch narsa keladi: element, indeks, butun massiv. U hech narsa qaytarmaydi.

[[includes(x)]] — massivda shunday qiymat bormi: true yoki false.`,
      analogy: `forEach — sinfdagi har bolaga daftar tarqatish. includes — "Aziza keldimi?" deb jurnalga qarash.`,
      why: `Sahifaga chizish, konsolga chiqarish kabi "ish bajarish" uchun forEach. Uni [[break]] bilan to'xtatib bo'lmaydi: to'xtatish kerak bo'lsa, for...of ishlat.`,
      code: `const mevalar = ["olma", "anor", "uzum"];

mevalar.forEach((meva, i) => {
  console.log(\`\${i + 1}. \${meva}\`);
});

console.log(mevalar.includes("anor"), mevalar.includes("Anor"));

const ruxsat = ["jpg", "png", "webp"];
const fayl = "rasm.PNG";
const turi = fayl.split(".").at(-1).toLowerCase();
console.log(ruxsat.includes(turi));`,
      lang: "js",
      result: `1. olma
2. anor
3. uzum
true false
true`,
      mistake: {
        lang: "js",
        bad: `const mevalar = ["olma", "anor"];

const natija = mevalar.forEach((m) => m.toUpperCase());
console.log(natija);   // undefined`,
        good: `const mevalar = ["olma", "anor"];

const natija = mevalar.map((m) => m.toUpperCase());
console.log(natija);`,
        why: "forEach natija yig'maydi. Yangi massiv kerak bo'lsa, map ishlat."
      }
    },
    {
      title: "map()",
      body: "[[map(funksiya)]] — har elementni o'zgartirib, **yangi** massiv qaytaradi. Uzunligi asl massiv bilan bir xil, asli o'zgarmaydi.",
      analogy: "Nusxa ko'chirish apparati filtr bilan: qora-oq 10 varaq kirdi, rangli 10 varaq chiqdi.",
      why: "Narxlarni formatlash, obyektlardan faqat nomini olish, ma'lumotdan HTML yasash uchun. React da ro'yxatlar aynan map bilan chiziladi.",
      code: `const narxlar = [1000, 2500, 400];
const chegirmali = narxlar.map((n) => n * 0.9);
console.log(chegirmali, narxlar);

const users = [
  { id: 1, ism: "Ali" },
  { id: 2, ism: "Vali" },
];
console.log(users.map((u) => u.ism));

const html = users.map((u) => \`<li>\${u.ism}</li>\`).join("");
console.log(html);
console.log(["1", "2", "3"].map(Number));`,
      lang: "js",
      result: `[ 900, 2250, 360 ] [ 1000, 2500, 400 ]
[ 'Ali', 'Vali' ]
<li>Ali</li><li>Vali</li>
[ 1, 2, 3 ]`,
      mistake: {
        lang: "js",
        bad: `const users = [{ ism: "ali" }, { ism: "laylo" }];

users.map((u) => { u.ism = u.ism.toUpperCase(); });`,
        good: `const users = [{ ism: "ali" }, { ism: "laylo" }];

const yangi = users.map((u) => ({ ...u, ism: u.ism.toUpperCase() }));`,
        why: "Birinchisi asl obyektlarni o'zgartiradi va [[[undefined, undefined]]] qaytaradi. map dan doim yangi qiymat qaytar."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `[[[1, 2, 3, 4]]] dan kvadratlar massivini va har birining oldiga "№" qo'yilgan matnlar massivini yasa.`,
      solution: `const sonlar = [1, 2, 3, 4];
console.log(sonlar.map((n) => n ** 2));        // [ 1, 4, 9, 16 ]
console.log(sonlar.map((n) => "№" + n));       // [ '№1', '№2', '№3', '№4' ]`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Tug'ilgan sana bo'yicha to'liq yoshni hisobla. Bu yil tug'ilgan kun hali kelmagan bo'lsa, bitta kam bo'lsin.",
      solution: `function yosh(tugilgan, bugun = new Date()) {
  let y = bugun.getFullYear() - tugilgan.getFullYear();
  const oyFarqi = bugun.getMonth() - tugilgan.getMonth();
  const kunFarqi = bugun.getDate() - tugilgan.getDate();
  if (oyFarqi < 0 || (oyFarqi === 0 && kunFarqi < 0)) y--;
  return y;
}
console.log(yosh(new Date(2006, 2, 15), new Date(2026, 1, 1)));   // 19
console.log(yosh(new Date(2006, 2, 15), new Date(2026, 2, 15)));  // 20`,
      note: `"Bugun" ni parametr qilish funksiyani tekshirishni osonlashtiradi: natija kunga bog'liq bo'lmaydi.`
    },
    {
      level: "Qiyin",
      lang: "js",
      task: `Obyektni havola parametrlariga aylantir: [[{ q: "kitob", bet: 2 }]] → [["q=kitob&bet=2"]]. Bo'sh qiymatlar tushib qolsin.`,
      solution: `function parametrlar(obj) {
  const qismlar = [];
  for (const kalit in obj) {
    if (obj[kalit] === "" || obj[kalit] === undefined) continue;
    qismlar.push(\`\${kalit}=\${encodeURIComponent(obj[kalit])}\`);
  }
  return qismlar.join("&");
}
console.log(parametrlar({ q: "ko'k choy", bet: 2, tur: "" }));
// q=ko'k%20choy&bet=2`,
      note: "[[encodeURIComponent]] bo'sh joy kabi belgilarni havola uchun xavfsiz ko'rinishga o'tkazadi. Tayyor vosita ham bor: [[URLSearchParams]]."
    }
  ],
  homework: {
    task: `"Tadbirgacha qoldi" sahifasini yasa: sana tanlanadi, kun, soat, daqiqa, soniya har soniyada yangilanadi.`,
    checklist: [
      "Raqamlar ikki xonali (padStart)",
      "O'tib ketgan sana uchun alohida xabar bor",
      "Oy raqami to'g'ri (0 dan boshlanishi hisobga olingan)",
      "Kamida bir joyda map ishlatilgan",
      "Funksiyalar kichik va nomlangan"
    ]
  },
  quiz: [
    {
      q: "[[new Date(2026, 5, 1)]] qaysi oy?",
      options: [
        ["Iyun", "0 — yanvar, 5 — iyun."],
        ["May", "5 ni 1 dan sanagan bo'lsang shunday."],
        ["Xato sana", "Sana to'g'ri."]
      ],
      answer: 0
    },
    {
      q: "Obyekt kalitlari bo'ylab qaysi sikl yuradi?",
      options: [
        ["[[for...in]]", "Har safar kalit nomi keladi."],
        ["[[for...of]]", "Oddiy obyektda TypeError beradi."],
        ["[[forEach]]", "Bu massiv metodi."]
      ],
      answer: 0
    },
    {
      q: "[[x => { x * 2 }]] nima qaytaradi?",
      options: [
        ["[[undefined]]", "Jingalak qavsda return yozilmagan."],
        ["x ning ikki baravarini", "Buning uchun qavssiz yoki return bilan yoz."],
        ["Obyekt", "Bu funksiya tanasi."]
      ],
      answer: 0
    },
    {
      q: "map va forEach farqi?",
      options: [
        ["map yangi massiv qaytaradi", "forEach undefined qaytaradi."],
        ["map asl massivni o'zgartiradi", "O'zi o'zgartirmaydi."],
        ["Farqi yo'q", "Vazifasi boshqa."]
      ],
      answer: 0
    },
    {
      q: `[["5".padStart(3, "0")]] natijasi?`,
      options: [
        [`[["005"]]`, "3 belgi bo'lguncha boshiga 0 qo'shiladi."],
        [`[["500"]]`, "Bu padEnd."],
        [`[["0005"]]`, "3 — umumiy uzunlik, qo'shiladigan soni emas."]
      ],
      answer: 0
    }
  ],
  recap: "Oylar 0 dan. of — qiymatlar, in — kalitlar. Ish bajarish uchun forEach, yangi massiv uchun map.",
  links: [
    ["MDN: Date", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date"],
    ["MDN: Arrow function", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions"],
    ["MDN: map", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map"]
  ],
  terms: [
    ["Date", "Sana va vaqt obyekti."],
    ["padStart", "Matn boshini belgi bilan to'ldirish."],
    ["for...of", "Qiymatlar bo'ylab yuradigan sikl."],
    ["for...in", "Obyekt kalitlari bo'ylab yuradigan sikl."],
    ["arrow function", "=> bilan yoziladigan qisqa funksiya."],
    ["forEach", "Har element uchun ish bajaradigan metod."],
    ["map", "Har elementni o'zgartirib, yangi massiv beradigan metod."],
    ["iterable", "for...of bilan yursa bo'ladigan ma'lumot."]
  ],
  playground: {
    task: `Soatni jonlantir: [[setInterval(chiz, 1000)]] qatorini qo'shsang, har soniyada yangilanadi. Sanani ham "23.12.2026" ko'rinishida chiqar.`,
    html: `<h1 id="soat"></h1>
<p id="sana"></p>`,
    js: `const ikki = (n) => String(n).padStart(2, "0");

function chiz() {
  const h = new Date();
  const soat = [h.getHours(), h.getMinutes(), h.getSeconds()].map(ikki).join(":");
  document.querySelector("#soat").textContent = soat;
}
chiz();`
  }
},

{
  id: "3-10",
  month: 3,
  day: 10,
  duration: "90 daqiqa",
  title: "Massiv metodlari",
  summary: "Saralash, saralab olish va yig'ishni bir qatorda bajarasan.",
  goals: [
    "Sonlar va obyektlarni to'g'ri saralaysan",
    "filter bilan kerakligini olasan",
    "reduce bilan bitta natijaga yig'asan",
    "some va every bilan tekshirasan",
    "Metodlarni zanjir qilib ulaysan"
  ],
  sections: [
    {
      title: "sort()",
      body: `[[sort()]] massivni tartiblaydi. Diqqat: standart holatda u hamma narsani **matn** deb solishtiradi, shuning uchun 10 soni 9 dan oldin tushadi.

Sonlar uchun solishtiruvchi funksiya kerak: [[(a, b) => a - b]] o'sish, [[b - a]] kamayish. sort asl massivni o'zgartiradi, yangi [[toSorted()]] esa nusxa beradi.`,
      analogy: `Ikki odamni yonma-yon qo'yib "qaysi biri baland?" deb so'rash va shu savolni hamma juftlik uchun takrorlash.`,
      why: "Narx, sana, ism bo'yicha tartiblash uchun. Matnlarda [[a.localeCompare(b)]] ishlat: u harflar tartibini til qoidasiga yaqinroq qo'yadi.",
      code: `const sonlar = [10, 9, 100, 1];
console.log([...sonlar].sort());                  // matn sifatida!
console.log([...sonlar].sort((a, b) => a - b));
console.log(sonlar.toSorted((a, b) => b - a));    // nusxa qaytaradi
console.log(sonlar);

const kitoblar = [
  { nomi: "Shum bola", narx: 30000 },
  { nomi: "Alpomish", narx: 52000 },
];
kitoblar.sort((a, b) => a.nomi.localeCompare(b.nomi));
console.log(kitoblar.map((k) => k.nomi));`,
      lang: "js",
      result: `[ 1, 10, 100, 9 ]
[ 1, 9, 10, 100 ]
[ 100, 10, 9, 1 ]
[ 10, 9, 100, 1 ]
[ 'Alpomish', 'Shum bola' ]`,
      illustration: "sort-compare",
      mistake: {
        lang: "js",
        bad: `const narxlar = [100, 25, 9];
const kitoblar = [{ narx: 30 }, { narx: 12 }];

narxlar.sort();
kitoblar.sort((a, b) => a.narx > b.narx);`,
        good: `const narxlar = [100, 25, 9];
const kitoblar = [{ narx: 30 }, { narx: 12 }];

narxlar.sort((a, b) => a - b);
kitoblar.sort((a, b) => a.narx - b.narx);`,
        why: "Funksiya manfiy, 0 yoki musbat **son** qaytarishi kerak. true/false 1 va 0 ga aylanadi, manfiy hech qachon chiqmaydi va tartib buziladi."
      }
    },
    {
      title: "reverse()",
      body: "[[reverse()]] — tartibni teskari qiladi. U saralamaydi, faqat ag'daradi va asl massivni o'zgartiradi. Nusxa beradigani — [[toReversed()]].",
      analogy: "Navbatni orqaga burish: oxirida turgan birinchi bo'lib qoladi.",
      why: "Xabarlarni yangisidan eskisiga chiqarish, matnni teskari qilish uchun. Kamayish tartibi uchun sort dan keyin reverse shart emas: [[b - a]] yetadi.",
      code: `const xabarlar = ["birinchi", "ikkinchi", "uchinchi"];
const yangilari = xabarlar.toReversed();
console.log(yangilari);
console.log(xabarlar);

xabarlar.reverse();              // aslini o'zgartirdi
console.log(xabarlar);`,
      lang: "js",
      result: `[ 'uchinchi', 'ikkinchi', 'birinchi' ]
[ 'birinchi', 'ikkinchi', 'uchinchi' ]
[ 'uchinchi', 'ikkinchi', 'birinchi' ]`,
      mistake: {
        lang: "js",
        bad: `const asl = [1, 2, 3];

const teskari = asl.reverse();   // asl ham o'zgardi`,
        good: `const asl = [1, 2, 3];

const teskari = [...asl].reverse();`,
        why: "reverse va sort ikkalasi ham o'sha massivning o'zini qaytaradi. Aslini saqlamoqchi bo'lsang, avval nusxala."
      }
    },
    {
      title: "filter()",
      body: "**Higher-order** metod — funksiya qabul qiladigan metod: map, filter, reduce. [[filter]] funksiya true qaytargan elementlardan yangi massiv yasaydi.",
      analogy: "Elak: katta donalar qoladi, maydasi tushib ketadi. Donalarning o'zi o'zgarmaydi.",
      why: "Qidiruv, turkum bo'yicha tanlash, id bo'yicha o'chirish: [[filter(x => x.id !== id)]].",
      code: `const mahsulotlar = [
  { id: 1, nomi: "Kitob", narx: 45000, bor: true },
  { id: 2, nomi: "Ruchka", narx: 3000, bor: true },
  { id: 3, nomi: "Sumka", narx: 210000, bor: false },
];
const arzon = mahsulotlar.filter((m) => m.narx < 50000 && m.bor);
console.log(arzon.map((m) => m.nomi));

const qidiruv = "KI";
console.log(mahsulotlar.filter((m) => m.nomi.toLowerCase().includes(qidiruv.toLowerCase())));

console.log(mahsulotlar.filter((m) => m.id !== 2).length);    // id 2 o'chirildi
console.log([0, "a", "", null, 5].filter(Boolean));           // falsy lar ketdi`,
      lang: "js",
      result: `[ 'Kitob', 'Ruchka' ]
[ { id: 1, nomi: 'Kitob', narx: 45000, bor: true } ]
2
[ 'a', 5 ]`,
      mistake: {
        lang: "js",
        bad: `const sonlar = [1, 2, 3];

const natija = sonlar.filter((n) => n * 2);`,
        good: `const sonlar = [1, 2, 3];

const natija = sonlar.map((n) => n * 2);`,
        why: "filter o'zgartirmaydi, faqat tanlaydi. Qaytarilgan qiymat true yoki false deb qaraladi."
      }
    },
    {
      title: "reduce()",
      body: `[[reduce((yigma, element) => yangiYigma, boshlangich)]] — massivni bitta qiymatga yig'adi: son, matn, obyekt.

Har qadamda funksiya qaytargan qiymat keyingi qadamga [[yigma]] (accumulator) bo'lib o'tadi.`,
      analogy: "Qor to'pini dumalatish: boshida kichkina, har aylanishda yangi qor yopishadi, oxirida bitta katta to'p.",
      why: "Jami narx, guruhlash, sanash uchun. Kod chalkashib ketsa, oddiy for...of yozishdan uyalma.",
      code: `const savat = [
  { nomi: "Kitob", narx: 45000, soni: 2 },
  { nomi: "Ruchka", narx: 3000, soni: 5 },
];
const jami = savat.reduce((s, m) => s + m.narx * m.soni, 0);
console.log(jami);

// Qadamlarni ko'rish
[1, 2, 3].reduce((s, n) => {
  console.log(\`yig'ma \${s}, element \${n}\`);
  return s + n;
}, 0);

// Guruhlab sanash
const ovozlar = ["ha", "yo'q", "ha", "ha"];
console.log(ovozlar.reduce((h, o) => ({ ...h, [o]: (h[o] ?? 0) + 1 }), {}));`,
      lang: "js",
      result: `105000
yig'ma 0, element 1
yig'ma 1, element 2
yig'ma 3, element 3
{ ha: 3, "yo'q": 1 }`,
      illustration: "conveyor",
      mistake: {
        lang: "js",
        bad: `const savat = [{ narx: 3000 }, { narx: 5000 }];

const jami = savat.reduce((s, m) => s + m.narx);
// "[object Object]3000"`,
        good: `const savat = [{ narx: 3000 }, { narx: 5000 }];

const jami = savat.reduce((s, m) => s + m.narx, 0);`,
        why: "Boshlang'ich qiymat berilmasa, birinchi **element** yig'ma bo'lib qoladi. Bo'sh massivda esa TypeError chiqadi. Doim ikkinchi argumentni yoz."
      }
    },
    {
      title: "some(), every() va zanjirlash",
      body: `[[some]] — kamida bittasi mosmi, [[every]] — hammasi mosmi. Ikkalasi true/false qaytaradi va javob aniq bo'lishi bilan to'xtaydi.

map va filter massiv qaytargani uchun metodlarni **zanjir** qilib ulash mumkin.`,
      analogy: `some — "Kimdadir ruchka bormi?" Birinchi "ha" dan keyin so'rash to'xtaydi. every — "Hamma keldimi?" Birinchi "yo'q" yetarli.`,
      why: "Forma: hamma maydon to'g'rimi — every. Savatda tugagan mahsulot bormi — some. Zanjirda avval filter, keyin map: kamroq ish.",
      code: `const baholar = [
  { ism: "Ali", ball: 82 },
  { ism: "Lola", ball: 95 },
  { ism: "Vali", ball: 47 },
];
console.log(baholar.some((b) => b.ball >= 90));
console.log(baholar.every((b) => b.ball >= 50));
console.log([].every((x) => x > 5), [].some((x) => x > 5));   // bo'sh massiv

const natija = baholar
  .filter((b) => b.ball >= 50)
  .toSorted((a, b) => b.ball - a.ball)
  .map((b, i) => \`\${i + 1}. \${b.ism}\`)
  .join(", ");
console.log(natija);`,
      lang: "js",
      result: `true
false
true false
1. Lola, 2. Ali`,
      mistake: {
        lang: "js",
        bad: `const baholar = [{ ball: 95 }, { ball: 60 }];
if (baholar.filter((b) => b.ball > 90).length > 0) console.log("bor");`,
        good: `const baholar = [{ ball: 95 }, { ball: 60 }];
if (baholar.some((b) => b.ball > 90)) console.log("bor");`,
        why: "Ikkalasi ishlaydi, lekin some birinchi mosini topib to'xtaydi va maqsadni aniqroq aytadi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Sonlardan musbatlarini ol, kvadratga ko'tar va yig'indisini top. Bitta zanjirda.",
      solution: `const sonlar = [-3, 2, 5, -1, 4];
const natija = sonlar
  .filter((n) => n > 0)
  .map((n) => n ** 2)
  .reduce((s, n) => s + n, 0);
console.log(natija);   // 45`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "O'quvchilarni ball bo'yicha kamayish tartibida sarala, ball teng bo'lsa, ism bo'yicha alifbo tartibida.",
      solution: `const oquvchilar = [
  { ism: "Vali", ball: 80 },
  { ism: "Aziza", ball: 95 },
  { ism: "Bobur", ball: 80 },
];
oquvchilar.sort((a, b) => b.ball - a.ball || a.ism.localeCompare(b.ism));
console.log(oquvchilar.map((o) => o.ism));   // [ 'Aziza', 'Bobur', 'Vali' ]`,
      note: "Ball farqi 0 (falsy) bo'lsa, [[||]] o'ngdagi ism solishtiruvini oladi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "map va filter ni o'zing yoz: [[meningMap(arr, f)]] va [[meningFilter(arr, f)]]. Tayyor metodlardan foydalanma.",
      solution: `function meningMap(arr, f) {
  const natija = [];
  for (let i = 0; i < arr.length; i++) natija.push(f(arr[i], i, arr));
  return natija;
}
function meningFilter(arr, f) {
  const natija = [];
  for (let i = 0; i < arr.length; i++) {
    if (f(arr[i], i, arr)) natija.push(arr[i]);
  }
  return natija;
}
console.log(meningMap([1, 2, 3], (x) => x * 10));        // [ 10, 20, 30 ]
console.log(meningFilter([1, 2, 3], (x) => x % 2));      // [ 1, 3 ]`,
      note: "Endi bu metodlar sehr emas: ichida oddiy for va funksiya chaqiruvi bor."
    }
  ],
  homework: {
    task: "Onlayn do'kon katalogi: kamida 10 mahsulot, qidiruv, turkum filtri, narx va nom bo'yicha saralash, topilganlar soni va jami narxi.",
    checklist: [
      "Asl massiv saralashda o'zgarmaydi",
      "Filtr va qidiruv birga ishlaydi",
      "Hech narsa topilmasa, tushunarli yozuv chiqadi",
      "reduce da boshlang'ich qiymat bor",
      "Qidiruv katta-kichik harfni farqlamaydi"
    ]
  },
  quiz: [
    {
      q: "[[[10, 9, 1].sort()]] natijasi?",
      options: [
        ["[[[1, 10, 9]]]", "Matn sifatida solishtiradi."],
        ["[[[1, 9, 10]]]", "Buning uchun (a, b) => a - b kerak."],
        ["[[[10, 9, 1]]]", "Tartib o'zgaradi."]
      ],
      answer: 0
    },
    {
      q: "id bo'yicha o'chirish uchun qulay metod?",
      options: [
        ["[[filter(x => x.id !== id)]]", "Shu id dan boshqa hammasi qoladi."],
        ["[[map]]", "Uzunlik o'zgarmaydi."],
        ["[[every]]", "Faqat true yoki false beradi."]
      ],
      answer: 0
    },
    {
      q: "reduce ning ikkinchi argumenti nima?",
      options: [
        ["Yig'maning boshlang'ich qiymati", "Doim yozish xavfsiz."],
        ["Massiv uzunligi", "Uzunlik kerak emas."],
        ["Tartib raqami", "Indeks funksiyaga o'zi keladi."]
      ],
      answer: 0
    },
    {
      q: "[[some]] nima qaytaradi?",
      options: [
        ["true yoki false", "Kamida bittasi mos kelsa, true."],
        ["Mos elementni", "Buni find qiladi."],
        ["Mos elementlar massivini", "Buni filter qiladi."]
      ],
      answer: 0
    },
    {
      q: "Asl massivni o'zgartiradigan metod?",
      options: [
        ["[[sort]]", "reverse, push, splice ham shunday."],
        ["[[map]]", "Yangi massiv qaytaradi."],
        ["[[filter]]", "Yangi massiv qaytaradi."]
      ],
      answer: 0
    }
  ],
  recap: "Sonlarni a - b bilan sarala. filter tanlaydi, map o'zgartiradi, reduce yig'adi, some va every tekshiradi. sort va reverse aslini buzadi.",
  links: [
    ["MDN: sort", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort"],
    ["MDN: reduce", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce"],
    ["javascript.info: Massiv metodlari", "https://javascript.info/array-methods"]
  ],
  terms: [
    ["higher-order metod", "Funksiya qabul qiladigan metod."],
    ["filter", "Shartga mos elementlarni tanlash."],
    ["reduce", "Massivni bitta qiymatga yig'ish."],
    ["accumulator", "reduce dagi yig'ilib boradigan qiymat."],
    ["some / every", "Kamida bittasi yoki hammasi mosligini tekshirish."],
    ["zanjirlash (chaining)", "Metodlarni ketma-ket ulash."],
    ["localeCompare", "Matnlarni til tartibida solishtirish."]
  ],
  playground: {
    task: `Qidiruv ishlayapti. Saralash ro'yxatini ham ulab ko'r: [[select]] qiymati "arzon" bo'lsa, narx bo'yicha o'sish tartibida chiqsin.`,
    html: `<input id="q" placeholder="Qidirish" aria-label="Qidirish">
<select id="tartib" aria-label="Tartib">
  <option value="">Tartibsiz</option>
  <option value="arzon">Avval arzoni</option>
</select>
<ul></ul>
<p id="jami"></p>`,
    h: 230,
    js: `const mahsulotlar = [
  { nomi: "Kitob", narx: 45000 },
  { nomi: "Ruchka", narx: 3000 },
  { nomi: "Kitob javoni", narx: 640000 },
  { nomi: "Daftar", narx: 8000 },
];
const q = document.querySelector("#q");
const tartib = document.querySelector("#tartib");

function chiz() {
  const natija = mahsulotlar.filter((m) =>
    m.nomi.toLowerCase().includes(q.value.trim().toLowerCase())
  );
  document.querySelector("ul").replaceChildren(
    ...natija.map((m) => {
      const li = document.createElement("li");
      li.textContent = \`\${m.nomi}: \${m.narx}\`;
      return li;
    })
  );
  const jami = natija.reduce((s, m) => s + m.narx, 0);
  document.querySelector("#jami").textContent = \`\${natija.length} ta, jami \${jami}\`;
}
q.addEventListener("input", chiz);
tartib.addEventListener("change", chiz);
chiz();`
  }
},

{
  id: "3-11",
  month: 3,
  day: 11,
  duration: "80 daqiqa",
  title: "Tab va RegEx",
  summary: "Tab li interfeys yasaysan va matndan qolip bo'yicha izlaysan.",
  goals: [
    "data-atributlar bilan tab yasaysan",
    "Oddiy regular expression o'qiysan va yozasan",
    "test, match va replace ni ishlatasan",
    "Telefon va email ni tekshirasan"
  ],
  sections: [
    {
      title: "Tab yasash",
      body: `Tab — bir joyda bir nechta panel, har safar bittasi ochiq. Mantiq: bosilgan tugmaning [[data-tab]] qiymatini ol, hamma panelni yop, shu id lisini och.

Ekran o'quvchi uchun: [[role="tablist"]], [[role="tab"]], [[aria-selected]], [[role="tabpanel"]].`,
      analogy: `Papkadagi rangli ajratkichlar: "Hujjatlar"ni ochsang, qolgan bo'limlar yopiladi.`,
      why: "Mahsulot sahifasida tavsif, narx, sharhlar. Muhim ma'lumotni ikkinchi tabga yashirma: ko'pchilik uni ochmaydi.",
      code: `const tugmalar = document.querySelectorAll("[role=tab]");
const panellar = document.querySelectorAll("[role=tabpanel]");

function och(nomi) {
  tugmalar.forEach((t) => {
    t.setAttribute("aria-selected", String(t.dataset.tab === nomi));
  });
  panellar.forEach((p) => {
    p.hidden = p.id !== nomi;        // faqat keraklisi ochiq
  });
}
tugmalar.forEach((t) => {
  t.addEventListener("click", () => och(t.dataset.tab));
});
och("tavsif");`,
      lang: "js",
      demoH: 140,
      demo: `<style>[role=tab]{padding:10px 16px;border:0;background:#eee;font-size:1rem}[role=tab][aria-selected=true]{background:#ecc02f;font-weight:700}[role=tabpanel]{padding:14px;background:#fdf3cf}</style><div role="tablist" aria-label="Mahsulot"><button type="button" role="tab" data-tab="tavsif">Tavsif</button><button type="button" role="tab" data-tab="narx">Narx</button><button type="button" role="tab" data-tab="sharh">Sharh</button></div><div role="tabpanel" id="tavsif">Sopol choynak, 1 litr.</div><div role="tabpanel" id="narx">85 000 so'm</div><div role="tabpanel" id="sharh">Hali sharh yo'q.</div>`,
      illustration: "tab-logic",
      mistake: {
        lang: "js",
        bad: `tab1.onclick = () => { p1.hidden = false; p2.hidden = true; };
tab2.onclick = () => { p1.hidden = true; p2.hidden = false; };`,
        good: `tugmalar.forEach((t) =>
  t.addEventListener("click", () => och(t.dataset.tab))
);`,
        why: "Har tab uchun alohida kod yozsang, to'rtinchisini qo'shganda hammasini o'zgartirasan. Bitta umumiy funksiya nechta tab bo'lsa ham ishlaydi.",
        part: true
      }
    },
    {
      title: "Regular expression",
      body: `**RegEx** (regular expression, muntazam ifoda) — matn qolipi. [[/qolip/bayroq]] ko'rinishida yoziladi.

- [[\\d]] raqam, [[\\w]] harf yoki raqam, [[\\s]] bo'sh joy, [[.]] istalgan belgi
- [[+]] bir va ko'p, [[*]] nol va ko'p, [[?]] bor yoki yo'q, [[{2,4}]] 2 dan 4 gacha
- [[[abc]]] shulardan biri, [[[^abc]]] shulardan boshqa
- [[^]] boshi, [[$]] oxiri; bayroqlar: [[g]] hammasi, [[i]] harf kattaligi muhim emas`,
      analogy: `Krossvord shabloni: "besh harfli, ikkinchisi A". Aniq so'zni emas, ko'rinishini aytasan.`,
      why: "Tekshirish, izlash va almashtirish uchun. Juda murakkab qolip yozma: uch oydan keyin o'zing ham tushunmaysan, oddiy [[includes]] yetsa, shuni ishlat.",
      code: `const matn = "Narxi 45000 so'm, yetkazish 12000 so'm";

console.log(/\\d+/.test(matn));              // bormi?
console.log(matn.match(/\\d+/g));            // hammasi
console.log(matn.replace(/\\d+/g, "***"));   // almashtirish
console.log("ko'p   bo'sh  joy".replace(/\\s+/g, " "));
console.log("a1, b2;c3".split(/[,;]\\s*/));
console.log("Salom SALOM salom".match(/salom/gi).length);`,
      lang: "js",
      result: `true
[ '45000', '12000' ]
Narxi *** so'm, yetkazish *** so'm
ko'p bo'sh joy
[ 'a1', 'b2', 'c3' ]
3`,
      illustration: "regex-anatomy",
      mistake: {
        lang: "js",
        bad: `"a.b.c".replace(".", "-");    // "a-b.c"
"a.b.c".replace(/./g, "-");   // "-----"`,
        good: `"a.b.c".replace(/\\./g, "-");  // "a-b-c"
"a.b.c".replaceAll(".", "-"); // "a-b-c"`,
        why: `g bayrog'i bo'lmasa, faqat birinchisi almashadi. Nuqta esa "istalgan belgi" degani, aynan nuqta kerak bo'lsa, oldiga [[\\]] qo'y.`
      }
    },
    {
      title: "RegEx masalalari",
      body: `Guruh — qavs ichidagi bo'lak: [[match]] natijasida alohida chiqadi. Nom bersa ham bo'ladi: [[(?<yil>\\d{4})]].

Email ni to'liq tekshiradigan qolip juda murakkab. Odatda oddiy tekshiruv va tasdiqlash xati yetadi.`,
      analogy: "Pochtachi konvertni bo'laklab o'qiydi: indeks, shahar, ko'cha. Guruhlar ham matnni shunday bo'laklaydi.",
      why: "Telefon, sana, parol talabi, hashtag topish — kundalik masalalar. Qolipni [[regex101.com]] saytida sinab, tushuntirishini o'qib ol.",
      code: `const telefon = /^\\+998\\d{9}$/;
console.log(telefon.test("+998901234567"), telefon.test("90 123 45 67"));

const { yil, oy } = "2026-12-23".match(/^(?<yil>\\d{4})-(?<oy>\\d{2})-\\d{2}$/).groups;
console.log(yil, oy);

console.log("#html va #css o'rgandim".match(/#\\w+/g));

const kuchli = (p) => p.length >= 8 && /\\d/.test(p) && /[A-Z]/.test(p);
console.log(kuchli("salom123"), kuchli("Salom123"));

console.log("1250000".replace(/\\B(?=(\\d{3})+$)/g, " "));   // minglik ajratish`,
      lang: "js",
      result: `true false
2026 12
[ '#html', '#css' ]
false true
1 250 000`,
      mistake: {
        lang: "js",
        bad: `/\\d{9}/.test("abc123456789012");   // true`,
        good: `/^\\d{9}$/.test("abc123456789012");   // false`,
        why: "[[^]] va [[$]] bo'lmasa, qolip matnning **istalgan joyidan** qidiradi. To'liq moslik kerak bo'lsa, ikkalasini yoz."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Matndagi hamma raqamni olib, yig'indisini top: "3 olma, 12 nok" → 15.`,
      solution: `const matn = "3 olma, 12 nok";
const sonlar = matn.match(/\\d+/g) ?? [];       // topilmasa null keladi
console.log(sonlar.map(Number).reduce((s, n) => s + n, 0));   // 15`
    },
    {
      level: "O'rta",
      lang: "js",
      task: `Sarlavhadan slug yasa: "  Front-End Kursi: 1-Dars! " → "front-end-kursi-1-dars".`,
      solution: `function slug(matn) {
  return matn
    .toLowerCase()
    .trim()
    .replace(/['‘’ʻ]/g, "")          // o' dagi belgini olib tashlash
    .replace(/[^a-z0-9]+/g, "-")     // qolgan belgilar chiziqchaga
    .replace(/^-|-$/g, "");          // chetdagi chiziqcha
}
console.log(slug("  Front-End Kursi: 1-Dars! "));   // front-end-kursi-1-dars`
    },
    {
      level: "Qiyin",
      lang: "js",
      task: `"kebab-case" ni "camelCase" ga va teskarisiga o'giradigan ikki funksiya yoz.`,
      solution: `const camel = (s) => s.replace(/-(\\w)/g, (butun, harf) => harf.toUpperCase());
const kebab = (s) => s.replace(/[A-Z]/g, (harf) => "-" + harf.toLowerCase());

console.log(camel("background-color"));    // backgroundColor
console.log(kebab("borderTopWidth"));      // border-top-width`,
      note: "replace ga matn o'rniga funksiya bersa ham bo'ladi: har topilgan joy uchun chaqiriladi, ikkinchi argument — birinchi guruh."
    }
  ],
  homework: {
    task: `Ro'yxatdan o'tish formasi: ism, telefon, email, parol. Har maydon yozish paytida tekshirilsin. Sahifada tab bilan "Kirish" va "Ro'yxatdan o'tish" almashsin.`,
    checklist: [
      "Tab bitta umumiy funksiya bilan ishlaydi",
      "aria-selected yangilanadi",
      "Telefon va parol RegEx bilan tekshirilgan",
      "Xato xabari nima kerakligini aytadi",
      "^ va $ ishlatilgan"
    ]
  },
  quiz: [
    {
      q: "[[\\d{3}]] nimaga mos?",
      options: [
        ["Ketma-ket 3 ta raqamga", "Masalan 451."],
        ["3 raqamiga", "Buning uchun shunchaki [[3]] yoziladi."],
        ["3 ta harfga", "Harf uchun [[[a-z]{3}]]."]
      ],
      answer: 0
    },
    {
      q: "Hamma mosini topish uchun qaysi bayroq?",
      options: [
        ["[[g]]", "global."],
        ["[[i]]", "Harf kattaligini farqlamaydi."],
        ["[[^]]", "Bu bayroq emas, matn boshi."]
      ],
      answer: 0
    },
    {
      q: "RegEx da oddiy nuqtani qanday yozasan?",
      options: [
        ["[[\\.]]", "Teskari chiziq maxsus ma'nosini oladi."],
        ["[[.]]", "Bu istalgan belgi."],
        [`[["."]]`, "Qolip ichida qo'shtirnoq o'z ma'nosida."]
      ],
      answer: 0
    },
    {
      q: "match hech narsa topmasa?",
      options: [
        ["[[null]]", "Shuning uchun [[?? []]] bilan himoyala."],
        ["Bo'sh massiv", "g bilan ham null qaytadi."],
        ["[[false]]", "Bu test niki."]
      ],
      answer: 0
    },
    {
      q: "Tab da panel nega umumiy funksiya bilan ochiladi?",
      options: [
        ["Yangi tab qo'shilsa ham kod o'zgarmaydi", "DRY tamoyili."],
        ["Tezroq ishlaydi", "Tezlik farqi sezilmaydi."],
        ["Boshqacha yozib bo'lmaydi", "Bo'ladi, lekin takror ko'payadi."]
      ],
      answer: 0
    }
  ],
  recap: "Tab: hammasini yop, keraklisini och. RegEx: \\d, \\w, +, {n}, ^, $. To'liq moslik uchun ^ va $ ni unutma.",
  links: [
    ["MDN: Regular expressions", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions"],
    ["regex101", "https://regex101.com/"],
    ["W3C: Tabs namunasi", "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/"]
  ],
  terms: [
    ["tab", "Bir joyda almashadigan panellar."],
    ["RegEx", "Matn qolipi, regular expression."],
    ["bayroq (flag)", "RegEx oxiridagi sozlama: g, i."],
    ["guruh (group)", "Qolipning qavs ichidagi bo'lagi."],
    ["kebab-case", "So'zlarni chiziqcha bilan yozish usuli."],
    ["aria-selected", "Tanlangan tab ni bildiradigan atribut."]
  ],
  playground: {
    task: `Telefon maydoni yozish paytida tekshirilyapti. Bo'sh joy va qavslarni avval olib tashla: [[qiymat.replace(/[\\s()-]/g, "")]]. Keyin ism uchun ham qoida yoz.`,
    html: `<label>Telefon <input id="tel" placeholder="+998901234567"></label>
<p id="holat">Raqam kirit</p>`,
    h: 150,
    js: `const tel = document.querySelector("#tel");
const holat = document.querySelector("#holat");

tel.addEventListener("input", () => {
  const qiymat = tel.value.trim();
  const togri = /^\\+998\\d{9}$/.test(qiymat);
  holat.textContent = togri ? "To'g'ri" : "+998 va 9 ta raqam kerak";
  holat.style.color = togri ? "green" : "crimson";
});`
  }
},

{
  id: "3-12",
  month: 3,
  day: 12,
  duration: "120 daqiqa",
  title: "Takrorlash",
  summary: "O'yin yozasan, foydali funksiyalarni jamlaysan va imtihon masalalarini yechasan.",
  goals: [
    `"Sonni top" o'yinini noldan yozasan`,
    "O'z findElement yordamchingni yaratasan",
    "find, findIndex, slice, splice ni farqlaysan",
    "Takrorlanmas elementlarni ajratasan",
    "Imtihon masalalarini mustaqil yechasan"
  ],
  sections: [
    {
      title: `"Sonni top" o'yini`,
      body: `Kompyuter 1 dan 100 gacha son o'ylaydi, o'yinchi topadi. Har urinishda "kattaroq" yoki "kichikroq" deb yordam beriladi.

O'yinni yozishdan oldin **holatni** (state — dastur eslab turadigan ma'lumot) sanab chiq: yashirin son, urinishlar soni, o'yin tugaganmi.`,
      analogy: `Issiq-sovuq o'yini: yashirilgan narsaga yaqinlashsang "iliq", uzoqlashsang "sovuq" deyishadi.`,
      why: "Bu loyihada oyning hammasi bor: o'zgaruvchi, shart, funksiya, DOM, hodisa. Har safar yarmini yo'qotsang, 7 urinish yetadi: 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1.",
      code: `const forma = document.querySelector("form");
const xabar = document.querySelector("#xabar");
const LIMIT = 7;
let son, urinish;

function boshla() {
  son = Math.floor(Math.random() * 100) + 1;
  urinish = 0;
  forma.taxmin.disabled = false;
  xabar.textContent = \`1 dan 100 gacha son o'yladim. \${LIMIT} ta imkoniyating bor.\`;
}
function tugat(matn) {
  xabar.textContent = matn;
  forma.taxmin.disabled = true;
}
forma.addEventListener("submit", (e) => {
  e.preventDefault();
  if (forma.taxmin.disabled) return;
  const t = Number(forma.taxmin.value);
  if (!Number.isInteger(t) || t < 1 || t > 100) {
    xabar.textContent = "1 dan 100 gacha butun son yoz";
    return;
  }
  urinish++;
  if (t === son) tugat(\`Topding! \${urinish} urinishda.\`);
  else if (urinish === LIMIT) tugat(\`Imkoniyat tugadi. Son \${son} edi.\`);
  else xabar.textContent = \`Men o'ylagan son \${t > son ? "kichikroq" : "kattaroq"}. Qoldi: \${LIMIT - urinish}\`;
  forma.reset();
});
document.querySelector("#yangi").addEventListener("click", boshla);
boshla();`,
      lang: "js",
      demoH: 150,
      demo: `<form><label>Taxmining <input name="taxmin" type="number"></label> <button type="submit">Tekshirish</button></form><p id="xabar" aria-live="polite"></p><button type="button" id="yangi">Yangi o'yin</button>`,
      illustration: "game-flow",
      mistake: {
        lang: "js",
        bad: `forma.addEventListener("submit", () => {
  const son = Math.floor(Math.random() * 100) + 1;
  // har bosishda yangi son!
});`,
        good: `let son = Math.floor(Math.random() * 100) + 1;
forma.addEventListener("submit", () => {
  // son o'yin davomida bir xil
});`,
        why: "Eslab qolinishi kerak bo'lgan holat hodisa funksiyasidan **tashqarida** tursin.",
        part: true
      }
    },
    {
      title: "findElement funksiyasini yozish",
      body: "[[document.querySelector]] ni har safar to'liq yozish charchatadi. Qisqa yordamchi yozamiz. Qo'shimcha foydasi: element topilmasa, tushunarli xato beradi.",
      analogy: "Ko'p chaqiriladigan odamni telefonda bitta tugmaga biriktirish.",
      why: "Har loyihada takrorlanadigan ish bo'lsa, [[utils.js]] (yordamchilar) fayliga chiqar. Ikkinchi parametr qidiruv joyini toraytiradi: butun sahifa emas, faqat shu karta ichi.",
      code: `function findElement(selector, ota = document) {
  const el = ota.querySelector(selector);
  if (!el) throw new Error(\`Element topilmadi: \${selector}\`);
  return el;
}

const karta = findElement(".karta");
const nomi = findElement("h3", karta);         // faqat karta ichidan
nomi.textContent = "Topildi va o'zgardi";

try {
  findElement(".yoq");
} catch (xato) {
  findElement("#xato").textContent = xato.message;
}`,
      lang: "js",
      demo: `<h3>Tashqaridagi sarlavha</h3><div class="karta" style="background:#fdf3cf;padding:10px"><h3>Karta</h3></div><p id="xato"></p>`,
      mistake: {
        lang: "js",
        bad: `const btn = document.querySelector(".buton");
// 40 qatordan keyin: Cannot read properties of null`,
        good: `const btn = findElement(".buton");
// darhol: Element topilmadi: .buton`,
        why: "Xato sababiga yaqin joyda chiqsa, uni topish bir necha soniya, uzoqda chiqsa, yarim soat ketadi.",
        part: true
      }
    },
    {
      title: "find va findIndex",
      body: "[[find(f)]] — mos kelgan **birinchi element**, topilmasa undefined. [[findIndex(f)]] — uning indeksi, topilmasa -1. Oxiridan qidirish uchun [[findLast]] bor.",
      analogy: `Kutubxonachi: "Shu nomli birinchi kitobni bering" (find) yoki "U nechanchi tokchada?" (findIndex).`,
      why: "id bo'yicha bitta obyekt topish — eng ko'p ishlatiladigan holat. Bir nechta natija kerak bo'lsa, filter.",
      code: `const users = [
  { id: 7, ism: "Ali" },
  { id: 12, ism: "Lola" },
  { id: 30, ism: "Lola" },
];
console.log(users.find((u) => u.id === 12));
console.log(users.findIndex((u) => u.ism === "Lola"));
console.log(users.find((u) => u.id === 99), users.findIndex((u) => u.id === 99));
console.log(users.findLast((u) => u.ism === "Lola").id);
console.log([5, 8, 11].indexOf(8));          // oddiy qiymat uchun indexOf yetadi`,
      lang: "js",
      result: `{ id: 12, ism: 'Lola' }
1
undefined -1
30
1`,
      mistake: {
        lang: "js",
        bad: `const users = [{ id: 7 }, { id: 9 }];

const i = users.findIndex((u) => u.id === 7);
if (i) console.log("topildi");     // i = 0, falsy!`,
        good: `const users = [{ id: 7 }, { id: 9 }];

const i = users.findIndex((u) => u.id === 7);
if (i !== -1) console.log("topildi");`,
        why: "Birinchi elementning indeksi 0, u falsy. Topilmaganini aynan -1 bilan tekshir."
      }
    },
    {
      title: "slice va splice",
      body: "[[slice(bosh, oxir)]] — bo'lakning **nusxasi**, oxirgi indeks kirmaydi, asli o'zgarmaydi. [[splice(bosh, nechta, ...yangilari)]] — asl massivdan **olib tashlaydi** va o'rniga qo'yadi.",
      analogy: "slice — tortdan rasm olish: tort butun turadi. splice — bo'lagini kesib olish: tort kichrayadi.",
      why: "Sahifalash (10 tadan ko'rsatish) uchun slice. O'rtadan o'chirish yoki o'rtaga qo'shish uchun splice. Aslini buzmaydigan zamonaviy varianti — [[toSpliced()]].",
      code: `const a = ["a", "b", "c", "d", "e"];

console.log(a.slice(1, 3), a.slice(-2), a);

const olingan = a.splice(1, 2);          // 1-indeksdan 2 ta
console.log(olingan, a);

a.splice(1, 0, "YANGI");                 // hech narsa o'chirmay qo'shish
console.log(a);

const bet = 2, hajm = 3;                 // sahifalash
const sonlar = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(sonlar.slice((bet - 1) * hajm, bet * hajm));`,
      lang: "js",
      result: `[ 'b', 'c' ] [ 'd', 'e' ] [ 'a', 'b', 'c', 'd', 'e' ]
[ 'b', 'c' ] [ 'a', 'd', 'e' ]
[ 'a', 'YANGI', 'd', 'e' ]
[ 4, 5, 6 ]`,
      illustration: "slice-splice",
      mistake: {
        lang: "js",
        bad: `const arr = ["olma", "anor"];

const i = arr.indexOf("yoq");   // -1
arr.splice(i, 1);               // oxirgisi o'chib ketdi!`,
        good: `const arr = ["olma", "anor"];

const i = arr.indexOf("yoq");
if (i !== -1) arr.splice(i, 1);`,
        why: `splice manfiy indeksni oxiridan sanaydi. Topilmagan elementni "o'chirsang", begunoh oxirgisi ketadi.`
      }
    },
    {
      title: "Takrorlanmas elementlar",
      body: `Massivdagi takrorlarni olib tashlashning eng qisqa yo'li — [[Set]] (faqat noyob qiymatlar saqlaydigan to'plam): [[[...new Set(arr)]]]. Set ni 4-oyda batafsil o'rganasan.

Lekin qo'lda ham yoza olish kerak: intervyuda aynan shu so'raladi.`,
      analogy: `Mehmonlar ro'yxati: ismni yozishdan oldin "bu odam ro'yxatda bormi?" deb qaraysan.`,
      why: "Teglar, shaharlar, turkumlar ro'yxatini ma'lumotdan yig'ishda. Obyektlarda id bo'yicha taqqoslash kerak, chunki Set manzilni solishtiradi.",
      code: `const teglar = ["css", "js", "css", "html", "js"];

console.log([...new Set(teglar)]);

const noyob = [];                                  // qo'lda
for (const t of teglar) if (!noyob.includes(t)) noyob.push(t);
console.log(noyob);

// Faqat bir marta uchraganlari
console.log(teglar.filter((t) => teglar.indexOf(t) === teglar.lastIndexOf(t)));

// Obyektlar: id bo'yicha
const u = [{ id: 1 }, { id: 2 }, { id: 1 }];
console.log(u.filter((x, i) => u.findIndex((y) => y.id === x.id) === i));`,
      lang: "js",
      result: `[ 'css', 'js', 'html' ]
[ 'css', 'js', 'html' ]
[ 'html' ]
[ { id: 1 }, { id: 2 } ]`,
      mistake: {
        lang: "js",
        bad: "[...new Set([{ id: 1 }, { id: 1 }])].length;   // 2",
        good: `const map = new Map([{ id: 1 }, { id: 1 }].map((x) => [x.id, x]));
[...map.values()].length;   // 1`,
        why: "Ikki obyekt ichi bir xil bo'lsa ham manzillari har xil, Set ularni takror deb bilmaydi."
      }
    },
    {
      title: "Imtihon masalalari",
      body: "Masala yechish tartibi: shartni o'z so'zing bilan ayt, 2–3 misol yoz (bo'sh va bitta elementli holat bilan), oddiy yechimni yoz, keyin yaxshila.",
      analogy: "Oshpaz avval masalliqni ko'zdan kechiradi, keyin pichoq oladi. Kod yozish — ikkinchi qadam.",
      why: "Bu to'rt masala intervyularda ko'p uchraydi: anagramma, ikkinchi eng katta, chuqurlikni yoyish, eng ko'p uchragan element.",
      code: `// 1. Anagramma: harflari bir xilmi?
const tartib = (s) => s.toLowerCase().split("").sort().join("");
const anagramma = (a, b) => tartib(a) === tartib(b);
console.log(anagramma("Osh", "sho"), anagramma("non", "noo"));

// 2. Ikkinchi eng katta son
const ikkinchi = (arr) => [...new Set(arr)].sort((a, b) => b - a)[1];
console.log(ikkinchi([5, 9, 9, 7]));

// 3. Ichma-ich massivni yoyish
console.log([1, [2, [3, 4]]].flat(Infinity));

// 4. Eng ko'p uchragan
function engKop(arr) {
  const h = {};
  for (const x of arr) h[x] = (h[x] ?? 0) + 1;
  return Object.keys(h).reduce((a, b) => (h[b] > h[a] ? b : a));
}
console.log(engKop(["a", "b", "a", "c", "a"]));`,
      lang: "js",
      result: `true false
7
[ 1, 2, 3, 4 ]
a`,
      mistake: {
        lang: "js",
        bad: `const ikkinchi = (arr) => arr.sort((a, b) => b - a)[1];
// [9, 9, 7] → 9 va asl massiv buzildi`,
        good: "const ikkinchi = (arr) => [...new Set(arr)].sort((a, b) => b - a)[1];",
        why: "Yechim topilgach, takror qiymat, bo'sh massiv va aslining o'zgarishini tekshir. Intervyuda aynan shu savollar beriladi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Massivni berilgan hajmdagi bo'laklarga ajrat: [[[1,2,3,4,5]]], 2 → [[[[1,2],[3,4],[5]]]].",
      solution: `function bolaklash(arr, hajm) {
  const natija = [];
  for (let i = 0; i < arr.length; i += hajm) {
    natija.push(arr.slice(i, i + hajm));
  }
  return natija;
}
console.log(bolaklash([1, 2, 3, 4, 5], 2));   // [ [ 1, 2 ], [ 3, 4 ], [ 5 ] ]`
    },
    {
      level: "O'rta",
      lang: "js",
      task: `Qavslar to'g'ri yopilganmi: [["(()())"]] → true, [["())("]] → false.`,
      solution: `function qavslar(matn) {
  let ochiq = 0;
  for (const b of matn) {
    if (b === "(") ochiq++;
    if (b === ")") ochiq--;
    if (ochiq < 0) return false;    // ochilmasdan yopildi
  }
  return ochiq === 0;
}
console.log(qavslar("(()())"), qavslar("())("), qavslar("(("));`,
      note: `Faqat sonini solishtirish yetmaydi: "())(" da soni teng, lekin tartibi noto'g'ri.`
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Saralangan massivda sonni **binary search** (har qadamda yarmini tashlab qidirish) bilan top. Topilmasa -1.",
      solution: `function binar(arr, izlangan) {
  let bosh = 0;
  let oxir = arr.length - 1;
  while (bosh <= oxir) {
    const orta = Math.floor((bosh + oxir) / 2);
    if (arr[orta] === izlangan) return orta;
    if (arr[orta] < izlangan) bosh = orta + 1;
    else oxir = orta - 1;
  }
  return -1;
}
console.log(binar([1, 4, 7, 10, 15, 22], 15));   // 4
console.log(binar([1, 4, 7], 5));                // -1`,
      note: `"Sonni top" o'yinidagi eng yaxshi strategiya aynan shu. Million elementda ham 20 qadam yetadi.`
    }
  ],
  homework: {
    task: `Oy yakuniy loyihasi: "Sonni top" o'yinini to'liq ilovaga aylantir. Uch daraja, urinishlar tarixi, natijalar jadvali (tab ichida) va tema almashtirish bo'lsin.`,
    checklist: [
      "Holat o'zgaruvchilari bir joyda, tepada",
      "findElement yordamchisi ishlatilgan",
      "Noto'g'ri kiritish urinish hisoblanmaydi",
      "Natijalar saralangan holda chiqadi",
      "Imtihon masalalaridan 10 tasini mustaqil yechding",
      "Kod GitHubda, sayt Netlify da"
    ]
  },
  quiz: [
    {
      q: "find topa olmasa nima qaytaradi?",
      options: [
        ["[[undefined]]", "Element yo'q."],
        ["[[-1]]", "Bu findIndex niki."],
        ["[[null]]", "DOM metodlari null qaytaradi, massiv niki undefined."]
      ],
      answer: 0
    },
    {
      q: "[[[1,2,3,4].slice(1, 3)]]?",
      options: [
        ["[[[2, 3]]]", "3-indeks kirmaydi."],
        ["[[[2, 3, 4]]]", "Oxirgi indeks chegaradan tashqarida."],
        ["[[[1, 2, 3]]]", "Boshlanish 1-indeksdan."]
      ],
      answer: 0
    },
    {
      q: "splice asl massivni o'zgartiradimi?",
      options: [
        ["Ha", "Shuning uchun ehtiyot bo'l yoki toSpliced ishlat."],
        ["Yo'q", "Bu slice."],
        ["Faqat son bo'lsa", "Turi muhim emas."]
      ],
      answer: 0
    },
    {
      q: "O'yinda yashirin son qayerda e'lon qilinadi?",
      options: [
        ["Hodisa funksiyasidan tashqarida", "Aks holda har bosishda yangilanadi."],
        ["submit ichida", "O'yinni topib bo'lmaydi."],
        ["HTML da", "O'yinchi kodni ochib ko'rib oladi."]
      ],
      answer: 0
    },
    {
      q: "Takrorlarni olib tashlashning eng qisqa yo'li?",
      options: [
        ["[[[...new Set(arr)]]]", "Set faqat noyob qiymat saqlaydi."],
        ["[[arr.unique()]]", "Bunday metod yo'q."],
        ["[[arr.sort()]]", "Faqat tartiblaydi."]
      ],
      answer: 0
    }
  ],
  recap: "Uchinchi oy tugadi: endi o'zgaruvchi, shart, sikl, funksiya, massiv, obyekt va DOM bilan ilova yoza olasan. slice nusxa oladi, splice kesib oladi.",
  links: [
    ["MDN: splice", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice"],
    ["MDN: find", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find"],
    ["javascript.info: Mashqlar", "https://javascript.info/array-methods"]
  ],
  terms: [
    ["state (holat)", "Dastur eslab turadigan ma'lumot."],
    ["utils", "Ko'p ishlatiladigan yordamchi funksiyalar fayli."],
    ["find / findIndex", "Birinchi mos element yoki uning indeksi."],
    ["slice", "Massiv bo'lagining nusxasi."],
    ["splice", "Asl massivdan olib tashlash yoki qo'shish."],
    ["Set", "Faqat noyob qiymatlar to'plami."],
    ["anagramma", "Harflari bir xil, tartibi boshqa so'zlar."],
    ["binary search", "Har qadamda yarmini tashlab qidirish."]
  ],
  playground: {
    task: `O'yinga urinishlar tarixini qo'sh: har taxmin massivga tushsin va pastda "50, 25, 37" ko'rinishida chiqsin.`,
    html: `<form>
  <input name="t" type="number" aria-label="Taxmin">
  <button type="submit">Tekshir</button>
</form>
<p id="xabar">1 dan 20 gacha son</p>
<p id="tarix"></p>`,
    h: 150,
    js: `const son = Math.floor(Math.random() * 20) + 1;
const tarix = [];
const forma = document.querySelector("form");
const xabar = document.querySelector("#xabar");

forma.addEventListener("submit", (e) => {
  e.preventDefault();
  const t = Number(forma.t.value);
  if (t === son) xabar.textContent = "Topding!";
  else xabar.textContent = t > son ? "Kichikroq" : "Kattaroq";
  forma.reset();
});`
  }
}
);
