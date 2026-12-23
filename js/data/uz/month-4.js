/* 4-OY darslari. Matn ichida: [[kod]] kod ko'rinishi, **matn** qalin. */
window.COURSE.push(
{
  id: "4-1",
  month: 4,
  day: 1,
  duration: "90 daqiqa",
  title: "Scope",
  summary: "O'zgaruvchi qayerda ko'rinishini aniq bilasan va sahifaga ko'p element qo'shishni tezlashtirasan.",
  goals: [
    "Scope va scope chain ni chizib berasan",
    "var, let, const ning chuqur farqini ko'rsatasan",
    "append, innerHTML va textContent ni farqlaysan",
    "Ko'p elementni fragment bilan qo'shasan",
    "Callback nima ekanini tushuntirasan"
  ],
  sections: [
    {
      title: "var, let va const chuqur",
      body: `[[let]] va [[const]] — **blok** hududida yashaydi: [[{}]] tugashi bilan yo'qoladi. [[var]] esa faqat funksiya chegarasini biladi, blokdan chiqib ketadi.

Yana ikki farq: var ni qayta e'lon qilsa bo'ladi, va global var [[window]] obyektiga xossa bo'lib tushadi.`,
      analogy: "let — xonadagi suhbat: eshik yopiq bo'lsa, tashqaridan eshitilmaydi. var — baland ovozda gapirish: butun qavat eshitadi.",
      why: "Eng mashhur tuzoq — sikldagi var: hamma tugma oxirgi raqamni ko'rsatadi, chunki o'zgaruvchi hammasi uchun bitta. let har aylanishda yangi nusxa yaratadi.",
      code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 0);   // bitta umumiy i
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 0);   // har safar yangi j
}

var a = 1;
var a = 2;              // var: xatosiz qayta e'lon
console.log(a);`,
      lang: "js",
      result: `2
var: 3
var: 3
var: 3
let: 0
let: 1
let: 2`,
      mistake: {
        lang: "js",
        bad: `if (true) { var parol = "123"; }
console.log(parol);   // ko'rinib qoldi`,
        good: `if (true) { const parol = "123"; }
console.log(typeof parol);   // "undefined"`,
        why: "var blokdan chiqib ketadi va boshqa joydagi nom bilan to'qnashadi. Yangi kodda uni ishlatma.",
        part: true
      }
    },
    {
      title: "Scope va scope chain",
      body: `**Scope** — o'zgaruvchi ko'rinadigan hudud. Turlari: global (hamma joyda), funksiya, blok va modul (fayl).

O'zgaruvchi topilmasa, JavaScript tashqi hududga chiqib qidiradi, keyin undan tashqarisiga. Bu yo'l **scope chain** (hududlar zanjiri) deyiladi. Zanjir funksiya **yozilgan** joyga bog'liq, chaqirilgan joyga emas.`,
      analogy: "Uyda kalitni qidirish: avval o'z xonangdan, keyin uydan, keyin hovlidan. Qo'shninikiga kirmaysan.",
      why: "Ikki funksiyada bir xil nom bemalol ishlatiladi. Ichkarida tashqaridagi nomni qayta e'lon qilish **shadowing** (soya solish) deyiladi, chalkashtirmaslik uchun kam ishlat.",
      code: `const til = "uz";

function salom() {
  const ism = "Ali";
  if (true) {
    const belgi = "!";
    console.log(ism + belgi, til);     // uch hududdan olindi
  }
  console.log(typeof belgi);           // blok tugadi, belgi yo'q
}
salom();

const nom = "global";
function chop() { console.log(nom); }
function boshqa() {
  const nom = "ichki";
  chop();                               // yozilgan joyiga qaraydi
}
boshqa();`,
      lang: "js",
      result: `Ali! uz
undefined
global`,
      illustration: "scope-chain",
      mistake: {
        lang: "js",
        bad: `function hisobla() { const natija = 5; }
hisobla();
console.log(natija);   // ReferenceError`,
        good: `function hisobla() { return 5; }
const natija = hisobla();
console.log(natija);`,
        why: "Tashqaridan ichkariga qarab bo'lmaydi. Qiymat kerak bo'lsa, uni return bilan chiqar."
      }
    },
    {
      title: `"use strict"`,
      body: `[["use strict"]] — qat'iy rejim: eski til yo'l qo'ygan xatolarni ushlaydi. Masalan, e'lon qilinmagan o'zgaruvchiga qiymat berish xato bo'ladi, oddiy funksiyada [[this]] undefined bo'ladi.

Modullar va class ichida u o'zi yoqilgan.`,
      analogy: "Imlo tekshiruvini yoqish: matn avval ham yozilardi, endi xatolar qizil bilan belgilanadi.",
      why: "Oddiy [[<script>]] da faylning **eng birinchi** qatoriga yoz. Vite va React loyihalarida modul ishlatilgani uchun alohida yozish kerak emas.",
      code: `"use strict";

function sina(f) {
  try { f(); console.log("xatosiz"); }
  catch (x) { console.log(x.name + ":", x.message); }
}
sina(() => { yosh = 20; });                     // const/let unutilgan
sina(() => { Object.freeze({ a: 1 }).a = 2; }); // muzlatilgan obyekt
sina(function () { console.log(this); });`,
      lang: "js",
      result: `ReferenceError: yosh is not defined
TypeError: Cannot assign to read only property 'a' of object '#<Object>'
undefined
xatosiz`,
      mistake: {
        lang: "js",
        bad: `function f() {
  soni = 0;      // global o'zgaruvchi yaratib yubordi
}`,
        good: `"use strict";
function f() {
  let soni = 0;
}`,
        why: "Oddiy rejimda e'lonsiz nom jimgina global bo'ladi va butun dasturni chalkashtiradi. Qat'iy rejim uni darhol ko'rsatadi."
      }
    },
    {
      title: "append, appendChild, innerHTML, textContent",
      body: `- [[append(...)]] — bir nechta narsa, matn ham qabul qiladi
- [[appendChild(el)]] — eski, faqat bitta element
- [[textContent]] — oddiy matn, eng xavfsizi
- [[innerHTML]] — matnni HTML deb o'qiydi, eski mazmunni butunlay almashtiradi`,
      analogy: "textContent — xatni ovoz chiqarib o'qib berish. innerHTML — xatda yozilgan buyruqni bajarish. Xatni kim yozganini bilmasang, buyrug'ini bajarma.",
      why: "O'zing yozgan qat'iy HTML uchun innerHTML mumkin. Foydalanuvchi yoki serverdan kelgan matnga — textContent.",
      code: `const joy = document.querySelector("#joy");
const kiritilgan = '<img src="x" onerror="alert(1)">';   // yomon niyatli matn

const p = document.createElement("p");
p.textContent = kiritilgan;                 // matn bo'lib ko'rinadi, ishlamaydi

const b = document.createElement("b");
b.textContent = "Qalin";
joy.append(p, "Oddiy matn va ", b);         // bir nechtasi birdan

const quti = document.querySelector("#quti");
quti.innerHTML = "<li>Bir</li><li>Ikki</li>";`,
      lang: "js",
      demo: `<div id="joy"></div><ul id="quti"><li>Eski mazmun (yo'qoladi)</li></ul>`,
      illustration: "dom-insert",
      mistake: {
        lang: "js",
        bad: "for (const x of data) ul.innerHTML += `<li>${x}</li>`;",
        good: `for (const x of data) {
  const li = document.createElement("li");
  li.textContent = x;
  ul.append(li);
}`,
        why: "[[+=]] har aylanishda butun ro'yxatni o'chirib, qaytadan quradi: sekin, tinglovchilar yo'qoladi va xavfli.",
        part: true
      }
    },
    {
      title: "DocumentFragment va template",
      body: `**DocumentFragment** — xotiradagi ko'rinmas quti. Elementlarni unga yig'ib, sahifaga bir marta qo'shasan.

[[<template>]] — HTML dagi tayyor qolip: sahifada ko'rinmaydi, [[content.cloneNode(true)]] bilan nusxalanadi.`,
      analogy: "Do'kondan har mahsulotni alohida olib kelish o'rniga aravachaga yig'ib, bir marta kassaga borish.",
      why: "Yuzlab element qo'shilganda va karta tuzilishi murakkab bo'lganda. Qolip HTML da turgani uchun uni ko'rish va o'zgartirish oson.",
      code: `const kitoblar = [
  { nomi: "Shum bola", narx: 30000 },
  { nomi: "Alpomish", narx: 52000 },
];
const qolip = document.querySelector("#karta");
const fragment = document.createDocumentFragment();

kitoblar.forEach((k) => {
  const nusxa = qolip.content.cloneNode(true);
  nusxa.querySelector("h3").textContent = k.nomi;
  nusxa.querySelector("p").textContent = \`\${k.narx} so'm\`;
  fragment.append(nusxa);
});
document.querySelector("#royxat").append(fragment);   // bir marta qo'shildi`,
      lang: "js",
      demo: `<style>#royxat{display:flex;gap:10px}article{background:#dff1e3;padding:12px}h3{margin:0}</style><div id="royxat"></div><template id="karta"><article><h3></h3><p></p></article></template>`,
      illustration: "fragment",
      mistake: {
        lang: "js",
        bad: `const nusxa = qolip.cloneNode(true);
royxat.append(nusxa);    // ko'rinmaydi`,
        good: `const nusxa = qolip.content.cloneNode(true);
royxat.append(nusxa);`,
        why: "template ning o'zini emas, [[content]] ini nusxalash kerak. Aks holda yana ko'rinmas template qo'shiladi.",
        part: true
      }
    },
    {
      title: "Callback",
      body: "**Callback** — boshqa funksiyaga berilgan va keyin chaqiriladigan funksiya. Sen uni allaqachon ishlatgansan: [[addEventListener]], [[forEach]], [[setTimeout]].",
      analogy: `Ustaga raqamingni qoldirasan: "Tayyor bo'lsa, qo'ng'iroq qiling". Qachon qo'ng'iroq qilishini usta hal qiladi.`,
      why: `Ish qachon tugashi noma'lum bo'lganda yoki "ish qanday bajarilishini" tashqaridan bermoqchi bo'lganda. Ko'p ichma-ich callback **callback hell** ga olib keladi, uni Promise yechadi (3-dars).`,
      code: `function yetkaz(mahsulot, tayyorBolganda) {
  console.log(mahsulot, "yo'lga chiqdi");
  setTimeout(() => {
    tayyorBolganda(\`\${mahsulot} yetib keldi\`);
  }, 100);
}
yetkaz("Pitsa", (xabar) => console.log("Mijoz:", xabar));
console.log("Mijoz boshqa ish qilyapti");`,
      lang: "js",
      result: `Pitsa yo'lga chiqdi
Mijoz boshqa ish qilyapti
Mijoz: Pitsa yetib keldi`,
      mistake: {
        lang: "js",
        bad: `const yetkaz = (taom, tayyor) => setTimeout(tayyor, 1000);

yetkaz("Pitsa", console.log("Keldi"));   // darhol ishladi`,
        good: `const yetkaz = (taom, tayyor) => setTimeout(tayyor, 1000);

yetkaz("Pitsa", () => console.log("Keldi"));`,
        why: "Callback o'rniga chaqirilgan funksiya natijasi (undefined) berildi. Keyinroq uni chaqirib bo'lmaydi: TypeError."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Konsolda nima chiqadi? Avval ayt, keyin tekshir: tashqarida [[x = 1]], funksiya ichida [[x = 2]], blok ichida [[x = 3]], har joyda log.",
      solution: `const x = 1;
function f() {
  const x = 2;
  {
    const x = 3;
    console.log(x);   // 3: eng yaqin hudud
  }
  console.log(x);     // 2
}
f();
console.log(x);       // 1`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "O'z [[meningForEach(arr, callback)]] funksiyangni yoz. Callback ga element va indeks borsin.",
      solution: `function meningForEach(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i], i);
  }
}
meningForEach(["a", "b"], (x, i) => console.log(i, x));`
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Ro'yxat chizadigan umumiy funksiya yoz: [[chiz(ota, massiv, qolipFunksiya)]]. U fragment ishlatsin, eski mazmunni tozalasin, bo'sh massivda xabar chiqarsin.",
      solution: `function chiz(ota, massiv, qolipFunksiya, bosh = "Hozircha bo'sh") {
  if (massiv.length === 0) {
    ota.textContent = bosh;
    return;
  }
  const fragment = document.createDocumentFragment();
  massiv.forEach((x) => fragment.append(qolipFunksiya(x)));
  ota.replaceChildren(fragment);     // eskisini almashtiradi
}

const li = (k) => {
  const el = document.createElement("li");
  el.textContent = \`\${k.nomi}: \${k.narx}\`;
  return el;
};
const ul = document.createElement("ul");
document.body.append(ul);
chiz(ul, [{ nomi: "Alpomish", narx: 45000 }], li);`,
      note: "Funksiya **nimani** chizishni bilmaydi, uni callback hal qiladi. Shuning uchun istalgan ro'yxatga yaraydi."
    }
  ],
  homework: {
    task: "3-oydagi do'kon katalogini qayta yoz: karta uchun template, qo'shish uchun fragment, global o'zgaruvchilar esa iloji boricha kam.",
    checklist: [
      `Fayl "use strict" bilan boshlanadi yoki modul`,
      "var yo'q",
      "Kartalar template dan yasalgan",
      "innerHTML += ishlatilmagan",
      "Foydalanuvchi matni textContent bilan chiqadi"
    ]
  },
  quiz: [
    {
      q: "Scope chain qaysi yo'nalishda qidiradi?",
      options: [
        ["Ichkaridan tashqariga", "Topilmasa, global gacha boradi."],
        ["Tashqaridan ichkariga", "Ichki nomlar tashqaridan ko'rinmaydi."],
        ["Ikkala tomonga", "Faqat bitta yo'nalish bor."]
      ],
      answer: 0
    },
    {
      q: "var qaysi chegarani tan oladi?",
      options: [
        ["Funksiya", "Blokdan chiqib ketadi."],
        ["Blok", "Buni let va const biladi."],
        ["Fayl nomi", "Oddiy skriptda global bo'ladi."]
      ],
      answer: 0
    },
    {
      q: "Foydalanuvchi matnini chiqarish uchun?",
      options: [
        ["textContent", "HTML sifatida bajarilmaydi."],
        ["innerHTML", "XSS xavfi bor."],
        ["document.write", "Eski va xavfli usul."]
      ],
      answer: 0
    },
    {
      q: "template ni nusxalash uchun?",
      options: [
        ["[[t.content.cloneNode(true)]]", "true — ichidagilari bilan birga."],
        ["[[t.cloneNode(true)]]", "Ko'rinmas template nusxalanadi."],
        ["[[t.innerHTML]]", "Bu matn beradi, element emas."]
      ],
      answer: 0
    },
    {
      q: "Callback nima?",
      options: [
        ["Boshqa funksiyaga berilgan, keyin chaqiriladigan funksiya", "addEventListener dagi kabi."],
        ["O'zini chaqiradigan funksiya", "Bu rekursiya."],
        ["Xato beradigan funksiya", "Aloqasi yo'q."]
      ],
      answer: 0
    }
  ],
  recap: "let va const blokda, var funksiyada yashaydi. Qidiruv ichkaridan tashqariga. Ko'p element uchun fragment, begona matn uchun textContent.",
  links: [
    ["MDN: Scope", "https://developer.mozilla.org/en-US/docs/Glossary/Scope"],
    ["MDN: Strict mode", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode"],
    ["MDN: template", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template"]
  ],
  terms: [
    ["scope", "O'zgaruvchi ko'rinadigan hudud."],
    ["scope chain", "O'zgaruvchini ichkaridan tashqariga qidirish yo'li."],
    ["shadowing", "Ichki nomning tashqi bir xil nomni to'sib qo'yishi."],
    [`"use strict"`, "Xatolarni qattiqroq ushlaydigan rejim."],
    ["DocumentFragment", "Elementlar yig'iladigan ko'rinmas quti."],
    ["callback", "Boshqa funksiyaga berilib, keyin chaqiriladigan funksiya."]
  ],
  playground: {
    task: "[[var]] ni [[let]] ga almashtir va har tugma o'z raqamini ko'rsatishini tekshir. Farq sababini scope orqali tushuntir.",
    html: `<div id="joy"></div>`,
    js: `for (var i = 1; i <= 3; i++) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = "Tugma " + i;
  b.addEventListener("click", () => console.log("Bosildi:", i));
  document.querySelector("#joy").append(b, " ");
}`
  }
},

{
  id: "4-2",
  month: 4,
  day: 2,
  duration: "90 daqiqa",
  title: "Funksional yondashuv",
  summary: "Kodni toza va o'qiladigan yozasan, bitta tinglovchi bilan yuzlab tugmani boshqarasan.",
  goals: [
    "Yaxshi nom tanlaysan",
    "Sof funksiya nima ekanini aytasan",
    "First-class va higher-order ni tushuntirasan",
    "Event delegation ishlatasan",
    "break va continue ni o'rnida qo'llaysan"
  ],
  sections: [
    {
      title: "Dizayn tamoyillari",
      body: `Kod dizayni — uni o'zgartirish oson bo'ladigan qilib yozish. Uch oddiy tamoyil:

- **DRY** — takrorlama
- **KISS** (keep it simple) — sodda qil
- **Bitta vazifa** — bitta funksiya bitta ish qilsin

**Sof funksiya** (pure function) — bir xil kirishga doim bir xil javob beradi va tashqaridagi hech narsani o'zgartirmaydi.`,
      analogy: `Oshxonadagi pichoq, qaychi, ochqich: har biri bitta ishni yaxshi qiladi. "Hammasi birda" asbob esa hech birini yaxshi qilmaydi.`,
      why: "Hisob-kitobni sof funksiyaga, DOM bilan ishlashni alohida funksiyaga ajrat. Sof funksiyani brauzersiz ham tekshirish mumkin.",
      code: `// Nosof: tashqi o'zgaruvchiga bog'liq va uni o'zgartiradi
let jami = 0;
function qosh(narx) { jami += narx; return jami; }
console.log(qosh(100), qosh(100));        // bir xil kirish, har xil javob

// Sof: hammasi parametrdan keladi
function jamiNarx(savat) {
  return savat.reduce((s, m) => s + m.narx * m.soni, 0);
}
const savat = [{ narx: 100, soni: 2 }];
console.log(jamiNarx(savat), jamiNarx(savat));`,
      lang: "js",
      result: `100 200
200 200`,
      mistake: {
        lang: "js",
        bad: `function saqla(user) {
  // tekshiradi, formatlaydi, serverga yuboradi,
  // xabar chiqaradi va formani tozalaydi
}`,
        good: `function tekshir(user) { return user.ism !== ""; }
function formatla(user) { return { ...user, ism: user.ism.trim() }; }
function saqla(user) { if (tekshir(user)) yubor(formatla(user)); }`,
        why: `Funksiyani tasvirlashda "va" so'zi ko'p kelsa, uni bo'lish vaqti kelgan.`,
        part: true
      }
    },
    {
      title: "O'zgaruvchi nomlash",
      body: `Nom savolga javob bersin: bu nima? Mantiqiy qiymat [[is]], [[has]] yoki "mi" bilan ([[isOpen]], [[bormi]]), massiv ko'plikda ([[users]]), funksiya fe'l bilan ([[getUser]], [[hisobla]]).

O'zgarmas sozlama — KATTA_HARF: [[MAX_URINISH]].`,
      analogy: `Oshxonadagi idishlar: "tuz" deb yozilgan bankani ochib ko'rish shart emas.`,
      why: "Jamoalarda nomlar odatda inglizcha bo'ladi. Bir loyihada bitta tilni tanla. Sikldagi [[i]] kabi qisqa nom faqat juda kichik hududda yaxshi.",
      code: `// Yomon: nima ekani noma'lum
const d = [{ n: "Ali", a: true }];
const x = d.filter((e) => e.a);

// Yaxshi: izohsiz tushunarli
const users = [{ name: "Ali", isActive: true }];
const activeUsers = users.filter((user) => user.isActive);

console.log(x.length === activeUsers.length);`,
      lang: "js",
      result: "true",
      mistake: {
        lang: "js",
        bad: "let data2, tmpNew, flag, narsa;",
        good: "let filteredBooks, draftOrder, isLoading, selectedCity;",
        why: "[[data]], [[flag]], [[tmp]] har qanday narsaga to'g'ri keladi, demak hech narsa demaydi."
      }
    },
    {
      title: "First-class va higher-order funksiyalar",
      body: "JavaScript da funksiya — **first-class**: oddiy qiymat kabi o'zgaruvchiga yoziladi, argument bo'ladi, qaytariladi. Funksiya qabul qiladigan yoki qaytaradigan funksiya **higher-order** deyiladi.",
      analogy: "Funksiya — ish yo'riqnomasi yozilgan qog'oz: uni stolda saqlash, birovga berish yoki yangisini yozib qaytarish mumkin.",
      why: "Umumiy ishni bir marta yozib, farqini funksiya sifatida berasan. React hooklari va massiv metodlari shu g'oyaga qurilgan.",
      code: `const ikkilantir = (x) => x * 2;          // qiymat sifatida
const amallar = { ikkilantir, kvadrat: (x) => x ** 2 };

function takrorla(n, ish) {               // funksiya qabul qiladi
  for (let i = 0; i < n; i++) ish(i);
}
takrorla(2, (i) => console.log("aylanish", i));

function kopaytiruvchi(k) {               // funksiya qaytaradi
  return (x) => x * k;
}
const uchBaravar = kopaytiruvchi(3);
console.log(uchBaravar(5), amallar.kvadrat(4));
console.log([1, 2].map(ikkilantir));`,
      lang: "js",
      result: `aylanish 0
aylanish 1
15 16
[ 2, 4 ]`,
      illustration: "hof",
      mistake: {
        lang: "js",
        bad: `["1", "2", "3"].map(parseInt);
// [1, NaN, NaN]`,
        good: `["1", "2", "3"].map((s) => parseInt(s, 10));
// [1, 2, 3]`,
        why: "map funksiyaga uch argument beradi: element, indeks, massiv. parseInt indeksni sanoq sistemasi deb o'ylaydi."
      }
    },
    {
      title: "Event bubbling va delegation",
      body: `Hodisa bosilgan elementda boshlanib, otalariga qarab ko'tariladi. Bu **bubbling** (pufakcha kabi ko'tarilish) deyiladi.

**Delegation** — har tugmaga emas, otaga bitta tinglovchi qo'yib, [[event.target.closest("...")]] bilan kim bosilganini aniqlash.`,
      analogy: "Har kvartiraga alohida qo'riqchi emas, kirish eshigiga bitta qo'riqchi: kim o'tganini u ko'radi.",
      why: "Keyin qo'shilgan elementlar ham o'z-o'zidan ishlaydi. Ro'yxat, jadval, kartalar uchun har doim shu usulni tanla. Ko'tarilishni to'xtatish — [[stopPropagation()]], juda kam kerak bo'ladi.",
      code: `const royxat = document.querySelector("ul");
let id = 3;

royxat.addEventListener("click", (event) => {
  const tugma = event.target.closest("button");
  if (!tugma) return;                          // tugmadan boshqa joy bosildi
  const li = tugma.closest("li");
  if (tugma.dataset.amal === "ochir") li.remove();
  if (tugma.dataset.amal === "belgi") li.classList.toggle("bajarildi");
});

document.querySelector("#yangi").addEventListener("click", () => {
  royxat.insertAdjacentHTML("beforeend",
    \`<li>Ish \${id++} <button type="button" data-amal="belgi">✓</button> <button type="button" data-amal="ochir">✕</button></li>\`);
});`,
      lang: "js",
      demoH: 150,
      demo: `<style>.bajarildi{text-decoration:line-through;color:#777}</style><ul><li>Ish 1 <button type="button" data-amal="belgi">✓</button> <button type="button" data-amal="ochir">✕</button></li><li>Ish 2 <button type="button" data-amal="belgi">✓</button> <button type="button" data-amal="ochir">✕</button></li></ul><button type="button" id="yangi">Yangi ish</button>`,
      illustration: "bubbling",
      mistake: {
        lang: "js",
        bad: `if (event.target.className === "ochir") ochir();   // ichidagi ikonka bosilsa, ishlamaydi`,
        good: `if (event.target.closest(".ochir")) ochir();`,
        why: "Tugma ichida ikonka bo'lsa, target ikonkaning o'zi bo'ladi. closest esa undan yuqoriga qarab tugmani topadi.",
        part: true
      }
    },
    {
      title: "map, reduce, filter, forEach: tanlash",
      body: `To'rtovini bilasan. Endi qaysi birini tanlash:

- Uzunligi bir xil yangi massiv — map
- Kamroq element — filter
- Bitta natija — reduce
- Faqat ish bajarish — forEach`,
      analogy: "Transport tanlash: yaqin joyga piyoda, shahar ichiga avtobus, boshqa davlatga samolyot. Hammasi olib boradi, lekin har birining joyi bor.",
      why: "Bir necha qadamli ishni bitta reduce ga tiqishtirma: filter va map zanjiri o'qishga oson. Ro'yxat juda katta (yuz minglab) bo'lgandagina tezlik farqi seziladi.",
      code: `const buyurtmalar = [
  { shahar: "Toshkent", summa: 120, tolangan: true },
  { shahar: "Buxoro", summa: 80, tolangan: false },
  { shahar: "Toshkent", summa: 200, tolangan: true },
];
const tolangan = buyurtmalar.filter((b) => b.tolangan);
console.log("Jami:", tolangan.reduce((s, b) => s + b.summa, 0));

const guruh = Object.groupBy(buyurtmalar, (b) => b.shahar);   // yangi metod
for (const shahar in guruh) {
  console.log(shahar, guruh[shahar].map((b) => b.summa));
}`,
      lang: "js",
      result: `Jami: 320
Toshkent [ 120, 200 ]
Buxoro [ 80 ]`,
      mistake: {
        lang: "js",
        bad: `const users = [{ ism: "Ali" }, { ism: "Laylo" }];

const nomlar = [];
users.map((u) => { nomlar.push(u.ism); });`,
        good: `const users = [{ ism: "Ali" }, { ism: "Laylo" }];

const nomlar = users.map((u) => u.ism);`,
        why: "map ni forEach o'rnida ishlatish o'quvchini adashtiradi: u yangi massivni qidiradi."
      }
    },
    {
      title: "break va continue",
      body: "[[break]] — siklni butunlay to'xtatadi. [[continue]] — faqat shu aylanishni tashlab, keyingisiga o'tadi. Ichma-ich siklda **label** (yorliq) bilan tashqisini to'xtatish mumkin.",
      analogy: "Kitob o'qish: continue — bu bobni o'tkazib yuborish, break — kitobni yopish.",
      why: "Kerakli narsa topilgach, qolganini ko'rmaslik uchun. forEach ichida ishlamaydi: for...of ishlat.",
      code: `const sonlar = [4, 7, -1, 9, 12];

for (const n of sonlar) {
  if (n < 0) continue;        // manfiyni o'tkazib yubor
  if (n > 10) break;          // 10 dan katta kelsa, to'xta
  console.log(n);
}

tashqi: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (i * j === 4) { console.log("topildi", i, j); break tashqi; }
  }
}`,
      lang: "js",
      result: `4
7
9
topildi 2 2`,
      mistake: {
        lang: "js",
        bad: `const sonlar = [4, 7, -1, 9];
sonlar.forEach((n) => {
  if (n < 0) break;        // SyntaxError
  console.log(n);
});`,
        good: `const sonlar = [4, 7, -1, 9];
for (const n of sonlar) {
  if (n < 0) break;
  console.log(n);          // 4, 7
}`,
        why: "forEach ichidagi strelka — alohida funksiya, sikl emas. break u yerda yozuv xatosi hisoblanadi."
      }
    },
    {
      title: "Web qanday ishlaydi: brauzer ichida",
      body: `1-oyda so'rov va javobni ko'rgansan. Endi HTML kelgandan keyingi ish:

- HTML dan **DOM**, CSS dan **CSSOM** daraxti quriladi
- Ular birlashib **render tree** (chiziladigan daraxt) bo'ladi
- **Layout** — o'lcham va joy hisobi, **paint** — bo'yash, **composite** — qatlamlarni birlashtirish

[[defer]] siz skript bu jarayonni to'xtatib qo'yadi.`,
      analogy: "Spektakl: ssenariy (DOM) va kostyumlar (CSSOM) birlashadi, sahnada joylashuv belgilanadi (layout), chiroq yoqiladi (paint).",
      why: "Layout qimmat: [[width]] yoki [[top]] ni animatsiya qilsang, har kadrda qayta hisoblanadi. transform va opacity faqat oxirgi bosqichni ishlatadi, shuning uchun silliq.",
      code: `const quti = document.querySelector(".quti");

// Avval hammasini o'qi, keyin yoz
const eni = quti.offsetWidth;            // o'qish: layout kerak
quti.style.transform = \`translateX(\${eni}px)\`;
quti.textContent = \`\${eni}px surildi\`;`,
      lang: "js",
      demoH: 110,
      demo: `<style>.quti{width:140px;padding:14px;background:#bfe3c8;transition:transform 1s}</style><div class="quti">Quti</div>`,
      mistake: {
        lang: "js",
        bad: `for (const el of elementlar) {
  el.style.width = ota.offsetWidth + "px";  // har safar qayta hisob
}`,
        good: `const eni = ota.offsetWidth;
for (const el of elementlar) el.style.width = eni + "px";`,
        why: "O'qish va yozishni navbatlashtirsang, brauzer har aylanishda layout ni majburan qayta hisoblaydi.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "[[birMarta(f)]] yoz: qaytargan funksiyasi necha marta chaqirilsa ham, f faqat birinchi safar ishlasin.",
      solution: `function birMarta(f) {
  let ishladi = false;
  return (...args) => {
    if (ishladi) return;
    ishladi = true;
    return f(...args);
  };
}
const xabar = birMarta(() => console.log("Faqat bir marta"));
xabar();
xabar();`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Funksiyalarni ketma-ket ulaydigan [[pipe(...f)]] yoz: [[pipe(a, b, c)(x)]] = c(b(a(x))).",
      solution: `const pipe = (...funksiyalar) => (x) =>
  funksiyalar.reduce((qiymat, f) => f(qiymat), x);

const tozala = (s) => s.trim();
const kichik = (s) => s.toLowerCase();
const slug = (s) => s.replaceAll(" ", "-");

console.log(pipe(tozala, kichik, slug)("  Front End Kursi "));   // front-end-kursi`,
      note: "Boshlang'ich qiymat x, har funksiya oldingisining natijasini oladi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: `Shu kodni toza yoz: [[function f(a){let r=[];for(let i=0;i<a.length;i++){if(a[i].t==1&&a[i].p>0){r.push(a[i].n+" - "+a[i].p*0.9)}}return r}]]. Nomlarni to'g'rila, bo'laklarga ajrat.`,
      solution: `const CHEGIRMA = 0.9;
const TURI_KITOB = 1;

const sotuvdagiKitob = (m) => m.turi === TURI_KITOB && m.narx > 0;
const narxYorligi = (m) => \`\${m.nomi} - \${m.narx * CHEGIRMA}\`;

function kitobNarxlari(mahsulotlar) {
  return mahsulotlar.filter(sotuvdagiKitob).map(narxYorligi);
}

console.log(kitobNarxlari([
  { nomi: "Alpomish", turi: 1, narx: 50000 },
  { nomi: "Ruchka", turi: 2, narx: 3000 },
]));   // [ 'Alpomish - 45000' ]`,
      note: `0.9 va 1 kabi "sehrli son"larga nom berildi. Endi chegirma o'zgarsa, bitta joy tuzatiladi.`
    }
  ],
  homework: {
    task: "Ishlar ro'yxati ilovasini funksional uslubda qayta yoz: sof funksiyalar alohida faylda, DOM bilan ishlash alohida, tinglovchi bitta.",
    checklist: [
      "Ro'yxatda faqat bitta click tinglovchisi bor",
      "Hisob-kitob funksiyalari sof",
      "Mantiqiy nomlar is yoki has bilan",
      "Hech bir funksiya 20 qatordan oshmaydi",
      "Sehrli sonlar nomlangan"
    ]
  },
  quiz: [
    {
      q: "Sof funksiya qaysi?",
      options: [
        ["[[(a, b) => a + b]]", "Faqat kirishga bog'liq."],
        ["[[() => Math.random()]]", "Har safar boshqa javob."],
        ["[[(x) => { jami += x; }]]", "Tashqi qiymatni o'zgartiradi."]
      ],
      answer: 0
    },
    {
      q: "Delegation ning asosiy foydasi?",
      options: [
        ["Keyin qo'shilgan elementlar ham ishlaydi", "Tinglovchi otada turibdi."],
        ["Sahifa chiroyli bo'ladi", "Ko'rinishga aloqasi yo'q."],
        ["Hodisa umuman yo'qoladi", "Aksincha, tutib olinadi."]
      ],
      answer: 0
    },
    {
      q: "[[event.target]] ikonka bo'lib qoldi. Tugmani qanday topasan?",
      options: [
        [`[[event.target.closest("button")]]`, "Yuqoriga qarab qidiradi."],
        ["[[event.target.children]]", "Bu ichkariga qaraydi."],
        [`[[document.querySelector("button")]]`, "Doim birinchi tugmani beradi."]
      ],
      answer: 0
    },
    {
      q: "continue nima qiladi?",
      options: [
        ["Keyingi aylanishga o'tadi", "Qolgan qatorlar bu safar o'tkazib yuboriladi."],
        ["Siklni to'xtatadi", "Bu break."],
        ["Funksiyadan chiqadi", "Bu return."]
      ],
      answer: 0
    },
    {
      q: "Qaysi nom yaxshi?",
      options: [
        ["[[isLoading]]", "Mantiqiy qiymat ekani darhol ko'rinadi."],
        ["[[flag1]]", "Nimaning bayrog'i noma'lum."],
        ["[[data]]", "Hamma narsa data."]
      ],
      answer: 0
    }
  ],
  recap: "Kichik, sof va yaxshi nomlangan funksiyalar yoz. Hodisa yuqoriga ko'tariladi, shuning uchun otada bitta tinglovchi yetadi.",
  links: [
    ["MDN: Event bubbling", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling"],
    ["javascript.info: Delegation", "https://javascript.info/event-delegation"],
    ["MDN: closest", "https://developer.mozilla.org/en-US/docs/Web/API/Element/closest"]
  ],
  terms: [
    ["sof funksiya (pure)", "Bir xil kirishga bir xil javob beradigan, tashqariga ta'sir qilmaydigan funksiya."],
    ["KISS", "Sodda qil degan tamoyil."],
    ["first-class funksiya", "Qiymat kabi ishlatiladigan funksiya."],
    ["higher-order funksiya", "Funksiya qabul qiladigan yoki qaytaradigan funksiya."],
    ["bubbling", "Hodisaning ichkaridan tashqariga ko'tarilishi."],
    ["event delegation", "Tinglovchini otaga qo'yish usuli."],
    ["render tree", "Brauzer chizadigan elementlar daraxti."],
    ["layout / paint", "O'lchamlarni hisoblash va bo'yash bosqichlari."]
  ],
  playground: {
    task: `Delegation bor. "Yangi" bosilganda qo'shilgan bandlar ham o'chishini tekshir. Keyin bandning **matni** bosilganda uni belgilaydigan qil.`,
    html: `<button type="button" id="yangi">Yangi</button>
<ul>
  <li>Birinchi <button type="button">✕</button></li>
</ul>`,
    h: 170,
    css: `li { padding: 4px; }
.belgi { background: #bfe3c8; }`,
    js: `const ul = document.querySelector("ul");
let n = 2;

ul.addEventListener("click", (e) => {
  const tugma = e.target.closest("button");
  if (tugma) tugma.closest("li").remove();
});
document.querySelector("#yangi").addEventListener("click", () => {
  ul.insertAdjacentHTML("beforeend", \`<li>Band \${n++} <button type="button">✕</button></li>\`);
});`
  }
},

{
  id: "4-3",
  month: 4,
  day: 3,
  duration: "90 daqiqa",
  title: "Saqlash va Promise",
  summary: "Ma'lumotni brauzerda saqlaysan va kelajakda keladigan javob bilan ishlashni o'rganasan.",
  goals: [
    "Obyektni JSON ga va orqaga aylantirasan",
    "TDZ xatosini tushuntirasan",
    "localStorage bilan sozlamani eslab qolasan",
    "Promise ning uch holatini aytasan"
  ],
  sections: [
    {
      title: "JSON: stringify va parse",
      body: `**JSON** (JavaScript Object Notation) — ma'lumotni matn ko'rinishida yozish usuli. Server va brauzer shu tilda gaplashadi. [[JSON.stringify(obj)]] — obyektdan matn, [[JSON.parse(matn)]] — matndan obyekt.

JSON da kalitlar qo'shtirnoqda, izoh yo'q, oxirgi vergul mumkin emas. Funksiya va undefined saqlanmaydi.`,
      analogy: "Mebelni yetkazish uchun bo'laklarga ajratib qutiga joylash (stringify), manzilda qayta yig'ish (parse).",
      why: "localStorage, server va fayllar faqat matn saqlaydi. Begona matnni parse qilganda [[try/catch]] ishlat: buzilgan JSON xato beradi.",
      code: `const user = { ism: "Ali", yosh: 20, faol: true, salom() {}, x: undefined };

const matn = JSON.stringify(user);
console.log(matn, typeof matn);
console.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2));   // chiroyli

const qayta = JSON.parse(matn);
console.log(qayta.ism, qayta.salom);

try {
  JSON.parse("{ ism: 'Ali' }");          // qo'shtirnoq noto'g'ri
} catch (x) {
  console.log(x.name);
}
console.log(typeof JSON.parse(JSON.stringify({ s: new Date() })).s);   // sana matnga aylandi`,
      lang: "js",
      result: `{"ism":"Ali","yosh":20,"faol":true} string
{
  "a": 1,
  "b": [
    1,
    2
  ]
}
Ali undefined
SyntaxError
string`,
      mistake: {
        lang: "json",
        bad: `{
  ism: 'Ali',
  "yosh": 20,
}`,
        good: `{
  "ism": "Ali",
  "yosh": 20
}`,
        why: "Kalit ham, matn ham faqat **ikki tirnoqli** qo'shtirnoqda. Oxirgi verguldan keyin hech narsa yo'q bo'lsa, JSON buziladi."
      }
    },
    {
      title: "TDZ",
      body: "**TDZ** (temporal dead zone, vaqtinchalik o'lik hudud) — blok boshidan let yoki const e'lon qilingan qatorgacha bo'lgan joy. Bu yerda nom bor, lekin unga tegib bo'lmaydi: ReferenceError.",
      analogy: "Mehmonxonada xona band qilingan, lekin hali tozalanmagan: raqami bor, kirish mumkin emas.",
      why: "Xatoni erta ko'rsatadi: o'zgaruvchini qiymatidan oldin ishlatib qo'yding. var da esa jimgina undefined chiqadi va xato yashirinib qoladi.",
      code: `try {
  console.log(narx);
  let narx = 100;
} catch (x) {
  console.log(x.message);
}
console.log(eski);           // var: xatosiz, lekin undefined
var eski = 5;

const til = "uz";
{
  try { console.log(til); } catch (x) { console.log(x.message); }
  const til = "en";          // tashqaridagi til ko'rinmay qoldi
}`,
      lang: "js",
      result: `Cannot access 'narx' before initialization
undefined
Cannot access 'til' before initialization`,
      illustration: "tdz",
      mistake: {
        lang: "js",
        bad: `salom();
const salom = () => console.log("Salom");`,
        good: `const salom = () => console.log("Salom");
salom();`,
        why: "Arrow function const ga yozilgani uchun u ham TDZ da bo'ladi. Avval e'lon, keyin chaqirish."
      }
    },
    {
      title: "localStorage va sessionStorage",
      body: `Brauzerdagi kichik xotira: kalit va **matn** saqlaydi. [[localStorage]] o'chirilguncha turadi, [[sessionStorage]] — oyna yopilguncha. Hajmi 5 MB atrofida.

Metodlari: [[setItem]], [[getItem]] (yo'q bo'lsa null), [[removeItem]], [[clear]].`,
      analogy: "localStorage — uydagi tortma. sessionStorage — mehmonxona xonasidagi tortma: chiqib ketsang, bo'shatiladi.",
      why: "Tema, til, savat, qoralama matn uchun. Parol va maxfiy ma'lumot saqlama: sahifadagi har qanday skript uni o'qiy oladi. Maxfiy oynada yozish xato berishi mumkin, shuning uchun try/catch.",
      code: `localStorage.setItem("tema", "dark");
console.log(localStorage.getItem("tema"), localStorage.getItem("yoq"));

const savat = [{ id: 1, soni: 2 }];
localStorage.setItem("savat", JSON.stringify(savat));

function oqi(kalit, zaxira) {
  try {
    return JSON.parse(localStorage.getItem(kalit)) ?? zaxira;
  } catch {
    return zaxira;                       // buzilgan ma'lumot
  }
}
console.log(oqi("savat", []), oqi("sevimli", []), oqi("tema", "light"));`,
      lang: "js",
      result: `dark null
[ { id: 1, soni: 2 } ] [] light`,
      illustration: "storage",
      mistake: {
        lang: "js",
        bad: `localStorage.setItem("savat", savat);
// "[object Object]" saqlandi`,
        good: `localStorage.setItem("savat", JSON.stringify(savat));`,
        why: "Hamma narsa matnga aylanadi. Obyektning o'zini yozsang, mazmuni yo'qoladi.",
        part: true
      }
    },
    {
      title: "Promise",
      body: `**Promise** (va'da) — kelajakda keladigan natija uchun obyekt. Uch holati bor: [[pending]] kutilmoqda, [[fulfilled]] bajarildi, [[rejected]] rad etildi. Holat bir marta o'zgaradi va qotadi.

[[.then()]] — natija kelganda, [[.catch()]] — xatoda, [[.finally()]] — ikkalasida ham.`,
      analogy: `Onlayn buyurtma: "yo'lda" (pending), "yetkazildi" (fulfilled) yoki "bekor qilindi" (rejected). Yetkazilgan buyurtma yana "yo'lda" bo'lmaydi.`,
      why: "Server javobi, fayl o'qish, taymer — hammasi vaqt oladi. Ko'pincha Promise ni o'zing yaratmaysan, tayyor funksiyalar (fetch) qaytaradi.",
      code: `function buyurtma(mahsulot, bormi) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (bormi) resolve(\`\${mahsulot} yetkazildi\`);
      else reject(new Error(\`\${mahsulot} tugagan\`));
    }, 50);
  });
}

console.log(buyurtma("Kitob", true));            // hozir pending
buyurtma("Choynak", true)
  .then((natija) => natija.toUpperCase())        // keyingi then ga o'tadi
  .then((natija) => console.log(natija))
  .finally(() => console.log("1-buyurtma yopildi"));

buyurtma("Sumka", false).catch((x) => console.log("Xato:", x.message));`,
      lang: "js",
      result: `Promise { <pending> }
CHOYNAK YETKAZILDI
1-buyurtma yopildi
Xato: Sumka tugagan`,
      illustration: "promise-states",
      mistake: {
        lang: "js",
        bad: `const natija = buyurtma("Kitob", true);
console.log(natija.length);   // undefined`,
        good: `buyurtma("Kitob", true).then((natija) => {
  console.log(natija.length);
});`,
        why: "Promise — natijaning o'zi emas, va'dasi. Qiymat faqat then ichida (yoki 5-darsdagi await bilan) olinadi.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "[[kut(ms)]] funksiyasini yoz: berilgan vaqtdan keyin bajariladigan Promise qaytarsin.",
      solution: `const kut = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

kut(100).then(() => console.log("100 ms o'tdi"));`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Tashriflar sonini sanaydigan funksiya yoz: har chaqirilganda localStorage dagi son bittaga oshsin.",
      solution: `function tashrif() {
  const oldingi = Number(localStorage.getItem("tashrif")) || 0;   // null → 0
  const yangi = oldingi + 1;
  localStorage.setItem("tashrif", String(yangi));
  return yangi;
}
console.log(tashrif(), tashrif());`,
      note: "[[Number(null)]] 0 beradi. Lekin buzilgan matn bo'lsa NaN chiqadi, uni [[|| 0]] ushlaydi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Uch Promise bir vaqtda ishlasin va natijalari massiv bo'lib kelsin. Keyin bittasi xato bersa ham qolganlarini olish yo'lini yoz.",
      solution: `const kut = (ms, qiymat, xato = false) =>
  new Promise((ha, yoq) => setTimeout(() => (xato ? yoq(new Error(qiymat)) : ha(qiymat)), ms));

Promise.all([kut(30, "A"), kut(10, "B"), kut(20, "C")])
  .then((r) => console.log(r));               // [ 'A', 'B', 'C' ]: tartib saqlanadi

Promise.allSettled([kut(10, "A"), kut(10, "buzildi", true)]).then((r) => {
  r.forEach((x) => console.log(x.status, x.value ?? x.reason.message));
});`,
      note: "[[Promise.all]] bittasi rad etilsa, darhol to'xtaydi. [[allSettled]] hammasini kutib, har birining holatini aytadi."
    }
  ],
  homework: {
    task: "Ishlar ro'yxati va temani localStorage ga saqla. O'qish va yozish uchun alohida [[ombor.js]] yordamchisini yoz.",
    checklist: [
      "Sahifa yangilanganda hamma narsa joyida",
      "Buzilgan JSON saytni to'xtatmaydi",
      "Kalit nomlari bir joyda konstanta qilingan",
      "Parol yoki shaxsiy ma'lumot saqlanmagan",
      `"Hammasini tozalash" tugmasi bor`
    ]
  },
  quiz: [
    {
      q: "localStorage obyektni qanday saqlaydi?",
      options: [
        ["Faqat matn, shuning uchun JSON.stringify kerak", "O'qishda JSON.parse."],
        ["O'zini, hech narsa kerak emas", `"[object Object]" bo'lib qoladi.`],
        ["Fayl qilib", "Fayl yaratilmaydi."]
      ],
      answer: 0
    },
    {
      q: "Promise nechta holatda bo'la oladi?",
      options: [
        ["Uchta", "pending, fulfilled, rejected."],
        ["Ikkita", "Kutish holati ham bor."],
        ["Cheksiz", "Holat bir marta o'zgaradi."]
      ],
      answer: 0
    },
    {
      q: "TDZ da o'zgaruvchiga tegsang?",
      options: [
        ["ReferenceError", "Nom bor, lekin hali tayyor emas."],
        ["undefined", "Bu var da bo'ladi."],
        ["null", "Hech qachon."]
      ],
      answer: 0
    },
    {
      q: "Oyna yopilguncha saqlash uchun?",
      options: [
        ["sessionStorage", "Oyna yopilsa, tozalanadi."],
        ["localStorage", "O'zing o'chirguningcha turadi."],
        ["const", "Sahifa yangilansa, yo'qoladi."]
      ],
      answer: 0
    },
    {
      q: "[[JSON.stringify({ f() {} })]] nima beradi?",
      options: [
        [`[["{}"]]`, "Funksiyalar tushib qoladi."],
        ["Xato", "Xato chiqmaydi, jimgina yo'qoladi."],
        ["Funksiya matnini", "JSON kod saqlamaydi."]
      ],
      answer: 0
    }
  ],
  recap: "JSON — ma'lumot matni. localStorage matn saqlaydi, parse ni try/catch ichida yoz. Promise: kutilmoqda, bajarildi yoki rad etildi.",
  links: [
    ["MDN: JSON", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON"],
    ["MDN: localStorage", "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"],
    ["MDN: Promise", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"]
  ],
  terms: [
    ["JSON", "Ma'lumotni matn ko'rinishida yozish formati."],
    ["stringify / parse", "Obyektni matnga va matnni obyektga aylantirish."],
    ["TDZ", "let/const e'lonigacha bo'lgan taqiqlangan hudud."],
    ["localStorage", "Brauzerda doimiy saqlanadigan kichik xotira."],
    ["sessionStorage", "Oyna yopilguncha saqlanadigan xotira."],
    ["Promise", "Kelajakda keladigan natija uchun va'da obyekti."],
    ["pending / fulfilled / rejected", "Promise ning uch holati."]
  ],
  playground: {
    task: `Eslatma sahifa yangilanganda ham qolishi kerak. "Tozalash" tugmasini ishlat ([[removeItem]]) va oxirgi saqlangan vaqtni ham yoz. (Bu muharrirda xotira "Boshiga qaytarish" bosilguncha turadi.)`,
    html: `<textarea rows="4" cols="34" aria-label="Eslatma"></textarea><br>
<button type="button" id="tozala">Tozalash</button>
<p id="holat"></p>`,
    h: 170,
    js: `const maydon = document.querySelector("textarea");
const holat = document.querySelector("#holat");

maydon.value = localStorage.getItem("eslatma") ?? "";

maydon.addEventListener("input", () => {
  localStorage.setItem("eslatma", maydon.value);
  holat.textContent = \`Saqlandi: \${maydon.value.length} ta belgi\`;
});`
  }
},

{
  id: "4-4",
  month: 4,
  day: 4,
  duration: "100 daqiqa",
  title: "API bilan ishlash",
  summary: "Boshqa dasturdan ma'lumot olasan va unga yuborasan.",
  goals: [
    "API nima ekanini tushuntirasan",
    "fetch bilan ma'lumot olasan",
    "HTTP metodlarini farqlaysan",
    "Postman da so'rov yuborasan",
    "Serverli Todo ilova yozasan"
  ],
  sections: [
    {
      title: "API va fetch",
      body: `**API** (Application Programming Interface) — dasturlar gaplashadigan kelishuv: qaysi manzilga nima yuborsang, nima qaytadi. Bittasi **endpoint** (murojaat nuqtasi) deyiladi: [[/todos/1]].

[[fetch(url)]] so'rov yuborib, Promise qaytaradi. Javob ikki qadamda olinadi: avval [[response]], keyin [[response.json()]].`,
      analogy: "Ofitsiant: oshxonaga o'zing kirmaysan. Menyudan (API hujjati) tanlaysan, ofitsiantga aytasan (so'rov), u taom olib keladi (javob).",
      why: "Ob-havo, valyuta kursi, mahsulotlar — ma'lumot boshqa joyda bo'lsa. Mashq uchun [[jsonplaceholder.typicode.com]] — bepul soxta API.",
      code: `fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then((response) => {
    if (!response.ok) throw new Error("Status: " + response.status);
    return response.json();
  })
  .then((todo) => console.log(todo))
  .catch((xato) => console.log("Olinmadi:", xato.message));`,
      lang: "js",
      result: `{
  userId: 1,
  id: 1,
  title: 'delectus aut autem',
  completed: false
}`,
      illustration: "req-res",
      mistake: {
        lang: "js",
        bad: `fetch(url).then((r) => r.json()).catch(() => console.log("404 bo'lsa shu yer"));`,
        good: `fetch(url).then((r) => {
  if (!r.ok) throw new Error(r.status);
  return r.json();
});`,
        why: `fetch faqat tarmoq uzilganda rad etiladi. 404 va 500 da ham "muvaffaqiyatli" hisoblanadi, shuning uchun [[response.ok]] ni doim tekshir.`,
        part: true
      }
    },
    {
      title: "Postman va GET, POST, PUT, PATCH, DELETE",
      body: `HTTP metodi nima qilmoqchi ekaningni aytadi: [[GET]] o'qish, [[POST]] yaratish, [[PUT]] to'liq almashtirish, [[PATCH]] qisman o'zgartirish, [[DELETE]] o'chirish.

**Postman** — kod yozmasdan so'rov yuborib ko'radigan dastur. VS Code da shunga o'xshash "REST Client" yoki "Thunder Client" kengaytmalari bor.`,
      analogy: "Kutubxona: kitobni o'qib ko'rish (GET), yangisini topshirish (POST), yangi nashrga almashtirish (PUT), muqovasini tuzatish (PATCH), hisobdan chiqarish (DELETE).",
      why: "Avval Postman da API javobini ko'rib ol, keyin kod yoz: xato API da-mi yoki kodingda-mi, darhol ajratasan.",
      code: `fetch("https://jsonplaceholder.typicode.com/todos", {
  method: "POST",
  headers: { "Content-Type": "application/json" },   // tana JSON ekanini aytish
  body: JSON.stringify({ title: "Non olish", completed: false }),
})
  .then((r) => {
    console.log(r.status);
    return r.json();
  })
  .then((yangi) => console.log(yangi));`,
      lang: "js",
      result: `201
{ title: 'Non olish', completed: false, id: 201 }

201 Created: yangi yozuv yaratildi, server unga id berdi.
(jsonplaceholder aslida saqlamaydi, faqat javobni taqlid qiladi)`,
      illustration: "http-methods",
      mistake: {
        lang: "js",
        bad: `fetch(url, { method: "POST", body: { title: "Non" } });`,
        good: `fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Non" }),
});`,
        why: `body matn bo'lishi kerak. Obyektning o'zi "[object Object]" bo'lib ketadi, sarlavhasiz esa server uni JSON deb tushunmaydi.`,
        part: true
      }
    },
    {
      title: "Status kodlar va yuklanish holatlari",
      body: `Javobdagi raqam: [[2xx]] — yaxshi, [[4xx]] — so'rovda xato (400 noto'g'ri ma'lumot, 401 kirmagan, 403 ruxsat yo'q, 404 topilmadi), [[5xx]] — serverda xato.

Interfeysda har so'rovning uch holati bor: yuklanmoqda, tayyor, xato. To'rtinchisi — bo'sh ro'yxat.`,
      analogy: "Lift: tugmani bosding — chirog'i yonishi kerak (yuklanmoqda). Yonmasa, odam yana o'n marta bosadi.",
      why: "Sekin internetda foydalanuvchi oq ekranni ko'rib, sayt buzilgan deb o'ylaydi. Uch holatni doim chiz.",
      code: `const holat = document.querySelector("#holat");
const royxat = document.querySelector("ul");

// Haqiqiy server o'rniga taqlid: 800 ms kutadi
const soxtaFetch = (xatoBolsin) =>
  new Promise((ha, yoq) =>
    setTimeout(() => (xatoBolsin ? yoq(new Error("Server javob bermadi")) : ha(["Non", "Sut", "Tuxum"])), 800));

function yukla(xato) {
  royxat.replaceChildren();
  holat.textContent = "Yuklanmoqda...";
  soxtaFetch(xato)
    .then((data) => {
      holat.textContent = data.length ? \`\${data.length} ta mahsulot\` : "Ro'yxat bo'sh";
      data.forEach((x) => {
        const li = document.createElement("li");
        li.textContent = x;
        royxat.append(li);
      });
    })
    .catch((x) => { holat.textContent = \`\${x.message}. Qayta urinib ko'r.\`; });
}
document.querySelector("#yaxshi").addEventListener("click", () => yukla(false));
document.querySelector("#yomon").addEventListener("click", () => yukla(true));`,
      lang: "js",
      demoH: 170,
      demo: `<button type="button" id="yaxshi">Yuklash</button> <button type="button" id="yomon">Xatoli so'rov</button><p id="holat" aria-live="polite">Tugmani bos</p><ul></ul>`,
      mistake: {
        lang: "js",
        bad: `yukla().catch(() => alert("Error"));`,
        good: `yukla().catch(() => {
  holat.textContent = "Ro'yxat yuklanmadi. Internetni tekshirib, qayta urin.";
});`,
        why: "Xabar nima bo'lganini va endi nima qilish kerakligini aytsin.",
        part: true
      }
    },
    {
      title: "Todo ilova",
      body: "Server bilan ishlaydigan ilova qolipi: so'rovlar alohida [[api]] obyektida, ekran alohida, ma'lumot massivda. Bu yerda server o'rniga xotiradagi taqlid ishlatilgan, uni keyin haqiqiy fetch ga almashtirish oson.",
      analogy: "Oshxona va zal orasidagi darcha: zal oshxona qanday ishlashini bilmaydi, faqat darchadan so'raydi.",
      why: "api obyekti bir joyda bo'lsa, manzil o'zgarganda faqat shu fayl tuzatiladi. Portfolio uchun ham yaxshi loyiha.",
      code: `const kut = (q) => new Promise((ha) => setTimeout(() => ha(structuredClone(q)), 200));
let baza = [{ id: 1, matn: "fetch ni takrorlash", bajarildi: false }];

const api = {                                      // keyin fetch bilan almashtiriladi
  olish: () => kut(baza),
  qoshish: (matn) => { const t = { id: Date.now(), matn, bajarildi: false }; baza.push(t); return kut(t); },
  ozgartir: (id, q) => { baza = baza.map((t) => (t.id === id ? { ...t, ...q } : t)); return kut(null); },
  ochirish: (id) => { baza = baza.filter((t) => t.id !== id); return kut(null); },
};

const ul = document.querySelector("ul");
function chiz(todolar) {
  ul.replaceChildren(...todolar.map((t) => {
    const li = document.createElement("li");
    li.dataset.id = t.id;
    const s = document.createElement(t.bajarildi ? "s" : "span");
    s.textContent = t.matn;
    li.innerHTML = '<button type="button" data-a="belgi">✓</button> <button type="button" data-a="ochir">✕</button> ';
    li.append(s);
    return li;
  }));
}
const yangila = () => api.olish().then(chiz);

document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const matn = e.target.matn.value.trim();
  if (!matn) return;
  e.target.reset();
  api.qoshish(matn).then(yangila);
});
ul.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const id = Number(b.closest("li").dataset.id);
  const bor = baza.find((t) => t.id === id);
  if (!bor) return;                               // ikki marta tez bosilsa
  const ish = b.dataset.a === "ochir" ? api.ochirish(id) : api.ozgartir(id, { bajarildi: !bor.bajarildi });
  ish.then(yangila);
});
yangila();`,
      lang: "js",
      demoH: 160,
      demo: `<form><input name="matn" aria-label="Yangi ish" placeholder="Yangi ish"> <button type="submit">Qo'shish</button></form><ul></ul>`,
      mistake: {
        lang: "js",
        bad: `const id = li.dataset.id;
baza.find((t) => t.id === id);   // undefined`,
        good: `const id = Number(li.dataset.id);
baza.find((t) => t.id === id);`,
        why: "dataset doim matn beradi, bazadagi id esa son. === ularni teng demaydi.",
        part: true
      }
    },
    {
      title: "Masala: ikki so'rovni birlashtirish",
      body: "Ko'p API da ma'lumot bo'lingan: postlar bir manzilda, mualliflar boshqasida. Vazifa: har postga muallif ismini qo'shish. Yechim: ikkalasini [[Promise.all]] bilan ol, keyin mualliflarni id bo'yicha lug'atga aylantir.",
      analogy: "Sinf jurnalida faqat raqam yozilgan, ismlar boshqa daftarda. Ikki daftarni yonma-yon ochib, solishtirasan.",
      why: `Har post uchun alohida so'rov yuborsang, 100 ta so'rov ketadi. Bu mashhur xato "N+1 muammosi" deyiladi.`,
      code: `const olish = (q) => new Promise((ha) => setTimeout(() => ha(q), 20));
const postlar = () => olish([{ id: 1, muallifId: 7, nomi: "Flex" }, { id: 2, muallifId: 9, nomi: "Grid" }]);
const mualliflar = () => olish([{ id: 7, ism: "Ali" }, { id: 9, ism: "Lola" }]);

Promise.all([postlar(), mualliflar()]).then(([p, m]) => {
  const lugat = Object.fromEntries(m.map((x) => [x.id, x.ism]));
  console.log(lugat);
  console.log(p.map((x) => ({ nomi: x.nomi, muallif: lugat[x.muallifId] ?? "noma'lum" })));
});`,
      lang: "js",
      result: `{ '7': 'Ali', '9': 'Lola' }
[ { nomi: 'Flex', muallif: 'Ali' }, { nomi: 'Grid', muallif: 'Lola' } ]`,
      mistake: {
        lang: "js",
        bad: "postlar.forEach((p) => fetch(`/users/${p.muallifId}`));   // 100 ta so'rov",
        good: `Promise.all([fetch("/posts"), fetch("/users")]);          // 2 ta so'rov`,
        why: "Ko'p mayda so'rov sahifani sekinlashtiradi va server cheklovga ham tushirishi mumkin."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "[[jsonOl(url)]] yordamchisini yoz: ok ni tekshirsin, JSON qaytarsin, xato bo'lsa status bilan xabar bersin.",
      solution: `function jsonOl(url, sozlama) {
  return fetch(url, sozlama).then((r) => {
    if (!r.ok) throw new Error(\`So'rov bajarilmadi: \${r.status}\`);
    return r.json();
  });
}
// jsonOl("/api/kitoblar").then(chiz).catch(xatoniKorsat);`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "PATCH bilan faqat bajarildi holatini, DELETE bilan yozuvni o'chiradigan ikki funksiya yoz.",
      solution: `const MANZIL = "https://jsonplaceholder.typicode.com/todos";

const belgila = (id, completed) =>
  fetch(\`\${MANZIL}/\${id}\`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  }).then((r) => r.json());

const ochir = (id) =>
  fetch(\`\${MANZIL}/\${id}\`, { method: "DELETE" }).then((r) => r.ok);`,
      note: "DELETE javobida ko'pincha tana bo'lmaydi (204 status), shuning uchun faqat [[r.ok]] tekshiriladi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "So'rov 5 soniyadan oshsa, bekor bo'ladigan fetch yoz.",
      solution: `function vaqtliFetch(url, ms = 5000) {
  return fetch(url, { signal: AbortSignal.timeout(ms) })
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .catch((x) => {
      if (x.name === "TimeoutError") throw new Error("Server juda sekin javob berdi");
      throw x;
    });
}`,
      note: "**AbortSignal** — so'rovni bekor qilish belgisi. Xatoni qayta tashlaymiz, uni chaqirgan joy hal qiladi."
    }
  ],
  homework: {
    task: "JSONPlaceholder dagi [[/users]] va [[/posts]] dan foydalanib blog yasa: postlar muallif ismi bilan, bosilganda izohlari ([[/comments?postId=1]]) ochilsin.",
    checklist: [
      "Hamma so'rov bitta api.js faylda",
      "Uch holat (yuklanmoqda, xato, bo'sh) chizilgan",
      "response.ok tekshirilgan",
      "Mualliflar bitta so'rovda olingan",
      "Postman da kamida 4 xil metodni sinab ko'rding"
    ]
  },
  quiz: [
    {
      q: "404 kelganda fetch nima qiladi?",
      options: [
        ["Promise bajarildi hisoblanadi, ok esa false", "O'zing tekshirishing kerak."],
        ["catch ga tushadi", "Faqat tarmoq xatosida tushadi."],
        ["Qayta so'raydi", "O'zi qayta urinmaydi."]
      ],
      answer: 0
    },
    {
      q: "Yangi yozuv yaratish uchun metod?",
      options: [
        ["POST", "Odatda 201 qaytadi."],
        ["GET", "Faqat o'qiydi."],
        ["PATCH", "Mavjudini qisman o'zgartiradi."]
      ],
      answer: 0
    },
    {
      q: "401 nimani bildiradi?",
      options: [
        ["Foydalanuvchi kirmagan", "Avval autentifikatsiya kerak."],
        ["Sahifa yo'q", "Bu 404."],
        ["Server buzilgan", "Bu 500."]
      ],
      answer: 0
    },
    {
      q: "body ga obyekt berish uchun?",
      options: [
        ["[[JSON.stringify(obj)]] va Content-Type sarlavhasi", "Server matn oladi."],
        ["Obyektning o'zi", `"[object Object]" ketadi.`],
        ["[[obj.toString()]]", "Mazmun yo'qoladi."]
      ],
      answer: 0
    },
    {
      q: "Postman nima uchun kerak?",
      options: [
        ["API ni kod yozmasdan sinash uchun", "Xato qayerda ekanini ajratadi."],
        ["Sayt dizayni uchun", "Buning uchun Figma."],
        ["Kod saqlash uchun", "Buning uchun Git."]
      ],
      answer: 0
    }
  ],
  recap: "fetch ikki qadam: response, keyin json. ok ni tekshir, uch holatni chiz. GET o'qiydi, POST yaratadi, PATCH o'zgartiradi, DELETE o'chiradi.",
  links: [
    ["MDN: Fetch API", "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"],
    ["MDN: HTTP statuslar", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"],
    ["JSONPlaceholder", "https://jsonplaceholder.typicode.com/"],
    ["Postman Learning Center", "https://learning.postman.com/"]
  ],
  terms: [
    ["API", "Dasturlar bir-biri bilan gaplashadigan kelishuv."],
    ["endpoint", "API dagi bitta manzil."],
    ["fetch", "Brauzerda so'rov yuboradigan funksiya."],
    ["status kod", "Javob natijasini bildiradigan raqam."],
    ["Postman", "API ni sinash dasturi."],
    ["header (sarlavha)", "So'rov yoki javobga qo'shiladigan xizmat ma'lumoti."],
    ["body (tana)", "So'rov yoki javobning asosiy ma'lumoti."],
    ["AbortSignal", "So'rovni bekor qilish belgisi."]
  ],
  playground: {
    task: `Bu yerda taqlid server ishlaydi. [[xatoBolsin]] ni true qilib, xato holatini tekshir. Internet bo'lsa, haqiqiy [[fetch("https://jsonplaceholder.typicode.com/users")]] ni ham sinab ko'r.`,
    html: `<button type="button">Yuklash</button>
<p></p>
<ul></ul>`,
    h: 210,
    js: `const xatoBolsin = false;
const server = () => new Promise((ha, yoq) => setTimeout(() => {
  if (xatoBolsin) yoq(new Error("500: serverda xato"));
  else ha([{ ism: "Ali", shahar: "Toshkent" }, { ism: "Lola", shahar: "Buxoro" }]);
}, 600));

const p = document.querySelector("p");
document.querySelector("button").addEventListener("click", () => {
  p.textContent = "Yuklanmoqda...";
  server()
    .then((users) => {
      p.textContent = \`\${users.length} ta foydalanuvchi\`;
      document.querySelector("ul").innerHTML = users.map((u) => \`<li>\${u.ism}, \${u.shahar}</li>\`).join("");
    })
    .catch((x) => { p.textContent = x.message; });
});`
  }
},

{
  id: "4-5",
  month: 4,
  day: 5,
  duration: "110 daqiqa",
  title: "Asinxronlik",
  summary: "JavaScript bir vaqtda bitta ish qilib, qanday qilib kutib qolmasligini tushunasan.",
  goals: [
    "Event loop ni chizib berasan",
    "Kod chiqish tartibini oldindan aytasan",
    "async/await yozasan",
    "Xatoni try/catch bilan ushlaysan",
    "Ob-havo ilovasini yozasan"
  ],
  sections: [
    {
      title: "Single-threaded va multi-threaded",
      body: `**Thread** (oqim) — buyruqlarni ketma-ket bajaruvchi. JavaScript **single-threaded**: bitta oqim, bir vaqtda bitta ish. Java yoki C++ kabi tillar **multi-threaded**: bir nechta oqim parallel ishlaydi.

Og'ir hisob oqimni band qilsa, sahifa qotadi: tugma bosilmaydi, animatsiya to'xtaydi. Uni **Web Worker** (alohida oqim) ga berish mumkin.`,
      analogy: "Single — bitta oshpazli oshxona. Lekin u aqlli: suv qaynaguncha kutib turmaydi, sabzi to'g'raydi. Multi — bir nechta oshpaz.",
      why: "Kutish (server, taymer) JavaScript ni band qilmaydi, uni brauzer bajaradi. Hisoblash esa band qiladi. Shu farqni bilsang, sahifa nega qotganini topasan.",
      code: `console.log("boshlandi");
const boshi = performance.now();
while (performance.now() - boshi < 200) { }   // 200 ms oqimni band qildik
console.log("tugadi, bu vaqtda hech narsa bosilmasdi");

setTimeout(() => console.log("taymer: band qilmaydi"), 100);
console.log("kutmasdan davom etdi");`,
      lang: "js",
      result: `boshlandi
tugadi, bu vaqtda hech narsa bosilmasdi
kutmasdan davom etdi
taymer: band qilmaydi`,
      mistake: {
        lang: "js",
        bad: `const oxir = Date.now() + 3000;
while (Date.now() < oxir) {}   // sahifa 3 soniya qotadi
yashir();`,
        good: "setTimeout(yashir, 3000);",
        why: "Kutish uchun hech qachon bo'sh sikl yozma. Taymer oqimni bo'sh qoldiradi.",
        part: true
      }
    },
    {
      title: "JS qanday ishlaydi va execution context",
      body: `Brauzer ichida **dvigatel** bor (Chrome da V8): u kodni o'qiydi, tez bajariladigan ko'rinishga o'tkazadi va ishga tushiradi.

Har funksiya chaqirilganda **execution context** (bajarilish muhiti) yaratiladi: uning o'zgaruvchilari, scope va [[this]]. Muhitlar **call stack** (chaqiruvlar uyumi) ga ustma-ust qo'yiladi, tugagani olib tashlanadi.`,
      analogy: "Stoldagi qog'ozlar uyumi: yangi topshiriqni ustiga qo'yasan, bajarib bo'lib olasan, ostidagisini davom ettirasan.",
      why: `Xato xabaridagi "at kvadrat ... at hisob ..." ro'yxati aynan stekning rasmi: pastdan tepaga o'qisang, kod qanday yetib kelganini ko'rasan.`,
      code: `function kvadrat(n) { return n * n; }
function hisob(n) {
  const k = kvadrat(n);        // stek: global → hisob → kvadrat
  return k + 1;                // kvadrat chiqib ketdi
}
console.log(hisob(4));

function cheksiz() { return cheksiz(); }
try { cheksiz(); } catch (x) { console.log(x.name + ":", x.message); }`,
      lang: "js",
      result: `17
RangeError: Maximum call stack size exceeded`,
      illustration: "call-stack",
      mistake: {
        lang: "js",
        bad: "const faktorial = (n) => n * faktorial(n - 1);",
        good: "const faktorial = (n) => (n <= 1 ? 1 : n * faktorial(n - 1));",
        why: `O'zini chaqiradigan funksiya **rekursiya** deyiladi. To'xtash sharti bo'lmasa, stek to'lib ketadi: "Maximum call stack size exceeded".`
      }
    },
    {
      title: "Event loop",
      body: `**Event loop** — navbatchi: call stack bo'shashini kutadi va navbatdagi ishni olib keladi. Navbat ikkita:

- **microtask** — Promise ning then lari, await dan keyingi kod. Hammasi bajariladi
- **task** (macrotask) — setTimeout, click. Har safar bittasi

Tartib: oddiy kod → hamma microtask → bitta task → yana microtask...`,
      analogy: "Shifokor qabuli: xonadagi bemor (stek) chiqmaguncha hech kim kirmaydi. Shoshilinchlar (microtask) navbatsiz kiradi, qolganlar (task) o'z navbatida.",
      why: `Intervyuda "nima tartibda chiqadi?" savoli deyarli doim beriladi. [[setTimeout(f, 0)]] ham "darhol" emas, "navbatga qo'y" degani.`,
      code: `console.log("1: oddiy kod");

setTimeout(() => console.log("5: taymer (task)"), 0);

Promise.resolve().then(() => console.log("3: then (microtask)"))
                 .then(() => console.log("4: ikkinchi then"));

console.log("2: oddiy kod oxiri");`,
      lang: "js",
      result: `1: oddiy kod
2: oddiy kod oxiri
3: then (microtask)
4: ikkinchi then
5: taymer (task)`,
      illustration: "event-loop",
      mistake: {
        lang: "js",
        bad: `let natija;
setTimeout(() => { natija = 5; }, 0);
console.log(natija);   // undefined`,
        good: `setTimeout(() => {
  const natija = 5;
  console.log(natija);
}, 0);`,
        why: "Kechiktirilgan natija keyingi qatorda hali yo'q. U bilan ishlaydigan kod ham o'sha callback ichida bo'lsin."
      }
    },
    {
      title: "async / await",
      body: `[[async]] funksiya doim Promise qaytaradi. Ichida [[await]] — "Promise tugaguncha shu funksiyani to'xtatib tur". Kod oddiy, tepadan pastga o'qiladi.

await butun dasturni emas, faqat shu funksiyani kutdiradi.`,
      analogy: `then — "kelganda qo'ng'iroq qil" deb raqam qoldirish. await — kutish zalida o'tirib, kitob o'qish: sen kutasan, shahar esa yashayveradi.`,
      why: "Zamonaviy kodning asosiy usuli. Bir-biriga bog'liq bo'lmagan so'rovlarni [[Promise.all]] bilan birga yubor, aks holda vaqt qo'shiladi.",
      code: `const olish = (nomi, ms) => new Promise((ha) => setTimeout(() => ha(nomi), ms));

async function ketmaKet() {
  const t = Date.now();
  const a = await olish("A", 100);
  const b = await olish("B", 200);
  return \`\${a}\${b}: \${Math.round((Date.now() - t) / 100) * 100} ms\`;
}
async function birga() {
  const t = Date.now();
  const [a, b] = await Promise.all([olish("A", 100), olish("B", 200)]);
  return \`\${a}\${b}: \${Math.round((Date.now() - t) / 100) * 100} ms\`;
}
(async () => {
  console.log("ketma-ket", await ketmaKet());
  console.log("birga", await birga());
})();
console.log("bu qator birinchi chiqadi");`,
      lang: "js",
      result: `bu qator birinchi chiqadi
ketma-ket AB: 300 ms
birga AB: 200 ms`,
      illustration: "async-timeline",
      mistake: {
        lang: "js",
        bad: `async function f() { return 5; }
console.log(f() + 1);   // "[object Promise]1"`,
        good: `async function f() { return 5; }
f().then((x) => console.log(x + 1));   // 6`,
        why: "async funksiya natijasi ham Promise. Uni await yoki then bilan ochish kerak."
      }
    },
    {
      title: "try / catch va throw",
      body: `[[try]] — xavfli kod, [[catch]] — xato bo'lsa, [[finally]] — har holda. [[throw new Error("matn")]] — xatoni o'zing tashlaysan.

async funksiyada rad etilgan Promise ham catch ga tushadi, faqat await yozilgan bo'lsa.`,
      analogy: `Trapetsiyachi va to'r: yiqilsa, to'r ushlaydi va tomosha davom etadi. throw — "bu yerda xavf bor!" deb baqirish.`,
      why: "Tarmoq, JSON.parse, localStorage uchun. Hamma kodni try ichiga solma: xatoni yashirib qo'yasan. Kutilmagan xatoni qayta tashla.",
      code: `async function yosh(qiymat) {
  const n = Number(qiymat);
  if (Number.isNaN(n)) throw new TypeError("Yosh son bo'lishi kerak");
  if (n < 0) throw new RangeError("Yosh manfiy bo'lmaydi");
  return n;
}
async function sina(q) {
  try {
    console.log("yosh:", await yosh(q));
  } catch (x) {
    console.log(x.name, "→", x.message);
  } finally {
    console.log("tekshirildi:", q);
  }
}
(async () => { await sina("20"); await sina("abc"); await sina(-5); })();`,
      lang: "js",
      result: `yosh: 20
tekshirildi: 20
TypeError → Yosh son bo'lishi kerak
tekshirildi: abc
RangeError → Yosh manfiy bo'lmaydi
tekshirildi: -5`,
      mistake: {
        lang: "js",
        bad: `try {
  fetch("/api").then((r) => r.json());   // xato ushlanmaydi
} catch (x) { }`,
        good: `async function yukla() {
  try {
    const r = await fetch("/api");
    return await r.json();
  } catch (x) {
    return null;
  }
}`,
        why: "await bo'lmasa, try bloki so'rov tugashini kutmaydi va xato undan keyin chiqadi."
      }
    },
    {
      title: "Ob-havo ilovasi",
      body: "Bepul va kalitsiz API — **Open-Meteo**. Ikki so'rov kerak: shahar nomidan koordinata (geocoding), koordinatadan ob-havo. Ikkinchisi birinchisiga bog'liq, shuning uchun ketma-ket await.",
      analogy: "Taksiga manzil aytasan: avval xaritadan nuqtani topadi, keyin o'sha yerga yo'l chizadi.",
      why: "Bu qolip hamma joyda: avval id top, keyin batafsilini ol. Foydalanuvchi shahar nomini xato yozishi mumkin, shu holatni ham o'yla.",
      code: `async function jsonOl(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(\`Status \${r.status}\`);
  return r.json();
}

async function obHavo(shahar) {
  const q = encodeURIComponent(shahar);
  const joy = await jsonOl(\`https://geocoding-api.open-meteo.com/v1/search?name=\${q}&count=1\`);
  if (!joy.results) throw new Error("Bunday shahar topilmadi");

  const { latitude, longitude, name } = joy.results[0];
  const data = await jsonOl(
    \`https://api.open-meteo.com/v1/forecast?latitude=\${latitude}&longitude=\${longitude}&current=temperature_2m,wind_speed_10m\`
  );
  return { nomi: name, harorat: data.current.temperature_2m, shamol: data.current.wind_speed_10m };
}

const forma = document.querySelector("form");
const natija = document.querySelector("p");
forma.addEventListener("submit", async (e) => {
  e.preventDefault();
  natija.textContent = "Yuklanmoqda...";
  try {
    const h = await obHavo(forma.shahar.value.trim());
    natija.textContent = \`\${h.nomi}: \${h.harorat}°C, shamol \${h.shamol} km/soat\`;
  } catch (x) {
    natija.textContent = \`\${x.message}. Internetni va nomni tekshir.\`;
  }
});`,
      lang: "js",
      demoH: 120,
      demo: `<form><label>Shahar <input name="shahar" value="Samarkand" required></label> <button type="submit">Ko'rish</button></form><p aria-live="polite">Internet bo'lsa, haqiqiy ob-havo chiqadi.</p>`,
      mistake: {
        lang: "js",
        bad: `const shahar = "Yangi yo'l & 2";

\`https://.../search?name=\${shahar}\`   // "Yangi yo'l & 2"`,
        good: `const shahar = "Yangi yo'l & 2";

\`https://.../search?name=\${encodeURIComponent(shahar)}\``,
        why: "Bo'sh joy va & belgisi manzilni buzadi. encodeURIComponent ularni xavfsiz ko'rinishga o'tkazadi."
      }
    },
    {
      title: "Foydali APIlar",
      body: `Mashq uchun bepul manbalar:

- **Open-Meteo** — ob-havo, kalitsiz
- **REST Countries** — davlatlar
- **PokeAPI** — pokemonlar, tuzilishi mashq uchun qulay
- **DummyJSON** — do'kon, foydalanuvchilar, login
- **cbu.uz** — O'zbekiston Markaziy banki valyuta kurslari

Tanlashdan oldin uch narsani tekshir: kalit kerakmi, so'rovlar cheklovi, **CORS** ruxsati.`,
      analogy: "Bozorga kirishdan oldin: kirish bepulmi, qancha olsa bo'ladi, seni kiritishadimi?",
      why: `CORS (cross-origin resource sharing) — server boshqa saytlardan kelgan brauzer so'roviga ruxsat berish qoidasi. Ruxsat bo'lmasa, konsolda "blocked by CORS policy" chiqadi va buni front-end tomondan tuzatib bo'lmaydi.`,
      code: `async function davlat(nomi) {
  const r = await fetch(\`https://restcountries.com/v3.1/name/\${encodeURIComponent(nomi)}?fields=name,capital,population\`);
  if (!r.ok) return null;
  const [d] = await r.json();
  return { nomi: d.name.common, poytaxt: d.capital[0], aholi: d.population };
}
davlat("uzbekistan").then(console.log);`,
      lang: "js",
      result: `Javob tuzilishi:
{ nomi: 'Uzbekistan', poytaxt: 'Tashkent', aholi: <son> }

API lar vaqt o'tishi bilan o'zgaradi yoki yopiladi.
Ishlatishdan oldin rasmiy hujjatini ko'r.`,
      mistake: {
        lang: "js",
        bad: `const KALIT = "abc123maxfiy";   // GitHubga push qilindi`,
        good: `// Kalit serverda yoki .env da saqlanadi, repoga tushmaydi.
// Brauzerga yuborilgan har qanday kalitni foydalanuvchi ko'ra oladi.`,
        why: "Front-enddagi kalit maxfiy emas: DevTools dagi Network da ochiq turadi. Pullik kalitni faqat o'z serveringda ishlat."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Uch marta 300 ms dan kutib, "1", "2", "3" chiqaradigan async funksiya yoz.`,
      solution: `const kut = (ms) => new Promise((ha) => setTimeout(ha, ms));

async function sana() {
  for (let i = 1; i <= 3; i++) {
    await kut(300);
    console.log(i);
  }
}
sana();`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "[[qaytaUrin(f, marta)]]: async f xato bersa, berilgan martagacha qayta chaqirsin, oxirida ham bo'lmasa, xatoni tashlasin.",
      solution: `async function qaytaUrin(f, marta = 3) {
  for (let i = 1; i <= marta; i++) {
    try {
      return await f();
    } catch (x) {
      console.log(\`\${i}-urinish: \${x.message}\`);
      if (i === marta) throw x;
    }
  }
}
let n = 0;
const beqaror = async () => {
  if (++n < 3) throw new Error("uzildi");
  return "tayyor";
};
qaytaUrin(beqaror).then(console.log);`,
      note: "[[return await]] muhim: await bo'lmasa, xato try ichida ushlanmaydi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "10 ta vazifani bir vaqtda ko'pi bilan 3 tadan bajaradigan [[navbat(vazifalar, chegara)]] yoz.",
      solution: `async function navbat(vazifalar, chegara) {
  const natijalar = [];
  let keyingi = 0;

  async function ishchi() {
    while (keyingi < vazifalar.length) {
      const i = keyingi++;
      natijalar[i] = await vazifalar[i]();
    }
  }
  await Promise.all(Array.from({ length: chegara }, ishchi));
  return natijalar;
}
const kut = (ms, q) => new Promise((ha) => setTimeout(() => ha(q), ms));
const vazifalar = Array.from({ length: 10 }, (_, i) => () => kut(20, i));
navbat(vazifalar, 3).then((r) => console.log(r.join(" ")));   // 0 1 2 ... 9`,
      note: `Uchta "ishchi" umumiy navbatdan vazifa oladi. Serverni bir vaqtda 100 so'rov bilan ko'mib tashlamaslik uchun kerak.`
    }
  ],
  homework: {
    task: "Ob-havo ilovasini to'liq yoz: shahar qidiruvi, hozirgi harorat, 5 kunlik prognoz, oxirgi qidirilgan shaharlar (localStorage).",
    checklist: [
      "async/await va try/catch ishlatilgan",
      `Yuklanmoqda, xato va "topilmadi" holatlari bor`,
      "Oxirgi shaharlar bosilganda qayta yuklanadi",
      "Harorat belgisi va sana to'g'ri formatlangan",
      "API kaliti kodga yozilmagan (Open-Meteo ga kerak emas)"
    ]
  },
  quiz: [
    {
      q: "Qaysi tartibda: oddiy kod, setTimeout 0, then?",
      options: [
        ["Oddiy kod, then, setTimeout", "Microtask taskdan oldin."],
        ["setTimeout, then, oddiy kod", "Oddiy kod doim birinchi."],
        ["Oddiy kod, setTimeout, then", "then navbatda oldinda turadi."]
      ],
      answer: 0
    },
    {
      q: "async funksiya nima qaytaradi?",
      options: [
        ["Promise", "return 5 yozsang ham."],
        ["Qiymatning o'zini", "await bilan olasan."],
        ["undefined", "Faqat return bo'lmasa, ichida undefined bo'ladi."]
      ],
      answer: 0
    },
    {
      q: "Ikki mustaqil so'rovni qanday tezlashtirasan?",
      options: [
        ["[[Promise.all]]", "Vaqt qo'shilmaydi."],
        ["Ikki await ketma-ket", "Vaqtlar qo'shiladi."],
        ["setTimeout bilan", "Faqat kechiktiradi."]
      ],
      answer: 0
    },
    {
      q: "await butun sahifani to'xtatadimi?",
      options: [
        ["Yo'q, faqat o'z funksiyasini", "Oqim bo'sh, tugmalar ishlaydi."],
        ["Ha", "Sahifa javob berishda davom etadi."],
        ["Faqat Chrome da", "Hamma joyda bir xil."]
      ],
      answer: 0
    },
    {
      q: `"Maximum call stack size exceeded" sababi?`,
      options: [
        ["To'xtash sharti yo'q rekursiya", "Stek to'lib ketdi."],
        ["Internet uzilgan", "Bu tarmoq xatosi bo'lardi."],
        ["Massiv bo'sh", "Bo'sh massiv xato bermaydi."]
      ],
      answer: 0
    }
  ],
  recap: "Bitta oqim, lekin kutish uni band qilmaydi. Tartib: kod, microtask, task. await — toza kod, Promise.all — tezlik, try/catch — xavfsizlik.",
  links: [
    ["MDN: async function", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function"],
    ["javascript.info: Event loop", "https://javascript.info/event-loop"],
    ["Open-Meteo", "https://open-meteo.com/"]
  ],
  terms: [
    ["thread (oqim)", "Buyruqlarni ketma-ket bajaruvchi."],
    ["single-threaded", "Bir vaqtda bitta ish bajaradigan."],
    ["asinxron", "Natijasi keyinroq keladigan, kutdirmaydigan ish."],
    ["execution context", "Funksiya bajariladigan muhit."],
    ["call stack", "Chaqirilgan funksiyalar uyumi."],
    ["event loop", "Navbatdagi ishni stekka olib keladigan mexanizm."],
    ["microtask", "Promise lar navbati, birinchi bajariladi."],
    ["async / await", "Promise bilan oddiy kodga o'xshatib ishlash."],
    ["throw", "Xatoni o'zing tashlash."],
    ["rekursiya", "Funksiyaning o'zini chaqirishi."],
    ["CORS", "Boshqa saytdan so'rovga ruxsat qoidasi."]
  ],
  playground: {
    task: "Avval chiqish tartibini qog'ozga yoz, keyin konsol bilan solishtir. [[await]] ni olib tashlasang, tartib qanday o'zgaradi?",
    html: "<h3>Tartibni top</h3>",
    h: 160,
    js: `console.log("A");

setTimeout(() => console.log("B"), 0);

async function f() {
  console.log("C");
  await null;
  console.log("D");
}
f();

Promise.resolve().then(() => console.log("E"));
console.log("F");`
  }
},

{
  id: "4-6",
  month: 4,
  day: 6,
  duration: "110 daqiqa",
  title: "Taymer va CRUD",
  summary: `Vaqtni boshqarasan, "murakkab" funksiyalarni tushunasan va kino qidiruv ilovasini yozasan.`,
  goals: [
    "Taymerni ishga tushirib, to'xtatasan",
    "Closure ni misol bilan tushuntirasan",
    "IIFE va currying ni taniysan",
    "Debounce yozasan",
    "CRUD ilovani massivdan boshqarasan"
  ],
  sections: [
    {
      title: "setTimeout, setInterval va ularni to'xtatish",
      body: "[[setTimeout(f, ms)]] — bir marta kechiktirib, [[setInterval(f, ms)]] — takror-takror. Ikkalasi ham **id** qaytaradi, uni [[clearTimeout(id)]] va [[clearInterval(id)]] ga berib to'xtatasan.",
      analogy: "setTimeout — tuxum qaynatish taymeri: bir marta jiringlaydi. setInterval — har soatda uradigan devor soati. id — uni o'chirish tugmasi.",
      why: `Xabarni 3 soniyadan keyin yashirish, soat, slayder uchun. Vaqt aniq kafolatlanmaydi: "kamida shuncha" degani.`,
      code: `let soniya = 3;
const id = setInterval(() => {
  console.log(soniya);
  soniya--;
  if (soniya === 0) {
    clearInterval(id);
    console.log("Start!");
  }
}, 50);

const bekor = setTimeout(() => console.log("bu chiqmaydi"), 100);
clearTimeout(bekor);`,
      lang: "js",
      result: `3
2
1
Start!`,
      mistake: {
        lang: "js",
        bad: `boshla.addEventListener("click", () => {
  setInterval(yangila, 1000);   // har bosishda yana bitta!
});`,
        good: `let id = null;
boshla.addEventListener("click", () => {
  clearInterval(id);
  id = setInterval(yangila, 1000);
});`,
        why: "Eski interval to'xtatilmasa, ular ko'payib, soat ikki-uch baravar tez yuradi.",
        part: true
      }
    },
    {
      title: "Closure",
      body: "**Closure** (yopilish) — funksiyaning o'zi yaratilgan joydagi o'zgaruvchilarni eslab qolishi. Tashqi funksiya tugagan bo'lsa ham, ichkisi ularni ishlataveradi.",
      analogy: "Yelkaxalta: funksiya uydan chiqayotganda kerakli narsalarni solib oladi va qayerga borsa, olib yuradi.",
      why: "Yashirin holat yaratish uchun: hisoblagich ichidagi sonni tashqaridan buzib bo'lmaydi. Har chaqiruv alohida yelkaxalta beradi. React hooklari ham shunga tayanadi.",
      code: `function hisoblagich(boshi = 0) {
  let soni = boshi;                    // tashqaridan ko'rinmaydi
  return {
    oshir: () => ++soni,
    kamaytir: () => --soni,
    qiymat: () => soni,
  };
}
const a = hisoblagich();
const b = hisoblagich(100);
a.oshir(); a.oshir(); b.kamaytir();
console.log(a.qiymat(), b.qiymat());   // har birining o'z soni bor
console.log(a.soni);`,
      lang: "js",
      result: `2 99
undefined`,
      illustration: "closure",
      mistake: {
        lang: "js",
        bad: `function hisoblagich() {
  return () => {
    let soni = 0;      // har safar 0 dan
    return ++soni;
  };
}`,
        good: `function hisoblagich() {
  let soni = 0;
  return () => ++soni;
}`,
        why: "Eslab qolinadigan o'zgaruvchi qaytariladigan funksiyadan **tashqarida**, lekin tashqi funksiya ichida bo'lsin."
      }
    },
    {
      title: "IIFE va currying",
      body: `**IIFE** (immediately invoked function expression) — yaratilishi bilan darhol chaqiriladigan funksiya: [[(() => { ... })()]]. Modullar bo'lmagan davrda o'zgaruvchilarni yashirish uchun ishlatilgan.

**Currying** — ko'p argumentli funksiyani bittadan argument oladigan zanjirga aylantirish: [[f(a)(b)]].`,
      analogy: "IIFE — bir martalik gugurt: yondi va tugadi. Currying — sendvich: avval nonni tanlaysan, keyin ichini, har qadamda tayyor yarim mahsulot bor.",
      why: `IIFE ni hozir asosan eski kodda va await ni tashqarida ishlatish uchun ko'rasan. Currying sozlangan funksiya yasashga qulay: [[const uzs = formatla("so'm")]].`,
      code: `const sozlama = (() => {
  const maxfiy = "kalit";
  return { uzunlik: maxfiy.length };
})();
console.log(sozlama, typeof maxfiy);

const formatla = (birlik) => (son) => \`\${son.toLocaleString("ru-RU")} \${birlik}\`;
const som = formatla("so'm");
const kg = formatla("kg");
console.log(kg(12), "|", [5, 7].map(som));

const katta = (chegara) => (n) => n > chegara;
console.log([3, 12, 40].filter(katta(10)));`,
      lang: "js",
      result: `{ uzunlik: 5 } undefined
12 kg | [ "5 so'm", "7 so'm" ]
[ 12, 40 ]`,
      mistake: {
        lang: "js",
        bad: `const x = 5
(() => { console.log("IIFE"); })();`,
        good: `const x = 5;
(() => { console.log("IIFE"); })();`,
        why: `Nuqta-vergul bo'lmasa, [[5(...)]] deb o'qiladi: "5 is not a function".`
      }
    },
    {
      title: "Debounce",
      body: `**Debounce** — ketma-ket chaqiruvlardan faqat oxirgisini, tinchlik bo'lgach bajarish. Har yangi chaqiruv taymerni qaytadan boshlaydi.

O'xshash g'oya — **throttle**: ko'pi bilan har N millisekundda bir marta bajarish (scroll uchun).`,
      analogy: "Lift eshigi: har yangi odam kirganda yopilish vaqti qaytadan boshlanadi. Hech kim kirmay qolsa, yopiladi.",
      why: `Jonli qidiruvda: "kitob" deb yozilganda 5 ta emas, 1 ta so'rov ketadi. Server ham, foydalanuvchi trafigi ham tejaladi.`,
      code: `function debounce(f, ms) {
  let id;                                    // closure da saqlanadi
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => f(...args), ms);
  };
}

const maydon = document.querySelector("input");
const oddiy = document.querySelector("#oddiy");
const kechik = document.querySelector("#kechik");
let n1 = 0, n2 = 0;

maydon.addEventListener("input", () => { oddiy.textContent = ++n1; });
maydon.addEventListener("input", debounce(() => {
  kechik.textContent = \`\${++n2} ("\${maydon.value}")\`;
}, 400));`,
      lang: "js",
      demoH: 130,
      demo: `<input aria-label="Qidirish" placeholder="Tez yozib ko'r"><p>Oddiy: <b id="oddiy">0</b> ta so'rov</p><p>Debounce: <b id="kechik">0</b> ta so'rov</p>`,
      illustration: "debounce",
      mistake: {
        lang: "js",
        bad: `maydon.addEventListener("input", () => debounce(qidir, 400)());`,
        good: `const sekinQidir = debounce(qidir, 400);
maydon.addEventListener("input", sekinQidir);`,
        why: "Birinchisida har harfda **yangi** debounce yaratiladi va har birining o'z taymeri bo'ladi. Bir marta yaratib, o'shani ishlat.",
        part: true
      }
    },
    {
      title: "CRUD",
      body: `**CRUD** — Create, Read, Update, Delete: yaratish, o'qish, o'zgartirish, o'chirish. Deyarli har ilova shundan iborat.

Toza qolip: ma'lumot massivda, amal massivni o'zgartiradi, keyin bitta [[chiz()]] butun ro'yxatni qayta chizadi.`,
      analogy: "Telefon kitobi: yangi raqam qo'shish, qarash, tuzatish, o'chirish.",
      why: "Tahrirlashda qaysi yozuv ochiq ekanini holatda saqla ([[tahrirId]]). Shunda bitta forma ham qo'shish, ham tahrirlash uchun ishlaydi. React ham aynan shu g'oyada ishlaydi.",
      code: `let kontaktlar = [{ id: 1, ism: "Ali" }, { id: 2, ism: "Lola" }];
let tahrirId = null;
const forma = document.querySelector("form");
const ul = document.querySelector("ul");

function chiz() {                                         // Read
  ul.replaceChildren(...kontaktlar.map((k) => {
    const li = document.createElement("li");
    li.append(k.ism, " ");
    for (const [amal, matn] of [["tahrir", "Tahrirlash"], ["ochir", "O'chirish"]]) {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = matn;
      b.dataset.amal = amal; b.dataset.id = k.id;
      li.append(b, " ");
    }
    return li;
  }));
  forma.querySelector("button").textContent = tahrirId ? "Saqlash" : "Qo'shish";
}
forma.addEventListener("submit", (e) => {
  e.preventDefault();
  const ism = forma.ism.value.trim();
  if (!ism) return;
  if (tahrirId) kontaktlar = kontaktlar.map((k) => (k.id === tahrirId ? { ...k, ism } : k));  // Update
  else kontaktlar = [...kontaktlar, { id: Date.now(), ism }];                                 // Create
  tahrirId = null;
  forma.reset();
  chiz();
});
ul.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);
  if (e.target.dataset.amal === "ochir") kontaktlar = kontaktlar.filter((k) => k.id !== id);  // Delete
  if (e.target.dataset.amal === "tahrir") {
    tahrirId = id;
    forma.ism.value = kontaktlar.find((k) => k.id === id).ism;
    forma.ism.focus();
  }
  chiz();
});
chiz();`,
      lang: "js",
      demoH: 160,
      demo: `<form><input name="ism" aria-label="Ism" placeholder="Ism"> <button type="submit">Qo'shish</button></form><ul></ul>`,
      illustration: "crud-cycle",
      mistake: {
        lang: "js",
        bad: "li.remove();   // massivda qolib ketdi",
        good: `kontaktlar = kontaktlar.filter((k) => k.id !== id);
chiz();`,
        why: "DOM dan o'chirib, massivni unutsang, keyingi chizishda o'chirilgan yozuv qaytib keladi.",
        part: true
      }
    },
    {
      title: "Kino qidiruv ilovasi (OMDb API)",
      body: `**OMDb** — filmlar haqidagi API. Bepul kalitni saytidan email orqali olasan. Qidiruv: [[?apikey=KALIT&s=nom]], bittasi: [[?i=ID]].

Ilova shu darsdagi hamma narsani birlashtiradi: debounce, fetch, uch holat, ro'yxat chizish.`,
      analogy: "Kutubxona katalogi: nomini aytasan, ro'yxat chiqadi, bittasini tanlasang, batafsil kartochkasini berishadi.",
      why: `OMDb topilmaganda ham 200 status qaytaradi, faqat ichida [[Response: "False"]]. Har API ning shunday odatlari bor: hujjatini o'qib, Postman da sinab ko'r.`,
      code: `const KALIT = "SENING_KALITING";          // omdbapi.com dan olinadi
const maydon = document.querySelector("input");
const holat = document.querySelector("p");
const royxat = document.querySelector("ul");
let oxirgi = 0;                            // eskirgan javobni tashlash uchun

// Kalit yozilmaguncha shu namuna ishlaydi, internet kerak emas
const NAMUNA = [
  { Title: "The Matrix", Year: "1999", imdbID: "tt0133093" },
  { Title: "The Matrix Reloaded", Year: "2003", imdbID: "tt0234215" },
  { Title: "Interstellar", Year: "2014", imdbID: "tt0816692" },
];

function debounce(f, ms) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => f(...args), ms);
  };
}

async function kinoQidir(nom) {
  if (KALIT === "SENING_KALITING") {
    return NAMUNA.filter((k) => k.Title.toLowerCase().includes(nom.toLowerCase()));
  }
  const url = \`https://www.omdbapi.com/?apikey=\${KALIT}&s=\${encodeURIComponent(nom)}\`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(\`Status \${r.status}\`);
  const data = await r.json();
  if (data.Response === "False") return [];     // topilmadi
  return data.Search;
}

function chiz(kinolar) {
  royxat.replaceChildren(...kinolar.map((k) => {
    const li = document.createElement("li");
    li.textContent = \`\${k.Title} (\${k.Year})\`;
    return li;
  }));
}

async function yangila(nom) {
  const raqam = ++oxirgi;
  if (!nom) { holat.textContent = "Film nomini yoz"; chiz([]); return; }
  holat.textContent = "Qidirilmoqda...";
  try {
    const kinolar = await kinoQidir(nom);
    if (raqam !== oxirgi) return;               // keyinroq yangi so'rov ketgan
    holat.textContent = kinolar.length ? \`\${kinolar.length} ta film\` : "Topilmadi";
    chiz(kinolar);
  } catch {
    holat.textContent = "Yuklanmadi. Internet va kalitni tekshir.";
  }
}
maydon.addEventListener("input", debounce((e) => yangila(e.target.value.trim()), 400));`,
      lang: "js",
      demoH: 190,
      demo: `<label>Film nomi <input type="search" placeholder="matrix"></label><p role="status">Film nomini yoz</p><ul></ul>`,
      mistake: {
        lang: "js",
        bad: `// "mat" javobi "matrix" javobidan kech keldi
// va yangi natijaning ustiga eskisi yozildi
chiz(await kinoQidir(nom));`,
        good: `const raqam = ++oxirgi;
const kinolar = await kinoQidir(nom);
if (raqam === oxirgi) chiz(kinolar);`,
        why: "Bu **race condition** (poyga holati): javoblar yuborilgan tartibda kelishi kafolatlanmagan. Faqat oxirgi so'rov javobini qabul qil.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Matnni harfma-harf chiqaradigan funksiya yoz: [[yozuv("Salom", (qism) => ...)]] har 100 ms da callback ga o'sib boruvchi matn bersin.`,
      solution: `function yozuv(matn, callback, ms = 100) {
  let i = 0;
  const id = setInterval(() => {
    i++;
    callback(matn.slice(0, i));
    if (i >= matn.length) clearInterval(id);
  }, ms);
}
yozuv("Salom", (qism) => console.log(qism));`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "[[memo(f)]] yoz: bir xil argument bilan qayta chaqirilsa, hisoblamasdan saqlangan javobni bersin.",
      solution: `function memo(f) {
  const kesh = {};
  return (x) => {
    if (x in kesh) return kesh[x];
    console.log("hisoblandi:", x);
    return (kesh[x] = f(x));
  };
}
const kvadrat = memo((n) => n * n);
console.log(kvadrat(9), kvadrat(9));   // "hisoblandi" faqat bir marta`,
      note: "kesh closure ichida yashaydi. Bu usul **memoizatsiya** deyiladi, React da [[useMemo]] shuni qiladi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Throttle yoz: funksiya ko'pi bilan har ms millisekundda bir marta ishlasin, birinchi chaqiruv darhol o'tsin.",
      solution: `function throttle(f, ms) {
  let oxirgi = -Infinity;
  return (...args) => {
    const hozir = Date.now();
    if (hozir - oxirgi < ms) return;
    oxirgi = hozir;
    f(...args);
  };
}
const t = throttle((x) => console.log("o'tdi", x), 100);
t(1); t(2); t(3);                 // faqat 1
setTimeout(() => t(4), 150);      // vaqt o'tdi, 4 ham`
    }
  ],
  homework: {
    task: `Kino qidiruv ilovasini to'liq yoz: qidiruv, film sahifasi (modal), "sevimlilar" uchun to'liq CRUD (izoh qo'shish, tahrirlash, o'chirish) localStorage bilan.`,
    checklist: [
      "Qidiruv debounce bilan",
      "Eskirgan javob natijani buzmaydi",
      "Sevimlilar massiv va chiz() orqali boshqariladi",
      "Rasm bo'lmasa, o'rniga yozuv chiqadi",
      "API kaliti README da ochiq yozilmagan"
    ]
  },
  quiz: [
    {
      q: "setInterval ni qanday to'xtatasan?",
      options: [
        ["Qaytargan id sini clearInterval ga berib", "id ni o'zgaruvchida saqla."],
        ["O'zi to'xtaydi", "Sahifa yopilguncha ishlaydi."],
        ["break bilan", "Bu sikl emas."]
      ],
      answer: 0
    },
    {
      q: "Closure nima?",
      options: [
        ["Funksiya yaratilgan joydagi o'zgaruvchilarni eslab qoladi", "Yelkaxalta kabi."],
        ["Funksiyani yopib qo'yadi", "Funksiya ishlayveradi."],
        ["Xatoni ushlaydi", "Bu try/catch."]
      ],
      answer: 0
    },
    {
      q: "Qidiruv maydoniga nima mos?",
      options: [
        ["debounce", "Yozish to'xtagach, bitta so'rov."],
        ["setInterval", "Doimiy so'rov yuboradi."],
        ["IIFE", "Bir marta darhol ishlaydi."]
      ],
      answer: 0
    },
    {
      q: "CRUD da U nima?",
      options: [
        ["Update, o'zgartirish", "Create, Read, Update, Delete."],
        ["Upload, yuklash", "Fayl yuklash emas."],
        ["User, foydalanuvchi", "Amal nomi bo'lishi kerak."]
      ],
      answer: 0
    },
    {
      q: "Yozuvni o'chirishning to'g'ri tartibi?",
      options: [
        ["Massivdan olib tashla, keyin qayta chiz", "Haqiqiy manba — massiv."],
        ["Faqat DOM dan olib tashla", "Keyingi chizishda qaytib keladi."],
        ["Sahifani yangila", "Saqlanmagan ma'lumot yo'qoladi."]
      ],
      answer: 0
    }
  ],
  recap: "Taymer id sini saqla va to'xtat. Closure — funksiyaning xotirasi, debounce shunga qurilgan. Ma'lumot massivda, chiz() uni ko'rsatadi.",
  links: [
    ["MDN: setInterval", "https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval"],
    ["MDN: Closure", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures"],
    ["OMDb API", "https://www.omdbapi.com/"]
  ],
  terms: [
    ["setTimeout / setInterval", "Kechiktirilgan va takrorlanadigan chaqiruv."],
    ["closure", "Funksiyaning tashqi o'zgaruvchilarni eslab qolishi."],
    ["IIFE", "Yaratilishi bilan chaqiriladigan funksiya."],
    ["currying", "Argumentlarni bittadan berish usuli."],
    ["debounce", "Faqat oxirgi chaqiruvni bajarish."],
    ["throttle", "Ma'lum vaqtda ko'pi bilan bir marta bajarish."],
    ["CRUD", "Yaratish, o'qish, o'zgartirish, o'chirish."],
    ["memoizatsiya", "Hisoblangan natijani saqlab, qayta ishlatish."],
    ["race condition", "Javoblar kutilmagan tartibda kelishi."]
  ],
  playground: {
    task: `Sekundomerga "Pauza" qo'sh. Diqqat: "Start" ni ikki marta bossang, tezlashib ketmasligi kerak.`,
    html: `<h1 id="ekran">0.0</h1>
<button type="button" id="start">Start</button>
<button type="button" id="nol">Nol</button>`,
    h: 170,
    js: `const ekran = document.querySelector("#ekran");
let vaqt = 0;
let id = null;

function chiz() { ekran.textContent = (vaqt / 10).toFixed(1); }

document.querySelector("#start").addEventListener("click", () => {
  id = setInterval(() => { vaqt++; chiz(); }, 100);
});
document.querySelector("#nol").addEventListener("click", () => {
  clearInterval(id);
  vaqt = 0;
  chiz();
});`
  }
},

{
  id: "4-7",
  month: 4,
  day: 7,
  duration: "100 daqiqa",
  title: "Zamonaviy JS",
  summary: "Obyekt va massivlar bilan qisqa va xavfsiz ishlaysan, kodni fayllarga bo'lasan.",
  goals: [
    "?. bilan xavfsiz murojaat qilasan",
    "Obyektni kalit va juftlarga ajratasan",
    "import va export yozasan",
    "Destructuring, spread, rest ni ishlatasan",
    "Shallow va deep copy farqini ko'rsatasan"
  ],
  sections: [
    {
      title: "Optional chaining",
      body: `[[?.]] — "bor bo'lsa, davom et". Chap tomoni null yoki undefined bo'lsa, xato o'rniga undefined qaytadi. Metodda: [[obj.f?.()]], massivda: [[arr?.[0]]].`,
      analogy: "Zinadan qorong'ida tushish: har qadam oldidan oyog'ing bilan paypaslaysan. Zina yo'q bo'lsa, yiqilmaysan, to'xtaysan.",
      why: "Serverdan kelgan, ba'zi qismi yo'q bo'lishi mumkin bo'lgan ma'lumotda. [[??]] bilan birga zaxira qiymat berasan (12-darsda batafsil).",
      code: `const user = { ism: "Ali", manzil: { shahar: "Buxoro" } };
const mehmon = { ism: "Lola" };

console.log(user.manzil?.shahar, mehmon.manzil?.shahar);
console.log(mehmon.manzil?.shahar ?? "ko'rsatilmagan");
console.log(user.salom?.(), user.dostlar?.[0]);

try { mehmon.manzil.shahar; } catch (x) { console.log(x.message); }`,
      lang: "js",
      result: `Buxoro undefined
ko'rsatilmagan
undefined undefined
Cannot read properties of undefined (reading 'shahar')`,
      mistake: {
        lang: "js",
        bad: `const user = { manzil: { shahar: "Buxoro" } };

console.log(user?.manzil?.shahar?.toUpperCase?.()?.trim?.());`,
        good: `const user = { manzil: { shahar: "Buxoro" } };

console.log(user.manzil?.shahar.toUpperCase());`,
        why: "Faqat haqiqatan yo'q bo'lishi mumkin joyga qo'y. Hamma joyga qo'ysang, haqiqiy xato yashirinib qoladi."
      }
    },
    {
      title: "Object.keys(), values(), entries()",
      body: `Obyektni massivga aylantirib, massiv metodlaridan foydalanasan:

- [[Object.keys(o)]] — kalitlar
- [[Object.values(o)]] — qiymatlar
- [[Object.entries(o)]] — [kalit, qiymat] juftlari
- [[Object.fromEntries(juftlar)]] — orqaga, obyektga`,
      analogy: "Lug'at kitobidan: faqat so'zlar ro'yxati, faqat tarjimalar yoki ikkalasi yonma-yon.",
      why: `Obyektda map va filter yo'q. entries → map yoki filter → fromEntries qolipi bilan obyektni ham "o'zgartirib" yangi obyekt olasan.`,
      code: `const narxlar = { olma: 12000, anor: 25000, uzum: 18000 };

console.log(Object.keys(narxlar), Object.keys(narxlar).length);
console.log(Object.values(narxlar).reduce((s, n) => s + n, 0));

for (const [nomi, narx] of Object.entries(narxlar)) {
  console.log(\`\${nomi}: \${narx}\`);
}
const arzonlashgan = Object.fromEntries(
  Object.entries(narxlar)
    .filter(([, narx]) => narx < 20000)
    .map(([nomi, narx]) => [nomi, narx * 0.9])
);
console.log(arzonlashgan);`,
      lang: "js",
      result: `[ 'olma', 'anor', 'uzum' ] 3
55000
olma: 12000
anor: 25000
uzum: 18000
{ olma: 10800, uzum: 16200 }`,
      mistake: {
        lang: "js",
        bad: `const obj = {};

if (obj === {}) console.log("bo'sh");
if (obj.length === 0) console.log("bo'sh");`,
        good: `const obj = {};

if (Object.keys(obj).length === 0) console.log("bo'sh");`,
        why: "Obyektda length yo'q, [[{}]] bilan solishtirish esa doim false: manzillari har xil."
      }
    },
    {
      title: "Modullar: import va export",
      body: `**Modul** — o'z hududiga ega fayl. [[export]] — tashqariga beriladigani, [[import]] — olinadigani. Bir faylda ko'p nomli export va bitta [[export default]] bo'lishi mumkin.

HTML da: [[<script type="module" src="js/main.js">]]. Modul o'zi defer va strict rejimda ishlaydi.`,
      analogy: "Do'konlar qatori: har do'konning ombori yopiq, faqat vitrinaga chiqarilganini (export) sotib olasan (import).",
      why: "Bitta 1000 qatorli fayl o'rniga 10 ta kichik fayl. Modullar [[file://]] orqali ochilganda ishlamaydi: Live Server kerak.",
      code: `// narx.js
const QQS = 0.12;                          // faqat shu faylda ko'rinadi
export const qqs = (n) => n * QQS;
export default function jami(savat) {
  return savat.reduce((s, m) => s + m.narx, 0);
}

// main.js
import jami, { qqs } from "./narx.js";     // default qavssiz, nomli qavsda
import * as narx from "./narx.js";         // hammasi bitta nom ostida

const s = jami([{ narx: 100 }, { narx: 200 }]);
console.log(s, qqs(s));
console.log(Object.keys(narx));`,
      lang: "text",
      result: `300 36
[ 'default', 'qqs' ]`,
      illustration: "modules",
      mistake: {
        lang: "js",
        bad: `import { jami } from "narx";`,
        good: `import { jami } from "./narx.js";`,
        why: `Brauzerda yo'l [[./]] bilan boshlanadi va kengaytmasi yoziladi. "narx" deb yozsang, u npm paketi deb qidiriladi. Default eksport bo'lsa, jingalak qavs qo'yilmaydi.`
      }
    },
    {
      title: "Destructuring, spread va rest",
      body: `**Destructuring** — obyekt yoki massivni ochib, qiymatlarni alohida nomlarga olish. **Rest** ([[...qolgani]]) — ortganini yig'adi. **Spread** ([[...narsa]]) — yoyadi.

Uch nuqta bir xil, joyi har xil: chap tomonda (yoki parametrda) yig'adi, o'ng tomonda yoyadi.`,
      analogy: "Bozordan kelib sumkani ochasan: sut — muzlatgichga, non — stolga, qolgani (rest) — tokchaga. Spread esa ikki sumkani bittaga to'kish.",
      why: "React da har faylda uchraydi: [[const [soni, setSoni] = useState(0)]], [[function Karta({ nomi, narx })]].",
      code: `const user = { ism: "Lola", yosh: 20, shahar: "Buxoro" };

const { ism, yosh: yoshi, kasb = "noma'lum", ...qolgani } = user;
console.log(ism, yoshi, kasb, qolgani);

const [birinchi, , uchinchi, ...boshqa] = [1, 2, 3, 4, 5];
console.log(birinchi, uchinchi, boshqa);

function tanishtir({ ism, shahar = "?" }) { return \`\${ism} (\${shahar})\`; }
console.log(tanishtir(user));

const jami = (...sonlar) => sonlar.reduce((s, n) => s + n, 0);   // rest
console.log(jami(1, 2, 3), Math.max(...[4, 9, 2]));              // spread
console.log({ ...user, yosh: 21, faol: true });                  // keyingisi yutadi`,
      lang: "js",
      result: `Lola 20 noma'lum { shahar: 'Buxoro' }
1 3 [ 4, 5 ]
Lola (Buxoro)
6 9
{ ism: 'Lola', yosh: 21, shahar: 'Buxoro', faol: true }`,
      illustration: "destructuring",
      mistake: {
        lang: "js",
        bad: `const user = { ism: "Ali", yosh: 20 };

const yangi = { yosh: 21, ...user };   // yosh yana 20`,
        good: `const user = { ism: "Ali", yosh: 20 };

const yangi = { ...user, yosh: 21 };`,
        why: "Bir xil kalitda **keyin** yozilgani qoladi. O'zgartirishni spread dan keyin yoz."
      }
    },
    {
      title: "Shallow va deep copy",
      body: "**Shallow copy** (yuzaki nusxa): [[{ ...a }]] yoki [[[...a]]] — faqat birinchi qavat yangi, ichki obyektlar umumiy. **Deep copy** (chuqur nusxa): [[structuredClone(a)]] — hamma qavat alohida.",
      analogy: "Yuzaki nusxa — uy rejasining nusxasi: reja ikkita, uy bitta. Chuqur nusxa — xuddi shunday ikkinchi uy qurish.",
      why: "Ko'pincha chuqur nusxa shart emas: faqat o'zgaradigan yo'lni nusxala. structuredClone funksiyalarni nusxalay olmaydi. Eski usul [[JSON.parse(JSON.stringify(a))]] sanani matnga aylantirib qo'yadi.",
      code: `const a = { ism: "Ali", manzil: { shahar: "Buxoro" } };

const yuzaki = { ...a };
yuzaki.ism = "Vali";                   // alohida
yuzaki.manzil.shahar = "Xiva";         // umumiy!
console.log(a);

const chuqur = structuredClone(a);
chuqur.manzil.shahar = "Nukus";
console.log(a.manzil.shahar, chuqur.manzil.shahar);

// Faqat kerakli yo'lni yangilash
const yangi = { ...a, manzil: { ...a.manzil, shahar: "Guliston" } };
console.log(a.manzil.shahar, yangi.manzil.shahar);`,
      lang: "js",
      result: `{ ism: 'Ali', manzil: { shahar: 'Xiva' } }
Xiva Nukus
Xiva Guliston`,
      illustration: "copy-depth",
      mistake: {
        lang: "js",
        bad: `const users = [{ ism: "Ali" }, { ism: "Laylo" }];

const nusxa = [...users];
nusxa[0].ism = "Yangi";      // users ham o'zgardi`,
        good: `const users = [{ ism: "Ali" }, { ism: "Laylo" }];

const nusxa = users.map((u, i) => (i === 0 ? { ...u, ism: "Yangi" } : u));`,
        why: "Massiv yangi, lekin ichidagi obyektlar o'sha. O'zgartiriladigan elementning o'zini ham nusxala."
      }
    },
    {
      title: "try/catch amaliyotda",
      body: `5-darsda asosini ko'rding. Amalda uch qoida: xatoni **qaror qabul qila oladigan** joyda ushla, turini ajrat, kutilmaganini qayta tashla.

O'z xato turingni ham yaratish mumkin. [[cause]] — asl sababni saqlaydi.`,
      analogy: `Do'konchi: "pul yetmadi" degan muammoni o'zi hal qiladi, "do'kon yonyapti" ni esa yuqoriga xabar qiladi.`,
      why: "Bo'sh [[catch {}]] eng yomon odat: dastur ishlamaydi, sababini esa hech kim bilmaydi.",
      code: `class TekshiruvXatosi extends Error {
  constructor(maydon, matn) {
    super(matn);
    this.name = "TekshiruvXatosi";
    this.maydon = maydon;
  }
}
function saqla({ ism }) {
  if (!ism) throw new TekshiruvXatosi("ism", "Ism kerak");
  return JSON.parse("{buzuq");                     // kutilmagan xato
}
for (const u of [{}, { ism: "Ali" }]) {
  try {
    saqla(u);
  } catch (x) {
    if (x instanceof TekshiruvXatosi) console.log("Maydon:", x.maydon, "-", x.message);
    else console.log("Kutilmagan:", x.name);       // odatda: throw x
  }
}`,
      lang: "js",
      result: `Maydon: ism - Ism kerak
Kutilmagan: SyntaxError`,
      mistake: {
        lang: "js",
        bad: "try { yukla(); } catch {}",
        good: `try {
  yukla();
} catch (x) {
  console.error("yukla ishlamadi:", x);
  xabar("Ma'lumot yuklanmadi, qayta urin");
}`,
        why: "Dasturchiga konsolda, foydalanuvchiga ekranda xabar bo'lsin.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Obyektning kalit va qiymatlarini almashtir: [[{ a: 1, b: 2 }]] → [[{ 1: "a", 2: "b" }]].`,
      solution: `const almashtir = (o) =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
console.log(almashtir({ a: 1, b: 2 }));   // { '1': 'a', '2': 'b' }`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "[[tanla(obj, kalitlar)]] va [[tashla(obj, kalitlar)]] yoz: birinchisi faqat ko'rsatilgan kalitlarni, ikkinchisi ulardan boshqasini qaytarsin.",
      solution: `const tanla = (obj, kalitlar) =>
  Object.fromEntries(Object.entries(obj).filter(([k]) => kalitlar.includes(k)));
const tashla = (obj, kalitlar) =>
  Object.fromEntries(Object.entries(obj).filter(([k]) => !kalitlar.includes(k)));

const user = { id: 1, ism: "Ali", parol: "123" };
console.log(tanla(user, ["id", "ism"]), tashla(user, ["parol"]));`,
      note: "Lodash kutubxonasida bular [[pick]] va [[omit]] deb ataladi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "structuredClone siz chuqur nusxa oladigan rekursiv funksiya yoz (obyekt, massiv, primitive).",
      solution: `function chuqurNusxa(q) {
  if (q === null || typeof q !== "object") return q;     // primitive
  if (Array.isArray(q)) return q.map(chuqurNusxa);
  return Object.fromEntries(
    Object.entries(q).map(([k, v]) => [k, chuqurNusxa(v)])
  );
}
const a = { x: 1, r: [{ y: 2 }] };
const b = chuqurNusxa(a);
b.r[0].y = 99;
console.log(a.r[0].y, b.r[0].y);   // 2 99`,
      note: "Sana, Map kabi maxsus obyektlar uchun qo'shimcha shart kerak bo'lardi. Shuning uchun haqiqiy loyihada structuredClone ishlat."
    }
  ],
  homework: {
    task: "Kino yoki do'kon ilovangni modullarga bo'l: [[api.js]], [[ombor.js]], [[chiz.js]], [[main.js]]. Destructuring va ?. ni ishlat.",
    checklist: [
      "Har fayl bitta mavzuga javob beradi",
      "Global o'zgaruvchi yo'q",
      "Server ma'lumotida ?. va ?? bor",
      "Holat faqat nusxa orqali yangilanadi",
      "Bo'sh catch yo'q"
    ]
  },
  quiz: [
    {
      q: "[[a?.b.c]] da a undefined bo'lsa?",
      options: [
        ["undefined qaytadi", "Zanjir shu yerda to'xtaydi."],
        ["TypeError", "?. aynan shuning oldini oladi."],
        ["null", "Doim undefined."]
      ],
      answer: 0
    },
    {
      q: "[[{ ...a, x: 1 }]] da a.x = 5 bo'lsa, natija?",
      options: [
        ["x: 1", "Keyingisi yutadi."],
        ["x: 5", "Buning uchun ...a oxirida bo'lishi kerak."],
        ["Ikkalasi ham", "Kalit takrorlanmaydi."]
      ],
      answer: 0
    },
    {
      q: "[[const { ism: nom } = user]] nima yaratadi?",
      options: [
        ["nom o'zgaruvchisini", "ism — qaysi kalitdan olinishi."],
        ["ism o'zgaruvchisini", "Bu eski kalit nomi."],
        ["Ikkalasini", "Faqat nom paydo bo'ladi."]
      ],
      answer: 0
    },
    {
      q: "Ichki obyektni ham alohida qiladigan nusxa?",
      options: [
        ["[[structuredClone(a)]]", "Chuqur nusxa."],
        ["[[{ ...a }]]", "Faqat birinchi qavat."],
        ["[[Object.assign({}, a)]]", "Bu ham yuzaki."]
      ],
      answer: 0
    },
    {
      q: "Modulni HTML ga qanday ulaysan?",
      options: [
        [`[[<script type="module" src="...">]]`, "Import va export shunda ishlaydi."],
        [`[[<script src="...">]]`, "import SyntaxError beradi."],
        [`[[<link rel="module">]]`, "Bunday usul yo'q."]
      ],
      answer: 0
    }
  ],
  recap: "?. yo'q bo'lishi mumkin joyda, entries obyekt bo'ylab yurishda, spread nusxa olishda. Yuzaki nusxada ichki obyekt umumiy qoladi.",
  links: [
    ["MDN: Modullar", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules"],
    ["MDN: Destructuring", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring"],
    ["MDN: structuredClone", "https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone"]
  ],
  terms: [
    ["optional chaining (?.)", "Yo'q qiymatda xato bermaydigan murojaat."],
    ["Object.entries", "Obyektni kalit-qiymat juftlariga ajratish."],
    ["modul", "O'z hududiga ega bo'lgan fayl."],
    ["export / import", "Moduldan berish va olish."],
    ["destructuring", "Obyekt yoki massivni nomlarga ochish."],
    ["rest", "Ortgan elementlarni yig'ish."],
    ["shallow copy", "Faqat birinchi qavat nusxasi."],
    ["deep copy", "Hamma qavat nusxasi."]
  ],
  playground: {
    task: "Destructuring bilan kodni qisqartir: [[tavsif]] parametrini [[{ nomi, narx, ...boshqa }]] ko'rinishiga o'tkaz. Keyin ikkinchi mahsulotda [[ombor]] yo'qligi xato bermasin.",
    html: "<h3>Mahsulotlar</h3>",
    js: `const mahsulotlar = [
  { nomi: "Kitob", narx: 45000, ombor: { soni: 12 } },
  { nomi: "Sumka", narx: 210000 },
];

function tavsif(m) {
  return m.nomi + ": " + m.narx + " so'm, omborda " + m.ombor.soni;
}

try {
  mahsulotlar.forEach((m) => console.log(tavsif(m)));
} catch (x) {
  console.log("Xato:", x.message);
}`
  }
},

{
  id: "4-8",
  month: 4,
  day: 8,
  duration: "100 daqiqa",
  title: "Slider va Auth",
  summary: "Rasm almashtirgich yozasan, kosmos API lariga ulanasan va kirish tizimi qanday ishlashini tushunasan.",
  goals: [
    "Slider mantiqini noldan yozasan",
    "API kaliti bilan so'rov yuborasan",
    "&& va || ning qisqa yo'lini ishlatasan",
    "Token bilan kirishni tushuntirasan"
  ],
  sections: [
    {
      title: "Slider",
      body: `Slider — bitta oynada navbat bilan ko'rinadigan slaydlar. Sirri: uzun lenta va uni [[translateX(-indeks * 100%)]] ga surish. Yagona holat — joriy indeks.

Chegaradan chiqmaslik uchun qoldiq amali: [[(i + 1) % soni]], orqaga: [[(i - 1 + soni) % soni]].`,
      analogy: "Kinolenta: proyektor oldidan suriladi, tomoshabin har safar bitta kadrni ko'radi.",
      why: "Galereya, mijozlar fikri uchun. O'zi almashadigan slider ko'pincha jahlni chiqaradi: qo'ysang, ustiga borganda to'xtasin va tugmalari bo'lsin.",
      code: `const lenta = document.querySelector(".lenta");
const soni = lenta.children.length;
const raqam = document.querySelector("#raqam");
let i = 0;

function och(yangi) {
  i = (yangi + soni) % soni;                       // aylanib keladi
  lenta.style.transform = \`translateX(-\${i * 100}%)\`;
  raqam.textContent = \`\${i + 1} / \${soni}\`;
}
document.querySelector("#oldingi").addEventListener("click", () => och(i - 1));
document.querySelector("#keyingi").addEventListener("click", () => och(i + 1));
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") och(i - 1);
  if (e.key === "ArrowRight") och(i + 1);
});
och(0);`,
      lang: "js",
      demoH: 250,
      demo: `<style>.oyna{width:270px;overflow:hidden}.lenta{display:flex;transition:transform .4s}.lenta img{width:100%;flex-shrink:0}</style><div class="oyna"><div class="lenta"><img src="tog.jpg" alt="Tog'"><img src="shahar.jpg" alt="Shahar"><img src="avatar.jpg" alt="Oqshom"></div></div><button type="button" id="oldingi" aria-label="Oldingi">‹</button> <span id="raqam"></span> <button type="button" id="keyingi" aria-label="Keyingi">›</button>`,
      illustration: "slider",
      mistake: {
        lang: "js",
        bad: `let i = 0;
const soni = 4;

i = (i - 1) % soni;        // i = 0 da -1 chiqadi`,
        good: `let i = 0;
const soni = 4;

i = (i - 1 + soni) % soni;`,
        why: "JavaScript da manfiy sonning qoldig'i manfiy. Avval soni ni qo'shsang, doim musbat bo'ladi."
      }
    },
    {
      title: "NASA va SpaceX API",
      body: `**NASA API** — [[api.nasa.gov]]: kun surati (APOD), Mars fotolari. Kalit bepul, sinash uchun [[DEMO_KEY]] ham bor, lekin soatlik chekloviga tez yetasan.

**SpaceX API** — ko'ngillilar yozgan, rasmiy emas ([[github.com/r-spacex/SpaceX-API]]). Ma'lumoti yangilanmay qolgan, lekin raketalar ro'yxati bilan mashq qilish uchun qulay.`,
      analogy: "Kalit — kutubxona a'zolik kartasi: kimligingni va nechta kitob olganingni shu orqali bilishadi.",
      why: `Kalitli API larning umumiy tartibi: ro'yxatdan o'tish → kalit → so'rovga qo'shish → cheklovni kuzatish (429 — "juda ko'p so'rov").`,
      code: `const KALIT = "DEMO_KEY";

async function kunSurati() {
  const r = await fetch(\`https://api.nasa.gov/planetary/apod?api_key=\${KALIT}\`);
  if (r.status === 429) throw new Error("Cheklovga yetding, bir soatdan keyin urin");
  if (!r.ok) throw new Error(\`Status \${r.status}\`);
  const { title, url, media_type: turi, date } = await r.json();
  return { title, url, turi, date };
}

async function raketalar() {
  const r = await fetch("https://api.spacexdata.com/v4/rockets");
  if (!r.ok) throw new Error("SpaceX API javob bermadi");
  return (await r.json()).map(({ name, first_flight }) => \`\${name}: \${first_flight}\`);
}`,
      lang: "js",
      result: `kunSurati() javobining tuzilishi:
{ title: '...', url: 'https://apod.nasa.gov/...', turi: 'image', date: 'YYYY-MM-DD' }

turi ba'zan 'video' bo'ladi: unda <img> emas, <iframe> kerak.
Tashqi API ishlamay qolishi mumkin, xato holatini doim chiz.`,
      mistake: {
        lang: "js",
        bad: "img.src = data.url;   // ba'zi kunlari video keladi",
        good: `if (data.media_type === "image") img.src = data.url;
else iframe.src = data.url;`,
        why: "API javobidagi hamma variantni hujjatdan o'qib chiq. Bugun ishlagan kod ertaga boshqa turdagi javobda buziladi.",
        part: true
      }
    },
    {
      title: "Short-circuiting: && va ||",
      body: `Mantiqiy amallar faqat true/false emas, **qiymatning o'zini** qaytaradi. [[a && b]]: a falsy bo'lsa a, aks holda b. [[a || b]]: a truthy bo'lsa a, aks holda b.

Javob aniq bo'lsa, o'ng tomoni **umuman bajarilmaydi**. Bu short-circuit (qisqa tutashuv) deyiladi.`,
      analogy: `&& — "Kaliting bormi? Bo'lsa, eshikni och." Kalit bo'lmasa, eshikka borilmaydi ham. || — "Choy bormi? Bo'lmasa, suv ber."`,
      why: `React da shartli chizish: [[{isOpen && <Modal />}]]. Zaxira qiymatda || xavfli: 0 va "" ham almashib ketadi, uning o'rniga [[??]].`,
      code: `console.log("Ali" && "ikkinchisi", 0 && "ikkinchisi");
console.log("" || "zaxira", "Lola" || "zaxira");

const kirgan = true;
kirgan && console.log("Xush kelibsiz");          // bajarildi
false && console.log("bu bajarilmaydi");

const soni = 0;
console.log(soni || 10, soni ?? 10);             // farqiga e'tibor ber

let sozlama = null;
sozlama ||= { til: "uz" };                       // falsy bo'lsagina yozadi
console.log(sozlama);`,
      lang: "js",
      result: `ikkinchisi 0
zaxira Lola
Xush kelibsiz
10 0
{ til: 'uz' }`,
      mistake: {
        lang: "js",
        bad: `const sozlama = { ovoz: 0 };

const ovoz = sozlama.ovoz || 50;   // 0 ni 50 qilib qo'ydi`,
        good: `const sozlama = { ovoz: 0 };

const ovoz = sozlama.ovoz ?? 50;`,
        why: "Foydalanuvchi ovozni ataylab 0 qilgan bo'lishi mumkin. ?? faqat null va undefined da zaxirani oladi."
      }
    },
    {
      title: "Autentifikatsiya",
      body: `**Autentifikatsiya** — "sen kimsan?" degan savol (telefon va parol). **Avtorizatsiya** — "senga nima mumkin?" (admin yoki oddiy).

Kirgandan keyin server **token** beradi — vaqtinchalik ruxsatnoma. Keyingi so'rovlarda u [[Authorization: Bearer ...]] sarlavhasida ketadi. Keng tarqalgan turi — **JWT** (JSON Web Token).`,
      analogy: "Mehmonxona: pasportni bir marta ko'rsatasan (parol), kalit-karta berishadi (token). Keyin har eshikda kartani tutasan, muddati tugasa, ishlamaydi.",
      why: "Front-end faqat ko'rinishni boshqaradi: tugmani yashirish himoya emas. Haqiqiy tekshiruv doim serverda. Tokenni eng xavfsiz saqlash — JavaScript o'qiy olmaydigan **httpOnly cookie**, buni server sozlaydi.",
      code: `const server = {                                    // haqiqiy server o'rniga
  async kirish(tel, parol) {
    await new Promise((ha) => setTimeout(ha, 300));
    if (tel === "901234567" && parol === "salom123") return { token: "abc.def.ghi", ism: "Aziza" };
    throw new Error("Telefon yoki parol noto'g'ri");
  },
};
const forma = document.querySelector("form");
const panel = document.querySelector("#panel");
const xato = document.querySelector("#xato");

function chiz(user) {
  forma.hidden = Boolean(user);
  panel.hidden = !user;
  if (user) panel.querySelector("b").textContent = user.ism;
}
forma.addEventListener("submit", async (e) => {
  e.preventDefault();
  xato.textContent = "";
  const tugma = forma.querySelector("button");
  tugma.disabled = true;                            // ikki marta bosilmasin
  try {
    const user = await server.kirish(forma.tel.value.trim(), forma.parol.value);
    sessionStorage.setItem("user", JSON.stringify(user));
    chiz(user);
  } catch (x) {
    xato.textContent = x.message;
  } finally {
    tugma.disabled = false;
  }
});
document.querySelector("#chiqish").addEventListener("click", () => {
  sessionStorage.removeItem("user");
  forma.reset();
  chiz(null);
});
chiz(JSON.parse(sessionStorage.getItem("user") ?? "null"));`,
      lang: "js",
      demoH: 170,
      demo: `<form><p><label>Telefon <input name="tel" value="901234567"></label></p><p><label>Parol <input name="parol" type="password" value="salom123"></label></p><button type="submit">Kirish</button><p id="xato" role="alert" style="color:#a8281e"></p></form><div id="panel" hidden>Salom, <b></b>! <button type="button" id="chiqish">Chiqish</button></div>`,
      illustration: "auth-flow",
      mistake: {
        lang: "js",
        bad: `if (!userTopildi) xabar("Bunday telefon yo'q");
if (!parolTogri) xabar("Parol noto'g'ri");`,
        good: `xabar("Telefon yoki parol noto'g'ri");`,
        why: "Alohida xabar begona odamga qaysi raqamlar ro'yxatda borligini bildirib qo'yadi.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Natijalarini ayt: [[null || "a"]], [["x" && 0 && "y"]], [[0 ?? "z"]], [["" || null || "oxiri"]].`,
      solution: `console.log(null || "a");              // "a"
console.log("x" && 0 && "y");          // 0: birinchi falsy da to'xtadi
console.log(0 ?? "z");                 // 0: null ham, undefined ham emas
console.log("" || null || "oxiri");    // "oxiri"`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Slider har 3 soniyada o'zi almashsin, sichqoncha ustida va oyna yashiringanda (boshqa sahifaga o'tilganda) to'xtasin.",
      solution: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>Avtomatik slider</title>
  <style>
    .oyna { width: 300px; overflow: hidden; }
    .qator { display: flex; transition: transform 0.4s; }
    .qator div { flex: 0 0 100%; padding: 50px 0; text-align: center; background: #d8efe0; }
  </style>
</head>
<body>
  <div class="oyna">
    <div class="qator"><div>1-rasm</div><div>2-rasm</div><div>3-rasm</div></div>
  </div>

  <script>
    const oyna = document.querySelector(".oyna");
    const qator = document.querySelector(".qator");
    const soni = qator.children.length;
    let i = 0;
    let id = null;

    function och(yangi) {
      i = (yangi + soni) % soni;
      qator.style.transform = \`translateX(-\${i * 100}%)\`;
    }
    const boshla = () => { clearInterval(id); id = setInterval(() => och(i + 1), 3000); };
    const toxta = () => clearInterval(id);

    // Harakatni kamaytirishni so'ragan odamda avtomatik almashmaydi
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      boshla();
      oyna.addEventListener("mouseenter", toxta);
      oyna.addEventListener("mouseleave", boshla);
      document.addEventListener("visibilitychange", () => (document.hidden ? toxta() : boshla()));
    }
  </script>
</body>
</html>`,
      note: "[[boshla]] har safar avval eski intervalni o'chiradi, shuning uchun ikki taymer birga ishlab qolmaydi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "[[authFetch(url)]] yoz: har so'rovga token qo'shsin, 401 kelsa tokenni o'chirib, kirish sahifasiga yuborsin.",
      solution: `async function authFetch(url, sozlama = {}) {
  const user = JSON.parse(sessionStorage.getItem("user") ?? "null");
  const r = await fetch(url, {
    ...sozlama,
    headers: {
      ...sozlama.headers,
      ...(user && { Authorization: \`Bearer \${user.token}\` }),   // bor bo'lsagina
    },
  });
  if (r.status === 401) {
    sessionStorage.removeItem("user");
    location.href = "/kirish.html";
    throw new Error("Qayta kirish kerak");
  }
  if (!r.ok) throw new Error(\`Status \${r.status}\`);
  return r.json();
}`,
      note: "[[...(user && {...})]]: user null bo'lsa, [[...null]] hech narsa qo'shmaydi. Short-circuit va spread birga."
    }
  ],
  homework: {
    task: "Shaxsiy kabinet yasa: DummyJSON ning login endpointi bilan kirish, profil sahifasi, kosmos suratlari slayderi va chiqish.",
    checklist: [
      "Kirmagan odam kabinetni ko'rmaydi",
      "Xato xabari umumiy va tushunarli",
      "Slider klaviatura bilan ham boshqariladi",
      "So'rov paytida tugma o'chiriladi",
      "README da token qayerda saqlanishi va nega ekani yozilgan"
    ]
  },
  quiz: [
    {
      q: "Oxirgi slayddan keyin birinchisiga qaytish formulasi?",
      options: [
        ["[[(i + 1) % soni]]", "Qoldiq 0 dan boshlaydi."],
        ["[[i + 1]]", "Chegaradan chiqib ketadi."],
        ["[[i % 1]]", "Doim 0."]
      ],
      answer: 0
    },
    {
      q: "[[0 || 5]] va [[0 ?? 5]]?",
      options: [
        ["5 va 0", "?? 0 ni haqiqiy qiymat deb biladi."],
        ["0 va 5", "Teskarisi."],
        ["5 va 5", "?? faqat null va undefined da ishlaydi."]
      ],
      answer: 0
    },
    {
      q: "Autentifikatsiya nima?",
      options: [
        ["Kimligini tekshirish", "Avtorizatsiya esa huquqini tekshirish."],
        ["Ruxsatni tekshirish", "Bu avtorizatsiya."],
        ["Parolni o'zgartirish", "Bu alohida amal."]
      ],
      answer: 0
    },
    {
      q: "Admin tugmasini yashirish yetarlimi?",
      options: [
        ["Yo'q, server ham tekshirishi kerak", "So'rovni qo'lda yuborish mumkin."],
        ["Ha, ko'rmasa bosolmaydi", "DevTools yoki Postman bor."],
        ["Ha, hidden bo'lsa", "hidden ni o'chirish oson."]
      ],
      answer: 0
    },
    {
      q: "429 statusi?",
      options: [
        ["Juda ko'p so'rov yuborilgan", "Kutib, qayta urinish kerak."],
        ["Kalit yo'q", "Bu odatda 401 yoki 403."],
        ["Topilmadi", "Bu 404."]
      ],
      answer: 0
    }
  ],
  recap: "Slider — indeks va translateX. && va || qiymat qaytaradi, zaxira uchun ?? xavfsizroq. Token — vaqtinchalik ruxsatnoma, tekshiruv serverda.",
  links: [
    ["NASA API", "https://api.nasa.gov/"],
    ["DummyJSON: Auth", "https://dummyjson.com/docs/auth"],
    ["MDN: &&", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND"]
  ],
  terms: [
    ["slider", "Slaydlarni navbat bilan ko'rsatadigan blok."],
    ["short-circuit", "Javob aniq bo'lsa, o'ng tomonni bajarmaslik."],
    ["autentifikatsiya", "Foydalanuvchi kimligini tekshirish."],
    ["avtorizatsiya", "Foydalanuvchi huquqini tekshirish."],
    ["JWT", "Ma'lumot va imzo saqlaydigan token turi."],
    ["httpOnly cookie", "JavaScript o'qiy olmaydigan, server qo'yadigan yozuv."],
    ["rate limit", "So'rovlar soniga qo'yilgan cheklov."]
  ],
  playground: {
    task: "Slayderga nuqtalar qo'sh: har slayd uchun bitta tugma, joriysi boshqa rangda. Bosilganda o'sha slayd ochilsin.",
    html: `<div class="oyna"><div class="lenta">
  <div>Birinchi</div><div>Ikkinchi</div><div>Uchinchi</div>
</div></div>
<button type="button" id="keyingi">Keyingi</button>
<div id="nuqtalar"></div>`,
    h: 230,
    css: `.oyna { width: 260px; overflow: hidden; }
.lenta { display: flex; transition: transform .4s; }
.lenta > div {
  flex: 0 0 100%;
  height: 110px;
  display: grid;
  place-items: center;
  background: #bfe3c8;
  font-size: 1.5rem;
}`,
    js: `const lenta = document.querySelector(".lenta");
const soni = lenta.children.length;
let i = 0;

function och(yangi) {
  i = (yangi + soni) % soni;
  lenta.style.transform = \`translateX(-\${i * 100}%)\`;
}
document.querySelector("#keyingi").addEventListener("click", () => och(i + 1));`
  }
},

{
  id: "4-9",
  month: 4,
  day: 9,
  duration: "90 daqiqa",
  title: "Hoisting va filtrlash",
  summary: "E'lonlar qanday ishlashini tushunasan, rasm yuklaysan va to'liq katalog yasaysan.",
  goals: [
    "Hoisting ni misollar bilan tushuntirasan",
    "Tanlangan rasmni serversiz ko'rsatasan",
    "Fayl turi va hajmini tekshirasan",
    "Filtr, qidiruv va saralashni birlashtirasan"
  ],
  sections: [
    {
      title: "Hoisting",
      body: `**Hoisting** (ko'tarilish) — kod ishlashidan oldin e'lonlar ro'yxatga olinishi. Natijasi har xil:

- [[function f() {}]] — butunlay tayyor, e'londan oldin chaqirsa bo'ladi
- [[var x]] — nomi bor, qiymati undefined
- [[let]], [[const]], [[class]] — nomi bor, lekin TDZ da`,
      analogy: "Spektakl dasturi: aktyorlar ro'yxati boshida e'lon qilinadi. function — sahnada kiyinib turibdi, var — ismi bor, kostyumi yo'q, let — hali sahnaga chiqishi mumkin emas.",
      why: `Funksiyalarni fayl pastida yozib, asosiy mantiqni tepada qoldirish mumkin: shuni bilib qilsang, kod kitobdek o'qiladi. Kod hech qayerga "ko'chmaydi", faqat nomlar oldindan bilinadi.`,
      code: `console.log(salom());
console.log(a);

function salom() { return "function: ishladi"; }
var a = 5;

for (const [nomi, f] of [["let", () => b], ["const funksiya", () => f2()]]) {
  try { f(); } catch (x) { console.log(nomi, "→", x.message); }
}
let b = 1;
const f2 = () => {};`,
      lang: "js",
      result: `function: ishladi
undefined
let → Cannot access 'b' before initialization
const funksiya → Cannot access 'f2' before initialization`,
      illustration: "hoisting",
      mistake: {
        lang: "js",
        bad: `hisobla();
var hisobla = function () { return 1; };   // not a function`,
        good: `hisobla();
function hisobla() { return 1; }`,
        why: "var da faqat nom ko'tariladi, qiymati (funksiya) emas. Shuning uchun undefined ni chaqirishga urinish bo'ladi."
      }
    },
    {
      title: "Rasm yuklash",
      body: `[[<input type="file">]] tanlangan fayllarni [[input.files]] da beradi. Har faylda [[name]], [[size]] (bayt), [[type]] bor. Ko'rsatish uchun [[URL.createObjectURL(file)]] vaqtinchalik manzil yasaydi.

Serverga yuborish — [[FormData]] orqali.`,
      analogy: "Fotoni pochtaga topshirishdan oldin konvertga solib, oynaga tutib ko'rish: hali hech qayerga ketmadi.",
      why: `Yuborishdan oldin turi va hajmini tekshir: 20 MB fotoni yuborib, keyin "katta" degan xabar olish odamni xafa qiladi. Server ham baribir tekshirsin.`,
      code: `const input = document.querySelector("input");
const img = document.querySelector("img");
const xabar = document.querySelector("p");
let manzil = null;

input.addEventListener("change", () => {
  const fayl = input.files[0];
  if (!fayl) return;
  if (!fayl.type.startsWith("image/")) {
    xabar.textContent = "Faqat rasm tanla";
    return;
  }
  const mb = fayl.size / 1024 / 1024;
  if (mb > 2) {
    xabar.textContent = \`Rasm \${mb.toFixed(1)} MB. 2 MB gacha bo'lsin.\`;
    return;
  }
  if (manzil) URL.revokeObjectURL(manzil);      // eskisini xotiradan bo'shatish
  manzil = URL.createObjectURL(fayl);
  img.src = manzil;
  img.hidden = false;
  xabar.textContent = \`\${fayl.name}, \${(fayl.size / 1024).toFixed(0)} KB\`;
});`,
      lang: "js",
      demoH: 190,
      demo: `<label>Rasm tanla <input type="file" accept="image/*"></label><p>Rasm serverga ketmaydi</p><img alt="Tanlangan rasm" hidden style="max-width:180px;max-height:110px">`,
      illustration: "image-upload",
      mistake: {
        lang: "js",
        bad: `fetch("/yuklash", { method: "POST", body: JSON.stringify({ fayl }) });`,
        good: `const forma = new FormData();
forma.append("rasm", fayl);
fetch("/yuklash", { method: "POST", body: forma });`,
        why: "Fayl JSON ga aylanmaydi, [[{}]] bo'lib qoladi. FormData da Content-Type ni o'zing yozma: brauzer kerakli chegara belgisi bilan o'zi qo'yadi.",
        part: true
      }
    },
    {
      title: "Filter",
      body: `Bir nechta filtr bo'lsa, holatni bitta obyektda saqla: [[{ turkum: "", maxNarx: Infinity }]]. Har filtr shart sifatida [[&&]] bilan ulanadi, bo'sh filtr esa hammani o'tkazadi.`,
      analogy: `Kiyim do'konidagi sotuvchi: "Ko'k, 40-o'lcham, 200 minggacha". Aytmagan shartingni e'tiborga olmaydi.`,
      why: "Filtr o'zgarganda natijani saqlama, har safar asl massivdan qaytadan hisobla. Aks holda filtrni olib tashlaganda mahsulotlar qaytib kelmaydi.",
      code: `const kitoblar = [
  { nomi: "Shum bola", turkum: "roman", narx: 30000 },
  { nomi: "Fizika 9", turkum: "darslik", narx: 45000 },
  { nomi: "Alpomish", turkum: "doston", narx: 52000 },
  { nomi: "Algebra 9", turkum: "darslik", narx: 38000 },
];
function filtrla(royxat, { turkum = "", maxNarx = Infinity }) {
  return royxat.filter(
    (k) => (turkum === "" || k.turkum === turkum) && k.narx <= maxNarx
  );
}
const nomlar = (r) => r.map((k) => k.nomi);

console.log(nomlar(filtrla(kitoblar, {})));
console.log(nomlar(filtrla(kitoblar, { turkum: "darslik" })));
console.log(nomlar(filtrla(kitoblar, { turkum: "darslik", maxNarx: 40000 })));
console.log([...new Set(kitoblar.map((k) => k.turkum))]);    // filtr variantlari`,
      lang: "js",
      result: `[ 'Shum bola', 'Fizika 9', 'Alpomish', 'Algebra 9' ]
[ 'Fizika 9', 'Algebra 9' ]
[ 'Algebra 9' ]
[ 'roman', 'darslik', 'doston' ]`,
      mistake: {
        lang: "js",
        bad: "kitoblar = kitoblar.filter((k) => k.turkum === tanlangan);",
        good: `const korinadigan = kitoblar.filter((k) => k.turkum === tanlangan);
chiz(korinadigan);`,
        why: "Asl massivga qayta yozsang, qolgan kitoblar butunlay yo'qoladi.",
        part: true
      }
    },
    {
      title: "Qidiruv",
      body: "Yaxshi qidiruv uch narsani hisobga oladi: katta-kichik harf, chetdagi bo'sh joy, va o'zbekchada apostrof turlari: [[']], [[‘]], [[ʻ]]. Shuning uchun ikkala tomonni ham bitta ko'rinishga keltirasan (**normalizatsiya**).",
      analogy: `Kutubxonachi: "o'tkan kunlar" desang ham, "OTKAN KUNLAR" desang ham bitta kitobni olib keladi.`,
      why: `Bir necha so'z yozilsa, hammasi bor bo'lganini topish foydali: "bola shum" ham "Shum bola" ni topadi. Topilgan qismini [[<mark>]] bilan belgilash ham yaxshi.`,
      code: `const norm = (s) => s.toLowerCase().replace(/['‘’ʻʼ\`]/g, "").trim();

function qidir(royxat, sorov) {
  const sozlar = norm(sorov).split(/\\s+/).filter(Boolean);
  return royxat.filter((nomi) => sozlar.every((s) => norm(nomi).includes(s)));
}
const kitoblar = ["O‘tkan kunlar", "Shum bola", "Yulduzli tunlar"];

console.log(qidir(kitoblar, "O'TKAN"));
console.log(qidir(kitoblar, "bola shum"));
console.log(qidir(kitoblar, "lar"));
console.log(qidir(kitoblar, "  ").length);     // bo'sh so'rov: hammasi`,
      lang: "js",
      result: `[ 'O‘tkan kunlar' ]
[ 'Shum bola' ]
[ 'O‘tkan kunlar', 'Yulduzli tunlar' ]
3`,
      mistake: {
        lang: "js",
        bad: `const natija = kitoblar.filter((k) => k.match(sorov));   // "c++" xato beradi`,
        good: "const natija = kitoblar.filter((k) => norm(k).includes(norm(sorov)));",
        why: "[[match]] matnni RegEx deb qabul qiladi, foydalanuvchi yozgan [[+]] yoki [[(]] belgisi esa xato chiqaradi.",
        part: true
      }
    },
    {
      title: "Saralash va hammasini birlashtirish",
      body: "Tartib: asl massiv → filtr → qidiruv → saralash → sahifalash → chizish. Saralash funksiyalarini obyektda saqlasang, uzun if kerak emas.",
      analogy: "Konveyer: har bekat bitta ish qiladi, mahsulot navbat bilan o'tadi.",
      why: "Holatni bir joyda saqlab, har o'zgarishda bitta [[yangila()]] chaqirish — React dagi render g'oyasining o'zi. Holatni manzil qatoriga ham yozsa ([[?turkum=roman]]), havolani ulashish mumkin bo'ladi.",
      code: `const kitoblar = [
  { nomi: "Shum bola", turkum: "roman", narx: 30000 }, { nomi: "Fizika 9", turkum: "darslik", narx: 45000 },
  { nomi: "Alpomish", turkum: "doston", narx: 52000 }, { nomi: "Algebra 9", turkum: "darslik", narx: 38000 },
];
const holat = { q: "", turkum: "", tartib: "nomi" };
const tartiblar = {
  nomi: (a, b) => a.nomi.localeCompare(b.nomi),
  arzon: (a, b) => a.narx - b.narx,
  qimmat: (a, b) => b.narx - a.narx,
};
const forma = document.querySelector("form");
const ul = document.querySelector("ul");

function yangila() {
  const natija = kitoblar
    .filter((k) => !holat.turkum || k.turkum === holat.turkum)
    .filter((k) => k.nomi.toLowerCase().includes(holat.q.trim().toLowerCase()))
    .toSorted(tartiblar[holat.tartib]);
  ul.replaceChildren(...natija.map((k) => {
    const li = document.createElement("li");
    li.textContent = \`\${k.nomi}: \${k.narx} so'm\`;
    return li;
  }));
  document.querySelector("p").textContent = natija.length ? \`\${natija.length} ta kitob\` : "Hech narsa topilmadi. Filtrni olib ko'r.";
}
forma.addEventListener("input", (e) => {
  holat[e.target.name] = e.target.value;       // name = holat kaliti
  yangila();
});
yangila();`,
      lang: "js",
      demoH: 190,
      demo: `<form><input name="q" aria-label="Qidirish" placeholder="Qidirish"> <select name="turkum" aria-label="Turkum"><option value="">Hamma turkum</option><option value="roman">Roman</option><option value="darslik">Darslik</option><option value="doston">Doston</option></select> <select name="tartib" aria-label="Tartib"><option value="nomi">Nomi bo'yicha</option><option value="arzon">Avval arzoni</option><option value="qimmat">Avval qimmati</option></select></form><p></p><ul></ul>`,
      mistake: {
        lang: "js",
        bad: `turkum.onchange = () => chiz(kitoblar.filter(t));
qidiruv.oninput = () => chiz(kitoblar.filter(q));   // turkum unutildi`,
        good: `forma.addEventListener("input", (e) => {
  holat[e.target.name] = e.target.value;
  yangila();
});`,
        why: "Har boshqaruv alohida filtrlasa, ular bir-birini bekor qiladi. Hammasi bitta holat orqali o'tsin.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Nima chiqadi? [[console.log(typeof f, typeof g); var g = () => {}; function f() {}]].",
      solution: `console.log(typeof f, typeof g);   // function undefined
var g = () => {};
function f() {}
// f butunlay ko'tarildi, g ning faqat nomi`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Bir nechta rasm tanlanganda umumiy hajmini va nomlarini chiqaradigan funksiya yoz.",
      solution: `function hisobot(fayllar) {
  const royxat = [...fayllar];                 // FileList → massiv
  const kb = royxat.reduce((s, f) => s + f.size, 0) / 1024;
  return \`\${royxat.length} ta fayl, \${kb.toFixed(1)} KB: \${royxat.map((f) => f.name).join(", ")}\`;
}
console.log(hisobot([{ name: "a.jpg", size: 2048 }, { name: "b.png", size: 1024 }]));
// 2 ta fayl, 3.0 KB: a.jpg, b.png`,
      note: "Bir nechta tanlash uchun input ga [[multiple]] atributi kerak."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Filtr holatini manzil qatoriga yozib, sahifa ochilganda undan o'qiydigan ikki funksiya yoz.",
      solution: `function manzilgaYoz(holat) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(holat)) if (v) p.set(k, v);
  return p.toString() ? "?" + p : "";
}
function manzildanOqi(qator, boshlangich) {
  const p = Object.fromEntries(new URLSearchParams(qator));
  return { ...boshlangich, ...p };
}
console.log(manzilgaYoz({ q: "shum bola", turkum: "" }));             // ?q=shum+bola
console.log(manzildanOqi("?turkum=roman", { q: "", turkum: "" }));    // { q: '', turkum: 'roman' }
// Brauzerda: history.replaceState(null, "", manzilgaYoz(holat) || location.pathname);`,
      note: "[[history.replaceState]] sahifani yangilamasdan manzilni almashtiradi."
    }
  ],
  homework: {
    task: "Kitob do'koni katalogini tugat: rasm yuklash bilan yangi kitob qo'shish, filtr, qidiruv, saralash va manzilga yozilgan holat.",
    checklist: [
      "Hamma boshqaruv bitta holat obyektiga ulangan",
      "Asl massiv filtrda o'zgarmaydi",
      "Rasm turi va hajmi tekshiriladi",
      "Qidiruv oʻ va o' ni bir xil topadi",
      "Havolani nusxalab ochsang, filtr saqlanadi"
    ]
  },
  quiz: [
    {
      q: "E'londan oldin chaqirsa bo'ladigani?",
      options: [
        ["[[function f() {}]]", "Butunlay ko'tariladi."],
        ["[[const f = () => {}]]", "TDZ xatosi."],
        ["[[let f = function () {}]]", "Bu ham TDZ."]
      ],
      answer: 0
    },
    {
      q: "[[URL.createObjectURL(file)]] nima beradi?",
      options: [
        ["Vaqtinchalik manzil", "Rasm serverga ketmasdan ko'rinadi."],
        ["Serverdagi havola", "Hech narsa yuborilmadi."],
        ["Fayl hajmi", "Bu file.size."]
      ],
      answer: 0
    },
    {
      q: "Faylni serverga nima bilan yuborasan?",
      options: [
        ["FormData", "Fayl va matnlarni birga olib ketadi."],
        ["JSON.stringify", "Fayl {} bo'lib qoladi."],
        ["localStorage", "Bu serverga aloqador emas."]
      ],
      answer: 0
    },
    {
      q: "Filtrlangan natijani asl massivga yozsang?",
      options: [
        ["Qolgan elementlar yo'qoladi", "Filtrni olsang ham qaytmaydi."],
        ["Tezroq ishlaydi", "Ma'lumot yo'qotish evaziga."],
        ["Hech narsa", "Oqibati og'ir."]
      ],
      answer: 0
    },
    {
      q: "Tartib qaysi?",
      options: [
        ["filtr → saralash → sahifalash", "Sahifalash doim oxirida."],
        ["sahifalash → filtr → saralash", "Faqat bitta bet ichidan qidirib qoladi."],
        ["chizish → filtr", "Avval hisob, keyin chizish."]
      ],
      answer: 0
    }
  ],
  recap: "function to'liq ko'tariladi, let va const TDZ da. Filtrlarni bitta holatda saqla va har safar asl massivdan qayta hisobla.",
  links: [
    ["MDN: Hoisting", "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting"],
    ["MDN: Fayllar bilan ishlash", "https://developer.mozilla.org/en-US/docs/Web/API/File_API/Using_files_from_web_applications"],
    ["MDN: URLSearchParams", "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams"]
  ],
  terms: [
    ["hoisting", "E'lonlarning kod ishlashidan oldin ro'yxatga olinishi."],
    ["File", "Tanlangan fayl haqidagi obyekt."],
    ["FormData", "Fayl va maydonlarni serverga yuborish obyekti."],
    ["normalizatsiya", "Matnlarni bir xil ko'rinishga keltirish."],
    ["URLSearchParams", "Manzildagi parametrlar bilan ishlash vositasi."]
  ],
  playground: {
    task: `"Tozalash" tugmasini qo'sh: hamma filtr boshlang'ich holatga qaytsin. Narx bo'yicha yuqori chegara (range) ham qo'shib ko'r.`,
    html: `<input id="q" aria-label="Qidirish" placeholder="Qidirish">
<label><input id="bor" type="checkbox"> Faqat borlari</label>
<ul></ul>`,
    h: 200,
    js: `const mollar = [
  { nomi: "Choynak", narx: 85000, bor: true },
  { nomi: "Piyola", narx: 12000, bor: false },
  { nomi: "Lagan", narx: 140000, bor: true },
];
const holat = { q: "", bor: false };

function yangila() {
  const r = mollar.filter((m) =>
    m.nomi.toLowerCase().includes(holat.q.toLowerCase()) && (!holat.bor || m.bor));
  document.querySelector("ul").innerHTML = r.map((m) => \`<li>\${m.nomi}: \${m.narx}</li>\`).join("");
}
document.querySelector("#q").addEventListener("input", (e) => { holat.q = e.target.value; yangila(); });
document.querySelector("#bor").addEventListener("change", (e) => { holat.bor = e.target.checked; yangila(); });
yangila();`
  }
},

{
  id: "4-10",
  month: 4,
  day: 10,
  duration: "110 daqiqa",
  title: "this va OOP",
  summary: "Kodni real narsalar kabi obyektlarga ajratasan va this ning sirini yechasan.",
  goals: [
    "this qiymatini chaqiruvga qarab aytasan",
    "bind, call, apply farqini ko'rsatasan",
    "class yozib, obyekt yaratasan",
    "OOP ning to'rt tamoyilini misol bilan tushuntirasan"
  ],
  sections: [
    {
      title: "this",
      body: `[[this]] — funksiya **kim nomidan** chaqirilgani. U yozilgan joyga emas, chaqirilish usuliga bog'liq:

- [[obj.f()]] — nuqtadan oldingi obyekt
- [[f()]] — undefined (strict da)
- [[new F()]] — yangi obyekt
- arrow funksiyada — tashqaridagi this, o'ziniki yo'q`,
      analogy: `"Men" so'zi: kim gapirayotgan bo'lsa, o'shani bildiradi. Ali aytsa Ali, Lola aytsa Lola.`,
      why: "Eng ko'p xato: metodni ajratib olish yoki callback qilib berish — nuqta yo'qoladi va this ham yo'qoladi. Yechimi: arrow bilan o'rash yoki bind.",
      code: `"use strict";
const user = {
  ism: "Ali",
  salom() { return \`Men \${this?.ism}\`; },
  kechroq() {
    return [1].map(() => \`arrow: \${this.ism}\`)[0];   // tashqi this = user
  },
  strelka: () => typeof this,                        // obyektniki emas
};
console.log(user.salom());

const f = user.salom;              // nuqta yo'qoldi
console.log(f());

console.log(user.kechroq());
const lola = { ism: "Lola", salom: user.salom };
console.log(lola.salom());         // endi nuqtadan oldin lola`,
      lang: "js",
      result: `Men Ali
Men undefined
arrow: Ali
Men Lola`,
      illustration: "this-value",
      mistake: {
        lang: "js",
        bad: `btn.addEventListener("click", user.salom);   // this = btn`,
        good: `btn.addEventListener("click", () => user.salom());`,
        why: "Hodisada this — bosilgan element. Arrow ichida nuqtali chaqiruv saqlanib qoladi.",
        part: true
      }
    },
    {
      title: "bind, call va apply",
      body: `Uchalasi ham this ni qo'lda beradi:

- [[f.call(obj, a, b)]] — darhol chaqiradi, argumentlar vergul bilan
- [[f.apply(obj, [a, b])]] — darhol, argumentlar massivda
- [[f.bind(obj)]] — chaqirmaydi, bog'langan **yangi funksiya** qaytaradi`,
      analogy: `call va apply — "Lolaning nomidan hozir imzo qo'y". bind — Lola nomiga doimiy ishonchnoma: keyin istalgan paytda ishlatasan.`,
      why: "Zamonaviy kodda arrow va spread tufayli kamroq kerak bo'ladi, lekin intervyuda so'raladi va eski kodda ko'p uchraydi.",
      code: `function tanishtir(salom, belgi) {
  return \`\${salom}, men \${this.ism}\${belgi}\`;
}
const ali = { ism: "Ali" };

console.log(tanishtir.call(ali, "Salom", "!"));
console.log(tanishtir.apply(ali, ["Assalom", "."]));

const aliniki = tanishtir.bind(ali, "Hey");     // birinchi argument ham bog'landi
console.log(aliniki("?"));

const lola = { ism: "Lola", aliniki };
console.log(lola.aliniki("..."));               // bind qotirib qo'yadi`,
      lang: "js",
      result: `Salom, men Ali!
Assalom, men Ali.
Hey, men Ali?
Hey, men Ali...`,
      mistake: {
        lang: "js",
        bad: "setTimeout(user.salom.call(user), 1000);   // darhol ishlaydi",
        good: "setTimeout(user.salom.bind(user), 1000);",
        why: "call darhol chaqiradi va setTimeout ga natija tushadi. Keyinroq uchun bind yoki arrow kerak.",
        part: true
      }
    },
    {
      title: "class",
      body: `**Class** — bir xil tuzilishdagi obyektlar uchun qolip. [[constructor]] — [[new]] bilan yaratilganda ishlaydigan qism. Metodlar vergulsiz yoziladi va hamma obyektga umumiy.

[[get]] — xossadek o'qiladigan metod, [[static]] — obyektga emas, classning o'ziga tegishli.`,
      analogy: "Pechenye qolipi: qolip bitta, pechenyelar ko'p, har birining bezagi boshqa.",
      why: "Holati va harakati birga bo'lgan narsalar: savat, taymer, o'yin qahramoni. Oddiy ma'lumot uchun class shart emas, obyekt yetadi. React da hozir class komponent o'rniga funksiya yoziladi.",
      code: `class Savat {
  static valyuta = "so'm";
  mollar = [];

  constructor(egasi) {
    this.egasi = egasi;
  }
  qosh(nomi, narx, soni = 1) {
    this.mollar.push({ nomi, narx, soni });
    return this;                       // zanjirlash uchun
  }
  get jami() {
    return this.mollar.reduce((s, m) => s + m.narx * m.soni, 0);
  }
}
const s1 = new Savat("Ali");
const s2 = new Savat("Lola");
s1.qosh("Kitob", 45000, 2).qosh("Ruchka", 3000);
console.log(s1.egasi, s1.jami, Savat.valyuta);
console.log(s2.jami, s1.qosh === s2.qosh);      // metod umumiy
console.log(s1 instanceof Savat, typeof Savat);`,
      lang: "js",
      result: `Ali 93000 so'm
0 true
true function`,
      illustration: "class-instance",
      mistake: {
        lang: "js",
        bad: `class Savat {
  constructor(egasi) { egasi = egasi; }
}
const s = Savat("Ali");`,
        good: `class Savat {
  constructor(egasi) { this.egasi = egasi; }
}
const s = new Savat("Ali");`,
        why: `this bo'lmasa, qiymat obyektga yozilmaydi. new bo'lmasa, "Class constructor Savat cannot be invoked without 'new'" xatosi chiqadi.`
      }
    },
    {
      title: "OOP tamoyillari",
      body: `**OOP** (object-oriented programming) — dasturni o'zaro ishlaydigan obyektlardan qurish. To'rt tamoyili:

- **Inkapsulyatsiya** — ichini yashirib, faqat kerakli amallarni ochish
- **Abstraksiya** — murakkabni sodda buyruq ortiga olish
- **Meros** — umumiy qismni otadan olish
- **Polimorfizm** — bir xil buyruqqa har kim o'zicha javob berishi`,
      analogy: `Mashina: motor yopiq (inkapsulyatsiya), "gaz bos" yetarli (abstraksiya), yuk mashinasi ham mashina (meros), signal hammada har xil ovozda (polimorfizm).`,
      why: "Intervyu savoli. Yodlama, bitta misol bilan ko'rsat. Merosni ko'p ishlatma: ko'pincha obyekt ichiga boshqa obyektni qo'yish (**composition**, tarkib) qulayroq.",
      code: `class Hisob {
  #balans = 0;                                   // inkapsulyatsiya
  qosh(summa) {
    if (summa <= 0) throw new Error("Summa musbat bo'lsin");
    this.#balans += summa;
  }
  get balans() { return this.#balans; }          // faqat o'qish
}
class Shakl { yuza() { return 0; } }             // meros va polimorfizm
class Kvadrat extends Shakl { constructor(a) { super(); this.a = a; } yuza() { return this.a ** 2; } }
class Doira extends Shakl { constructor(r) { super(); this.r = r; } yuza() { return Math.round(Math.PI * this.r ** 2); } }

const h = new Hisob();
h.qosh(500);
console.log(h.balans);                           // abstraksiya: ichi muhim emas
console.log([new Kvadrat(4), new Doira(2)].map((s) => s.yuza()));`,
      lang: "js",
      result: `500
[ 16, 13 ]`,
      illustration: "oop-four",
      mistake: {
        lang: "js",
        bad: "hisob.balans = -1000;    // hamma o'zgartira oladi",
        good: "hisob.yech(1000);        // qoida metod ichida tekshiriladi",
        why: "Ma'lumot ochiq bo'lsa, dasturning istalgan joyi uni noto'g'ri holatga keltirib qo'yishi mumkin.",
        part: true
      }
    },
    {
      title: "Mashq: taymer class i",
      body: "Hammasini birlashtiramiz: holat, metodlar, callback va this. Shu class dan bir sahifada nechta kerak bo'lsa, shuncha mustaqil taymer yasaysan.",
      analogy: "Bitta soat chizmasidan devorga uchta soat yasab osish: biri to'xtasa, qolganlari yuraveradi.",
      why: "setInterval ichida arrow ishlatilgan: u tashqi this ni, ya'ni taymer obyektini oladi. Oddiy function bo'lsa, this yo'qolardi.",
      code: `class Taymer {
  #id = null;
  soniya = 0;
  constructor(ildiz) {
    this.ekran = ildiz.querySelector("b");
    ildiz.addEventListener("click", (e) => {
      const amal = e.target.dataset.amal;
      if (amal) this[amal]();                    // metodni nomi bilan chaqirish
    });
  }
  boshla() {
    this.toxta();
    this.#id = setInterval(() => { this.soniya++; this.chiz(); }, 1000);
  }
  toxta() { clearInterval(this.#id); }
  nol() { this.toxta(); this.soniya = 0; this.chiz(); }
  chiz() { this.ekran.textContent = this.soniya; }
}
document.querySelectorAll(".taymer").forEach((el) => new Taymer(el));`,
      lang: "js",
      demo: `<style>.taymer{display:inline-block;background:#dff1e3;padding:14px;margin:4px}b{font-size:2rem;display:block}</style><div class="taymer"><b>0</b><button type="button" data-amal="boshla">Boshla</button> <button type="button" data-amal="toxta">To'xta</button> <button type="button" data-amal="nol">Nol</button></div><div class="taymer"><b>0</b><button type="button" data-amal="boshla">Boshla</button> <button type="button" data-amal="toxta">To'xta</button> <button type="button" data-amal="nol">Nol</button></div>`,
      mistake: {
        lang: "js",
        bad: "setInterval(function () { this.soniya++; }, 1000);",
        good: "setInterval(() => { this.soniya++; }, 1000);",
        why: "Oddiy funksiyani brauzer o'zi chaqiradi va this taymerni bildirmaydi. Arrow tashqi this ni saqlaydi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "[[Togri_tortburchak]] class i: eni va bo'yi, yuza va perimetr (getter bilan), kvadratmi degan metod.",
      solution: `class Tortburchak {
  constructor(eni, boyi) {
    this.eni = eni;
    this.boyi = boyi;
  }
  get yuza() { return this.eni * this.boyi; }
  get perimetr() { return 2 * (this.eni + this.boyi); }
  kvadratmi() { return this.eni === this.boyi; }
}
const t = new Tortburchak(4, 6);
console.log(t.yuza, t.perimetr, t.kvadratmi());   // 24 20 false`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Class siz, closure bilan xuddi shunday Hisob yasa: balans yashirin, qosh va yech metodlari bor.",
      solution: `function hisobYarat(egasi) {
  let balans = 0;
  return {
    egasi,
    qosh(summa) { balans += summa; },
    yech(summa) {
      if (summa > balans) throw new Error("Mablag' yetarli emas");
      balans -= summa;
    },
    get balans() { return balans; },
  };
}
const h = hisobYarat("Ali");
h.qosh(500);
h.yech(200);
console.log(h.balans);   // 300`,
      note: "this umuman ishlatilmadi, demak u yo'qolib ham qolmaydi. Ikki yondashuv ham to'g'ri."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "O'z bind ingni yoz: [[Function.prototype.meningBind]].",
      solution: `Function.prototype.meningBind = function (kim, ...oldingi) {
  const f = this;                       // qaysi funksiyadan chaqirildi
  return (...keyingi) => f.apply(kim, [...oldingi, ...keyingi]);
};
function ayt(a, b) { return \`\${this.ism}: \${a} \${b}\`; }
console.log(ayt.meningBind({ ism: "Ali" }, "bir")("ikki"));   // Ali: bir ikki`,
      note: "Bu yerda oddiy function shart: this — chaqirilgan funksiyaning o'zi. Haqiqiy loyihada tayyor obyektlarning prototipini o'zgartirma, bu faqat mashq."
    }
  ],
  homework: {
    task: "Do'kon ilovangga Savat class ini qo'sh: qo'shish, sonini o'zgartirish, o'chirish, jami, localStorage ga saqlash.",
    checklist: [
      "Ichki massiv private (#)",
      "Jami getter orqali olinadi",
      "Noto'g'ri son uchun xato tashlanadi",
      "Metodlar DOM ga tegmaydi, chizish alohida",
      "this yo'qolib qoladigan joy yo'q"
    ]
  },
  quiz: [
    {
      q: "[[const f = user.salom; f()]] da this?",
      options: [
        ["undefined (strict da)", "Nuqta yo'q, obyekt ham yo'q."],
        ["user", "Faqat [[user.salom()]] da."],
        ["f", "Funksiya o'zi this bo'lmaydi."]
      ],
      answer: 0
    },
    {
      q: "Arrow funksiyaning this i qayerdan olinadi?",
      options: [
        ["Yozilgan joydagi tashqi hududdan", "O'ziniki yo'q."],
        ["Chaqirgan obyektdan", "Bu oddiy funksiya qoidasi."],
        ["Doim window", "Tashqi hududga bog'liq."]
      ],
      answer: 0
    },
    {
      q: "call va bind farqi?",
      options: [
        ["call darhol chaqiradi, bind yangi funksiya beradi", "Keyinroq uchun bind."],
        ["bind tezroq", "Vazifasi boshqa."],
        ["Farqi yo'q", "Natija turi har xil."]
      ],
      answer: 0
    },
    {
      q: "[[new]] nima qiladi?",
      options: [
        ["Yangi obyekt yaratib, constructor ni ishga tushiradi", "this o'sha obyekt bo'ladi."],
        ["Class ni nusxalaydi", "Class bitta qoladi."],
        ["Faylni ulaydi", "Buni import qiladi."]
      ],
      answer: 0
    },
    {
      q: "Bir xil metodga turli obyekt turlicha javob beradi. Bu?",
      options: [
        ["Polimorfizm", "Masalan yuza() har shaklda boshqa."],
        ["Inkapsulyatsiya", "Bu ichini yashirish."],
        ["Hoisting", "Bu e'lonlar haqida."]
      ],
      answer: 0
    }
  ],
  recap: "this — kim chaqirgani. Callback da arrow ishlat. Class — qolip, new — undan obyekt. To'rt tamoyil: inkapsulyatsiya, abstraksiya, meros, polimorfizm.",
  links: [
    ["MDN: this", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this"],
    ["MDN: Class", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes"],
    ["javascript.info: bind", "https://javascript.info/bind"]
  ],
  terms: [
    ["this", "Funksiya kim nomidan chaqirilganini bildiradigan so'z."],
    ["bind / call / apply", "this ni qo'lda berish usullari."],
    ["class", "Bir xil obyektlar uchun qolip."],
    ["constructor", "new bilan yaratishda ishlaydigan metod."],
    ["getter", "Xossadek o'qiladigan metod."],
    ["static", "Classning o'ziga tegishli xossa yoki metod."],
    ["OOP", "Obyektlarga asoslangan dasturlash."],
    ["inkapsulyatsiya", "Ichki holatni yashirish."],
    ["polimorfizm", "Bir buyruqqa turlicha javob."],
    ["composition", "Obyekt ichida boshqa obyektdan foydalanish."]
  ],
  playground: {
    task: "[[yech]] metodida balansdan ko'p summa so'ralganda xato chiqar. Keyin har amalni [[tarix]] massiviga yozib bor.",
    html: "<h3>Bank hisobi</h3>",
    js: `class Hisob {
  #balans = 0;
  constructor(egasi) { this.egasi = egasi; }
  qosh(summa) { this.#balans += summa; }
  yech(summa) { this.#balans -= summa; }
  get balans() { return this.#balans; }
}

const h = new Hisob("Ali");
h.qosh(500);
h.yech(700);
console.log(h.egasi, h.balans);`
  }
},

{
  id: "4-11",
  month: 4,
  day: 11,
  duration: "90 daqiqa",
  title: "Meros",
  summary: "Bir class dan boshqasini hosil qilasan va ichki ma'lumotni himoyalaysan.",
  goals: [
    "extends bilan bola class yozasan",
    "super ni ikki xil ishlatasan",
    "Private maydon va metod yaratasan",
    "Bola class constructor qoidalarini aytasan"
  ],
  sections: [
    {
      title: "Inheritance: base va derived",
      body: `**Inheritance** (meros) — bir class boshqasining xossa va metodlarini olishi. Otasi **base** (asos) class, bolasi **derived** (hosila) class deyiladi: [[class It extends Hayvon]].

Bola otasining metodini **override** qilishi (o'zinikiga almashtirishi) mumkin.`,
      analogy: "Oila retsepti: bobodan qolgan osh retsepti asos, sen unga bedana qo'shib o'zingnikini yaratasan. Asli ham joyida.",
      why: `"Bu ... ning bir turi" degan gap to'g'ri chiqsa: It — hayvonning turi. "Mashina — motorning turi" noto'g'ri, bu yerda motor mashina **ichida**.`,
      code: `class Hayvon {
  constructor(ism) { this.ism = ism; }
  ovoz() { return "..."; }
  tanishtir() { return \`\${this.ism}: \${this.ovoz()}\`; }   // bolanikini chaqiradi
}
class It extends Hayvon {
  ovoz() { return "Vov"; }                  // override
  olibKel() { return \`\${this.ism} to'pni keltirdi\`; }
}
class Mushuk extends Hayvon {
  ovoz() { return "Miyov"; }
}
const olapar = new It("Olapar");
console.log(olapar.tanishtir(), "|", new Mushuk("Mosh").tanishtir());
console.log(olapar.olibKel());
console.log(olapar instanceof It, olapar instanceof Hayvon);`,
      lang: "js",
      result: `Olapar: Vov | Mosh: Miyov
Olapar to'pni keltirdi
true true`,
      illustration: "inheritance",
      mistake: {
        lang: "js",
        bad: "class Savat extends Mahsulot { }   // savat mahsulot emas",
        good: `class Savat {
  mahsulotlar = [];                // savat ichida mahsulotlar bor
}`,
        why: `Meros faqat kodni tejash uchun emas. "Turi" munosabati bo'lmasa, tarkib (composition) ishlat.`
      }
    },
    {
      title: "super",
      body: "[[super(...)]] — bola constructor ida ota constructor ini chaqirish. U [[this]] dan **oldin** turishi shart. [[super.metod()]] — ota metodini chaqirib, ustiga qo'shish.",
      analogy: "Yangi qavat qurish: avval birinchi qavat (super) turishi kerak, keyin ikkinchisini (this) qurasan.",
      why: "Metodni butunlay almashtirmasdan kengaytirish uchun: ota qilgan ishni takror yozmaysan.",
      code: `class Xodim {
  constructor(ism, maosh) { this.ism = ism; this.maosh = maosh; }
  malumot() { return \`\${this.ism}, \${this.maosh}\`; }
}
class Dasturchi extends Xodim {
  constructor(ism, maosh, til) {
    super(ism, maosh);                     // avval ota
    this.til = til;                        // keyin o'zi
  }
  malumot() { return \`\${super.malumot()}, \${this.til}\`; }
}
console.log(new Dasturchi("Lola", 9000, "JS").malumot());

class Xato extends Xodim { constructor(t) { this.til = t; } }
try { new Xato("JS"); } catch (x) { console.log(x.name + ":", x.message.slice(0, 40) + "..."); }`,
      lang: "js",
      result: `Lola, 9000, JS
ReferenceError: Must call super constructor in derived c...`,
      mistake: {
        lang: "js",
        bad: `class Xodim {
  constructor(ism) { this.ism = ism; }
}

constructor(ism, til) {
  this.til = til;
  super(ism);
}`,
        good: `class Xodim {
  constructor(ism) { this.ism = ism; }
}

class Dasturchi extends Xodim {
  constructor(ism, til) {
    super(ism);
    this.til = til;
  }
}`,
        why: "super gacha this hali mavjud emas: obyektni ota yaratadi."
      }
    },
    {
      title: "Private maydonlar",
      body: `[[#nom]] — faqat class ichida ko'rinadigan maydon. Tashqaridan [[hisob.#balans]] yozilsa, SyntaxError: kod umuman ishga tushmaydi. Metod ham private bo'la oladi: [[#tekshir()]].

Eski kodda [[_balans]] ko'rasan: bu faqat kelishuv, haqiqiy himoya emas.`,
      analogy: `Bankomat: pul qutisi ichkarida, senga faqat tugmalar ochiq. Pastki chiziq esa "iltimos, tegmang" degan yozuv: tegsa bo'ladi.`,
      why: "Qoidasi buzilmasligi kerak bo'lgan holat uchun: balans manfiy bo'lmasin, son faqat metod orqali o'zgarsin.",
      code: `class Hisob {
  #balans = 0;
  _eski = "kelishuv";
  #tekshir(summa) {
    if (summa > this.#balans) throw new Error("Mablag' yetarli emas");
  }
  qosh(s) { this.#balans += s; return this; }
  yech(s) { this.#tekshir(s); this.#balans -= s; return this; }
  get balans() { return this.#balans; }
}
const h = new Hisob().qosh(500);
console.log(h.balans, h._eski, h["#balans"]);
h.balans = 99999;                          // getter bor, setter yo'q: ta'sir qilmaydi
console.log(h.balans);
try { h.yech(900); } catch (x) { console.log(x.message); }
console.log(JSON.stringify(h));            // private maydon chiqmaydi`,
      lang: "js",
      result: `500 kelishuv undefined
500
Mablag' yetarli emas
{"_eski":"kelishuv"}`,
      illustration: "private-fields",
      mistake: {
        lang: "js",
        bad: `class Hisob {
  constructor() { this.#balans = 0; }   // e'lon qilinmagan
}`,
        good: `class Hisob {
  #balans = 0;
  constructor() { console.log(this.#balans); }
}`,
        why: "Private maydon class tanasida oldindan e'lon qilinishi shart, aks holda SyntaxError."
      }
    },
    {
      title: "Bola classda constructor bo'lmasa",
      body: `Bola constructor yozmasa, JavaScript o'zi shunday qo'yadi: [[constructor(...args) { super(...args); }]]. Ya'ni ota constructor i hamma argument bilan ishlaydi.

Demak, qo'shimcha maydon kerak bo'lmasa, constructor yozish shart emas.`,
      analogy: `Bola "o'zim bilaman" demasa, uyda otasining tartibi amal qiladi.`,
      why: "Bo'sh constructor yozib qo'yish xato: [[constructor() {}]] desang, super chaqirilmagani uchun ReferenceError chiqadi.",
      code: `class Hayvon {
  constructor(ism, yosh) {
    this.ism = ism;
    this.yosh = yosh;
    console.log("Ota constructor ishladi");
  }
}
class It extends Hayvon {}               // constructor yo'q
const a = new It("Olapar", 3);
console.log(a);

class Mushuk extends Hayvon {
  jon = 9;                                // maydon constructorsiz ham qo'shiladi
}
console.log(new Mushuk("Mosh", 2).jon);`,
      lang: "js",
      result: `Ota constructor ishladi
It { ism: 'Olapar', yosh: 3 }
Ota constructor ishladi
9`,
      mistake: {
        lang: "js",
        bad: `class Hayvon {
  constructor(ism) { this.ism = ism; }
}

class It extends Hayvon {
  constructor() {}
}`,
        good: `class Hayvon {
  constructor(ism) { this.ism = ism; }
}

class It extends Hayvon {}`,
        why: "Hech narsa qo'shmaydigan constructor ni yozma. Yozsang, birinchi qatori super bo'lsin."
      }
    },
    {
      title: "Ota classning private metodi bolada ishlamaydi",
      body: `Private — **shu class uchun**. Bola ham begona hisoblanadi: [[this.#maydon]] deb otanikiga yetolmaydi, SyntaxError chiqadi.

Bolaga kerak bo'lsa, ota ochiq metod yoki getter beradi. Shu metod ichida private maydon bemalol ishlaydi.`,
      analogy: "Otaning seyfi: farzand uydagi hamma narsani ishlatadi, seyf kodini esa bilmaydi. Pul kerak bo'lsa, otasidan so'raydi.",
      why: `Boshqa tillarda "protected" (faqat bolalarga ochiq) bor, JavaScript da yo'q. O'rniga [[_nom]] kelishuvi ishlatiladi.`,
      code: `class Ota {
  #sir = 42;
  #hisobla() { return this.#sir * 2; }
  natija() { return this.#hisobla(); }         // ochiq eshik
  static bormi(o) { return #sir in o; }        // tekshirish
}
class Bola extends Ota {
  kor() { return this.natija() + 1; }          // ochiq metod orqali: mumkin
}
const b = new Bola();
console.log(b.kor(), Ota.bormi(b));

try {
  new Function("Ota", "return class extends Ota { kor() { return this.#hisobla(); } }")(Ota);
} catch (x) {
  console.log(x.name + ":", x.message);
}`,
      lang: "js",
      result: `85 true
SyntaxError: Private field '#hisobla' must be declared in an enclosing class`,
      mistake: {
        lang: "js",
        bad: `class Ota {
  #hisobla() { return 42; }
  natija() { return this.#hisobla(); }
}

class Bola extends Ota {
  kor() { return this.#hisobla(); }   // SyntaxError
}`,
        good: `class Ota {
  #hisobla() { return 42; }
  natija() { return this.#hisobla(); }
}

class Bola extends Ota {
  kor() { return this.natija(); }
}`,
        why: "Private nom bola class ichida e'lon qilinmagan hisoblanadi. Bola o'zining [[#hisobla]] sini yozsa, u otanikidan butunlay boshqa maydon bo'ladi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "[[Transport]] dan [[Velosiped]] va [[Avtobus]] yarat. [[malumot()]] har birida o'ziga xos qo'shimcha bilan chiqsin.",
      solution: `class Transport {
  constructor(nomi, tezlik) { this.nomi = nomi; this.tezlik = tezlik; }
  malumot() { return \`\${this.nomi}: \${this.tezlik} km/soat\`; }
}
class Velosiped extends Transport {
  malumot() { return super.malumot() + ", yoqilg'isiz"; }
}
class Avtobus extends Transport {
  constructor(nomi, tezlik, orin) { super(nomi, tezlik); this.orin = orin; }
  malumot() { return \`\${super.malumot()}, \${this.orin} o'rin\`; }
}
console.log(new Velosiped("Velo", 20).malumot());
console.log(new Avtobus("67-yo'nalish", 50, 40).malumot());`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "O'z xato class laringni yoz: asosiy [[IlovaXatosi]] va undan [[TarmoqXatosi]] (status bilan), [[TekshiruvXatosi]] (maydon bilan).",
      solution: `class IlovaXatosi extends Error {
  constructor(matn, sozlama) {
    super(matn, sozlama);
    this.name = this.constructor.name;      // class nomini o'zi oladi
  }
}
class TarmoqXatosi extends IlovaXatosi {
  constructor(status) { super(\`Server javobi: \${status}\`); this.status = status; }
}
class TekshiruvXatosi extends IlovaXatosi {
  constructor(maydon, matn) { super(matn); this.maydon = maydon; }
}
try {
  throw new TarmoqXatosi(404);
} catch (x) {
  console.log(x.name, x.status, x instanceof IlovaXatosi);   // TarmoqXatosi 404 true
}`,
      note: "Constructor bo'lmasa, ota constructor i ishlashi shu yerda ham foydali bo'lardi: qo'shimcha maydonsiz xato uchun bitta qator yetadi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: `[[Hodisalar]] (EventEmitter) class ini yoz: [[on(nom, f)]], [[off]], [[emit(nom, ...args)]]. Undan [[Savat]] ni meros qilib, mahsulot qo'shilganda "ozgardi" hodisasini chiqar.`,
      solution: `class Hodisalar {
  #tinglovchilar = {};
  on(nom, f) {
    (this.#tinglovchilar[nom] ??= []).push(f);
    return () => this.off(nom, f);              // bekor qilish funksiyasi
  }
  off(nom, f) {
    this.#tinglovchilar[nom] = (this.#tinglovchilar[nom] ?? []).filter((x) => x !== f);
  }
  emit(nom, ...args) {
    (this.#tinglovchilar[nom] ?? []).forEach((f) => f(...args));
  }
}
class Savat extends Hodisalar {
  mollar = [];
  qosh(m) {
    this.mollar.push(m);
    this.emit("ozgardi", this.mollar.length);   // ochiq metod orqali
  }
}
const s = new Savat();
const bekor = s.on("ozgardi", (n) => console.log("Savatda:", n));
s.qosh("kitob");
bekor();
s.qosh("ruchka");     // endi xabar chiqmaydi`,
      note: `Savat ekran haqida hech narsa bilmaydi, faqat "o'zgardim" deydi. Redux ham shunga o'xshash g'oyada ishlaydi.`
    }
  ],
  homework: {
    task: `Kichik o'yin yoki "transport ijarasi" ilovasini OOP bilan yoz: bitta asos class, kamida uch bola class, private holat.`,
    checklist: [
      `Meros faqat "turi" munosabatida`,
      "super to'g'ri joyda",
      "Kamida bitta private maydon va metod bor",
      "Bitta metod har bolada boshqacha ishlaydi",
      "Ekran bilan ishlash class lardan tashqarida"
    ]
  },
  quiz: [
    {
      q: "Bola constructor ida birinchi nima turadi?",
      options: [
        ["[[super(...)]]", "this undan keyin paydo bo'ladi."],
        ["[[this.x = x]]", "ReferenceError chiqadi."],
        ["[[return]]", "Kerak emas."]
      ],
      answer: 0
    },
    {
      q: "Bola constructor yozmasa?",
      options: [
        ["Ota constructor i hamma argument bilan ishlaydi", "JavaScript uni o'zi qo'yadi."],
        ["Obyekt bo'sh yaratiladi", "Ota maydonlari bor."],
        ["Xato chiqadi", "Xato faqat super siz constructor yozilganda."]
      ],
      answer: 0
    },
    {
      q: "Bola otaning [[#maydon]] iga yeta oladimi?",
      options: [
        ["Yo'q, faqat ochiq metod orqali", "Private shu class uchun."],
        ["Ha, bola-ku", "Private bolaga ham yopiq."],
        ["super.#maydon bilan", "Bu ham SyntaxError."]
      ],
      answer: 0
    },
    {
      q: "Override nima?",
      options: [
        ["Ota metodini bolada qayta yozish", "super.metod() bilan asli ham chaqiriladi."],
        ["Metodni o'chirish", "O'chmaydi."],
        ["Metodni private qilish", "Aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: `"Savat extends Mahsulot" nega noto'g'ri?`,
      options: [
        ["Savat mahsulotning turi emas", "Ichida mahsulotlar bor, bu tarkib."],
        ["extends faqat bir marta ishlaydi", "Bunday cheklov yo'q."],
        ["Nomlar o'xshamaydi", "Nom muhim emas."]
      ],
      answer: 0
    }
  ],
  recap: `extends — "turi" munosabati. super this dan oldin. Constructor yozmasang, otaniki ishlaydi. Private bolaga ham yopiq, ochiq metod orqali ishlatasan.`,
  links: [
    ["MDN: extends", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends"],
    ["MDN: Private elementlar", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements"],
    ["javascript.info: Meros", "https://javascript.info/class-inheritance"]
  ],
  terms: [
    ["inheritance (meros)", "Bir class ning boshqasidan xossa va metod olishi."],
    ["base class", "Asos, ota class."],
    ["derived class", "Hosila, bola class."],
    ["super", "Ota class constructor i yoki metodiga murojaat."],
    ["override", "Ota metodini bolada qayta yozish."],
    ["private (#)", "Faqat shu class ichida ko'rinadigan a'zo."]
  ],
  playground: {
    task: "[[Omonat]] class ini tugat: [[foizQosh()]] joriy balansning foizini qo'shsin. private [[#balans]] ga to'g'ridan-to'g'ri yetolmaysan, qaysi yo'l bor?",
    html: "<h3>Meros</h3>",
    js: `class Hisob {
  #balans = 0;
  qosh(s) { this.#balans += s; }
  get balans() { return this.#balans; }
}

class Omonat extends Hisob {
  constructor(foiz) {
    super();
    this.foiz = foiz;
  }
  foizQosh() {
    // shu yerni to'ldir
  }
}
const o = new Omonat(20);
o.qosh(1000);
o.foizQosh();
console.log(o.balans, "(1200 bo'lishi kerak)");`
  }
},

{
  id: "4-12",
  month: 4,
  day: 12,
  duration: "110 daqiqa",
  title: "Set, Map, Axios",
  summary: "Yangi ma'lumot tuzilmalari, ovoz bilan boshqarish, sahifalash va JavaScript ning to'liq takrori.",
  goals: [
    "?? ni || dan farqlaysan",
    "Set va Map ni o'rnida ishlatasan",
    "Babel nima qilishini tushuntirasan",
    "Axios bilan so'rov yuborasan",
    "Pagination yozasan"
  ],
  sections: [
    {
      title: "?? operatori",
      body: `**Nullish coalescing** ([[??]]) — chap tomoni [[null]] yoki [[undefined]] bo'lsagina o'ngini oladi. 0, bo'sh matn va false haqiqiy qiymat hisoblanadi.

[[??=]] — bo'sh bo'lsa yozib qo'yish.`,
      analogy: `"Uyda choy qolmagan bo'lsa, ol." 0 gramm qolgani ma'lum bo'lsa — bu javob, "bilmayman" (null) emas.`,
      why: "Sozlama va server ma'lumotida deyarli doim || o'rniga ?? kerak. Ikkisini qavssiz aralashtirib bo'lmaydi: SyntaxError.",
      code: `const sozlama = { ovoz: 0, nom: "", tema: null };

console.log(sozlama.ovoz || 50, sozlama.ovoz ?? 50);
console.log(sozlama.nom || "Mehmon", JSON.stringify(sozlama.nom ?? "Mehmon"));
console.log(sozlama.tema ?? "light", sozlama.til ?? "uz");

sozlama.tema ??= "dark";
sozlama.ovoz ??= 100;          // 0 qoladi
console.log(sozlama);
console.log((null || undefined) ?? "zaxira");`,
      lang: "js",
      result: `50 0
Mehmon ""
light uz
{ ovoz: 0, nom: '', tema: 'dark' }
zaxira`,
      mistake: {
        lang: "js",
        bad: `const a = 0, b = null, c = "zaxira";

const x = a || b ?? c;     // SyntaxError`,
        good: `const a = 0, b = null, c = "zaxira";

const x = (a || b) ?? c;`,
        why: "Til qaysi biri avval ekanini taxmin qilmaydi, qavs bilan o'zing aytasan."
      }
    },
    {
      title: "Set",
      body: `**Set** — faqat noyob qiymatlar to'plami. [[add]], [[has]], [[delete]], [[size]]. Massivga — [[[...set]]].

Yangi metodlari: [[union]] (birlashma), [[intersection]] (kesishma), [[difference]] (ayirma).`,
      analogy: `Mehmonlar daftari: bir odam ikki marta yozilmaydi va "bormi?" degan savolga darhol javob beriladi.`,
      why: `Takrorlarni yo'qotish va tez-tez "bormi?" deb tekshirish uchun: [[has]] katta to'plamda ham massivdagi [[includes]] dan ancha tez.`,
      code: `const tanlangan = new Set([3, 7]);
tanlangan.add(9).add(7);                      // 7 takror, qo'shilmaydi
console.log(tanlangan, tanlangan.size, tanlangan.has(3));

tanlangan.delete(3);
console.log([...tanlangan]);
console.log(new Set("banan").size);

const men = new Set(["css", "js", "git"]);
const ish = new Set(["js", "react", "git"]);
const umumiy = [...ish].filter((x) => men.has(x));
const yetishmaydi = [...ish].filter((x) => !men.has(x));
console.log(umumiy, yetishmaydi);`,
      lang: "js",
      result: `Set(3) { 3, 7, 9 } 3 true
[ 7, 9 ]
3
[ 'js', 'git' ] [ 'react' ]`,
      mistake: {
        lang: "js",
        bad: `const s = new Set([1, 2]);
console.log(s[0], s.length);   // undefined undefined`,
        good: `const s = new Set([1, 2]);
console.log([...s][0], s.size);`,
        why: "Set da indeks ham, length ham yo'q. Tartib raqami kerak bo'lsa, massiv ishlat."
      }
    },
    {
      title: "Map va uning bo'ylab yurish",
      body: `**Map** — kalit-qiymat juftlari. Obyektdan farqi: kalit **istalgan tur** bo'ladi, tartib saqlanadi, [[size]] bor. [[set]], [[get]], [[has]], [[delete]].

Yurish: [[for (const [k, v] of map)]], [[map.forEach((v, k) => ...)]], [[map.keys()]], [[map.values()]].`,
      analogy: "Garderob: raqamli jeton (kalit) berib, paltoni (qiymat) olasan. Jeton raqam ham, rangli tosh ham bo'lishi mumkin.",
      why: "Kalitlar oldindan noma'lum yoki tez-tez qo'shib-o'chirilsa — Map. Aniq maydonli yozuv (ism, yosh) — obyekt. Map ni JSON ga to'g'ridan-to'g'ri aylantirib bo'lmaydi.",
      code: `const narxlar = new Map([["olma", 12000], ["anor", 25000]]);
narxlar.set("uzum", 18000).set("olma", 13000);     // mavjudini yangiladi

console.log(narxlar.get("olma"), narxlar.get("nok"), narxlar.size);
for (const [nomi, narx] of narxlar) console.log(nomi, narx);

const ali = { ism: "Ali" };
const tashrif = new Map([[ali, 1]]);               // obyekt kalit
tashrif.set(ali, tashrif.get(ali) + 1);
console.log(tashrif.get(ali));

console.log(Object.fromEntries(narxlar));          // JSON uchun
console.log([...narxlar].sort((a, b) => a[1] - b[1])[0]);`,
      lang: "js",
      result: `13000 undefined 3
olma 13000
anor 25000
uzum 18000
2
{ olma: 13000, anor: 25000, uzum: 18000 }
[ 'olma', 13000 ]`,
      illustration: "set-map",
      mistake: {
        lang: "js",
        bad: `const m = new Map();
m["olma"] = 100;
console.log(m.size);   // 0`,
        good: `const m = new Map();
m.set("olma", 100);
console.log(m.size);   // 1`,
        why: "Qavs bilan yozsang, u oddiy xossa bo'lib qoladi va Map ichiga tushmaydi."
      }
    },
    {
      title: "Babel",
      body: `**Babel** — yangi JavaScript ni eski brauzerlar tushunadigan ko'rinishga o'giradigan dastur (**transpiler**). JSX ni ham oddiy JavaScript ga aylantiradi.

Yangi **metodlar** (masalan [[toSorted]]) uchun o'girish yetmaydi, ular **polyfill** (yetishmagan funksiyaning qo'lda yozilgan nusxasi) bilan qo'shiladi.`,
      analogy: "Tarjimon: zamonaviy so'zlar bilan yozilgan xatni bobo tushunadigan tilda qayta yozib beradi. Ma'nosi o'sha.",
      why: "Hozir uni alohida o'rnatish kam uchraydi: Vite va Next.js ichida shunday vositalar (esbuild, SWC) tayyor. Lekin nima uchun kerakligini bilish kerak.",
      code: `// Sen yozgan kod:
const user = { ism: "Ali" };
const salom = (ism = "mehmon") => \`Salom, \${ism}\`;
const shahar = user?.manzil?.shahar ?? "noma'lum";`,
      lang: "js",
      result: `Babel chiqargan kod (soddalashtirilgan):

var user = { ism: "Ali" };
var salom = function (ism) {
  if (ism === void 0) ism = "mehmon";
  return "Salom, " + ism;
};
var m = user == null ? void 0 : user.manzil;
var shahar = (m == null ? void 0 : m.shahar) != null ? m.shahar : "noma'lum";`,
      mistake: {
        lang: "text",
        bad: "Babel o'rnatdim, demak hamma yangi metod eski brauzerda ham bor",
        good: `Yozuv (=>, ?.)   → Babel o'giradi
Metod (toSorted) → polyfill kerak
Tekshirish       → caniuse.com`,
        why: "Babel yozuvni o'giradi, brauzerda yo'q funksiyani esa yaratib bermaydi."
      }
    },
    {
      title: "SpeechRecognition",
      body: "**SpeechRecognition** — brauzerda nutqni matnga aylantirish. Hozir u [[webkitSpeechRecognition]] nomi bilan asosan Chrome va Safari da ishlaydi, Firefox da yo'q. Mikrofonga ruxsat va https kerak.",
      analogy: "Diktant: sen gapirasan, kotib yozib boradi. Ba'zan noto'g'ri eshitadi, shuning uchun matnni tuzatish imkonini qoldir.",
      why: "Ovozli qidiruv va qo'li band odamlar uchun qulay. Doim yozish imkoniyati ham bo'lsin. Chrome nutqni serverga yuboradi: maxfiy gaplar uchun ishlatma. O'zbek tili ([[uz-UZ]]) sifati brauzerga bog'liq.",
      code: `const Tanish = window.SpeechRecognition ?? window.webkitSpeechRecognition;
const tugma = document.querySelector("button");
const matn = document.querySelector("p");

if (!Tanish) {
  matn.textContent = "Brauzering ovozni tanimaydi. Matnni yozib kirit.";
  tugma.disabled = true;
} else {
  const tanish = new Tanish();
  tanish.lang = "uz-UZ";
  tanish.interimResults = true;                      // oraliq natijalar
  tanish.addEventListener("result", (e) => {
    matn.textContent = [...e.results].map((r) => r[0].transcript).join(" ");
  });
  tanish.addEventListener("error", (e) => { matn.textContent = \`Bo'lmadi: \${e.error}\`; });
  let yozyapti = false;                              // ikki marta start() xato beradi
  tanish.addEventListener("end", () => { yozyapti = false; });
  tugma.addEventListener("click", () => {
    if (yozyapti) return;
    yozyapti = true;
    tanish.start();
  });
}`,
      lang: "js",
      demoH: 110,
      demo: `<button type="button">Gapirish</button><p>Haqiqiy saytda tugma mikrofonga ruxsat so'raydi. Bu misol oynasida mikrofon yopiq.</p>`,
      mistake: {
        lang: "js",
        bad: "const t = new SpeechRecognition();   // Chrome: is not defined",
        good: `const Tanish = window.SpeechRecognition ?? window.webkitSpeechRecognition;
if (Tanish) { const t = new Tanish(); }`,
        why: "Yangi imkoniyatdan oldin u bor-yo'qligini tekshirish **feature detection** deyiladi. Bo'lmasa, boshqa yo'l taklif qil."
      }
    },
    {
      title: "Axios",
      body: "**Axios** — so'rov yuborish kutubxonasi. fetch dan qulayliklari: JSON ni o'zi aylantiradi ([[data]]), 4xx va 5xx da o'zi xato tashlaydi, umumiy sozlama va **interceptor** (har so'rovdan oldin ishlaydigan tekshiruvchi) bor.",
      analogy: "fetch — oddiy pichoq, axios — oshxona kombayni. Kichik ishga pichoq yetadi.",
      why: "Loyiha katta, so'rov ko'p, token hamma joyda kerak bo'lsa, qulay. Bir-ikki so'rov uchun qo'shimcha kutubxona o'rnatish shart emas.",
      code: `import axios from "axios";                // npm install axios

const api = axios.create({ baseURL: "https://dummyjson.com", timeout: 5000 });

api.interceptors.request.use((sozlama) => {   // har so'rovga token
  const token = sessionStorage.getItem("token");
  if (token) sozlama.headers.Authorization = \`Bearer \${token}\`;
  return sozlama;
});

async function mahsulotlar(q) {
  try {
    const { data } = await api.get("/products/search", { params: { q, limit: 5 } });
    return data.products;
  } catch (x) {
    console.log(x.response?.status ?? "Tarmoq xatosi");
    return [];
  }
}`,
      lang: "js",
      result: `fetch bilan solishtir:

fetch   → r.ok tekshir → r.json() → ma'lumot
axios   → data

GET https://dummyjson.com/products/search?q=phone&limit=5
params obyektini axios o'zi manzilga aylantiradi.`,
      mistake: {
        lang: "js",
        bad: `const r = await axios.get(url);
const data = await r.json();   // r.json is not a function`,
        good: "const { data } = await axios.get(url);",
        why: "axios javobni allaqachon obyektga aylantirgan. Xato javob esa [[x.response]] ichida bo'ladi.",
        part: true
      }
    },
    {
      title: "Pagination",
      body: `**Pagination** — uzun ro'yxatni betlarga bo'lish. Hisob: [[jamiBet = Math.ceil(soni / hajm)]], bo'lak: [[slice((bet - 1) * hajm, bet * hajm)]].

Ikki yo'l bor: hamma ma'lumot brauzerda (slice) yoki server har safar bitta bet beradi ([[?page=2&limit=10]]).`,
      analogy: "Kitob: 500 bet bitta uzun qog'oz emas, varaqlab o'qiysan.",
      why: "Yuzdan ortiq yozuv bo'lsa, server tomonda bo'lish kerak: 10 000 mahsulotni yuklash foydalanuvchi trafigini sarflaydi. Filtr o'zgarganda betni 1 ga qaytarishni unutma.",
      code: `const ismlar = Array.from({ length: 23 }, (_, i) => \`O'quvchi \${i + 1}\`);
const HAJM = 5;
let bet = 1;
const jamiBet = Math.ceil(ismlar.length / HAJM);
const ul = document.querySelector("ul");
const nav = document.querySelector("nav");

function och(yangi) {
  bet = Math.min(Math.max(yangi, 1), jamiBet);        // chegaradan chiqmasin
  ul.replaceChildren(...ismlar.slice((bet - 1) * HAJM, bet * HAJM).map((x) => {
    const li = document.createElement("li");
    li.textContent = x;
    return li;
  }));
  nav.replaceChildren(...Array.from({ length: jamiBet }, (_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = i + 1;
    if (i + 1 === bet) b.setAttribute("aria-current", "page");
    b.addEventListener("click", () => och(i + 1));
    return b;
  }));
}
och(1);`,
      lang: "js",
      demoH: 220,
      demo: `<style>nav button{padding:6px 12px;margin:2px}nav [aria-current]{background:#1c6f36;color:#fff}</style><ul></ul><nav aria-label="Betlar"></nav>`,
      illustration: "pagination",
      mistake: {
        lang: "js",
        bad: `filtr.addEventListener("input", () => { chiz(); });   // 5-betda qolib ketdi`,
        good: `filtr.addEventListener("input", () => { bet = 1; chiz(); });`,
        why: "Filtrdan keyin 2 ta natija qolsa, 5-bet bo'sh ko'rinadi va foydalanuvchi hech narsa topilmadi deb o'ylaydi.",
        part: true
      }
    },
    {
      title: "JavaScript to'liq takrorlash",
      body: `Ikki oyda o'tilgan narsani bitta masalada birlashtiramiz: buyurtmalar ro'yxatidan hisobot. Kodni o'qib, har qatorda qaysi mavzu ishlatilganini ayt.

React dan oldin shu beshtasi mustahkam bo'lsin: map/filter/reduce, destructuring va spread, Promise va async/await, modullar, closure.`,
      analogy: "Haydovchilikdagi oxirgi dars: har bir harakatni alohida bilasan, endi shahar bo'ylab o'zing yurasan.",
      why: "Biror qatorni tushunmasang, o'sha darsga qaytib, mashqini qayta yech. React da bu bilimlar har qatorda kerak bo'ladi.",
      code: `const buyurtmalar = [
  { id: 1, mijoz: { ism: "Ali" }, mollar: [{ nomi: "Kitob", narx: 45, soni: 2 }], sana: "2026-12-01" },
  { id: 2, mijoz: { ism: "Lola" }, mollar: [{ nomi: "Sumka", narx: 210 }, { nomi: "Kitob", narx: 45 }], sana: "2026-12-05" },
  { id: 3, mijoz: null, mollar: [], sana: "2026-11-28" },
];
const olish = async () => structuredClone(buyurtmalar);

class Hisobot {
  #royxat;
  constructor(royxat) { this.#royxat = royxat; }
  static summa = ({ mollar }) => mollar.reduce((s, { narx, soni = 1 }) => s + narx * soni, 0);

  mijozlar() {
    const map = new Map();
    for (const b of this.#royxat) {
      const ism = b.mijoz?.ism ?? "noma'lum";
      map.set(ism, (map.get(ism) ?? 0) + Hisobot.summa(b));
    }
    return [...map].toSorted(([, a], [, b]) => b - a);
  }
  mahsulotlar() { return [...new Set(this.#royxat.flatMap((b) => b.mollar.map((m) => m.nomi)))]; }
}
(async () => {
  try {
    const dekabr = (await olish()).filter((b) => /^2026-12/.test(b.sana));
    const h = new Hisobot(dekabr);
    console.log(h.mijozlar(), h.mahsulotlar());
  } catch (x) {
    console.error(x);
  }
})();`,
      lang: "js",
      result: "[ [ 'Lola', 255 ], [ 'Ali', 90 ] ] [ 'Kitob', 'Sumka' ]",
      mistake: {
        lang: "text",
        bad: `"JavaScript ni 100% bilib olay, keyin React ga o'taman"`,
        good: `Asosiy 5 mavzuni mustahkamla → React ni boshla →
kerak bo'lganda qaytib takrorla`,
        why: "Tilning hamma burchagini bilish shart emas. Asoslar mustahkam bo'lsa, qolgani loyiha davomida o'rganiladi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Gapdagi noyob so'zlar sonini va har so'z necha marta uchraganini top (Set va Map bilan).",
      solution: `const sozlar = "bir ikki bir uch ikki bir".split(" ");
console.log(new Set(sozlar).size);            // 3

const hisob = new Map();
for (const s of sozlar) hisob.set(s, (hisob.get(s) ?? 0) + 1);
console.log(hisob);   // Map(3) { 'bir' => 3, 'ikki' => 2, 'uch' => 1 }`
    },
    {
      level: "O'rta",
      lang: "js",
      task: `Betlar qatorini qisqartir: 20 bet, joriy 10 → [[[1, "…", 9, 10, 11, "…", 20]]].`,
      solution: `function betlar(joriy, jami) {
  const kerak = [...new Set([1, joriy - 1, joriy, joriy + 1, jami])]
    .filter((n) => n >= 1 && n <= jami)
    .sort((a, b) => a - b);
  return kerak.flatMap((n, i) =>
    i > 0 && n - kerak[i - 1] > 1 ? ["…", n] : [n]
  );
}
console.log(betlar(10, 20));   // [ 1, '…', 9, 10, 11, '…', 20 ]
console.log(betlar(1, 3));     // [ 1, 2, 3 ]`,
      note: "Set takrorlarni yo'qotadi: joriy 1 bo'lsa, u ikki marta yozilgan bo'lardi. flatMap har elementdan bir nechta chiqarishga imkon beradi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "**LRU kesh** yoz: hajmi cheklangan, to'lsa eng uzoq vaqt ishlatilmaganini o'chirsin. Map tartib saqlashidan foydalan.",
      solution: `class LRU {
  #map = new Map();
  constructor(hajm) { this.hajm = hajm; }
  get(k) {
    if (!this.#map.has(k)) return undefined;
    const v = this.#map.get(k);
    this.#map.delete(k);            // oxiriga ko'chirish = "yangi ishlatildi"
    this.#map.set(k, v);
    return v;
  }
  set(k, v) {
    this.#map.delete(k);
    this.#map.set(k, v);
    if (this.#map.size > this.hajm) {
      const engEski = this.#map.keys().next().value;
      this.#map.delete(engEski);
    }
  }
  get kalitlar() { return [...this.#map.keys()]; }
}
const k = new LRU(2);
k.set("a", 1); k.set("b", 2); k.get("a"); k.set("c", 3);
console.log(k.kalitlar);   // [ 'a', 'c' ]: b o'chdi`,
      note: "Katta kompaniyalar intervyularida mashhur masala."
    }
  ],
  homework: {
    task: "Oy yakuniy loyihasi: ob-havo yoki kino ilovasini portfolio darajasiga yetkaz. Qidiruv, filtr, sahifalash, sevimlilar, modal va tema bo'lsin.",
    checklist: [
      "Kod modullarga bo'lingan",
      "Sevimlilar Set yoki Map bilan boshqariladi",
      "Pagination filtr bilan to'g'ri ishlaydi",
      "Hamma so'rovda yuklanish, xato va bo'sh holat bor",
      "README, ishlab turgan havola va skrinshot bor",
      "JavaScript ning 5 asosiy mavzusini o'z so'zing bilan yozib chiqding"
    ]
  },
  quiz: [
    {
      q: `[[false ?? "x"]] natijasi?`,
      options: [
        ["[[false]]", "Faqat null va undefined almashadi."],
        [`[["x"]]`, "Buni || qilardi."],
        ["[[undefined]]", "Chap tomon aniq qiymat."]
      ],
      answer: 0
    },
    {
      q: "Set dan element sonini qanday olasan?",
      options: [
        ["[[set.size]]", "length yo'q."],
        ["[[set.length]]", "undefined qaytadi."],
        ["[[set.count()]]", "Bunday metod yo'q."]
      ],
      answer: 0
    },
    {
      q: "Kaliti obyekt bo'lishi kerak. Nima ishlatasan?",
      options: [
        ["Map", "Istalgan tur kalit bo'la oladi."],
        ["Oddiy obyekt", `Kalit "[object Object]" bo'lib qoladi.`],
        ["Massiv", "Kalitlari faqat indeks."]
      ],
      answer: 0
    },
    {
      q: "Axios 404 da nima qiladi?",
      options: [
        ["Xato tashlaydi, catch ga tushadi", "fetch dan asosiy farqi shu."],
        ["Oddiy javob qaytaradi", "Bu fetch odati."],
        ["Qayta urinadi", "O'zi qayta urinmaydi."]
      ],
      answer: 0
    },
    {
      q: "47 yozuv, betda 10 tadan. Nechta bet?",
      options: [
        ["5", "ceil(4.7) = 5."],
        ["4", "Oxirgi 7 tasi ko'rinmay qoladi."],
        ["47", "Bu yozuvlar soni."]
      ],
      answer: 0
    }
  ],
  recap: "?? 0 ni saqlaydi. Set — noyoblik, Map — istalgan kalit. Axios qulay, lekin fetch ham yetadi. Endi React ga tayyorsan.",
  links: [
    ["MDN: Set", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"],
    ["MDN: Map", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"],
    ["Axios hujjatlari", "https://axios-http.com/docs/intro"],
    ["Babel", "https://babeljs.io/docs/"]
  ],
  terms: [
    ["nullish (??)", "null yoki undefined bo'lsa, zaxirani olish."],
    ["Set", "Noyob qiymatlar to'plami."],
    ["Map", "Kaliti istalgan tur bo'lgan juftlar to'plami."],
    ["Babel", "Yangi JavaScript ni eskisiga o'giradigan dastur."],
    ["transpiler", "Kodni bir ko'rinishdan boshqasiga o'giruvchi."],
    ["polyfill", "Brauzerda yo'q funksiyaning qo'lda yozilgan nusxasi."],
    ["SpeechRecognition", "Nutqni matnga aylantirish imkoniyati."],
    ["feature detection", "Imkoniyat bor-yo'qligini tekshirish."],
    ["Axios", "So'rov yuborish kutubxonasi."],
    ["interceptor", "Har so'rov yoki javobdan oldin ishlaydigan funksiya."],
    ["pagination", "Ro'yxatni betlarga bo'lish."]
  ],
  playground: {
    task: "Betlar hajmini tanlaydigan select qo'sh (3, 5, 10). Hajm o'zgarganda bet 1 ga qaytsin.",
    html: `<ul></ul>
<button type="button" id="oldin">Oldingi</button>
<span id="holat"></span>
<button type="button" id="keyin">Keyingi</button>`,
    h: 220,
    js: `const royxat = Array.from({ length: 14 }, (_, i) => "Band " + (i + 1));
let bet = 1;
let hajm = 5;

function chiz() {
  const jami = Math.ceil(royxat.length / hajm);
  document.querySelector("ul").innerHTML =
    royxat.slice((bet - 1) * hajm, bet * hajm).map((x) => \`<li>\${x}</li>\`).join("");
  document.querySelector("#holat").textContent = \`\${bet} / \${jami}\`;
  document.querySelector("#oldin").disabled = bet === 1;
  document.querySelector("#keyin").disabled = bet === jami;
}
document.querySelector("#oldin").addEventListener("click", () => { bet--; chiz(); });
document.querySelector("#keyin").addEventListener("click", () => { bet++; chiz(); });
chiz();`
  }
}
);
