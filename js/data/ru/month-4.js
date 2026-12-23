/* Месяц 4. В тексте: [[код]] — вид кода, **текст** — жирный. */
window.COURSE.push(
{
  id: "4-1",
  month: 4,
  day: 1,
  duration: "90 daqiqa",
  title: "Scope (область видимости)",
  summary: "Точно узнаешь, где видна переменная, и ускоришь добавление множества элементов на страницу.",
  goals: [
    "Нарисуешь scope и scope chain",
    "Покажешь глубокую разницу var, let, const",
    "Различишь append, innerHTML и textContent",
    "Добавишь много элементов через fragment",
    "Объяснишь, что такое callback"
  ],
  sections: [
    {
      title: "var, let и const глубже",
      body: `[[let]] и [[const]] живут в **блоке**: кончился [[{}]] — их нет. А [[var]] знает только границу функции и вылезает из блока.

Ещё два отличия: var можно объявить повторно, а глобальный var становится свойством объекта [[window]].`,
      analogy: "let — разговор в комнате: дверь закрыта, снаружи не слышно. var — говорить громко: слышит весь этаж.",
      why: "Самая известная ловушка — var в цикле: все кнопки показывают последнее число, потому что переменная одна на всех. let на каждом круге создаёт новую копию.",
      code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 0);   // одна общая i
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 0);   // каждый раз новая j
}

var a = 1;
var a = 2;              // var: повторное объявление без ошибки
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
console.log(parol);   // осталась видна`,
        good: `if (true) { const parol = "123"; }
console.log(typeof parol);   // "undefined"`,
        why: "var вылезает из блока и сталкивается с таким же именем в другом месте. В новом коде его не используй.",
        part: true
      }
    },
    {
      title: "Scope и scope chain",
      body: `**Scope** — область, где видна переменная. Виды: глобальная (везде), функции, блока и модуля (файла).

Если переменной нет, JavaScript ищет её во внешней области, потом ещё дальше. Этот путь называется **scope chain** (цепочка областей). Цепочка зависит от места, где функция **написана**, а не где вызвана.`,
      analogy: "Искать ключи дома: сначала в своей комнате, потом в доме, потом во дворе. К соседям не идёшь.",
      why: "В двух функциях спокойно используют одно имя. Объявить внутри имя, которое есть снаружи, — это **shadowing** (затенение); чтобы не путаться, используй редко.",
      code: `const til = "uz";

function salom() {
  const ism = "Ali";
  if (true) {
    const belgi = "!";
    console.log(ism + belgi, til);     // взято из трёх областей
  }
  console.log(typeof belgi);           // блок закончился, belgi нет
}
salom();

const nom = "global";
function chop() { console.log(nom); }
function boshqa() {
  const nom = "ichki";
  chop();                               // смотрит, где написана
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
        why: "Снаружи внутрь заглянуть нельзя. Нужно значение — вынеси через return."
      }
    },
    {
      title: `"use strict"`,
      body: `[["use strict"]] — строгий режим: ловит ошибки, которые старый язык пропускал. Например, запись в необъявленную переменную станет ошибкой, а [[this]] в обычной функции будет undefined.

В модулях и class он включён сам.`,
      analogy: "Включить проверку орфографии: писать можно было и раньше, теперь ошибки подчёркнуты красным.",
      why: "В обычном [[<script>]] пиши **самой первой** строкой файла. В проектах на Vite и React отдельно писать не нужно: там модули.",
      code: `"use strict";

function sina(f) {
  try { f(); console.log("xatosiz"); }
  catch (x) { console.log(x.name + ":", x.message); }
}
sina(() => { yosh = 20; });                     // забыт const/let
sina(() => { Object.freeze({ a: 1 }).a = 2; }); // замороженный объект
sina(function () { console.log(this); });`,
      lang: "js",
      result: `ReferenceError: yosh is not defined
TypeError: Cannot assign to read only property 'a' of object '#<Object>'
undefined
xatosiz`,
      mistake: {
        lang: "js",
        bad: `function f() {
  soni = 0;      // создало глобальную переменную
}`,
        good: `"use strict";
function f() {
  let soni = 0;
}`,
        why: "В обычном режиме имя без объявления молча становится глобальным и путает всю программу. Строгий режим сразу это покажет."
      }
    },
    {
      title: "append, appendChild, innerHTML, textContent",
      body: `- [[append(...)]] — несколько вещей сразу, принимает и текст
- [[appendChild(el)]] — старый, только один элемент
- [[textContent]] — простой текст, самый безопасный
- [[innerHTML]] — читает текст как HTML и полностью заменяет старое содержимое`,
      analogy: "textContent — прочитать письмо вслух. innerHTML — выполнить приказ из письма. Не знаешь, кто написал, — не выполняй.",
      why: "Для своего фиксированного HTML innerHTML допустим. Для текста от пользователя или с сервера — textContent.",
      code: `const joy = document.querySelector("#joy");
const kiritilgan = '<img src="x" onerror="alert(1)">';   // текст злоумышленника

const p = document.createElement("p");
p.textContent = kiritilgan;                 // виден как текст, не сработает

const b = document.createElement("b");
b.textContent = "Qalin";
joy.append(p, "Oddiy matn va ", b);         // сразу несколько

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
        why: "[[+=]] на каждом круге удаляет и строит заново весь список: медленно, теряются слушатели, и опасно.",
        part: true
      }
    },
    {
      title: "DocumentFragment и template",
      body: `**DocumentFragment** — невидимая коробка в памяти. Собираешь элементы в неё и добавляешь на страницу один раз.

[[<template>]] — готовая заготовка в HTML: на странице не видна, копируется через [[content.cloneNode(true)]].`,
      analogy: "Не носить из магазина каждый товар отдельно, а собрать в тележку и один раз подойти к кассе.",
      why: "Когда добавляют сотни элементов или у карточки сложная структура. Заготовка лежит в HTML, её легко увидеть и изменить.",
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
document.querySelector("#royxat").append(fragment);   // добавлено один раз`,
      lang: "js",
      demo: `<style>#royxat{display:flex;gap:10px}article{background:#dff1e3;padding:12px}h3{margin:0}</style><div id="royxat"></div><template id="karta"><article><h3></h3><p></p></article></template>`,
      illustration: "fragment",
      mistake: {
        lang: "js",
        bad: `const nusxa = qolip.cloneNode(true);
royxat.append(nusxa);    // не видно`,
        good: `const nusxa = qolip.content.cloneNode(true);
royxat.append(nusxa);`,
        why: "Копировать надо не сам template, а его [[content]]. Иначе добавится ещё один невидимый template.",
        part: true
      }
    },
    {
      title: "Callback",
      body: "**Callback** — функция, которую передали другой функции, чтобы та вызвала её позже. Ты их уже использовал: [[addEventListener]], [[forEach]], [[setTimeout]].",
      analogy: "Оставляешь мастеру номер: «Будет готово — позвоните». Когда позвонить, решает мастер.",
      why: "Когда неизвестно, когда закончится дело, или нужно снаружи задать, «как его выполнить». Много вложенных callback ведут к **callback hell**, это решает Promise (урок 3).",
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

yetkaz("Pitsa", console.log("Keldi"));   // сработало сразу`,
        good: `const yetkaz = (taom, tayyor) => setTimeout(tayyor, 1000);

yetkaz("Pitsa", () => console.log("Keldi"));`,
        why: "Вместо callback передан результат вызова (undefined). Позже его нельзя вызвать: TypeError."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Что выведет консоль? Сначала скажи, потом проверь: снаружи [[x = 1]], внутри функции [[x = 2]], внутри блока [[x = 3]], везде log.",
      solution: `const x = 1;
function f() {
  const x = 2;
  {
    const x = 3;
    console.log(x);   // 3: ближайшая область
  }
  console.log(x);     // 2
}
f();
console.log(x);       // 1`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Напиши свою функцию [[meningForEach(arr, callback)]]. В callback пусть приходят элемент и индекс.",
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
      task: "Напиши общую функцию для рисования списка: [[chiz(ota, massiv, qolipFunksiya)]]. Она использует fragment, очищает старое и выводит сообщение для пустого массива.",
      solution: `function chiz(ota, massiv, qolipFunksiya, bosh = "Hozircha bo'sh") {
  if (massiv.length === 0) {
    ota.textContent = bosh;
    return;
  }
  const fragment = document.createDocumentFragment();
  massiv.forEach((x) => fragment.append(qolipFunksiya(x)));
  ota.replaceChildren(fragment);     // заменяет старое
}

const li = (k) => {
  const el = document.createElement("li");
  el.textContent = \`\${k.nomi}: \${k.narx}\`;
  return el;
};
const ul = document.createElement("ul");
document.body.append(ul);
chiz(ul, [{ nomi: "Alpomish", narx: 45000 }], li);`,
      note: "Функция не знает, **что** рисует, это решает callback. Поэтому подходит для любого списка."
    }
  ],
  homework: {
    task: "Перепиши каталог магазина из третьего месяца: template для карточки, fragment для добавления, а глобальных переменных как можно меньше.",
    checklist: [
      `Файл начинается с "use strict" или это модуль`,
      "Нет var",
      "Карточки сделаны из template",
      "Не используется innerHTML +=",
      "Текст пользователя выводится через textContent"
    ]
  },
  quiz: [
    {
      q: "В какую сторону ищет scope chain?",
      options: [
        ["Изнутри наружу", "Не найдёт — дойдёт до глобальной."],
        ["Снаружи внутрь", "Внутренние имена снаружи не видны."],
        ["В обе стороны", "Направление только одно."]
      ],
      answer: 0
    },
    {
      q: "Какую границу признаёт var?",
      options: [
        ["Функция", "Из блока он вылезает."],
        ["Блок", "Это знают let и const."],
        ["Имя файла", "В обычном скрипте станет глобальной."]
      ],
      answer: 0
    },
    {
      q: "Чем вывести текст пользователя?",
      options: [
        ["textContent", "Не выполнится как HTML."],
        ["innerHTML", "Есть опасность XSS."],
        ["document.write", "Старый и опасный способ."]
      ],
      answer: 0
    },
    {
      q: "Чем скопировать template?",
      options: [
        ["[[t.content.cloneNode(true)]]", "true — вместе с содержимым."],
        ["[[t.cloneNode(true)]]", "Скопируется невидимый template."],
        ["[[t.innerHTML]]", "Это даст текст, а не элемент."]
      ],
      answer: 0
    },
    {
      q: "Что такое callback?",
      options: [
        ["Функция, переданная другой функции для вызова позже", "Как в addEventListener."],
        ["Функция, вызывающая саму себя", "Это рекурсия."],
        ["Функция, которая даёт ошибку", "Не связано."]
      ],
      answer: 0
    }
  ],
  recap: "let и const живут в блоке, var — в функции. Поиск идёт изнутри наружу. Для множества элементов fragment, для чужого текста textContent.",
  links: [
    ["MDN: Scope", "https://developer.mozilla.org/en-US/docs/Glossary/Scope"],
    ["MDN: Strict mode", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode"],
    ["MDN: template", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template"]
  ],
  terms: [
    ["scope", "Область, где видна переменная."],
    ["scope chain", "Путь поиска переменной изнутри наружу."],
    ["shadowing", "Когда внутреннее имя закрывает такое же внешнее."],
    [`"use strict"`, "Режим, который строже ловит ошибки."],
    ["DocumentFragment", "Невидимая коробка, куда собирают элементы."],
    ["callback", "Функция, переданная другой функции для вызова позже."]
  ],
  playground: {
    task: "Замени [[var]] на [[let]] и проверь, что каждая кнопка показывает своё число. Объясни причину через scope.",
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
  title: "Функциональный подход",
  summary: "Напишешь чистый читаемый код и одним слушателем справишься с сотнями кнопок.",
  goals: [
    "Выберешь хорошее имя",
    "Скажешь, что такое чистая функция",
    "Объяснишь first-class и higher-order",
    "Используешь event delegation",
    "Уместно применишь break и continue"
  ],
  sections: [
    {
      title: "Принципы дизайна кода",
      body: `Дизайн кода — писать так, чтобы его было легко менять. Три простых принципа:

- **DRY** — не повторяйся
- **KISS** (keep it simple) — делай просто
- **Одна задача** — одна функция делает одно дело

**Чистая функция** (pure function) на одинаковый вход всегда даёт одинаковый ответ и ничего не меняет снаружи.`,
      analogy: "Нож, ножницы, открывашка на кухне: каждый хорошо делает одно дело. А инструмент «всё в одном» всё делает плохо.",
      why: "Расчёты выноси в чистую функцию, работу с DOM — в отдельную. Чистую функцию можно проверить и без браузера.",
      code: `// Нечистая: зависит от внешней переменной и меняет её
let jami = 0;
function qosh(narx) { jami += narx; return jami; }
console.log(qosh(100), qosh(100));        // вход один, ответы разные

// Чистая: всё приходит из параметров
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
  // проверяет, форматирует, отправляет на сервер,
  // показывает сообщение и очищает форму
}`,
        good: `function tekshir(user) { return user.ism !== ""; }
function formatla(user) { return { ...user, ism: user.ism.trim() }; }
function saqla(user) { if (tekshir(user)) yubor(formatla(user)); }`,
        why: "Если, описывая функцию, часто говоришь «и», пора её делить.",
        part: true
      }
    },
    {
      title: "Имена переменных",
      body: `Имя должно отвечать на вопрос: что это? Логическое — с [[is]], [[has]] ([[isOpen]]; в узбекском с «-mi»: [[bormi]]), массив — во множественном числе ([[users]]), функция — глагол ([[getUser]], [[hisobla]]).

Неизменная настройка — БОЛЬШИМИ_БУКВАМИ: [[MAX_URINISH]].`,
      analogy: "Банки на кухне: если написано «соль», открывать и проверять не нужно.",
      why: "В командах имена обычно английские. Выбери в проекте один язык. Короткое имя вроде [[i]] в цикле хорошо только в очень маленькой области.",
      code: `// Плохо: непонятно, что это
const d = [{ n: "Ali", a: true }];
const x = d.filter((e) => e.a);

// Хорошо: понятно без комментария
const users = [{ name: "Ali", isActive: true }];
const activeUsers = users.filter((user) => user.isActive);

console.log(x.length === activeUsers.length);`,
      lang: "js",
      result: "true",
      mistake: {
        lang: "js",
        bad: "let data2, tmpNew, flag, narsa;",
        good: "let filteredBooks, draftOrder, isLoading, selectedCity;",
        why: "[[data]], [[flag]], [[tmp]] подходят к чему угодно, а значит, ничего не говорят."
      }
    },
    {
      title: "Функции first-class и higher-order",
      body: "В JavaScript функция — **first-class**: как обычное значение, её записывают в переменную, передают аргументом, возвращают. Функция, которая принимает или возвращает функцию, называется **higher-order**.",
      analogy: "Функция — листок с инструкцией: его можно держать на столе, отдать другому или написать и вернуть новый.",
      why: "Общую работу пишешь один раз, а различие передаёшь функцией. На этой идее построены хуки React и методы массивов.",
      code: `const ikkilantir = (x) => x * 2;          // как значение
const amallar = { ikkilantir, kvadrat: (x) => x ** 2 };

function takrorla(n, ish) {               // принимает функцию
  for (let i = 0; i < n; i++) ish(i);
}
takrorla(2, (i) => console.log("aylanish", i));

function kopaytiruvchi(k) {               // возвращает функцию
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
        why: "map передаёт функции три аргумента: элемент, индекс, массив. parseInt принимает индекс за систему счисления."
      }
    },
    {
      title: "Event bubbling и delegation",
      body: `Событие начинается на нажатом элементе и поднимается к родителям. Это **bubbling** (всплытие).

**Delegation** — поставить один слушатель не каждой кнопке, а родителю и через [[event.target.closest("...")]] определить, что нажали.`,
      analogy: "Не охранник у каждой квартиры, а один у входа: он видит, кто прошёл.",
      why: "Элементы, добавленные позже, тоже работают сами. Для списков, таблиц, карточек всегда выбирай этот способ. Остановить всплытие — [[stopPropagation()]], нужно очень редко.",
      code: `const royxat = document.querySelector("ul");
let id = 3;

royxat.addEventListener("click", (event) => {
  const tugma = event.target.closest("button");
  if (!tugma) return;                          // нажали не на кнопку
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
        bad: `if (event.target.className === "ochir") ochir();   // если нажать на иконку внутри, не сработает`,
        good: `if (event.target.closest(".ochir")) ochir();`,
        why: "Если внутри кнопки иконка, target — сама иконка. А closest идёт вверх и находит кнопку.",
        part: true
      }
    },
    {
      title: "map, reduce, filter, forEach: что выбрать",
      body: `Все четыре ты знаешь. Теперь как выбрать:

- Новый массив той же длины — map
- Меньше элементов — filter
- Один результат — reduce
- Просто сделать дело — forEach`,
      analogy: "Выбор транспорта: рядом — пешком, по городу — автобус, в другую страну — самолёт. Довезут все, но у каждого своё место.",
      why: "Не запихивай несколько шагов в один reduce: цепочку filter и map читать легче. Разница в скорости заметна только на огромных списках (сотни тысяч).",
      code: `const buyurtmalar = [
  { shahar: "Toshkent", summa: 120, tolangan: true },
  { shahar: "Buxoro", summa: 80, tolangan: false },
  { shahar: "Toshkent", summa: 200, tolangan: true },
];
const tolangan = buyurtmalar.filter((b) => b.tolangan);
console.log("Jami:", tolangan.reduce((s, b) => s + b.summa, 0));

const guruh = Object.groupBy(buyurtmalar, (b) => b.shahar);   // новый метод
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
        why: "map вместо forEach сбивает читателя: он ищет новый массив."
      }
    },
    {
      title: "break и continue",
      body: "[[break]] останавливает цикл полностью. [[continue]] пропускает только этот круг и идёт к следующему. Во вложенном цикле внешний можно остановить через **label** (метку).",
      analogy: "Чтение книги: continue — пропустить главу, break — закрыть книгу.",
      why: "Чтобы не смотреть остальное, когда нужное найдено. Внутри forEach не работает: бери for...of.",
      code: `const sonlar = [4, 7, -1, 9, 12];

for (const n of sonlar) {
  if (n < 0) continue;        // пропусти отрицательные
  if (n > 10) break;          // больше 10 — остановись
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
        why: "Стрелка внутри forEach — отдельная функция, а не цикл. break там — ошибка записи."
      }
    },
    {
      title: "Как работает веб: внутри браузера",
      body: `Запрос и ответ ты видел в первом месяце. Теперь что происходит после прихода HTML:

- из HTML строится дерево **DOM**, из CSS — **CSSOM**
- вместе они дают **render tree** (дерево для рисования)
- **Layout** — расчёт размеров и мест, **paint** — закраска, **composite** — сборка слоёв

Скрипт без [[defer]] останавливает этот процесс.`,
      analogy: "Спектакль: сценарий (DOM) и костюмы (CSSOM) соединяются, на сцене размечают места (layout), включают свет (paint).",
      why: "Layout дорогой: если анимировать [[width]] или [[top]], он считается на каждом кадре. transform и opacity используют только последний этап, поэтому плавные.",
      code: `const quti = document.querySelector(".quti");

// Сначала всё прочитай, потом пиши
const eni = quti.offsetWidth;            // чтение: нужен layout
quti.style.transform = \`translateX(\${eni}px)\`;
quti.textContent = \`\${eni}px surildi\`;`,
      lang: "js",
      demoH: 110,
      demo: `<style>.quti{width:140px;padding:14px;background:#bfe3c8;transition:transform 1s}</style><div class="quti">Quti</div>`,
      mistake: {
        lang: "js",
        bad: `for (const el of elementlar) {
  el.style.width = ota.offsetWidth + "px";  // пересчёт каждый раз
}`,
        good: `const eni = ota.offsetWidth;
for (const el of elementlar) el.style.width = eni + "px";`,
        why: "Если чередовать чтение и запись, браузеру придётся пересчитывать layout на каждом круге.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Напиши [[birMarta(f)]]: сколько бы ни вызывали возвращённую функцию, f сработает только в первый раз.",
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
      task: "Напиши [[pipe(...f)]], который соединяет функции: [[pipe(a, b, c)(x)]] = c(b(a(x))).",
      solution: `const pipe = (...funksiyalar) => (x) =>
  funksiyalar.reduce((qiymat, f) => f(qiymat), x);

const tozala = (s) => s.trim();
const kichik = (s) => s.toLowerCase();
const slug = (s) => s.replaceAll(" ", "-");

console.log(pipe(tozala, kichik, slug)("  Front End Kursi "));   // front-end-kursi`,
      note: "Начальное значение x, каждая функция берёт результат предыдущей."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: `Напиши этот код чисто: [[function f(a){let r=[];for(let i=0;i<a.length;i++){if(a[i].t==1&&a[i].p>0){r.push(a[i].n+" - "+a[i].p*0.9)}}return r}]]. Исправь имена, раздели на части.`,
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
      note: "«Магические числа» 0.9 и 1 получили имена. Изменится скидка — правишь одно место."
    }
  ],
  homework: {
    task: "Перепиши список дел в функциональном стиле: чистые функции в отдельном файле, работа с DOM отдельно, слушатель один.",
    checklist: [
      "В списке только один слушатель click",
      "Функции расчётов чистые",
      "Логические имена с is или has",
      "Ни одна функция не длиннее 20 строк",
      "У магических чисел есть имена"
    ]
  },
  quiz: [
    {
      q: "Какая функция чистая?",
      options: [
        ["[[(a, b) => a + b]]", "Зависит только от входа."],
        ["[[() => Math.random()]]", "Каждый раз другой ответ."],
        ["[[(x) => { jami += x; }]]", "Меняет внешнее значение."]
      ],
      answer: 0
    },
    {
      q: "Главная польза delegation?",
      options: [
        ["Работают и элементы, добавленные позже", "Слушатель стоит на родителе."],
        ["Страница становится красивее", "К виду не относится."],
        ["Событие полностью исчезает", "Наоборот, его ловят."]
      ],
      answer: 0
    },
    {
      q: "[[event.target]] оказался иконкой. Как найти кнопку?",
      options: [
        [`[[event.target.closest("button")]]`, "Ищет вверх."],
        ["[[event.target.children]]", "Это смотрит внутрь."],
        [`[[document.querySelector("button")]]`, "Всегда даёт первую кнопку."]
      ],
      answer: 0
    },
    {
      q: "Что делает continue?",
      options: [
        ["Переходит к следующему кругу", "Остальные строки в этот раз пропускаются."],
        ["Останавливает цикл", "Это break."],
        ["Выходит из функции", "Это return."]
      ],
      answer: 0
    },
    {
      q: "Какое имя лучше?",
      options: [
        ["[[isLoading]]", "Сразу видно, что значение логическое."],
        ["[[flag1]]", "Непонятно, флаг чего."],
        ["[[data]]", "data — это всё что угодно."]
      ],
      answer: 0
    }
  ],
  recap: "Пиши маленькие чистые функции с хорошими именами. Событие поднимается вверх, поэтому хватит одного слушателя на родителе.",
  links: [
    ["MDN: Event bubbling", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling"],
    ["javascript.info: Delegation", "https://javascript.info/event-delegation"],
    ["MDN: closest", "https://developer.mozilla.org/en-US/docs/Web/API/Element/closest"]
  ],
  terms: [
    ["чистая функция (pure)", "Функция, которая на одинаковый вход даёт одинаковый ответ и не влияет на внешнее."],
    ["KISS", "Принцип «делай просто»."],
    ["функция first-class", "Функция, которую используют как значение."],
    ["функция higher-order", "Функция, которая принимает или возвращает функцию."],
    ["bubbling", "Подъём события изнутри наружу."],
    ["event delegation", "Способ поставить слушатель на родителя."],
    ["render tree", "Дерево элементов, которое рисует браузер."],
    ["layout / paint", "Этапы расчёта размеров и закраски."]
  ],
  playground: {
    task: "Delegation есть. Проверь, что удаляются и пункты, добавленные кнопкой «Yangi» («новый»). Потом сделай, чтобы нажатие на **текст** пункта его отмечало.",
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
  title: "Хранение и Promise",
  summary: "Сохранишь данные в браузере и научишься работать с ответом, который придёт в будущем.",
  goals: [
    "Превратишь объект в JSON и обратно",
    "Объяснишь ошибку TDZ",
    "Запомнишь настройку через localStorage",
    "Назовёшь три состояния Promise"
  ],
  sections: [
    {
      title: "JSON: stringify и parse",
      body: `**JSON** (JavaScript Object Notation) — способ записать данные текстом. На этом языке общаются сервер и браузер. [[JSON.stringify(obj)]] — из объекта текст, [[JSON.parse(matn)]] — из текста объект.

В JSON ключи в кавычках, комментариев нет, запятая в конце запрещена. Функции и undefined не сохраняются.`,
      analogy: "Разобрать мебель и уложить в коробку для перевозки (stringify), а на месте собрать снова (parse).",
      why: "localStorage, сервер и файлы хранят только текст. Разбирая чужой текст, используй [[try/catch]]: сломанный JSON даёт ошибку.",
      code: `const user = { ism: "Ali", yosh: 20, faol: true, salom() {}, x: undefined };

const matn = JSON.stringify(user);
console.log(matn, typeof matn);
console.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2));   // красиво

const qayta = JSON.parse(matn);
console.log(qayta.ism, qayta.salom);

try {
  JSON.parse("{ ism: 'Ali' }");          // неверные кавычки
} catch (x) {
  console.log(x.name);
}
console.log(typeof JSON.parse(JSON.stringify({ s: new Date() })).s);   // дата стала текстом`,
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
        why: "И ключ, и текст — только в **двойных** кавычках. Если после последней запятой ничего нет, JSON сломан."
      }
    },
    {
      title: "TDZ",
      body: "**TDZ** (temporal dead zone, временная мёртвая зона) — место от начала блока до строки с let или const. Имя уже есть, но трогать его нельзя: ReferenceError.",
      analogy: "Номер в гостинице забронирован, но ещё не убран: номер есть, войти нельзя.",
      why: "Рано показывает ошибку: ты использовал переменную до значения. А var молча даст undefined, и ошибка спрячется.",
      code: `try {
  console.log(narx);
  let narx = 100;
} catch (x) {
  console.log(x.message);
}
console.log(eski);           // var: без ошибки, но undefined
var eski = 5;

const til = "uz";
{
  try { console.log(til); } catch (x) { console.log(x.message); }
  const til = "en";          // внешний til стал не виден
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
        why: "Стрелочная функция записана в const, поэтому тоже в TDZ. Сначала объявление, потом вызов."
      }
    },
    {
      title: "localStorage и sessionStorage",
      body: `Маленькая память в браузере: хранит ключ и **текст**. [[localStorage]] держится, пока не удалят, [[sessionStorage]] — пока открыто окно. Объём около 5 МБ.

Методы: [[setItem]], [[getItem]] (нет — вернёт null), [[removeItem]], [[clear]].`,
      analogy: "localStorage — ящик дома. sessionStorage — ящик в номере гостиницы: уедешь — его освободят.",
      why: "Для темы, языка, корзины, черновика. Пароли и секреты не храни: их прочитает любой скрипт страницы. В приватном окне запись может дать ошибку, поэтому try/catch.",
      code: `localStorage.setItem("tema", "dark");
console.log(localStorage.getItem("tema"), localStorage.getItem("yoq"));

const savat = [{ id: 1, soni: 2 }];
localStorage.setItem("savat", JSON.stringify(savat));

function oqi(kalit, zaxira) {
  try {
    return JSON.parse(localStorage.getItem(kalit)) ?? zaxira;
  } catch {
    return zaxira;                       // испорченные данные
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
// сохранилось "[object Object]"`,
        good: `localStorage.setItem("savat", JSON.stringify(savat));`,
        why: "Всё превращается в текст. Если записать сам объект, содержимое пропадёт.",
        part: true
      }
    },
    {
      title: "Promise",
      body: `**Promise** (обещание) — объект для результата, который придёт в будущем. Три состояния: [[pending]] ожидание, [[fulfilled]] выполнено, [[rejected]] отклонено. Состояние меняется один раз и застывает.

[[.then()]] — когда пришёл результат, [[.catch()]] — при ошибке, [[.finally()]] — в обоих случаях.`,
      analogy: "Заказ в интернете: «в пути» (pending), «доставлен» (fulfilled) или «отменён» (rejected). Доставленный заказ снова «в пути» не станет.",
      why: "Ответ сервера, чтение файла, таймер — всё требует времени. Чаще Promise не создают сами, его возвращают готовые функции (fetch).",
      code: `function buyurtma(mahsulot, bormi) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (bormi) resolve(\`\${mahsulot} yetkazildi\`);
      else reject(new Error(\`\${mahsulot} tugagan\`));
    }, 50);
  });
}

console.log(buyurtma("Kitob", true));            // сейчас pending
buyurtma("Choynak", true)
  .then((natija) => natija.toUpperCase())        // переходит в следующий then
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
        why: "Promise — не сам результат, а обещание. Значение берут только внутри then (или через await из урока 5).",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Напиши функцию [[kut(ms)]]: она возвращает Promise, который выполнится через заданное время.",
      solution: `const kut = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

kut(100).then(() => console.log("100 ms o'tdi"));`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Напиши функцию-счётчик посещений: при каждом вызове число в localStorage растёт на один.",
      solution: `function tashrif() {
  const oldingi = Number(localStorage.getItem("tashrif")) || 0;   // null → 0
  const yangi = oldingi + 1;
  localStorage.setItem("tashrif", String(yangi));
  return yangi;
}
console.log(tashrif(), tashrif());`,
      note: "[[Number(null)]] даёт 0. А испорченный текст даст NaN, его ловит [[|| 0]]."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Пусть три Promise работают одновременно, а результаты придут массивом. Потом напиши способ получить остальные, даже если один с ошибкой.",
      solution: `const kut = (ms, qiymat, xato = false) =>
  new Promise((ha, yoq) => setTimeout(() => (xato ? yoq(new Error(qiymat)) : ha(qiymat)), ms));

Promise.all([kut(30, "A"), kut(10, "B"), kut(20, "C")])
  .then((r) => console.log(r));               // [ 'A', 'B', 'C' ]: порядок сохраняется

Promise.allSettled([kut(10, "A"), kut(10, "buzildi", true)]).then((r) => {
  r.forEach((x) => console.log(x.status, x.value ?? x.reason.message));
});`,
      note: "[[Promise.all]] остановится сразу, если отклонён хоть один. [[allSettled]] дождётся всех и скажет состояние каждого."
    }
  ],
  homework: {
    task: "Сохрани список дел и тему в localStorage. Для чтения и записи напиши отдельного помощника [[ombor.js]].",
    checklist: [
      "После обновления страницы всё на месте",
      "Испорченный JSON не останавливает сайт",
      "Имена ключей собраны константами в одном месте",
      "Не сохранены пароли и личные данные",
      "Есть кнопка «Очистить всё»"
    ]
  },
  quiz: [
    {
      q: "Как localStorage хранит объект?",
      options: [
        ["Только текст, поэтому нужен JSON.stringify", "При чтении — JSON.parse."],
        ["Сам объект, ничего не нужно", `Останется "[object Object]".`],
        ["Файлом", "Файл не создаётся."]
      ],
      answer: 0
    },
    {
      q: "Сколько состояний у Promise?",
      options: [
        ["Три", "pending, fulfilled, rejected."],
        ["Два", "Есть ещё ожидание."],
        ["Бесконечно", "Состояние меняется один раз."]
      ],
      answer: 0
    },
    {
      q: "Что будет, если тронуть переменную в TDZ?",
      options: [
        ["ReferenceError", "Имя есть, но ещё не готово."],
        ["undefined", "Так бывает с var."],
        ["null", "Никогда."]
      ],
      answer: 0
    },
    {
      q: "Чем хранить до закрытия окна?",
      options: [
        ["sessionStorage", "Закроешь окно — очистится."],
        ["localStorage", "Живёт, пока сам не удалишь."],
        ["const", "Пропадёт при обновлении страницы."]
      ],
      answer: 0
    },
    {
      q: "Что даст [[JSON.stringify({ f() {} })]]?",
      options: [
        [`[["{}"]]`, "Функции выпадают."],
        ["Ошибку", "Ошибки не будет, просто молча пропадёт."],
        ["Текст функции", "JSON не хранит код."]
      ],
      answer: 0
    }
  ],
  recap: "JSON — текст с данными. localStorage хранит текст, parse пиши внутри try/catch. Promise: ожидание, выполнено или отклонено.",
  links: [
    ["MDN: JSON", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON"],
    ["MDN: localStorage", "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"],
    ["MDN: Promise", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"]
  ],
  terms: [
    ["JSON", "Формат записи данных текстом."],
    ["stringify / parse", "Превращение объекта в текст и текста в объект."],
    ["TDZ", "Запретная зона до объявления let/const."],
    ["localStorage", "Маленькая постоянная память в браузере."],
    ["sessionStorage", "Память, которая живёт до закрытия окна."],
    ["Promise", "Объект-обещание результата в будущем."],
    ["pending / fulfilled / rejected", "Три состояния Promise."]
  ],
  playground: {
    task: "Заметка должна оставаться и после обновления страницы. Доделай кнопку «Tozalash» («очистить») через [[removeItem]] и запиши время последнего сохранения. (В этом редакторе память живёт, пока не нажмёшь «Вернуть как было».)",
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
  title: "Работа с API",
  summary: "Получишь данные от другой программы и отправишь ей свои.",
  goals: [
    "Объяснишь, что такое API",
    "Получишь данные через fetch",
    "Различишь методы HTTP",
    "Отправишь запрос в Postman",
    "Напишешь Todo с сервером"
  ],
  sections: [
    {
      title: "API и fetch",
      body: `**API** (Application Programming Interface) — договорённость, по которой общаются программы: что и куда отправить и что вернётся. Один адрес называется **endpoint**: [[/todos/1]].

[[fetch(url)]] отправляет запрос и возвращает Promise. Ответ берут в два шага: сначала [[response]], потом [[response.json()]].`,
      analogy: "Официант: на кухню сам не заходишь. Выбираешь из меню (документация API), говоришь официанту (запрос), он приносит блюдо (ответ).",
      why: "Погода, курс валют, товары — когда данные в другом месте. Для учёбы есть [[jsonplaceholder.typicode.com]] — бесплатный ненастоящий API.",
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
        why: "fetch отклоняется, только если пропала сеть. 404 и 500 для него тоже «успех», поэтому всегда проверяй [[response.ok]].",
        part: true
      }
    },
    {
      title: "Postman и GET, POST, PUT, PATCH, DELETE",
      body: `Метод HTTP говорит, что ты хочешь сделать: [[GET]] прочитать, [[POST]] создать, [[PUT]] полностью заменить, [[PATCH]] изменить часть, [[DELETE]] удалить.

**Postman** — программа, чтобы пробовать запросы без кода. В VS Code есть похожие расширения "REST Client" и "Thunder Client".`,
      analogy: "Библиотека: почитать книгу (GET), сдать новую (POST), заменить новым изданием (PUT), починить обложку (PATCH), списать (DELETE).",
      why: "Сначала посмотри ответ API в Postman, потом пиши код: сразу поймёшь, ошибка в API или у тебя.",
      code: `fetch("https://jsonplaceholder.typicode.com/todos", {
  method: "POST",
  headers: { "Content-Type": "application/json" },   // сказать, что тело — JSON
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

201 Created: создана новая запись, сервер дал ей id.
(jsonplaceholder на самом деле не сохраняет, только имитирует ответ)`,
      illustration: "http-methods",
      mistake: {
        lang: "js",
        bad: `fetch(url, { method: "POST", body: { title: "Non" } });`,
        good: `fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Non" }),
});`,
        why: `body должен быть текстом. Сам объект станет "[object Object]", а без заголовка сервер не поймёт, что это JSON.`,
        part: true
      }
    },
    {
      title: "Коды статуса и состояния загрузки",
      body: `Число в ответе: [[2xx]] — хорошо, [[4xx]] — ошибка в запросе (400 неверные данные, 401 не вошёл, 403 нет прав, 404 не найдено), [[5xx]] — ошибка на сервере.

В интерфейсе у каждого запроса три состояния: загружается, готово, ошибка. Четвёртое — пустой список.`,
      analogy: "Лифт: нажал кнопку — лампочка должна загореться (загружается). Не горит — человек нажмёт ещё десять раз.",
      why: "На медленном интернете пользователь видит белый экран и думает, что сайт сломан. Всегда рисуй все три состояния.",
      code: `const holat = document.querySelector("#holat");
const royxat = document.querySelector("ul");

// Имитация вместо настоящего сервера: ждёт 800 мс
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
        why: "Сообщение должно сказать, что случилось и что теперь делать.",
        part: true
      }
    },
    {
      title: "Приложение Todo",
      body: "Схема приложения с сервером: запросы в отдельном объекте [[api]], экран отдельно, данные в массиве. Здесь вместо сервера имитация в памяти, её потом легко заменить настоящим fetch.",
      analogy: "Окошко между кухней и залом: зал не знает, как работает кухня, а только просит через окошко.",
      why: "Когда объект api в одном месте, при смене адреса правят только этот файл. Хороший проект и для портфолио.",
      code: `const kut = (q) => new Promise((ha) => setTimeout(() => ha(structuredClone(q)), 200));
let baza = [{ id: 1, matn: "fetch ni takrorlash", bajarildi: false }];

const api = {                                      // потом заменяется на fetch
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
  if (!bor) return;                               // если нажали дважды подряд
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
        why: "dataset всегда даёт текст, а id в базе — число. === не сочтёт их равными.",
        part: true
      }
    },
    {
      title: "Задача: объединить два запроса",
      body: "Во многих API данные разделены: посты по одному адресу, авторы по другому. Задача: добавить каждому посту имя автора. Решение: возьми оба через [[Promise.all]], потом преврати авторов в словарь по id.",
      analogy: "В журнале только номера, а имена в другой тетради. Открываешь обе рядом и сверяешь.",
      why: "Если для каждого поста слать отдельный запрос, их будет 100. Эта известная ошибка называется «проблема N+1».",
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
        bad: "postlar.forEach((p) => fetch(`/users/${p.muallifId}`));   // 100 запросов",
        good: `Promise.all([fetch("/posts"), fetch("/users")]);          // 2 запроса`,
        why: "Много мелких запросов замедляет страницу и может упереться в лимит сервера."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Напиши помощника [[jsonOl(url)]]: проверяет ok, возвращает JSON, при ошибке сообщает статус.",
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
      task: "Напиши две функции: через PATCH меняется только статус «сделано», через DELETE запись удаляется.",
      solution: `const MANZIL = "https://jsonplaceholder.typicode.com/todos";

const belgila = (id, completed) =>
  fetch(\`\${MANZIL}/\${id}\`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  }).then((r) => r.json());

const ochir = (id) =>
  fetch(\`\${MANZIL}/\${id}\`, { method: "DELETE" }).then((r) => r.ok);`,
      note: "У ответа DELETE часто нет тела (статус 204), поэтому проверяют только [[r.ok]]."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши fetch, который отменится, если запрос длится больше 5 секунд.",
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
      note: "**AbortSignal** — сигнал отмены запроса. Ошибку бросаем дальше, решать будет тот, кто вызвал."
    }
  ],
  homework: {
    task: "Сделай блог на [[/users]] и [[/posts]] из JSONPlaceholder: посты с именем автора, а по нажатию открываются комментарии ([[/comments?postId=1]]).",
    checklist: [
      "Все запросы в одном файле api.js",
      "Нарисованы состояния (загрузка, ошибка, пусто)",
      "Проверяется response.ok",
      "Авторы получены одним запросом",
      "В Postman опробованы минимум 4 разных метода"
    ]
  },
  quiz: [
    {
      q: "Что делает fetch при 404?",
      options: [
        ["Promise считается выполненным, но ok — false", "Проверять нужно самому."],
        ["Попадает в catch", "Попадёт только при ошибке сети."],
        ["Спрашивает ещё раз", "Сам не повторяет."]
      ],
      answer: 0
    },
    {
      q: "Каким методом создают новую запись?",
      options: [
        ["POST", "Обычно возвращается 201."],
        ["GET", "Только читает."],
        ["PATCH", "Меняет часть существующего."]
      ],
      answer: 0
    },
    {
      q: "Что означает 401?",
      options: [
        ["Пользователь не вошёл", "Сначала нужна аутентификация."],
        ["Нет страницы", "Это 404."],
        ["Сломан сервер", "Это 500."]
      ],
      answer: 0
    },
    {
      q: "Как передать объект в body?",
      options: [
        ["[[JSON.stringify(obj)]] и заголовок Content-Type", "Сервер принимает текст."],
        ["Сам объект", `Уйдёт "[object Object]".`],
        ["[[obj.toString()]]", "Содержимое потеряется."]
      ],
      answer: 0
    },
    {
      q: "Зачем нужен Postman?",
      options: [
        ["Проверять API без кода", "Показывает, где ошибка."],
        ["Для дизайна сайта", "Для этого Figma."],
        ["Хранить код", "Для этого Git."]
      ],
      answer: 0
    }
  ],
  recap: "fetch в два шага: response, потом json. Проверяй ok, рисуй три состояния. GET читает, POST создаёт, PATCH меняет, DELETE удаляет.",
  links: [
    ["MDN: Fetch API", "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"],
    ["MDN: статусы HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"],
    ["JSONPlaceholder", "https://jsonplaceholder.typicode.com/"],
    ["Postman Learning Center", "https://learning.postman.com/"]
  ],
  terms: [
    ["API", "Договорённость, по которой программы общаются друг с другом."],
    ["endpoint", "Один адрес в API."],
    ["fetch", "Функция браузера, которая отправляет запрос."],
    ["код статуса", "Число, сообщающее результат ответа."],
    ["Postman", "Программа для проверки API."],
    ["header (заголовок)", "Служебная информация в запросе или ответе."],
    ["body (тело)", "Основные данные запроса или ответа."],
    ["AbortSignal", "Сигнал отмены запроса."]
  ],
  playground: {
    task: `Здесь работает имитация сервера. Поставь [[xatoBolsin]] в true и проверь состояние ошибки. Если есть интернет, попробуй и настоящий [[fetch("https://jsonplaceholder.typicode.com/users")]].`,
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
  title: "Асинхронность",
  summary: "Поймёшь, как JavaScript делает одно дело за раз и при этом не застревает в ожидании.",
  goals: [
    "Нарисуешь event loop",
    "Заранее скажешь порядок вывода",
    "Напишешь async/await",
    "Поймаешь ошибку через try/catch",
    "Напишешь приложение погоды"
  ],
  sections: [
    {
      title: "Single-threaded и multi-threaded",
      body: `**Thread** (поток) — тот, кто выполняет команды по очереди. JavaScript **single-threaded**: один поток, одно дело за раз. Языки вроде Java и C++ **multi-threaded**: несколько потоков работают параллельно.

Если тяжёлый расчёт займёт поток, страница зависнет: кнопки не нажимаются, анимация стоит. Его можно отдать **Web Worker** (отдельному потоку).`,
      analogy: "Single — кухня с одним поваром. Но он умный: не стоит, пока закипает вода, а режет морковь. Multi — несколько поваров.",
      why: "Ожидание (сервер, таймер) не занимает JavaScript, им занят браузер. А вычисления занимают. Зная эту разницу, найдёшь, почему зависла страница.",
      code: `console.log("boshlandi");
const boshi = performance.now();
while (performance.now() - boshi < 200) { }   // заняли поток на 200 мс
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
while (Date.now() < oxir) {}   // страница зависнет на 3 секунды
yashir();`,
        good: "setTimeout(yashir, 3000);",
        why: "Никогда не жди пустым циклом. Таймер оставляет поток свободным.",
        part: true
      }
    },
    {
      title: "Как работает JS и execution context",
      body: `Внутри браузера есть **движок** (в Chrome — V8): он читает код, переводит в быстрый вид и запускает.

При каждом вызове функции создаётся **execution context** (контекст выполнения): её переменные, scope и [[this]]. Контексты складываются в **call stack** (стек вызовов), завершённый убирают.`,
      analogy: "Стопка бумаг на столе: новое задание кладёшь сверху, сделал — убрал и продолжаешь то, что под ним.",
      why: `Список "at kvadrat ... at hisob ..." в сообщении об ошибке — это снимок стека: читая снизу вверх, видишь, как код туда пришёл.`,
      code: `function kvadrat(n) { return n * n; }
function hisob(n) {
  const k = kvadrat(n);        // стек: global → hisob → kvadrat
  return k + 1;                // kvadrat вышел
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
        why: `Функция, которая вызывает саму себя, — это **рекурсия**. Без условия остановки стек переполнится: "Maximum call stack size exceeded".`
      }
    },
    {
      title: "Event loop",
      body: `**Event loop** — дежурный: ждёт, пока освободится call stack, и приносит следующее дело. Очередей две:

- **microtask** — then у Promise, код после await. Выполняются все
- **task** (macrotask) — setTimeout, click. По одному за раз

Порядок: обычный код → все microtask → один task → снова microtask...`,
      analogy: "Приём у врача: пока пациент в кабинете (стек), никто не войдёт. Срочные (microtask) идут без очереди, остальные (task) — по очереди.",
      why: "На собеседовании почти всегда спрашивают «в каком порядке выведется?». И [[setTimeout(f, 0)]] — это не «сразу», а «поставь в очередь».",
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
        why: "Отложенного результата на следующей строке ещё нет. Код, который с ним работает, тоже должен быть внутри callback."
      }
    },
    {
      title: "async / await",
      body: `Функция [[async]] всегда возвращает Promise. Внутри [[await]] — «останови эту функцию, пока Promise не завершится». Код читается сверху вниз, как обычный.

await заставляет ждать не всю программу, а только эту функцию.`,
      analogy: "then — оставить номер: «позвоните, когда придёт». await — сидеть в зале ожидания с книгой: ты ждёшь, а город живёт.",
      why: "Основной способ в современном коде. Независимые запросы отправляй вместе через [[Promise.all]], иначе время сложится.",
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
        why: "Результат async-функции — тоже Promise. Его нужно раскрыть через await или then."
      }
    },
    {
      title: "try / catch и throw",
      body: `[[try]] — опасный код, [[catch]] — если ошибка, [[finally]] — в любом случае. [[throw new Error("matn")]] — бросить ошибку самому.

В async-функции отклонённый Promise тоже попадёт в catch, но только если написан await.`,
      analogy: "Воздушный гимнаст и сетка: упадёт — сетка поймает, и представление продолжится. throw — крикнуть «здесь опасно!».",
      why: "Для сети, JSON.parse, localStorage. Не клади в try весь код: спрячешь ошибку. Неожиданную ошибку бросай дальше.",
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
  fetch("/api").then((r) => r.json());   // ошибка не поймана
} catch (x) { }`,
        good: `async function yukla() {
  try {
    const r = await fetch("/api");
    return await r.json();
  } catch (x) {
    return null;
  }
}`,
        why: "Без await блок try не ждёт окончания запроса, и ошибка возникает уже после него."
      }
    },
    {
      title: "Приложение погоды",
      body: "Бесплатный API без ключа — **Open-Meteo**. Нужны два запроса: по названию города координаты (geocoding), по координатам погода. Второй зависит от первого, поэтому await по очереди.",
      analogy: "Называешь таксисту адрес: он сначала находит точку на карте, потом строит маршрут.",
      why: "Эта схема везде: сначала найди id, потом возьми подробности. Пользователь может ошибиться в названии города, продумай и это.",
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
        why: "Пробел и знак & ломают адрес. encodeURIComponent делает их безопасными."
      }
    },
    {
      title: "Полезные API",
      body: `Бесплатные источники для учёбы:

- **Open-Meteo** — погода, без ключа
- **REST Countries** — страны
- **PokeAPI** — покемоны, удобная структура для тренировки
- **DummyJSON** — магазин, пользователи, вход
- **cbu.uz** — курсы валют Центрального банка Узбекистана

Перед выбором проверь три вещи: нужен ли ключ, лимит запросов, разрешение **CORS**.`,
      analogy: "Перед входом на рынок: вход бесплатный? сколько можно взять? тебя пустят?",
      why: `CORS (cross-origin resource sharing) — правило, по которому сервер разрешает запросы браузера с других сайтов. Без разрешения в консоли будет "blocked by CORS policy", и со стороны фронтенда это не исправить.`,
      code: `async function davlat(nomi) {
  const r = await fetch(\`https://restcountries.com/v3.1/name/\${encodeURIComponent(nomi)}?fields=name,capital,population\`);
  if (!r.ok) return null;
  const [d] = await r.json();
  return { nomi: d.name.common, poytaxt: d.capital[0], aholi: d.population };
}
davlat("uzbekistan").then(console.log);`,
      lang: "js",
      result: `Структура ответа:
{ nomi: 'Uzbekistan', poytaxt: 'Tashkent', aholi: <число> }

Со временем API меняются или закрываются.
Перед использованием смотри официальную документацию.`,
      mistake: {
        lang: "js",
        bad: `const KALIT = "abc123maxfiy";   // отправлено на GitHub`,
        good: `// Ключ хранится на сервере или в .env, в репозиторий не попадает.
// Любой ключ, отправленный в браузер, пользователь может увидеть.`,
        why: "Ключ во фронтенде — не секрет: он открыт во вкладке Network в DevTools. Платный ключ используй только на своём сервере."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Напиши async-функцию, которая трижды ждёт по 300 мс и выводит "1", "2", "3".`,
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
      task: "[[qaytaUrin(f, marta)]]: если async f дала ошибку, вызывай снова до заданного числа раз, а если не вышло — брось ошибку.",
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
      note: "[[return await]] важен: без await ошибка не будет поймана внутри try."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши [[navbat(vazifalar, chegara)]], который выполняет 10 задач, но одновременно не больше 3.",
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
      note: "Три «работника» берут задачи из общей очереди. Это нужно, чтобы не завалить сервер сотней запросов сразу."
    }
  ],
  homework: {
    task: "Напиши полное приложение погоды: поиск города, текущая температура, прогноз на 5 дней, последние города (localStorage).",
    checklist: [
      "Использованы async/await и try/catch",
      "Есть состояния загрузки, ошибки и «не найдено»",
      "По нажатию на последний город данные грузятся снова",
      "Температура и дата правильно отформатированы",
      "Ключ API не записан в коде (для Open-Meteo он не нужен)"
    ]
  },
  quiz: [
    {
      q: "В каком порядке: обычный код, setTimeout 0, then?",
      options: [
        ["Обычный код, then, setTimeout", "Microtask раньше task."],
        ["setTimeout, then, обычный код", "Обычный код всегда первый."],
        ["Обычный код, setTimeout, then", "then стоит в очереди раньше."]
      ],
      answer: 0
    },
    {
      q: "Что возвращает async-функция?",
      options: [
        ["Promise", "Даже если написано return 5."],
        ["Само значение", "Его получают через await."],
        ["undefined", "Только если нет return, внутри будет undefined."]
      ],
      answer: 0
    },
    {
      q: "Как ускорить два независимых запроса?",
      options: [
        ["[[Promise.all]]", "Время не складывается."],
        ["Два await подряд", "Время складывается."],
        ["Через setTimeout", "Только откладывает."]
      ],
      answer: 0
    },
    {
      q: "Останавливает ли await всю страницу?",
      options: [
        ["Нет, только свою функцию", "Поток свободен, кнопки работают."],
        ["Да", "Страница продолжает отвечать."],
        ["Только в Chrome", "Везде одинаково."]
      ],
      answer: 0
    },
    {
      q: `Причина "Maximum call stack size exceeded"?`,
      options: [
        ["Рекурсия без условия остановки", "Стек переполнился."],
        ["Отключился интернет", "Это была бы ошибка сети."],
        ["Пустой массив", "Пустой массив не даёт ошибки."]
      ],
      answer: 0
    }
  ],
  recap: "Поток один, но ожидание его не занимает. Порядок: код, microtask, task. await — чистый код, Promise.all — скорость, try/catch — безопасность.",
  links: [
    ["MDN: async function", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function"],
    ["javascript.info: Event loop", "https://javascript.info/event-loop"],
    ["Open-Meteo", "https://open-meteo.com/"]
  ],
  terms: [
    ["thread (поток)", "Тот, кто выполняет команды по очереди."],
    ["single-threaded", "Делающий одно дело за раз."],
    ["асинхронный", "Дело, результат которого придёт позже и которое не заставляет ждать."],
    ["execution context", "Среда, в которой выполняется функция."],
    ["call stack", "Стопка вызванных функций."],
    ["event loop", "Механизм, который приносит в стек следующее дело."],
    ["microtask", "Очередь Promise, выполняется первой."],
    ["async / await", "Работа с Promise, похожая на обычный код."],
    ["throw", "Бросить ошибку самому."],
    ["рекурсия", "Вызов функцией самой себя."],
    ["CORS", "Правило разрешения запросов с других сайтов."]
  ],
  playground: {
    task: "Сначала запиши порядок вывода на бумаге, потом сравни с консолью. Как изменится порядок, если убрать [[await]]?",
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
  title: "Таймеры и CRUD",
  summary: "Научишься управлять временем, поймёшь «сложные» функции и напишешь поиск фильмов.",
  goals: [
    "Запустишь и остановишь таймер",
    "Объяснишь closure на примере",
    "Узнаешь IIFE и currying",
    "Напишешь debounce",
    "Управишь CRUD-приложением из массива"
  ],
  sections: [
    {
      title: "setTimeout, setInterval и как их остановить",
      body: "[[setTimeout(f, ms)]] — один раз с задержкой, [[setInterval(f, ms)]] — снова и снова. Оба возвращают **id**, его передают в [[clearTimeout(id)]] и [[clearInterval(id)]], чтобы остановить.",
      analogy: "setTimeout — таймер для варки яиц: звенит один раз. setInterval — настенные часы, бьющие каждый час. id — кнопка, чтобы их выключить.",
      why: "Чтобы спрятать сообщение через 3 секунды, для часов, слайдера. Точное время не гарантировано: это «не раньше, чем через».",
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
  setInterval(yangila, 1000);   // при каждом нажатии ещё один!
});`,
        good: `let id = null;
boshla.addEventListener("click", () => {
  clearInterval(id);
  id = setInterval(yangila, 1000);
});`,
        why: "Если не остановить старый interval, их станет больше, и часы пойдут в два-три раза быстрее.",
        part: true
      }
    },
    {
      title: "Closure",
      body: "**Closure** (замыкание) — функция помнит переменные того места, где создана. Даже если внешняя функция закончилась, внутренняя продолжает ими пользоваться.",
      analogy: "Рюкзак: выходя из дома, функция складывает нужные вещи и носит с собой, куда бы ни пошла.",
      why: "Чтобы создать скрытое состояние: число внутри счётчика снаружи не испортить. Каждый вызов даёт отдельный рюкзак. На этом держатся и хуки React.",
      code: `function hisoblagich(boshi = 0) {
  let soni = boshi;                    // снаружи не видно
  return {
    oshir: () => ++soni,
    kamaytir: () => --soni,
    qiymat: () => soni,
  };
}
const a = hisoblagich();
const b = hisoblagich(100);
a.oshir(); a.oshir(); b.kamaytir();
console.log(a.qiymat(), b.qiymat());   // у каждого своё число
console.log(a.soni);`,
      lang: "js",
      result: `2 99
undefined`,
      illustration: "closure",
      mistake: {
        lang: "js",
        bad: `function hisoblagich() {
  return () => {
    let soni = 0;      // каждый раз с 0
    return ++soni;
  };
}`,
        good: `function hisoblagich() {
  let soni = 0;
  return () => ++soni;
}`,
        why: "Запоминаемая переменная должна быть **снаружи** возвращаемой функции, но внутри внешней."
      }
    },
    {
      title: "IIFE и currying",
      body: `**IIFE** (immediately invoked function expression) — функция, которую вызывают сразу при создании: [[(() => { ... })()]]. До появления модулей ею прятали переменные.

**Currying** (каррирование) — превратить функцию со многими аргументами в цепочку по одному: [[f(a)(b)]].`,
      analogy: "IIFE — одноразовая спичка: вспыхнула и всё. Currying — сэндвич: сначала выбираешь хлеб, потом начинку, и на каждом шаге есть готовый полуфабрикат.",
      why: `IIFE сейчас встретишь в старом коде и там, где нужен await снаружи. Currying удобен, чтобы сделать настроенную функцию: [[const uzs = formatla("so'm")]].`,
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
        why: `Без точки с запятой читается как [[5(...)]]: "5 is not a function".`
      }
    },
    {
      title: "Debounce",
      body: `**Debounce** — из череды вызовов выполнить только последний, когда всё затихнет. Каждый новый вызов запускает таймер заново.

Похожая идея — **throttle**: выполнять не чаще раза в N миллисекунд (для scroll).`,
      analogy: "Двери лифта: с каждым вошедшим время закрытия отсчитывается заново. Никто не входит — двери закроются.",
      why: "В живом поиске: для слова «kitob» уйдёт не 5 запросов, а 1. Экономится и сервер, и трафик пользователя.",
      code: `function debounce(f, ms) {
  let id;                                    // хранится в closure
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
        why: "В первом на каждой букве создаётся **новый** debounce со своим таймером. Создай один раз и используй его.",
        part: true
      }
    },
    {
      title: "CRUD",
      body: `**CRUD** — Create, Read, Update, Delete: создать, прочитать, изменить, удалить. Почти любое приложение состоит из этого.

Чистая схема: данные в массиве, действие меняет массив, потом одна [[chiz()]] перерисовывает весь список.`,
      analogy: "Телефонная книга: добавить номер, посмотреть, исправить, удалить.",
      why: "Храни в состоянии, какая запись открыта для правки ([[tahrirId]]). Тогда одна форма работает и для добавления, и для правки. React устроен на той же идее.",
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
        bad: "li.remove();   // осталась в массиве",
        good: `kontaktlar = kontaktlar.filter((k) => k.id !== id);
chiz();`,
        why: "Удалишь из DOM, а про массив забудешь — при следующей отрисовке запись вернётся.",
        part: true
      }
    },
    {
      title: "Приложение поиска фильмов (OMDb API)",
      body: `**OMDb** — API о фильмах. Бесплатный ключ получают на сайте по email. Поиск: [[?apikey=KALIT&s=nom]], один фильм: [[?i=ID]].

Приложение объединяет всё из этого урока: debounce, fetch, три состояния, отрисовку списка.`,
      analogy: "Каталог библиотеки: называешь имя — получаешь список, выбираешь одну — дают подробную карточку.",
      why: `OMDb и при «не найдено» возвращает статус 200, просто внутри [[Response: "False"]]. У каждого API свои привычки: читай документацию и проверяй в Postman.`,
      code: `const KALIT = "SENING_KALITING";          // берут на omdbapi.com
const maydon = document.querySelector("input");
const holat = document.querySelector("p");
const royxat = document.querySelector("ul");
let oxirgi = 0;                            // чтобы отбросить устаревший ответ

// Пока не вписан ключ, работает этот образец, интернет не нужен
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
  if (data.Response === "False") return [];     // не найдено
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
    if (raqam !== oxirgi) return;               // уже ушёл более новый запрос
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
        bad: `// ответ на "mat" пришёл позже ответа на "matrix"
// и старое записалось поверх нового результата
chiz(await kinoQidir(nom));`,
        good: `const raqam = ++oxirgi;
const kinolar = await kinoQidir(nom);
if (raqam === oxirgi) chiz(kinolar);`,
        why: "Это **race condition** (гонка): ответы не обязаны приходить в порядке отправки. Принимай ответ только последнего запроса.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Напиши функцию, которая выводит текст по буквам: [[yozuv("Salom", (qism) => ...)]] каждые 100 мс передаёт в callback растущий текст.`,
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
      task: "Напиши [[memo(f)]]: при повторном вызове с тем же аргументом отдаёт сохранённый ответ без расчёта.",
      solution: `function memo(f) {
  const kesh = {};
  return (x) => {
    if (x in kesh) return kesh[x];
    console.log("hisoblandi:", x);
    return (kesh[x] = f(x));
  };
}
const kvadrat = memo((n) => n * n);
console.log(kvadrat(9), kvadrat(9));   // «hisoblandi» только один раз`,
      note: "Кеш живёт внутри closure. Этот приём называется **мемоизация**, в React его делает [[useMemo]]."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши throttle: функция срабатывает не чаще раза в ms миллисекунд, а первый вызов проходит сразу.",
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
t(1); t(2); t(3);                 // только 1
setTimeout(() => t(4), 150);      // время прошло, и 4 тоже`
    }
  ],
  homework: {
    task: "Напиши полный поиск фильмов: поиск, страница фильма (modal), полный CRUD для «избранного» (добавить заметку, изменить, удалить) с localStorage.",
    checklist: [
      "Поиск с debounce",
      "Устаревший ответ не портит результат",
      "Избранным управляют массив и chiz()",
      "Если картинки нет, вместо неё надпись",
      "Ключ API не записан открыто в README"
    ]
  },
  quiz: [
    {
      q: "Как остановить setInterval?",
      options: [
        ["Передать его id в clearInterval", "Храни id в переменной."],
        ["Остановится сам", "Работает, пока не закроют страницу."],
        ["Через break", "Это не цикл."]
      ],
      answer: 0
    },
    {
      q: "Что такое closure?",
      options: [
        ["Функция помнит переменные места, где создана", "Как рюкзак."],
        ["Закрывает функцию", "Функция продолжает работать."],
        ["Ловит ошибку", "Это try/catch."]
      ],
      answer: 0
    },
    {
      q: "Что подходит для поля поиска?",
      options: [
        ["debounce", "Один запрос, когда перестали печатать."],
        ["setInterval", "Шлёт запросы постоянно."],
        ["IIFE", "Срабатывает сразу один раз."]
      ],
      answer: 0
    },
    {
      q: "Что значит U в CRUD?",
      options: [
        ["Update, изменить", "Create, Read, Update, Delete."],
        ["Upload, загрузить", "Это не загрузка файла."],
        ["User, пользователь", "Должно быть название действия."]
      ],
      answer: 0
    },
    {
      q: "Правильный порядок удаления записи?",
      options: [
        ["Убрать из массива, потом перерисовать", "Настоящий источник — массив."],
        ["Убрать только из DOM", "Вернётся при следующей отрисовке."],
        ["Обновить страницу", "Пропадут несохранённые данные."]
      ],
      answer: 0
    }
  ],
  recap: "Храни id таймера и останавливай его. Closure — память функции, на ней построен debounce. Данные в массиве, а chiz() их показывает.",
  links: [
    ["MDN: setInterval", "https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval"],
    ["MDN: Closure", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures"],
    ["OMDb API", "https://www.omdbapi.com/"]
  ],
  terms: [
    ["setTimeout / setInterval", "Отложенный и повторяющийся вызов."],
    ["closure", "Способность функции помнить внешние переменные."],
    ["IIFE", "Функция, которую вызывают сразу при создании."],
    ["currying", "Передача аргументов по одному."],
    ["debounce", "Выполнить только последний вызов."],
    ["throttle", "Выполнять не чаще раза за заданное время."],
    ["CRUD", "Создать, прочитать, изменить, удалить."],
    ["мемоизация", "Сохранить посчитанное и использовать снова."],
    ["race condition", "Когда ответы приходят в неожиданном порядке."]
  ],
  playground: {
    task: `Добавь секундомеру «Паузу». Внимание: если дважды нажать "Start", он не должен ускоряться.`,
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
  title: "Современный JS",
  summary: "Научишься коротко и безопасно работать с объектами и массивами и разделишь код на файлы.",
  goals: [
    "Безопасно обратишься через ?.",
    "Разберёшь объект на ключи и пары",
    "Напишешь import и export",
    "Используешь destructuring, spread, rest",
    "Покажешь разницу shallow и deep copy"
  ],
  sections: [
    {
      title: "Optional chaining",
      body: "[[?.]] — «если есть, иди дальше». Если слева null или undefined, вместо ошибки вернётся undefined. Для метода: [[obj.f?.()]], для массива: [[arr?.[0]]].",
      analogy: "Спускаться по лестнице в темноте: перед каждым шагом щупаешь ногой. Ступеньки нет — не падаешь, а останавливаешься.",
      why: "Для данных с сервера, где какой-то части может не быть. Вместе с [[??]] даёшь запасное значение (подробно в уроке 12).",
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
        why: "Ставь только там, где значения и правда может не быть. Поставишь везде — спрячешь настоящую ошибку."
      }
    },
    {
      title: "Object.keys(), values(), entries()",
      body: `Превращаешь объект в массив и пользуешься методами массива:

- [[Object.keys(o)]] — ключи
- [[Object.values(o)]] — значения
- [[Object.entries(o)]] — пары [ключ, значение]
- [[Object.fromEntries(juftlar)]] — обратно в объект`,
      analogy: "Из словаря: только список слов, только переводы или то и другое рядом.",
      why: "У объекта нет map и filter. По схеме entries → map или filter → fromEntries получишь «изменённый» новый объект.",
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
        why: "У объекта нет length, а сравнение с [[{}]] всегда false: адреса разные."
      }
    },
    {
      title: "Модули: import и export",
      body: `**Модуль** — файл со своей областью. [[export]] — что отдаём наружу, [[import]] — что берём. В файле может быть много именованных export и один [[export default]].

В HTML: [[<script type="module" src="js/main.js">]]. Модуль сам работает с defer и в strict-режиме.`,
      analogy: "Ряд магазинов: склад у каждого закрыт, купить (import) можно только то, что выставлено на витрину (export).",
      why: "Вместо одного файла на 1000 строк — 10 маленьких. При открытии через [[file://]] модули не работают: нужен Live Server.",
      code: `// narx.js
const QQS = 0.12;                          // виден только в этом файле
export const qqs = (n) => n * QQS;
export default function jami(savat) {
  return savat.reduce((s, m) => s + m.narx, 0);
}

// main.js
import jami, { qqs } from "./narx.js";     // default без скобок, именованный в скобках
import * as narx from "./narx.js";         // всё под одним именем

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
        why: `В браузере путь начинается с [[./]] и пишется с расширением. "narx" будет искаться как пакет npm. Для default-экспорта фигурные скобки не ставят.`
      }
    },
    {
      title: "Destructuring, spread и rest",
      body: `**Destructuring** — раскрыть объект или массив и взять значения под отдельными именами. **Rest** ([[...qolgani]]) собирает остаток. **Spread** ([[...narsa]]) раскрывает.

Три точки те же, место разное: слева (или в параметре) собирают, справа раскрывают.`,
      analogy: "Разбираешь сумку с рынка: молоко — в холодильник, хлеб — на стол, остальное (rest) — на полку. А spread — пересыпать две сумки в одну.",
      why: "В React встречается в каждом файле: [[const [soni, setSoni] = useState(0)]], [[function Karta({ nomi, narx })]].",
      code: `const user = { ism: "Lola", yosh: 20, shahar: "Buxoro" };

const { ism, yosh: yoshi, kasb = "noma'lum", ...qolgani } = user;
console.log(ism, yoshi, kasb, qolgani);

const [birinchi, , uchinchi, ...boshqa] = [1, 2, 3, 4, 5];
console.log(birinchi, uchinchi, boshqa);

function tanishtir({ ism, shahar = "?" }) { return \`\${ism} (\${shahar})\`; }
console.log(tanishtir(user));

const jami = (...sonlar) => sonlar.reduce((s, n) => s + n, 0);   // rest
console.log(jami(1, 2, 3), Math.max(...[4, 9, 2]));              // spread
console.log({ ...user, yosh: 21, faol: true });                  // побеждает последнее`,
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

const yangi = { yosh: 21, ...user };   // yosh снова 20`,
        good: `const user = { ism: "Ali", yosh: 20 };

const yangi = { ...user, yosh: 21 };`,
        why: "При одинаковом ключе остаётся то, что написано **позже**. Изменение пиши после spread."
      }
    },
    {
      title: "Shallow и deep copy",
      body: "**Shallow copy** (поверхностная копия): [[{ ...a }]] или [[[...a]]] — новый только первый слой, вложенные объекты общие. **Deep copy** (глубокая копия): [[structuredClone(a)]] — все слои отдельные.",
      analogy: "Поверхностная копия — копия плана дома: плана два, дом один. Глубокая — построить такой же второй дом.",
      why: "Чаще глубокая копия не нужна: копируй только меняемый путь. structuredClone не умеет копировать функции. Старый способ [[JSON.parse(JSON.stringify(a))]] превращает дату в текст.",
      code: `const a = { ism: "Ali", manzil: { shahar: "Buxoro" } };

const yuzaki = { ...a };
yuzaki.ism = "Vali";                   // отдельно
yuzaki.manzil.shahar = "Xiva";         // общий!
console.log(a);

const chuqur = structuredClone(a);
chuqur.manzil.shahar = "Nukus";
console.log(a.manzil.shahar, chuqur.manzil.shahar);

// Обновить только нужный путь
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
nusxa[0].ism = "Yangi";      // изменился и users`,
        good: `const users = [{ ism: "Ali" }, { ism: "Laylo" }];

const nusxa = users.map((u, i) => (i === 0 ? { ...u, ism: "Yangi" } : u));`,
        why: "Массив новый, но объекты внутри те же. Копируй и сам изменяемый элемент."
      }
    },
    {
      title: "try/catch на практике",
      body: `Основу ты видел в уроке 5. На практике три правила: лови ошибку там, где **можешь принять решение**, различай её вид, неожиданную бросай дальше.

Можно создать и свой вид ошибки. [[cause]] хранит исходную причину.`,
      analogy: "Продавец: «не хватает денег» решает сам, а о «магазин горит» сообщает наверх.",
      why: "Пустой [[catch {}]] — худшая привычка: программа не работает, а причину никто не знает.",
      code: `class TekshiruvXatosi extends Error {
  constructor(maydon, matn) {
    super(matn);
    this.name = "TekshiruvXatosi";
    this.maydon = maydon;
  }
}
function saqla({ ism }) {
  if (!ism) throw new TekshiruvXatosi("ism", "Ism kerak");
  return JSON.parse("{buzuq");                     // неожиданная ошибка
}
for (const u of [{}, { ism: "Ali" }]) {
  try {
    saqla(u);
  } catch (x) {
    if (x instanceof TekshiruvXatosi) console.log("Maydon:", x.maydon, "-", x.message);
    else console.log("Kutilmagan:", x.name);       // обычно: throw x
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
        why: "Разработчику — сообщение в консоли, пользователю — на экране.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Поменяй местами ключи и значения объекта: [[{ a: 1, b: 2 }]] → [[{ 1: "a", 2: "b" }]].`,
      solution: `const almashtir = (o) =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
console.log(almashtir({ a: 1, b: 2 }));   // { '1': 'a', '2': 'b' }`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Напиши [[tanla(obj, kalitlar)]] и [[tashla(obj, kalitlar)]]: первая возвращает только указанные ключи, вторая — все, кроме них.",
      solution: `const tanla = (obj, kalitlar) =>
  Object.fromEntries(Object.entries(obj).filter(([k]) => kalitlar.includes(k)));
const tashla = (obj, kalitlar) =>
  Object.fromEntries(Object.entries(obj).filter(([k]) => !kalitlar.includes(k)));

const user = { id: 1, ism: "Ali", parol: "123" };
console.log(tanla(user, ["id", "ism"]), tashla(user, ["parol"]));`,
      note: "В библиотеке Lodash они называются [[pick]] и [[omit]]."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши рекурсивную функцию глубокой копии без structuredClone (объект, массив, primitive).",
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
      note: "Для особых объектов вроде даты и Map нужны были бы ещё условия. Поэтому в реальном проекте бери structuredClone."
    }
  ],
  homework: {
    task: "Раздели своё приложение (фильмы или магазин) на модули: [[api.js]], [[ombor.js]], [[chiz.js]], [[main.js]]. Используй destructuring и ?.",
    checklist: [
      "Каждый файл отвечает за одну тему",
      "Нет глобальных переменных",
      "Для данных сервера есть ?. и ??",
      "Состояние обновляется только через копию",
      "Нет пустых catch"
    ]
  },
  quiz: [
    {
      q: "Что даст [[a?.b.c]], если a — undefined?",
      options: [
        ["Вернёт undefined", "Цепочка остановится здесь."],
        ["TypeError", "?. как раз это предотвращает."],
        ["null", "Всегда undefined."]
      ],
      answer: 0
    },
    {
      q: "a.x = 5. Каким будет x в [[{ ...a, x: 1 }]]?",
      options: [
        ["x: 1", "Побеждает последнее."],
        ["x: 5", "Для этого ...a должен стоять в конце."],
        ["Оба", "Ключ не повторяется."]
      ],
      answer: 0
    },
    {
      q: "Что создаёт [[const { ism: nom } = user]]?",
      options: [
        ["Переменную nom", "ism — из какого ключа взять."],
        ["Переменную ism", "Это имя исходного ключа."],
        ["Обе", "Появится только nom."]
      ],
      answer: 0
    },
    {
      q: "Какая копия отделяет и вложенный объект?",
      options: [
        ["[[structuredClone(a)]]", "Глубокая копия."],
        ["[[{ ...a }]]", "Только первый слой."],
        ["[[Object.assign({}, a)]]", "Тоже поверхностная."]
      ],
      answer: 0
    },
    {
      q: "Как подключить модуль в HTML?",
      options: [
        [`[[<script type="module" src="...">]]`, "Тогда работают import и export."],
        [`[[<script src="...">]]`, "import даст SyntaxError."],
        [`[[<link rel="module">]]`, "Такого способа нет."]
      ],
      answer: 0
    }
  ],
  recap: "?. — где значения может не быть, entries — чтобы пройти по объекту, spread — для копии. В поверхностной копии вложенный объект общий.",
  links: [
    ["MDN: модули", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules"],
    ["MDN: Destructuring", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring"],
    ["MDN: structuredClone", "https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone"]
  ],
  terms: [
    ["optional chaining (?.)", "Обращение, которое не даёт ошибку, если значения нет."],
    ["Object.entries", "Разбор объекта на пары ключ-значение."],
    ["модуль", "Файл со своей областью."],
    ["export / import", "Отдать из модуля и взять."],
    ["destructuring", "Раскрытие объекта или массива на имена."],
    ["rest", "Собрать оставшиеся элементы."],
    ["shallow copy", "Копия только первого слоя."],
    ["deep copy", "Копия всех слоёв."]
  ],
  playground: {
    task: "Сократи код через destructuring: переведи параметр [[tavsif]] в вид [[{ nomi, narx, ...boshqa }]]. Потом сделай, чтобы отсутствие [[ombor]] у второго товара не давало ошибку.",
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
  title: "Slider и Auth",
  summary: "Напишешь слайдер, подключишься к космическим API и поймёшь, как устроен вход.",
  goals: [
    "Напишешь логику слайдера с нуля",
    "Отправишь запрос с ключом API",
    "Используешь короткий путь && и ||",
    "Объяснишь вход по токену"
  ],
  sections: [
    {
      title: "Slider",
      body: `Slider — слайды, которые по очереди видны в одном окне. Секрет: длинная лента, которую сдвигают на [[translateX(-indeks * 100%)]]. Состояние одно — текущий индекс.

Чтобы не выйти за край, есть остаток: [[(i + 1) % soni]], назад: [[(i - 1 + soni) % soni]].`,
      analogy: "Киноплёнка: движется перед проектором, а зритель каждый раз видит один кадр.",
      why: "Для галереи, отзывов клиентов. Слайдер, который листается сам, часто раздражает: если ставишь, пусть останавливается при наведении и имеет кнопки.",
      code: `const lenta = document.querySelector(".lenta");
const soni = lenta.children.length;
const raqam = document.querySelector("#raqam");
let i = 0;

function och(yangi) {
  i = (yangi + soni) % soni;                       // идёт по кругу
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

i = (i - 1) % soni;        // при i = 0 выйдет -1`,
        good: `let i = 0;
const soni = 4;

i = (i - 1 + soni) % soni;`,
        why: "В JavaScript остаток отрицательного числа отрицательный. Если сначала прибавить soni, будет всегда положительный."
      }
    },
    {
      title: "API NASA и SpaceX",
      body: `**NASA API** — [[api.nasa.gov]]: снимок дня (APOD), фото Марса. Ключ бесплатный, для пробы есть [[DEMO_KEY]], но его часовой лимит быстро кончается.

**SpaceX API** написали добровольцы, он не официальный ([[github.com/r-spacex/SpaceX-API]]). Данные больше не обновляются, но список ракет удобен для тренировки.`,
      analogy: "Ключ — читательский билет: по нему знают, кто ты и сколько книг взял.",
      why: "Общий порядок для API с ключом: регистрация → ключ → добавить в запрос → следить за лимитом (429 — «слишком много запросов»).",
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
      result: `Структура ответа kunSurati():
{ title: '...', url: 'https://apod.nasa.gov/...', turi: 'image', date: 'YYYY-MM-DD' }

turi иногда 'video': тогда нужен <iframe>, а не <img>.
Внешний API может не работать, всегда рисуй состояние ошибки.`,
      mistake: {
        lang: "js",
        bad: "img.src = data.url;   // в некоторые дни приходит видео",
        good: `if (data.media_type === "image") img.src = data.url;
else iframe.src = data.url;`,
        why: "Прочитай в документации все варианты ответа. Код, который работает сегодня, завтра сломается на ответе другого типа.",
        part: true
      }
    },
    {
      title: "Short-circuiting: && и ||",
      body: `Логические операторы возвращают не просто true/false, а **само значение**. [[a && b]]: если a falsy — a, иначе b. [[a || b]]: если a truthy — a, иначе b.

Если ответ уже ясен, правая часть **вообще не выполняется**. Это называется short-circuit (короткое замыкание).`,
      analogy: "&& — «Ключ есть? Тогда открой дверь». Нет ключа — к двери и не идут. || — «Чай есть? Нет — дай воды».",
      why: `Условная отрисовка в React: [[{isOpen && <Modal />}]]. Для запасного значения || опасен: заменит и 0, и "", вместо него [[??]].`,
      code: `console.log("Ali" && "ikkinchisi", 0 && "ikkinchisi");
console.log("" || "zaxira", "Lola" || "zaxira");

const kirgan = true;
kirgan && console.log("Xush kelibsiz");          // выполнено
false && console.log("bu bajarilmaydi");

const soni = 0;
console.log(soni || 10, soni ?? 10);             // обрати внимание на разницу

let sozlama = null;
sozlama ||= { til: "uz" };                       // запишет, только если falsy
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

const ovoz = sozlama.ovoz || 50;   // превратил 0 в 50`,
        good: `const sozlama = { ovoz: 0 };

const ovoz = sozlama.ovoz ?? 50;`,
        why: "Пользователь мог поставить громкость 0 нарочно. ?? берёт запасное только при null и undefined."
      }
    },
    {
      title: "Аутентификация",
      body: `**Аутентификация** — вопрос «кто ты?» (телефон и пароль). **Авторизация** — «что тебе можно?» (админ или обычный).

После входа сервер даёт **token** — временный пропуск. В следующих запросах он идёт в заголовке [[Authorization: Bearer ...]]. Распространённый вид — **JWT** (JSON Web Token).`,
      analogy: "Гостиница: паспорт показываешь один раз (пароль), дают карту-ключ (token). Дальше у каждой двери прикладываешь карту, а когда срок выйдет, она не сработает.",
      why: "Фронтенд управляет только видом: спрятать кнопку — не защита. Настоящая проверка всегда на сервере. Безопаснее всего хранить токен в **httpOnly cookie**, который JavaScript не читает; его ставит сервер.",
      code: `const server = {                                    // вместо настоящего сервера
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
  tugma.disabled = true;                            // чтобы не нажали дважды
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
        why: "Отдельное сообщение выдаёт чужому, какие номера зарегистрированы.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Назови результаты: [[null || "a"]], [["x" && 0 && "y"]], [[0 ?? "z"]], [["" || null || "oxiri"]].`,
      solution: `console.log(null || "a");              // "a"
console.log("x" && 0 && "y");          // 0: остановился на первом falsy
console.log(0 ?? "z");                 // 0: не null и не undefined
console.log("" || null || "oxiri");    // "oxiri"`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Пусть слайдер листается сам каждые 3 секунды, а при наведении мыши и когда вкладка скрыта, останавливается.",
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

    // У того, кто попросил меньше движения, сам не листается
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      boshla();
      oyna.addEventListener("mouseenter", toxta);
      oyna.addEventListener("mouseleave", boshla);
      document.addEventListener("visibilitychange", () => (document.hidden ? toxta() : boshla()));
    }
  </script>
</body>
</html>`,
      note: "[[boshla]] каждый раз сначала удаляет старый interval, поэтому два таймера вместе не работают."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши [[authFetch(url)]]: к каждому запросу добавляет токен, а при 401 удаляет токен и отправляет на страницу входа.",
      solution: `async function authFetch(url, sozlama = {}) {
  const user = JSON.parse(sessionStorage.getItem("user") ?? "null");
  const r = await fetch(url, {
    ...sozlama,
    headers: {
      ...sozlama.headers,
      ...(user && { Authorization: \`Bearer \${user.token}\` }),   // только если есть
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
      note: "[[...(user && {...})]]: если user — null, [[...null]] ничего не добавит. Short-circuit и spread вместе."
    }
  ],
  homework: {
    task: "Сделай личный кабинет: вход через login endpoint DummyJSON, страница профиля, слайдер снимков космоса и выход.",
    checklist: [
      "Кто не вошёл, кабинет не видит",
      "Сообщение об ошибке общее и понятное",
      "Слайдером можно управлять с клавиатуры",
      "Во время запроса кнопка отключена",
      "В README написано, где хранится токен и почему"
    ]
  },
  quiz: [
    {
      q: "Формула возврата с последнего слайда на первый?",
      options: [
        ["[[(i + 1) % soni]]", "Остаток начнёт с 0."],
        ["[[i + 1]]", "Выйдет за край."],
        ["[[i % 1]]", "Всегда 0."]
      ],
      answer: 0
    },
    {
      q: "[[0 || 5]] и [[0 ?? 5]]?",
      options: [
        ["5 и 0", "?? считает 0 настоящим значением."],
        ["0 и 5", "Наоборот."],
        ["5 и 5", "?? срабатывает только при null и undefined."]
      ],
      answer: 0
    },
    {
      q: "Что такое аутентификация?",
      options: [
        ["Проверка, кто ты", "А авторизация — проверка прав."],
        ["Проверка разрешения", "Это авторизация."],
        ["Смена пароля", "Это отдельное действие."]
      ],
      answer: 0
    },
    {
      q: "Достаточно ли спрятать кнопку админа?",
      options: [
        ["Нет, сервер тоже должен проверять", "Запрос можно отправить вручную."],
        ["Да, не увидит — не нажмёт", "Есть DevTools и Postman."],
        ["Да, если hidden", "hidden легко убрать."]
      ],
      answer: 0
    },
    {
      q: "Статус 429?",
      options: [
        ["Отправлено слишком много запросов", "Надо подождать и повторить."],
        ["Нет ключа", "Это обычно 401 или 403."],
        ["Не найдено", "Это 404."]
      ],
      answer: 0
    }
  ],
  recap: "Slider — индекс и translateX. && и || возвращают значение, для запасного безопаснее ??. Токен — временный пропуск, проверка на сервере.",
  links: [
    ["NASA API", "https://api.nasa.gov/"],
    ["DummyJSON: Auth", "https://dummyjson.com/docs/auth"],
    ["MDN: &&", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND"]
  ],
  terms: [
    ["slider", "Блок, который показывает слайды по очереди."],
    ["short-circuit", "Не выполнять правую часть, если ответ уже ясен."],
    ["аутентификация", "Проверка, кто пользователь."],
    ["авторизация", "Проверка прав пользователя."],
    ["JWT", "Вид токена, в котором хранятся данные и подпись."],
    ["httpOnly cookie", "Запись, которую ставит сервер и не читает JavaScript."],
    ["rate limit", "Ограничение числа запросов."]
  ],
  playground: {
    task: "Добавь слайдеру точки: по кнопке на каждый слайд, текущая другого цвета. По нажатию открывается этот слайд.",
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
  title: "Hoisting и фильтры",
  summary: "Поймёшь, как работают объявления, загрузишь картинку и сделаешь полный каталог.",
  goals: [
    "Объяснишь hoisting на примерах",
    "Покажешь выбранную картинку без сервера",
    "Проверишь тип и размер файла",
    "Соединишь фильтр, поиск и сортировку"
  ],
  sections: [
    {
      title: "Hoisting",
      body: `**Hoisting** (поднятие) — объявления учитываются ещё до запуска кода. Результат разный:

- [[function f() {}]] — полностью готова, можно вызвать до объявления
- [[var x]] — имя есть, значение undefined
- [[let]], [[const]], [[class]] — имя есть, но в TDZ`,
      analogy: "Программка спектакля: список актёров объявлен в начале. function стоит на сцене одетая, var — имя есть, костюма нет, let — выходить на сцену ещё нельзя.",
      why: "Функции можно писать внизу файла, а главную логику оставить сверху: если делать это осознанно, код читается как книга. Код никуда не «переезжает», просто имена известны заранее.",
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
        why: "У var поднимается только имя, а не значение (функция). Поэтому получится вызов undefined."
      }
    },
    {
      title: "Загрузка картинки",
      body: `[[<input type="file">]] отдаёт выбранные файлы в [[input.files]]. У каждого есть [[name]], [[size]] (байты), [[type]]. Чтобы показать, [[URL.createObjectURL(file)]] создаёт временный адрес.

На сервер отправляют через [[FormData]].`,
      analogy: "Перед отправкой фото по почте вложить его в конверт и посмотреть на свет: оно ещё никуда не ушло.",
      why: "Проверь тип и размер до отправки: обидно загрузить фото на 20 МБ и потом узнать, что оно «слишком большое». Сервер всё равно пусть тоже проверяет.",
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
  if (manzil) URL.revokeObjectURL(manzil);      // освободить память от старого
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
        why: "Файл не превращается в JSON, останется [[{}]]. С FormData не пиши Content-Type сам: браузер поставит его вместе с нужной границей.",
        part: true
      }
    },
    {
      title: "Фильтр",
      body: `Если фильтров несколько, держи состояние в одном объекте: [[{ turkum: "", maxNarx: Infinity }]]. Каждый фильтр — условие, соединённое через [[&&]], а пустой пропускает всех.`,
      analogy: "Продавец одежды: «Синее, 40 размер, до 200 тысяч». Условие, которое ты не назвал, он не учитывает.",
      why: "При смене фильтра не храни результат, каждый раз считай заново из исходного массива. Иначе, когда фильтр снимут, товары не вернутся.",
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
console.log([...new Set(kitoblar.map((k) => k.turkum))]);    // варианты фильтра`,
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
        why: "Если записать обратно в исходный массив, остальные книги пропадут совсем.",
        part: true
      }
    },
    {
      title: "Поиск",
      body: "Хороший поиск учитывает три вещи: большие и маленькие буквы, пробелы по краям и, для узбекского, виды апострофа: [[']], [[‘]], [[ʻ]]. Поэтому обе стороны приводят к одному виду (**нормализация**). В русском так же поступают с «ё» и «е».",
      analogy: `Библиотекарь: скажешь "o'tkan kunlar" или "OTKAN KUNLAR" — принесёт одну и ту же книгу.`,
      why: `Если введено несколько слов, полезно находить то, где есть все: "bola shum" тоже найдёт "Shum bola". Хорошо и выделить найденное через [[<mark>]].`,
      code: `const norm = (s) => s.toLowerCase().replace(/['‘’ʻʼ\`]/g, "").trim();

function qidir(royxat, sorov) {
  const sozlar = norm(sorov).split(/\\s+/).filter(Boolean);
  return royxat.filter((nomi) => sozlar.every((s) => norm(nomi).includes(s)));
}
const kitoblar = ["O‘tkan kunlar", "Shum bola", "Yulduzli tunlar"];

console.log(qidir(kitoblar, "O'TKAN"));
console.log(qidir(kitoblar, "bola shum"));
console.log(qidir(kitoblar, "lar"));
console.log(qidir(kitoblar, "  ").length);     // пустой запрос: все`,
      lang: "js",
      result: `[ 'O‘tkan kunlar' ]
[ 'Shum bola' ]
[ 'O‘tkan kunlar', 'Yulduzli tunlar' ]
3`,
      mistake: {
        lang: "js",
        bad: `const natija = kitoblar.filter((k) => k.match(sorov));   // "c++" даст ошибку`,
        good: "const natija = kitoblar.filter((k) => norm(k).includes(norm(sorov)));",
        why: "[[match]] принимает текст за RegEx, и знак [[+]] или [[(]] от пользователя вызовет ошибку.",
        part: true
      }
    },
    {
      title: "Сортировка и всё вместе",
      body: "Порядок: исходный массив → фильтр → поиск → сортировка → разбивка на страницы → отрисовка. Если хранить функции сортировки в объекте, длинный if не нужен.",
      analogy: "Конвейер: каждая станция делает одно дело, изделие проходит их по очереди.",
      why: "Держать состояние в одном месте и при каждом изменении вызывать одну [[yangila()]] — это и есть идея render в React. Если записывать состояние и в адрес ([[?turkum=roman]]), ссылкой можно делиться.",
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
  holat[e.target.name] = e.target.value;       // name = ключ состояния
  yangila();
});
yangila();`,
      lang: "js",
      demoH: 190,
      demo: `<form><input name="q" aria-label="Qidirish" placeholder="Qidirish"> <select name="turkum" aria-label="Turkum"><option value="">Hamma turkum</option><option value="roman">Roman</option><option value="darslik">Darslik</option><option value="doston">Doston</option></select> <select name="tartib" aria-label="Tartib"><option value="nomi">Nomi bo'yicha</option><option value="arzon">Avval arzoni</option><option value="qimmat">Avval qimmati</option></select></form><p></p><ul></ul>`,
      mistake: {
        lang: "js",
        bad: `turkum.onchange = () => chiz(kitoblar.filter(t));
qidiruv.oninput = () => chiz(kitoblar.filter(q));   // turkum забыт`,
        good: `forma.addEventListener("input", (e) => {
  holat[e.target.name] = e.target.value;
  yangila();
});`,
        why: "Если каждый элемент фильтрует отдельно, они отменяют друг друга. Пусть всё идёт через одно состояние.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Что выведется? [[console.log(typeof f, typeof g); var g = () => {}; function f() {}]].",
      solution: `console.log(typeof f, typeof g);   // function undefined
var g = () => {};
function f() {}
// f поднялась полностью, у g только имя`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Напиши функцию, которая для нескольких выбранных картинок выводит общий размер и имена.",
      solution: `function hisobot(fayllar) {
  const royxat = [...fayllar];                 // FileList → массив
  const kb = royxat.reduce((s, f) => s + f.size, 0) / 1024;
  return \`\${royxat.length} ta fayl, \${kb.toFixed(1)} KB: \${royxat.map((f) => f.name).join(", ")}\`;
}
console.log(hisobot([{ name: "a.jpg", size: 2048 }, { name: "b.png", size: 1024 }]));
// 2 ta fayl, 3.0 KB: a.jpg, b.png`,
      note: "Для выбора нескольких файлов input нужен атрибут [[multiple]]."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши две функции: одна записывает состояние фильтра в адрес, другая читает его при открытии страницы.",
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
// В браузере: history.replaceState(null, "", manzilgaYoz(holat) || location.pathname);`,
      note: "[[history.replaceState]] меняет адрес без обновления страницы."
    }
  ],
  homework: {
    task: "Доделай каталог книжного магазина: добавление книги с картинкой, фильтр, поиск, сортировка и состояние в адресе.",
    checklist: [
      "Всё управление связано с одним объектом состояния",
      "Исходный массив при фильтре не меняется",
      "Проверяются тип и размер картинки",
      "Поиск одинаково находит oʻ и o'",
      "Если открыть скопированную ссылку, фильтр сохраняется"
    ]
  },
  quiz: [
    {
      q: "Что можно вызвать до объявления?",
      options: [
        ["[[function f() {}]]", "Поднимается полностью."],
        ["[[const f = () => {}]]", "Ошибка TDZ."],
        ["[[let f = function () {}]]", "Это тоже TDZ."]
      ],
      answer: 0
    },
    {
      q: "Что даёт [[URL.createObjectURL(file)]]?",
      options: [
        ["Временный адрес", "Картинку видно без отправки на сервер."],
        ["Ссылку на сервере", "Ничего не отправлено."],
        ["Размер файла", "Это file.size."]
      ],
      answer: 0
    },
    {
      q: "Чем отправить файл на сервер?",
      options: [
        ["FormData", "Несёт и файл, и тексты вместе."],
        ["JSON.stringify", "Файл останется {}."],
        ["localStorage", "К серверу это не относится."]
      ],
      answer: 0
    },
    {
      q: "Что будет, если записать отфильтрованное в исходный массив?",
      options: [
        ["Остальные элементы пропадут", "Не вернутся, даже если снять фильтр."],
        ["Работает быстрее", "Ценой потери данных."],
        ["Ничего", "Последствия серьёзные."]
      ],
      answer: 0
    },
    {
      q: "Какой порядок верный?",
      options: [
        ["фильтр → сортировка → страницы", "Страницы всегда в конце."],
        ["страницы → фильтр → сортировка", "Поиск пойдёт только внутри одной страницы."],
        ["отрисовка → фильтр", "Сначала расчёт, потом отрисовка."]
      ],
      answer: 0
    }
  ],
  recap: "function поднимается полностью, let и const в TDZ. Держи фильтры в одном состоянии и каждый раз считай заново из исходного массива.",
  links: [
    ["MDN: Hoisting", "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting"],
    ["MDN: работа с файлами", "https://developer.mozilla.org/en-US/docs/Web/API/File_API/Using_files_from_web_applications"],
    ["MDN: URLSearchParams", "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams"]
  ],
  terms: [
    ["hoisting", "Учёт объявлений до запуска кода."],
    ["File", "Объект с данными о выбранном файле."],
    ["FormData", "Объект для отправки файла и полей на сервер."],
    ["нормализация", "Приведение текстов к одному виду."],
    ["URLSearchParams", "Инструмент для работы с параметрами адреса."]
  ],
  playground: {
    task: "Добавь кнопку «Очистить»: все фильтры возвращаются к началу. Попробуй добавить и верхнюю границу цены (range).",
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
  title: "this и ООП",
  summary: "Разделишь код на объекты, похожие на реальные вещи, и разгадаешь тайну this.",
  goals: [
    "Скажешь значение this по способу вызова",
    "Покажешь разницу bind, call, apply",
    "Напишешь class и создашь объект",
    "Объяснишь четыре принципа ООП на примере"
  ],
  sections: [
    {
      title: "this",
      body: `[[this]] — **от чьего имени** вызвана функция. Зависит не от места записи, а от способа вызова:

- [[obj.f()]] — объект перед точкой
- [[f()]] — undefined (в strict)
- [[new F()]] — новый объект
- в стрелочной функции — внешний this, своего нет`,
      analogy: "Слово «я»: означает того, кто говорит. Скажет Али — Али, скажет Лола — Лола.",
      why: "Самая частая ошибка: отделить метод или передать его как callback — пропадает точка, а с ней и this. Решение: обернуть в стрелку или bind.",
      code: `"use strict";
const user = {
  ism: "Ali",
  salom() { return \`Men \${this?.ism}\`; },
  kechroq() {
    return [1].map(() => \`arrow: \${this.ism}\`)[0];   // внешний this = user
  },
  strelka: () => typeof this,                        // не свой у объекта
};
console.log(user.salom());

const f = user.salom;              // точка потерялась
console.log(f());

console.log(user.kechroq());
const lola = { ism: "Lola", salom: user.salom };
console.log(lola.salom());         // теперь перед точкой lola`,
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
        why: "В событии this — нажатый элемент. Внутри стрелки вызов через точку сохраняется.",
        part: true
      }
    },
    {
      title: "bind, call и apply",
      body: `Все три задают this вручную:

- [[f.call(obj, a, b)]] — вызывает сразу, аргументы через запятую
- [[f.apply(obj, [a, b])]] — сразу, аргументы массивом
- [[f.bind(obj)]] — не вызывает, а возвращает привязанную **новую функцию**`,
      analogy: "call и apply — «подпиши сейчас от имени Лолы». bind — постоянная доверенность на имя Лолы: используешь когда угодно.",
      why: "В современном коде нужны реже из-за стрелок и spread, но на собеседовании спрашивают и в старом коде их много.",
      code: `function tanishtir(salom, belgi) {
  return \`\${salom}, men \${this.ism}\${belgi}\`;
}
const ali = { ism: "Ali" };

console.log(tanishtir.call(ali, "Salom", "!"));
console.log(tanishtir.apply(ali, ["Assalom", "."]));

const aliniki = tanishtir.bind(ali, "Hey");     // привязан и первый аргумент
console.log(aliniki("?"));

const lola = { ism: "Lola", aliniki };
console.log(lola.aliniki("..."));               // bind закрепляет навсегда`,
      lang: "js",
      result: `Salom, men Ali!
Assalom, men Ali.
Hey, men Ali?
Hey, men Ali...`,
      mistake: {
        lang: "js",
        bad: "setTimeout(user.salom.call(user), 1000);   // сработает сразу",
        good: "setTimeout(user.salom.bind(user), 1000);",
        why: "call вызывает сразу, и в setTimeout попадёт результат. Для «потом» нужен bind или стрелка.",
        part: true
      }
    },
    {
      title: "class",
      body: `**Class** — шаблон для объектов одинаковой структуры. [[constructor]] — часть, которая работает при создании через [[new]]. Методы пишут без запятых, они общие для всех объектов.

[[get]] — метод, который читают как свойство, [[static]] принадлежит самому классу, а не объекту.`,
      analogy: "Форма для печенья: форма одна, печений много, украшение у каждого своё.",
      why: "Для того, у чего есть и состояние, и действия: корзина, таймер, герой игры. Для простых данных class не нужен, хватит объекта. В React сейчас вместо классов пишут функции.",
      code: `class Savat {
  static valyuta = "so'm";
  mollar = [];

  constructor(egasi) {
    this.egasi = egasi;
  }
  qosh(nomi, narx, soni = 1) {
    this.mollar.push({ nomi, narx, soni });
    return this;                       // для цепочки
  }
  get jami() {
    return this.mollar.reduce((s, m) => s + m.narx * m.soni, 0);
  }
}
const s1 = new Savat("Ali");
const s2 = new Savat("Lola");
s1.qosh("Kitob", 45000, 2).qosh("Ruchka", 3000);
console.log(s1.egasi, s1.jami, Savat.valyuta);
console.log(s2.jami, s1.qosh === s2.qosh);      // метод общий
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
        why: `Без this значение не запишется в объект. Без new будет ошибка "Class constructor Savat cannot be invoked without 'new'".`
      }
    },
    {
      title: "Принципы ООП",
      body: `**ООП** (object-oriented programming) — строить программу из взаимодействующих объектов. Четыре принципа:

- **Инкапсуляция** — спрятать внутреннее, открыть только нужные действия
- **Абстракция** — скрыть сложное за простой командой
- **Наследование** — взять общее от родителя
- **Полиморфизм** — на одну команду каждый отвечает по-своему`,
      analogy: "Машина: мотор закрыт (инкапсуляция), достаточно «нажать на газ» (абстракция), грузовик — тоже машина (наследование), сигнал у всех звучит по-разному (полиморфизм).",
      why: "Вопрос на собеседовании. Не заучивай, покажи на одном примере. Наследование не используй слишком часто: удобнее бывает положить один объект внутрь другого (**composition**, композиция).",
      code: `class Hisob {
  #balans = 0;                                   // инкапсуляция
  qosh(summa) {
    if (summa <= 0) throw new Error("Summa musbat bo'lsin");
    this.#balans += summa;
  }
  get balans() { return this.#balans; }          // только чтение
}
class Shakl { yuza() { return 0; } }             // наследование и полиморфизм
class Kvadrat extends Shakl { constructor(a) { super(); this.a = a; } yuza() { return this.a ** 2; } }
class Doira extends Shakl { constructor(r) { super(); this.r = r; } yuza() { return Math.round(Math.PI * this.r ** 2); } }

const h = new Hisob();
h.qosh(500);
console.log(h.balans);                           // абстракция: что внутри, неважно
console.log([new Kvadrat(4), new Doira(2)].map((s) => s.yuza()));`,
      lang: "js",
      result: `500
[ 16, 13 ]`,
      illustration: "oop-four",
      mistake: {
        lang: "js",
        bad: "hisob.balans = -1000;    // изменить может кто угодно",
        good: "hisob.yech(1000);        // правило проверяется в методе",
        why: "Если данные открыты, любое место программы может привести их в неверное состояние.",
        part: true
      }
    },
    {
      title: "Практика: класс таймера",
      body: "Соединяем всё: состояние, методы, callback и this. Из этого класса на одной странице можно сделать сколько угодно независимых таймеров.",
      analogy: "По одному чертежу собрать трое часов и повесить на стену: одни встанут, остальные идут.",
      why: "Внутри setInterval использована стрелка: она берёт внешний this, то есть объект таймера. С обычной function this потерялся бы.",
      code: `class Taymer {
  #id = null;
  soniya = 0;
  constructor(ildiz) {
    this.ekran = ildiz.querySelector("b");
    ildiz.addEventListener("click", (e) => {
      const amal = e.target.dataset.amal;
      if (amal) this[amal]();                    // вызов метода по имени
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
        why: "Обычную функцию вызывает сам браузер, и this не укажет на таймер. Стрелка сохраняет внешний this."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Класс [[Togri_tortburchak]] (прямоугольник): ширина и высота, площадь и периметр (через getter), метод «квадрат ли это».",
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
      task: "Сделай такой же счёт без class, через closure: баланс скрыт, есть методы qosh и yech.",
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
      note: "this вообще не использован, а значит, и потеряться не может. Верны оба подхода."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши свой bind: [[Function.prototype.meningBind]].",
      solution: `Function.prototype.meningBind = function (kim, ...oldingi) {
  const f = this;                       // от какой функции вызван
  return (...keyingi) => f.apply(kim, [...oldingi, ...keyingi]);
};
function ayt(a, b) { return \`\${this.ism}: \${a} \${b}\`; }
console.log(ayt.meningBind({ ism: "Ali" }, "bir")("ikki"));   // Ali: bir ikki`,
      note: "Здесь нужна обычная function: this — сама вызванная функция. В реальном проекте не меняй прототипы готовых объектов, это только упражнение."
    }
  ],
  homework: {
    task: "Добавь в магазин класс Savat (корзина): добавить, изменить количество, удалить, итог, сохранение в localStorage.",
    checklist: [
      "Внутренний массив private (#)",
      "Итог берётся через getter",
      "При неверном числе бросается ошибка",
      "Методы не трогают DOM, отрисовка отдельно",
      "Нет мест, где теряется this"
    ]
  },
  quiz: [
    {
      q: "Чему равен this в [[const f = user.salom; f()]]?",
      options: [
        ["undefined (в strict)", "Нет точки — нет и объекта."],
        ["user", "Только в [[user.salom()]]."],
        ["f", "Функция сама не становится this."]
      ],
      answer: 0
    },
    {
      q: "Откуда стрелочная функция берёт this?",
      options: [
        ["Из внешней области, где написана", "Своего нет."],
        ["Из объекта, который вызвал", "Это правило обычной функции."],
        ["Всегда window", "Зависит от внешней области."]
      ],
      answer: 0
    },
    {
      q: "Разница call и bind?",
      options: [
        ["call вызывает сразу, bind даёт новую функцию", "Для «потом» — bind."],
        ["bind быстрее", "Задача у них другая."],
        ["Ничем", "Разный вид результата."]
      ],
      answer: 0
    },
    {
      q: "Что делает [[new]]?",
      options: [
        ["Создаёт новый объект и запускает constructor", "this будет этим объектом."],
        ["Копирует class", "Класс остаётся один."],
        ["Подключает файл", "Это делает import."]
      ],
      answer: 0
    },
    {
      q: "На один метод разные объекты отвечают по-разному. Что это?",
      options: [
        ["Полиморфизм", "Например, yuza() у каждой фигуры своя."],
        ["Инкапсуляция", "Это скрытие внутреннего."],
        ["Hoisting", "Это об объявлениях."]
      ],
      answer: 0
    }
  ],
  recap: "this — кто вызвал. В callback бери стрелку. Class — шаблон, new — объект по нему. Четыре принципа: инкапсуляция, абстракция, наследование, полиморфизм.",
  links: [
    ["MDN: this", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this"],
    ["MDN: Class", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes"],
    ["javascript.info: bind", "https://javascript.info/bind"]
  ],
  terms: [
    ["this", "Слово, показывающее, от чьего имени вызвана функция."],
    ["bind / call / apply", "Способы задать this вручную."],
    ["class", "Шаблон для одинаковых объектов."],
    ["constructor", "Метод, который работает при создании через new."],
    ["getter", "Метод, который читают как свойство."],
    ["static", "Свойство или метод самого класса."],
    ["ООП", "Программирование на основе объектов."],
    ["инкапсуляция", "Скрытие внутреннего состояния."],
    ["полиморфизм", "Разный ответ на одну команду."],
    ["composition", "Использование одного объекта внутри другого."]
  ],
  playground: {
    task: "В методе [[yech]] («снять») выдавай ошибку, если просят больше, чем на балансе. Потом записывай каждое действие в массив [[tarix]].",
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
  title: "Наследование",
  summary: "Создашь один class из другого и защитишь внутренние данные.",
  goals: [
    "Напишешь дочерний класс через extends",
    "Используешь super двумя способами",
    "Создашь private-поле и метод",
    "Назовёшь правила constructor в дочернем классе"
  ],
  sections: [
    {
      title: "Inheritance: base и derived",
      body: `**Inheritance** (наследование) — один класс получает свойства и методы другого. Родитель — **base** (базовый) класс, потомок — **derived** (производный): [[class It extends Hayvon]].

Потомок может сделать **override** метода родителя (заменить своим).`,
      analogy: "Семейный рецепт: дедушкин плов — основа, ты добавляешь перепёлку и создаёшь свой. Исходный тоже на месте.",
      why: "Когда верна фраза «это вид ...»: собака — вид животного. «Машина — вид мотора» неверно, здесь мотор **внутри** машины.",
      code: `class Hayvon {
  constructor(ism) { this.ism = ism; }
  ovoz() { return "..."; }
  tanishtir() { return \`\${this.ism}: \${this.ovoz()}\`; }   // вызовет метод потомка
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
        bad: "class Savat extends Mahsulot { }   // корзина — не товар",
        good: `class Savat {
  mahsulotlar = [];                // внутри корзины товары
}`,
        why: "Наследование нужно не только ради экономии кода. Нет отношения «вид» — используй composition (композицию)."
      }
    },
    {
      title: "super",
      body: "[[super(...)]] — вызов constructor родителя в constructor потомка. Обязан стоять **раньше** [[this]]. [[super.metod()]] — вызвать метод родителя и дополнить его.",
      analogy: "Строить этаж: сначала должен стоять первый (super), потом строишь второй (this).",
      why: "Чтобы расширить метод, не заменяя целиком: сделанное родителем не пишешь снова.",
      code: `class Xodim {
  constructor(ism, maosh) { this.ism = ism; this.maosh = maosh; }
  malumot() { return \`\${this.ism}, \${this.maosh}\`; }
}
class Dasturchi extends Xodim {
  constructor(ism, maosh, til) {
    super(ism, maosh);                     // сначала родитель
    this.til = til;                        // потом сам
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
        why: "До super объекта this ещё нет: объект создаёт родитель."
      }
    },
    {
      title: "Private-поля",
      body: `[[#nom]] — поле, видимое только внутри класса. Снаружи [[hisob.#balans]] даст SyntaxError: код вообще не запустится. Метод тоже может быть private: [[#tekshir()]].

В старом коде увидишь [[_balans]]: это только договорённость, а не настоящая защита.`,
      analogy: "Банкомат: ящик с деньгами внутри, тебе доступны только кнопки. А подчёркивание — надпись «пожалуйста, не трогайте»: тронуть можно.",
      why: "Для состояния, правило которого нельзя нарушить: баланс не уходит в минус, число меняется только через метод.",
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
h.balans = 99999;                          // getter есть, setter нет: не повлияет
console.log(h.balans);
try { h.yech(900); } catch (x) { console.log(x.message); }
console.log(JSON.stringify(h));            // private-поле не выводится`,
      lang: "js",
      result: `500 kelishuv undefined
500
Mablag' yetarli emas
{"_eski":"kelishuv"}`,
      illustration: "private-fields",
      mistake: {
        lang: "js",
        bad: `class Hisob {
  constructor() { this.#balans = 0; }   // не объявлено
}`,
        good: `class Hisob {
  #balans = 0;
  constructor() { console.log(this.#balans); }
}`,
        why: "Private-поле обязательно объявить заранее в теле класса, иначе SyntaxError."
      }
    },
    {
      title: "Если в дочернем классе нет constructor",
      body: `Если потомок не пишет constructor, JavaScript сам ставит такой: [[constructor(...args) { super(...args); }]]. То есть constructor родителя сработает со всеми аргументами.

Значит, если новых полей нет, писать constructor не нужно.`,
      analogy: "Пока ребёнок не скажет «я сам», в доме действует порядок отца.",
      why: "Ошибка — оставить пустой: [[constructor() {}]] даст ReferenceError, потому что не вызван super.",
      code: `class Hayvon {
  constructor(ism, yosh) {
    this.ism = ism;
    this.yosh = yosh;
    console.log("Ota constructor ishladi");
  }
}
class It extends Hayvon {}               // нет constructor
const a = new It("Olapar", 3);
console.log(a);

class Mushuk extends Hayvon {
  jon = 9;                                // поле добавится и без constructor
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
        why: "Не пиши constructor, который ничего не добавляет. А если пишешь, первой строкой пусть будет super."
      }
    },
    {
      title: "Private-метод родителя не работает в потомке",
      body: `Private — **только для этого класса**. Потомок тоже считается чужим: через [[this.#maydon]] до поля родителя не дотянуться, будет SyntaxError.

Если потомку нужно, родитель даёт открытый метод или getter. Внутри него private-поле работает свободно.`,
      analogy: "Сейф отца: ребёнок пользуется всем в доме, но кода от сейфа не знает. Нужны деньги — просит отца.",
      why: `В других языках есть "protected" (открыто только потомкам), в JavaScript нет. Вместо него договорённость [[_nom]].`,
      code: `class Ota {
  #sir = 42;
  #hisobla() { return this.#sir * 2; }
  natija() { return this.#hisobla(); }         // открытая дверь
  static bormi(o) { return #sir in o; }        // проверка
}
class Bola extends Ota {
  kor() { return this.natija() + 1; }          // через открытый метод: можно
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
        why: "Имя private в потомке считается необъявленным. Если потомок напишет свой [[#hisobla]], это будет совсем другое поле, не родительское."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Создай из [[Transport]] классы [[Velosiped]] и [[Avtobus]]. [[malumot()]] у каждого выводит своё дополнение.",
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
      task: "Напиши свои классы ошибок: основной [[IlovaXatosi]], а от него [[TarmoqXatosi]] (со статусом) и [[TekshiruvXatosi]] (с полем).",
      solution: `class IlovaXatosi extends Error {
  constructor(matn, sozlama) {
    super(matn, sozlama);
    this.name = this.constructor.name;      // имя класса возьмёт само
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
      note: "Правило «нет constructor — работает родительский» пригодилось бы и здесь: для ошибки без новых полей хватит одной строки."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: `Напиши класс [[Hodisalar]] (EventEmitter): [[on(nom, f)]], [[off]], [[emit(nom, ...args)]]. Унаследуй от него [[Savat]] и при добавлении товара выдавай событие "ozgardi" («изменилось»).`,
      solution: `class Hodisalar {
  #tinglovchilar = {};
  on(nom, f) {
    (this.#tinglovchilar[nom] ??= []).push(f);
    return () => this.off(nom, f);              // функция отмены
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
    this.emit("ozgardi", this.mollar.length);   // через открытый метод
  }
}
const s = new Savat();
const bekor = s.on("ozgardi", (n) => console.log("Savatda:", n));
s.qosh("kitob");
bekor();
s.qosh("ruchka");     // теперь сообщения не будет`,
      note: "Savat ничего не знает об экране, только говорит «я изменился». Redux работает на похожей идее."
    }
  ],
  homework: {
    task: "Напиши на ООП маленькую игру или «аренду транспорта»: один базовый класс, минимум три дочерних, private-состояние.",
    checklist: [
      "Наследование только при отношении «вид»",
      "super на своём месте",
      "Есть минимум одно private-поле и метод",
      "Один метод работает у каждого потомка по-своему",
      "Работа с экраном вне классов"
    ]
  },
  quiz: [
    {
      q: "Что стоит первым в constructor потомка?",
      options: [
        ["[[super(...)]]", "this появляется после него."],
        ["[[this.x = x]]", "Будет ReferenceError."],
        ["[[return]]", "Не нужно."]
      ],
      answer: 0
    },
    {
      q: "Что, если потомок не написал constructor?",
      options: [
        ["Сработает constructor родителя со всеми аргументами", "JavaScript ставит его сам."],
        ["Объект создастся пустым", "Поля родителя есть."],
        ["Будет ошибка", "Ошибка, только если constructor написан без super."]
      ],
      answer: 0
    },
    {
      q: "Дотянется ли потомок до [[#maydon]] родителя?",
      options: [
        ["Нет, только через открытый метод", "Private — для этого класса."],
        ["Да, он же потомок", "Private закрыт и для потомка."],
        ["Через super.#maydon", "Это тоже SyntaxError."]
      ],
      answer: 0
    },
    {
      q: "Что такое override?",
      options: [
        ["Переписать метод родителя в потомке", "Через super.metod() можно вызвать и исходный."],
        ["Удалить метод", "Не удаляется."],
        ["Сделать метод private", "Не связано."]
      ],
      answer: 0
    },
    {
      q: `Почему "Savat extends Mahsulot" («корзина от товара») неверно?`,
      options: [
        ["Корзина — не вид товара", "Товары внутри неё, это композиция."],
        ["extends работает только один раз", "Такого ограничения нет."],
        ["Имена не похожи", "Имя неважно."]
      ],
      answer: 0
    }
  ],
  recap: "extends — отношение «вид». super раньше this. Не напишешь constructor — сработает родительский. Private закрыт и для потомка, используй открытый метод.",
  links: [
    ["MDN: extends", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends"],
    ["MDN: private-элементы", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements"],
    ["javascript.info: наследование", "https://javascript.info/class-inheritance"]
  ],
  terms: [
    ["inheritance (наследование)", "Получение классом свойств и методов другого."],
    ["base class", "Базовый, родительский класс."],
    ["derived class", "Производный, дочерний класс."],
    ["super", "Обращение к constructor или методу родителя."],
    ["override", "Переписать метод родителя в потомке."],
    ["private (#)", "Член, видимый только внутри этого класса."]
  ],
  playground: {
    task: "Допиши класс [[Omonat]] (вклад): [[foizQosh()]] прибавляет процент от текущего баланса. До private [[#balans]] напрямую не дотянуться — какой путь есть?",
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
    // допиши здесь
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
  summary: "Новые структуры данных, управление голосом, разбивка на страницы и полное повторение JavaScript.",
  goals: [
    "Отличишь ?? от ||",
    "Уместно используешь Set и Map",
    "Объяснишь, что делает Babel",
    "Отправишь запрос через Axios",
    "Напишешь pagination"
  ],
  sections: [
    {
      title: "Оператор ??",
      body: `**Nullish coalescing** ([[??]]) берёт правое, только если слева [[null]] или [[undefined]]. 0, пустой текст и false считаются настоящими значениями.

[[??=]] — записать, если пусто.`,
      analogy: "«Если дома нет чая, купи». Если известно, что осталось 0 граммов, — это ответ, а не «не знаю» (null).",
      why: "Для настроек и данных с сервера почти всегда нужен ??, а не ||. Смешивать их без скобок нельзя: SyntaxError.",
      code: `const sozlama = { ovoz: 0, nom: "", tema: null };

console.log(sozlama.ovoz || 50, sozlama.ovoz ?? 50);
console.log(sozlama.nom || "Mehmon", JSON.stringify(sozlama.nom ?? "Mehmon"));
console.log(sozlama.tema ?? "light", sozlama.til ?? "uz");

sozlama.tema ??= "dark";
sozlama.ovoz ??= 100;          // 0 остаётся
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
        why: "Язык не угадывает, что считать первым, — скажи сам скобками."
      }
    },
    {
      title: "Set",
      body: `**Set** — набор только уникальных значений. [[add]], [[has]], [[delete]], [[size]]. В массив — [[[...set]]].

Новые методы: [[union]] (объединение), [[intersection]] (пересечение), [[difference]] (разность).`,
      analogy: "Книга гостей: одного человека не записывают дважды, а на вопрос «есть ли он?» отвечают сразу.",
      why: "Чтобы убрать повторы и часто проверять «есть ли?»: на большом наборе [[has]] намного быстрее, чем [[includes]] у массива.",
      code: `const tanlangan = new Set([3, 7]);
tanlangan.add(9).add(7);                      // 7 — повтор, не добавится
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
        why: "У Set нет ни индексов, ни length. Нужен порядковый номер — бери массив."
      }
    },
    {
      title: "Map и проход по нему",
      body: `**Map** — пары ключ-значение. Отличие от объекта: ключ **любого типа**, порядок сохраняется, есть [[size]]. [[set]], [[get]], [[has]], [[delete]].

Проход: [[for (const [k, v] of map)]], [[map.forEach((v, k) => ...)]], [[map.keys()]], [[map.values()]].`,
      analogy: "Гардероб: отдаёшь жетон (ключ) и получаешь пальто (значение). Жетоном может быть и номер, и цветной камешек.",
      why: "Ключи заранее неизвестны или их часто добавляют и удаляют — Map. Запись с ясными полями (ism, yosh) — объект. Напрямую в JSON Map не превратить.",
      code: `const narxlar = new Map([["olma", 12000], ["anor", 25000]]);
narxlar.set("uzum", 18000).set("olma", 13000);     // обновит существующее

console.log(narxlar.get("olma"), narxlar.get("nok"), narxlar.size);
for (const [nomi, narx] of narxlar) console.log(nomi, narx);

const ali = { ism: "Ali" };
const tashrif = new Map([[ali, 1]]);               // ключ — объект
tashrif.set(ali, tashrif.get(ali) + 1);
console.log(tashrif.get(ali));

console.log(Object.fromEntries(narxlar));          // для JSON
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
        why: "Если писать через скобки, это станет обычным свойством и в Map не попадёт."
      }
    },
    {
      title: "Babel",
      body: `**Babel** — программа, которая переводит новый JavaScript в вид, понятный старым браузерам (**transpiler**). JSX тоже превращает в обычный JavaScript.

Для новых **методов** (например, [[toSorted]]) перевода мало, их добавляет **polyfill** (написанная вручную копия недостающей функции).`,
      analogy: "Переводчик: письмо с современными словами переписывает на языке, понятном дедушке. Смысл тот же.",
      why: "Сейчас его редко ставят отдельно: в Vite и Next.js такие инструменты (esbuild, SWC) уже есть. Но знать, зачем он, нужно.",
      code: `// Код, который написал ты:
const user = { ism: "Ali" };
const salom = (ism = "mehmon") => \`Salom, \${ism}\`;
const shahar = user?.manzil?.shahar ?? "noma'lum";`,
      lang: "js",
      result: `Код от Babel (упрощённо):

var user = { ism: "Ali" };
var salom = function (ism) {
  if (ism === void 0) ism = "mehmon";
  return "Salom, " + ism;
};
var m = user == null ? void 0 : user.manzil;
var shahar = (m == null ? void 0 : m.shahar) != null ? m.shahar : "noma'lum";`,
      mistake: {
        lang: "text",
        bad: "Поставил Babel, значит, все новые методы есть и в старом браузере",
        good: `Запись (=>, ?.)  → переведёт Babel
Метод (toSorted) → нужен polyfill
Проверка         → caniuse.com`,
        why: "Babel переводит запись, но не создаёт функцию, которой в браузере нет."
      }
    },
    {
      title: "SpeechRecognition",
      body: "**SpeechRecognition** — превращение речи в текст в браузере. Сейчас под именем [[webkitSpeechRecognition]] работает в основном в Chrome и Safari, в Firefox нет. Нужны разрешение на микрофон и https.",
      analogy: "Диктант: ты говоришь, секретарь записывает. Иногда слышит неверно, поэтому оставь возможность исправить текст.",
      why: "Удобно для голосового поиска и когда заняты руки. Пусть всегда можно и напечатать. Chrome отправляет речь на сервер: не используй для секретов. Для русского укажи [[ru-RU]], для узбекского [[uz-UZ]]; качество зависит от браузера.",
      code: `const Tanish = window.SpeechRecognition ?? window.webkitSpeechRecognition;
const tugma = document.querySelector("button");
const matn = document.querySelector("p");

if (!Tanish) {
  matn.textContent = "Brauzering ovozni tanimaydi. Matnni yozib kirit.";
  tugma.disabled = true;
} else {
  const tanish = new Tanish();
  tanish.lang = "uz-UZ";
  tanish.interimResults = true;                      // промежуточные результаты
  tanish.addEventListener("result", (e) => {
    matn.textContent = [...e.results].map((r) => r[0].transcript).join(" ");
  });
  tanish.addEventListener("error", (e) => { matn.textContent = \`Bo'lmadi: \${e.error}\`; });
  let yozyapti = false;                              // двойной start() даст ошибку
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
        why: "Проверить, есть ли возможность, прежде чем её использовать, — это **feature detection**. Если нет, предложи другой путь."
      }
    },
    {
      title: "Axios",
      body: "**Axios** — библиотека для запросов. Удобнее fetch: сама разбирает JSON ([[data]]), сама бросает ошибку при 4xx и 5xx, есть общие настройки и **interceptor** (проверка, которая работает перед каждым запросом).",
      analogy: "fetch — простой нож, axios — кухонный комбайн. Для маленького дела хватит ножа.",
      why: "Удобно, если проект большой, запросов много и везде нужен токен. Ради пары запросов ставить лишнюю библиотеку незачем.",
      code: `import axios from "axios";                // npm install axios

const api = axios.create({ baseURL: "https://dummyjson.com", timeout: 5000 });

api.interceptors.request.use((sozlama) => {   // токен к каждому запросу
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
      result: `сравни с fetch:

fetch   → проверь r.ok → r.json() → данные
axios   → data

GET https://dummyjson.com/products/search?q=phone&limit=5
Объект params axios сам превратит в адрес.`,
      mistake: {
        lang: "js",
        bad: `const r = await axios.get(url);
const data = await r.json();   // r.json is not a function`,
        good: "const { data } = await axios.get(url);",
        why: "axios уже превратил ответ в объект. А ответ с ошибкой лежит в [[x.response]].",
        part: true
      }
    },
    {
      title: "Pagination",
      body: `**Pagination** — разбивка длинного списка на страницы. Расчёт: [[jamiBet = Math.ceil(soni / hajm)]], кусок: [[slice((bet - 1) * hajm, bet * hajm)]].

Пути два: все данные в браузере (slice) или сервер каждый раз даёт одну страницу ([[?page=2&limit=10]]).`,
      analogy: "Книга: 500 страниц — это не один длинный лист, ты листаешь.",
      why: "Если записей больше сотни, делить надо на сервере: загрузка 10 000 товаров тратит трафик пользователя. При смене фильтра не забудь вернуть страницу на 1.",
      code: `const ismlar = Array.from({ length: 23 }, (_, i) => \`O'quvchi \${i + 1}\`);
const HAJM = 5;
let bet = 1;
const jamiBet = Math.ceil(ismlar.length / HAJM);
const ul = document.querySelector("ul");
const nav = document.querySelector("nav");

function och(yangi) {
  bet = Math.min(Math.max(yangi, 1), jamiBet);        // чтобы не выйти за край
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
        bad: `filtr.addEventListener("input", () => { chiz(); });   // остались на 5-й странице`,
        good: `filtr.addEventListener("input", () => { bet = 1; chiz(); });`,
        why: "Если после фильтра осталось 2 результата, 5-я страница пустая, и пользователь решит, что ничего не найдено.",
        part: true
      }
    },
    {
      title: "Полное повторение JavaScript",
      body: `Соединим пройденное за два месяца в одной задаче: отчёт по списку заказов. Читай код и для каждой строки называй, какая тема использована.

До React пусть будут крепкими пять тем: map/filter/reduce, destructuring и spread, Promise и async/await, модули, closure.`,
      analogy: "Последний урок вождения: каждое движение ты знаешь отдельно, теперь едешь по городу сам.",
      why: "Не понял какую-то строку — вернись к тому уроку и реши задание снова. В React эти знания нужны в каждой строке.",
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
        bad: "«Выучу JavaScript на 100%, потом перейду к React»",
        good: `Укрепи 5 главных тем → начни React →
возвращайся и повторяй, когда нужно`,
        why: "Знать каждый уголок языка не обязательно. Если основы крепкие, остальное придёт в проектах."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Найди число уникальных слов в предложении и сколько раз встречается каждое (через Set и Map).",
      solution: `const sozlar = "bir ikki bir uch ikki bir".split(" ");
console.log(new Set(sozlar).size);            // 3

const hisob = new Map();
for (const s of sozlar) hisob.set(s, (hisob.get(s) ?? 0) + 1);
console.log(hisob);   // Map(3) { 'bir' => 3, 'ikki' => 2, 'uch' => 1 }`
    },
    {
      level: "O'rta",
      lang: "js",
      task: `Сократи ряд страниц: 20 страниц, текущая 10 → [[[1, "…", 9, 10, 11, "…", 20]]].`,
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
      note: "Set убирает повторы: если текущая 1, она была бы записана дважды. flatMap позволяет дать несколько элементов из одного."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши **LRU-кеш**: размер ограничен, а когда полон, удаляется то, чем дольше всего не пользовались. Используй то, что Map хранит порядок.",
      solution: `class LRU {
  #map = new Map();
  constructor(hajm) { this.hajm = hajm; }
  get(k) {
    if (!this.#map.has(k)) return undefined;
    const v = this.#map.get(k);
    this.#map.delete(k);            // перенести в конец = «использован только что»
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
console.log(k.kalitlar);   // [ 'a', 'c' ]: b удалён`,
      note: "Известная задача с собеседований в крупных компаниях."
    }
  ],
  homework: {
    task: "Итоговый проект месяца: доведи приложение погоды или фильмов до уровня портфолио. Поиск, фильтр, страницы, избранное, modal и тема.",
    checklist: [
      "Код разделён на модули",
      "Избранным управляет Set или Map",
      "Pagination верно работает с фильтром",
      "У всех запросов есть загрузка, ошибка и пустое состояние",
      "Есть README, рабочая ссылка и скриншот",
      "Записал своими словами 5 главных тем JavaScript"
    ]
  },
  quiz: [
    {
      q: `Результат [[false ?? "x"]]?`,
      options: [
        ["[[false]]", "Заменяются только null и undefined."],
        [`[["x"]]`, "Так сделал бы ||."],
        ["[[undefined]]", "Слева точное значение."]
      ],
      answer: 0
    },
    {
      q: "Как узнать число элементов Set?",
      options: [
        ["[[set.size]]", "length нет."],
        ["[[set.length]]", "Вернёт undefined."],
        ["[[set.count()]]", "Такого метода нет."]
      ],
      answer: 0
    },
    {
      q: "Ключом должен быть объект. Что использовать?",
      options: [
        ["Map", "Ключом может быть любой тип."],
        ["Обычный объект", `Ключ станет "[object Object]".`],
        ["Массив", "Ключи — только индексы."]
      ],
      answer: 0
    },
    {
      q: "Что делает Axios при 404?",
      options: [
        ["Бросает ошибку, попадает в catch", "В этом главное отличие от fetch."],
        ["Возвращает обычный ответ", "Так ведёт себя fetch."],
        ["Пробует ещё раз", "Сам не повторяет."]
      ],
      answer: 0
    },
    {
      q: "47 записей, по 10 на странице. Сколько страниц?",
      options: [
        ["5", "ceil(4.7) = 5."],
        ["4", "Последние 7 не будут видны."],
        ["47", "Это число записей."]
      ],
      answer: 0
    }
  ],
  recap: "?? сохраняет 0. Set — уникальность, Map — любой ключ. Axios удобен, но хватает и fetch. Теперь ты готов к React.",
  links: [
    ["MDN: Set", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"],
    ["MDN: Map", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"],
    ["Документация Axios", "https://axios-http.com/docs/intro"],
    ["Babel", "https://babeljs.io/docs/"]
  ],
  terms: [
    ["nullish (??)", "Взять запасное, если null или undefined."],
    ["Set", "Набор уникальных значений."],
    ["Map", "Набор пар, где ключ любого типа."],
    ["Babel", "Программа, которая переводит новый JavaScript в старый."],
    ["transpiler", "Переводчик кода из одного вида в другой."],
    ["polyfill", "Написанная вручную копия функции, которой нет в браузере."],
    ["SpeechRecognition", "Возможность превращать речь в текст."],
    ["feature detection", "Проверка, есть ли возможность."],
    ["Axios", "Библиотека для отправки запросов."],
    ["interceptor", "Функция, которая работает перед каждым запросом или ответом."],
    ["pagination", "Разбивка списка на страницы."]
  ],
  playground: {
    task: "Добавь select для выбора размера страницы (3, 5, 10). При смене размера страница возвращается на 1.",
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
