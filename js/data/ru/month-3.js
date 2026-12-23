/* Месяц 3. В тексте: [[код]] — вид кода, **текст** — жирный. */
window.COURSE.push(
{
  id: "3-1",
  month: 3,
  day: 1,
  duration: "80 daqiqa",
  title: "Введение в JavaScript",
  summary: "Закрепишь знания HTML и CSS и запустишь свой первый код на JavaScript.",
  goals: [
    "Назовёшь хорошие привычки при написании HTML",
    "Ответишь на частые вопросы собеседований по HTML/CSS",
    "Узнаешь, где работает JavaScript",
    "Подключишь скрипт и поработаешь с console.log"
  ],
  sections: [
    {
      title: "HTML best practices",
      body: `Хороший HTML держится на трёх вещах: смысловые теги, правильная структура и доступность для всех (**accessibility** — сайт работает и для незрячего, и для человека без мыши).

- Один h1, заголовки по порядку
- У картинки alt, у поля label
- Для кнопки button, для перехода a
- Атрибут [[lang]] и проверка валидатором`,
      analogy: "Фундамент дома: его не видно, но если он кривой, перекосится всё, что сверху.",
      why: "Теперь к HTML добавится JavaScript. Если структура чистая, элемент легко найти и им управлять.",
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
        why: "Простое правило: ведёт на другой адрес — [[a]], делает что-то на этой странице — [[button]]. div с клавиатуры вообще не работает."
      }
    },
    {
      title: "Вопросы собеседований по HTML/CSS",
      body: `При приёме на работу обычно спрашивают это. Не заучивай ответ, говори своими словами и с примером.

- Что такое семантический тег и зачем он?
- Разница block, inline, inline-block?
- Box model и [[box-sizing]]?
- Как считается specificity?
- Когда flex, а когда grid?
- Разница [[display: none]] и [[visibility: hidden]]?
- Разница em и rem?`,
      analogy: "Экзамен по вождению: мало назвать правило, надо объяснить, почему оно такое.",
      why: "Хороший ответ из трёх частей: определение, пример, когда ты это применял. Фраза «я использовал это в своём проекте для шторы модального окна» сильнее заученного определения.",
      code: `Вопрос: относительно чего стоит position: absolute?

Хороший ответ:
«Относительно ближайшего родителя, у которого position не static.
 Например, я дал карточке relative, а метке absolute
 и поставил её в угол. Если такого родителя нет,
 элемент стоит относительно страницы.»`,
      lang: "text",
      result: `Определение  → одна фраза
Пример       → из своего проекта
Крайний случай → сказано и про «если его нет...»`,
      mistake: {
        lang: "text",
        bad: "На незнакомый вопрос: «Знаю, но не помню»",
        good: `На незнакомый вопрос: «С этим не работал. Предполагаю, что...,
проверю в MDN»`,
        why: "На собеседовании ценят честность и ход мыслей. Выдуманный ответ сразу заметен."
      }
    },
    {
      title: "Программирование и история JavaScript",
      body: `Программирование — записать компьютеру точную последовательность шагов. Такая последовательность называется **алгоритмом**.

JavaScript создал Брендан Эйх в компании Netscape в 1995 году за десять дней. Официальный стандарт — **ECMAScript** (ES). ES6 2015 года осовременил язык, теперь новая версия выходит каждый год. С Java у него почти нет общего, кроме имени.`,
      analogy: "Рецепт — это алгоритм: «вскипяти воду, посоли, жди 10 минут». Поменяешь порядок — и результат другой.",
      why: "Сегодня JavaScript работает не только в браузере, но и на сервере (Node.js), в мобильных (React Native) и компьютерных приложениях. Сам VS Code написан на языке этой же семьи.",
      code: `1995  создан JavaScript
1997  стандарт ECMAScript
2009  Node.js: JavaScript на сервере
2015  ES6: let, const, arrow function, class
2016+ небольшое обновление каждый год`,
      lang: "text",
      result: `Если в старом уроке много "var" и "function",
это может быть код эпохи до ES6.`,
      illustration: "js-place",
      mistake: {
        lang: "text",
        bad: "«Знаю Java, значит, знаю и JavaScript»",
        good: "«Это два разных языка, похожи только имена»",
        why: "Имя выбрали из-за тогдашней славы Java. В вакансиях это тоже разные профессии."
      }
    },
    {
      title: "Подключение скрипта и console.log()",
      body: `JavaScript подключают к странице через [[<script src="js/main.js" defer>]]. [[defer]] значит «запустись, когда HTML прочитан полностью».

**Console** — окно сообщений в DevTools. [[console.log()]] выводит туда любое значение. Через запятую можно передать несколько.`,
      analogy: "Приборная панель машины: внутрь двигателя не заглянешь, но по приборам видно, что происходит.",
      why: "Используешь каждый день: проверяешь, то ли значение, дошёл ли код до этого места. На готовом сайте лишние логи убирают.",
      code: `console.log("Salom, dunyo!");
console.log(2 + 3);
console.log("Yosh:", 20, "Talaba:", true);

console.warn("Bu ogohlantirish");     // жёлтый
console.error("Bu xato xabari");      // красный`,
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
        why: "Без defer скрипт запустится раньше, чем появятся кнопки, и не найдёт их. Второй путь — поставить script перед [[</body>]]."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Выведи в консоль три строки: имя, город и результат 365 * 24.",
      solution: `console.log("Aziza");
console.log("Samarqand");
console.log("Bir yilda soat:", 365 * 24);`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Напиши [[index.html]] и [[js/main.js]], правильно подключённые друг к другу. Скрипт стоит в head, но работает после HTML.",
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
      task: "Запиши алгоритм заваривания чая в 6–8 шагов. Минимум одно условие («если ...») и одно повторение («пока ...»).",
      solution: `1. Налей воду в чайник
2. Включи газ
3. Жди, пока вода не закипит          (повторение)
4. Если чай зелёный, остуди воду до 80 градусов   (условие)
5. Насыпь чай в заварник
6. Залей водой
7. Жди 5 минут
8. Налей в пиалу`,
      note: "Весь код в программировании собирается из этих трёх вещей: последовательность, условие, повторение."
    }
  ],
  homework: {
    task: "Создай новый репозиторий [[js-asoslari]]. Весь месяц в нём будет отдельная папка для каждого урока. В первой напиши скрипт-приветствие.",
    checklist: [
      "Скрипт в отдельном файле .js и подключён с defer",
      "В консоли нет ошибок",
      "Ты письменно ответил своими словами на 10 вопросов собеседований",
      "Репозиторий на GitHub, есть README"
    ]
  },
  quiz: [
    {
      q: "Что делает defer?",
      options: [
        ["Запускает скрипт, когда HTML прочитан", "Элементы уже готовы."],
        ["Отключает скрипт", "Скрипт работает, просто позже."],
        ["Запускает скрипт дважды", "Он работает один раз."]
      ],
      answer: 0
    },
    {
      q: "Как связаны JavaScript и Java?",
      options: [
        ["Это два разных языка", "Похожи только имена."],
        ["JavaScript — облегчённая версия Java", "Это распространённое заблуждение."],
        ["Java для браузера, JavaScript для сервера", "Скорее наоборот."]
      ],
      answer: 0
    },
    {
      q: "Что такое ECMAScript?",
      options: [
        ["Официальный стандарт JavaScript", "В нём записаны правила языка."],
        ["Имя браузера", "Браузер выполняет этот стандарт."],
        ["Библиотека CSS", "К CSS не относится."]
      ],
      answer: 0
    },
    {
      q: "Какой тег для элемента, который открывает окно на этой же странице?",
      options: [
        ["[[<button>]]", "Он делает дело на этой странице."],
        [`[[<a href="#">]]`, "Ссылка — для другого адреса."],
        ["[[<div>]]", "Его не нажать с клавиатуры."]
      ],
      answer: 0
    },
    {
      q: "Где виден результат console.log?",
      options: [
        ["В Console внутри DevTools", "Открывается по F12."],
        ["Вверху страницы", "Пользователь его не видит."],
        ["В HTML-файле", "Файл не меняется."]
      ],
      answer: 0
    }
  ],
  recap: "Подключай скрипт с defer, проверяй значения через console.log. Алгоритм — последовательность точных шагов.",
  links: [
    ["MDN: JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
    ["javascript.info", "https://javascript.info/"],
    ["MDN: Accessibility", "https://developer.mozilla.org/en-US/docs/Web/Accessibility"]
  ],
  terms: [
    ["алгоритм", "Последовательность точных шагов для выполнения задачи."],
    ["ECMAScript (ES)", "Официальный стандарт JavaScript."],
    ["accessibility", "Возможность пользоваться сайтом для всех, включая людей с ограничениями."],
    ["console", "Окно сообщений в DevTools."],
    ["defer", "Атрибут, который запускает скрипт после HTML."],
    ["Node.js", "Программа, которая запускает JavaScript без браузера."]
  ],
  playground: {
    task: "Перейди в окно JavaScript и выведи в консоль своё имя и год рождения. Потом нарочно напиши [[console.log]] с ошибкой и прочитай сообщение.",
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
  title: "Переменные и типы",
  summary: "Научишься хранить значения под именами, считать и различать типы данных.",
  goals: [
    "Создашь и назовёшь переменную",
    "Перечислишь типы данных",
    "Превратишь текст в число",
    "Округлишь и получишь случайное число через Math"
  ],
  sections: [
    {
      title: "Значение и переменная",
      body: `**Значение** — сами данные: [[25]], [["Ali"]]. **Переменная** (variable) — имя, данное значению. Если создать через [[let]], её можно потом менять, через [[const]] — нельзя.

Знак [[=]] — не «равно», а «запиши то, что справа, в имя слева».`,
      analogy: "Коробка с этикеткой: на этикетке имя, внутри значение. let — коробка, содержимое которой можно заменить, const — запечатанная.",
      why: "Когда значение нужно во многих местах или его смысл должен быть понятен. Что такое [[0.12]] — неясно, а [[qqsFoizi]] («процент НДС») говорит всё.",
      code: `const ism = "Aziza";
let yosh = 19;

console.log(ism, yosh);

yosh = 20;            // let можно менять
yosh = yosh + 1;      // можно и использовать старое значение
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
        why: "Имя не начинается с цифры и не содержит пробелов. Слова соединяют в camelCase: со второго слова с большой буквы."
      }
    },
    {
      title: "Data types: типы данных",
      body: `В JavaScript семь простых типов: [[string]] текст, [[number]] число, [[boolean]] true/false, [[undefined]] значение не задано, [[null]] нарочно пусто, [[bigint]] очень большое число, [[symbol]] уникальный знак. Всё остальное — [[object]].

[[typeof]] говорит тип значения.`,
      analogy: "Посуда на кухне: для жидкости банка, для крупы мешок. Тип решает, что можно делать со значением: текст нельзя умножить.",
      why: `[["5"]] из поля формы — это текст, а не число. Если не знать тип, в расчётах будет неожиданный результат.`,
      code: `console.log(typeof "Salom");
console.log(typeof 42);
console.log(typeof 3.14);        // дробь — тоже number
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof 10n);         // bigint
console.log(typeof null);        // старая ошибка языка!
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
        why: "С номером телефона ничего не считают, а ноль или плюс в начале не должны пропасть, поэтому это текст. А возраст сравнивают, это число."
      }
    },
    {
      title: "alert() и prompt()",
      body: `[[alert()]] — окно с сообщением. [[prompt()]] задаёт вопрос и возвращает ответ. Ответ всегда **текст**, а если нажать «Отмена» — [[null]].

[[confirm()]] спрашивает Да/Нет и возвращает true или false.`,
      analogy: "alert — громко объявить с порога: все бросают дела и слушают.",
      why: "Только для учёбы и быстрой проверки. Они останавливают страницу, и их вид нельзя изменить. На настоящем сайте используют формы и модальные окна.",
      code: `const ism = prompt("Isming nima?");
const yosh = Number(prompt("Yoshing nechada?"));

alert("Salom, " + ism + "!");
console.log("Kelasi yil", yosh + 1, "yoshga kirasan");`,
      lang: "js",
      result: `Если пользователь введёт "Ali" и "19":

[окно]  Salom, Ali!
Kelasi yil 20 yoshga kirasan`,
      mistake: {
        lang: "js",
        bad: `const yosh = prompt("Yoshing?");
console.log(yosh + 1);   // "19" + 1 = "191"`,
        good: `const yosh = Number(prompt("Yoshing?"));
console.log(yosh + 1);   // 20`,
        why: "prompt возвращает текст. Если к тексту прибавить число, они склеятся."
      }
    },
    {
      title: "Синтаксис",
      body: `Синтаксис — правила записи языка. JavaScript различает регистр: [[yosh]] и [[Yosh]] — два имени. Комментарий в одну строку — [[//]], в несколько — [[/* */]].

Текст берут в три вида кавычек: [[""]], [['']] и **backtick** (обратные). Внутрь обратных вставляют значение через [[\${}]] — это **template literal**.`,
      analogy: "Грамматика: при неверной точке или заглавной букве человек поймёт, а компьютер остановится.",
      why: "Template literal удобнее всего для смеси текста и значений: не нужны плюсы, и работает перенос строки.",
      code: `const ism = "Ali";
const narx = 85000;

console.log("Salom, " + ism + "!");      // старый способ
console.log(\`Salom, \${ism}!\`);           // template literal
console.log(\`2 ta choynak: \${narx * 2} so'm\`);
console.log('U "salom" dedi');           // внутри другие кавычки`,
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
        why: "[[Console]] с большой буквы — уже другое имя. Во второй строке не закрыта кавычка: не будет работать весь файл."
      }
    },
    {
      title: "Арифметика, Number() и -0",
      body: `[[+ - * /]] ты знаешь. [[%]] — **остаток** от деления, [[**]] — степень. [[Number("5")]] превращает текст в число, а если не выходит, даёт [[NaN]] (Not a Number, не число).

В JavaScript есть и отрицательный ноль ([[-0]]): [[0 === -0]] — true, но [[Object.is]] их различает. На практике почти не встречается, может появиться при округлении.`,
      analogy: "Остаток — делёж конфет: 7 конфет на 3 детей поровну, 1 остаётся. 7 % 3 = 1.",
      why: "Остаток нужен очень часто: проверить чётность ([[n % 2 === 0]]), взять каждый третий элемент, получить минуты из секунд.",
      code: `console.log(7 / 2, 7 % 2, 2 ** 3);
console.log(Number("12") + 3);
console.log(Number("12px"));       // превратить не удалось
console.log("8" - 0);              // короткий способ: вычесть 0
console.log(0.1 + 0.2);            // дробь хранится неточно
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
        why: "Компьютер хранит дробь в двоичной системе, и остаётся мелкая ошибка. Деньги считай целыми числами в самой мелкой единице (тийинах, копейках)."
      }
    },
    {
      title: "Increment, decrement и короткие записи",
      body: `[[i++]] — увеличить на один (increment), [[i--]] — уменьшить (decrement). [[son += 5]] — короткая запись [[son = son + 5]].

[[i++]] сначала отдаёт старое значение, потом увеличивает. [[++i]] сначала увеличивает.`,
      analogy: "Турникет: с каждым прошедшим счётчик растёт на один.",
      why: "В циклах и счётчиках. Не смешивай с другим действием в одной строке: на отдельной строке разница i++ и ++i не важна.",
      code: `let ball = 10;
ball++;
ball += 5;
ball *= 2;
console.log(ball);

let i = 5;
console.log(i++, i);   // сначала отдал 5, потом стал 6
console.log(++i, i);   // сначала стал 7`,
      lang: "js",
      result: `32
5 6
7 7`,
      mistake: {
        lang: "js",
        bad: `let son = 5;
son = son++;
console.log(son);   // 5: не увеличился`,
        good: `let son = 5;
son++;
console.log(son);   // 6`,
        why: "[[son++]] возвращает старое значение, и оно снова записывается в son. Достаточно просто [[son++]]."
      }
    },
    {
      title: "Math и bitwise",
      body: `[[Math]] — готовые математические функции: [[round]] округлить, [[floor]] вниз, [[ceil]] вверх, [[max]], [[min]], [[random]] случайное от 0 до 1.

**Bitwise** (дополнительная тема) — действия над двоичными цифрами числа: [[&]], [[|]], [[<<]]. В повседневной работе редкость.`,
      analogy: "Особые кнопки калькулятора: корень, процент. Формулу не пишешь, просто нажимаешь кнопку.",
      why: "Случайное целое от a до b: [[Math.floor(Math.random() * (b - a + 1)) + a]]. Часто пригодится в играх и упражнениях.",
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
        why: "Первый даёт и 0, а крайние числа выпадают вдвое реже. С floor + 1 у всех чисел равные шансы."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Посчитай площадь круга с радиусом 7 и округли до двух знаков.",
      solution: `const r = 7;
const yuza = Math.PI * r ** 2;
console.log(yuza.toFixed(2));   // 153.94`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "7384 секунды — это сколько часов, минут и секунд? Используй остаток.",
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
      task: "Найди сумму цифр трёхзначного числа, не превращая его в текст (например, 482 → 14). Потом поменяй местами значения двух переменных.",
      solution: `const son = 482;
const birlik = son % 10;
const onlik = Math.floor(son / 10) % 10;
const yuzlik = Math.floor(son / 100);
console.log(birlik + onlik + yuzlik);   // 14

let a = 1;
let b = 2;
[a, b] = [b, a];      // обмен
console.log(a, b);    // 2 1`,
      note: "Можно поменять и через третью переменную: [[let t = a; a = b; b = t;]]."
    }
  ],
  homework: {
    task: "Напиши скрипт «Расходы за месяц»: 5 переменных с расходами, сумма, средний расход в день и процент сбережений.",
    checklist: [
      "Неизменные значения в const",
      "Имена в camelCase и понятные",
      "Результат выводится через template literal",
      "Дроби округлены",
      "Минимум один раз использован %"
    ]
  },
  quiz: [
    {
      q: `Что даст [["5" + 2]]?`,
      options: [
        [`[["52"]]`, "Где есть текст, плюс склеивает."],
        ["[[7]]", `Для этого нужен [[Number("5") + 2]].`],
        ["Ошибку", "Ошибки не будет, поэтому это и опасно."]
      ],
      answer: 0
    },
    {
      q: "Чему равно [[17 % 5]]?",
      options: [
        ["[[2]]", "5 * 3 = 15, остаток 2."],
        ["[[3.4]]", "Это результат обычного деления."],
        ["[[3]]", "Это целая часть."]
      ],
      answer: 0
    },
    {
      q: "В каком типе хранят номер телефона?",
      options: [
        ["string", "Сохраняются + и нули в начале."],
        ["number", "Плюс и ноль в начале пропадут."],
        ["boolean", "Это только true или false."]
      ],
      answer: 0
    },
    {
      q: "Что такое [[typeof null]]?",
      options: [
        [`[["object"]]`, "Старая неисправленная ошибка языка."],
        [`[["null"]]`, "Так должно было быть, но нет."],
        [`[["undefined"]]`, "undefined — отдельный тип."]
      ],
      answer: 0
    },
    {
      q: "Когда появляется NaN?",
      options: [
        ["Когда не удалось превратить в число", `Например, [[Number("abc")]].`],
        ["Когда число слишком большое", "Тогда выйдет Infinity."],
        ["Когда переменная пустая", "Тогда будет undefined."]
      ],
      answer: 0
    }
  ],
  recap: "Сначала const, при необходимости let. Значение снаружи — текст: превращай его через Number. Остаток и Math нужны каждый день.",
  links: [
    ["MDN: типы данных", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures"],
    ["MDN: Math", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math"],
    ["javascript.info: переменные", "https://javascript.info/variables"]
  ],
  terms: [
    ["переменная (variable)", "Имя, данное значению."],
    ["string", "Тип текста."],
    ["number", "Тип числа."],
    ["boolean", "Тип, у которого только true или false."],
    ["undefined", "Состояние, когда значение не задано."],
    ["null", "Значение, нарочно оставленное пустым."],
    ["NaN", "Особое значение «не число»."],
    ["template literal", "Текст в обратных кавычках, куда вставляют значения через ${}."],
    ["camelCase", "Способ писать слова слитно, выделяя каждое большой буквой."],
    ["increment", "Увеличение на один."],
    ["bitwise", "Действия над двоичными цифрами числа."]
  ],
  playground: {
    task: "Меняй три переменные и следи за общей ценой. Потом добавь скидку 10% и округли результат через [[toFixed(0)]].",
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
  title: "Условия",
  summary: "Программа научится вести себя по-разному в разных ситуациях.",
  goals: [
    "Осознанно преобразуешь типы",
    "Объяснишь разницу var, let и const",
    "Напишешь сравнения и логические действия",
    "Примешь решение через if, else if, else",
    "Перечислишь значения truthy и falsy"
  ],
  sections: [
    {
      title: "Type conversion и coercion",
      body: `**Conversion** — ты сам преобразуешь тип: [[Number(x)]], [[String(x)]], [[Boolean(x)]]. **Coercion** — JavaScript делает это сам, не спрашивая.

Если в [[+]] есть хоть один текст, всё станет текстом. А в [[-]], [[*]], [[/]] — числом.`,
      analogy: "Conversion — ты сам меняешь деньги в банке. Coercion — продавец без спроса меняет их по своему курсу.",
      why: "Значение снаружи (форма, prompt) сразу преобразуй сам, потом используй. Тогда для coercion не останется места.",
      code: `console.log(String(25), Number("25"), Boolean("matn"));

console.log("5" + 2);
console.log("5" - 2);
console.log("5" * "2");
console.log(1 + 2 + "3");       // слева направо: 3, потом "33"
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
console.log(a > b);   // false: сравнил как текст`,
        good: `const a = Number("10"), b = Number("9");
console.log(a > b);   // true`,
        why: `Два текста сравнивают по буквам: знак "1" идёт раньше "9".`
      }
    },
    {
      title: "var, let, const",
      body: "[[const]] — нельзя присвоить заново. [[let]] — можно. [[var]] был единственным способом до 2015 года: он не признаёт границ блока [[{}]] и разрешает объявить повторно.",
      analogy: "const — дата рождения, let — адрес, var — старая телефонная книга: непонятно, чья запись и откуда взялась.",
      why: "Правило: всегда начинай с const, нужно менять — переходи на let, var в новом коде не используй. Глубже разберём в четвёртом месяце.",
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
        why: "Если присвоить const второй раз, программа остановится здесь. Но **содержимое** объекта в const менять можно, это увидишь в уроке 8."
      }
    },
    {
      title: "Сравнение и логические операторы",
      body: `Результат сравнения всегда true или false: [[>]], [[<]], [[>=]], [[<=]], [[===]] равно, [[!==]] не равно.

Логические: [[&&]] (и) — если оба true, [[||]] (или) — хотя бы один, [[!]] (не) — наоборот.`,
      analogy: "Вход в клуб: «старше 18 **и** есть билет» — нужно и то и другое. «Наличные **или** карта» — хватит одного.",
      why: "Чтобы объединить несколько условий в одном if. && сильнее ||, при смешивании ставь скобки.",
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
        why: "[[18 < yosh]] сначала даст true, потом [[true < 65]], то есть [[1 < 65]], всегда true. Пиши каждую границу отдельно."
      }
    },
    {
      title: "if, else if, else",
      body: "[[if]] выполняет блок, если условие в скобках true. [[else if]] — следующее условие, [[else]] — если ничего не подошло. Работает только **первый** подходящий блок.",
      analogy: "Светофор: зелёный — иди, жёлтый — притормози, иначе стой. Одновременно только одно.",
      why: "Порядок условий важен: самое строгое сверху. В оценках сначала проверяют больше 90.",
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
        why: "Один [[=]] не сравнивает, а **записывает** значение. Условие всегда выполнится, и переменная испортится."
      }
    },
    {
      title: "Truthy и falsy",
      body: `В if можно поставить любое значение, оно превратится в boolean. **Falsy** (равных лжи) мало: [[false]], [[0]], [[""]], [[null]], [[undefined]], [[NaN]] (а ещё [[-0]] и [[0n]]). Всё остальное — **truthy**.`,
      analogy: "Проверка коробки: «есть ли что-то внутри?» Пустая коробка или её отсутствие — «нет». Остальное — «есть».",
      why: "Коротко проверяют, заполнено ли поле, пришли ли данные: [[if (ism)]]. Но если 0 может быть верным значением, сравнивай точно.",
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
        why: "0 — настоящий ответ: «ноль штук». Считать его пустым — ошибка. А пустые массив и объект — truthy, это тоже многих путает."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Выведи, чётное число или нечётное, положительное, отрицательное или ноль.",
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
      task: "Определи високосный год: делится на 4, но не на 100; или делится на 400.",
      solution: `const yil = 2028;
const kabisa = (yil % 4 === 0 && yil % 100 !== 0) || yil % 400 === 0;
console.log(yil, kabisa ? "kabisa" : "oddiy");`,
      note: "2000 — високосный, а 1900 — обычный. Обязательно проверь на этих двух."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Даны три стороны. Может ли быть треугольник? Если да, скажи: равносторонний, равнобедренный или разносторонний.",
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
      note: "Сначала отделяют неверный случай, потом самое строгое условие, в конце общее."
    }
  ],
  homework: {
    task: "Напиши скрипт «Цена доставки»: цена зависит от расстояния, веса и срочности. Неверные значения (отрицательные, текст) лови отдельно.",
    checklist: [
      "Есть if минимум с 4 ветками",
      "Использованы и &&, и ||",
      "На неверный ввод есть понятное сообщение",
      "Проверены граничные значения (0, ровно 10 км)",
      "var не используется"
    ]
  },
  quiz: [
    {
      q: `Что даст [["5" - 2]]?`,
      options: [
        ["[[3]]", "При вычитании текст становится числом."],
        [`[["52"]]`, "Так бывает только с плюсом."],
        ["[[NaN]]", `"5" можно превратить в число.`]
      ],
      answer: 0
    },
    {
      q: "Что из этого falsy?",
      options: [
        [`[[""]]`, "Пустой текст — falsy."],
        [`[["0"]]`, "Непустой текст, truthy."],
        ["[[[]]]", "Пустой массив — тоже объект, truthy."]
      ],
      answer: 0
    },
    {
      q: "Что выбрать первым в новом коде?",
      options: [
        ["const", "Если нужно, потом перейдёшь на let."],
        ["var", "Это устаревший способ."],
        ["let, всегда", "Для неизменного значения const точнее."]
      ],
      answer: 0
    },
    {
      q: "В цепочке if верны два условия. Сколько блоков выполнится?",
      options: [
        ["Только первый", "Остальные else if не проверяются."],
        ["Оба", "Для этого нужны два отдельных if."],
        ["Последний", "Проверяется сверху вниз."]
      ],
      answer: 0
    },
    {
      q: "Результат [[!true || true]]?",
      options: [
        ["[[true]]", "false или true — true."],
        ["[[false]]", "Хватит true справа."],
        ["Ошибку", "Выражение правильное."]
      ],
      answer: 0
    }
  ],
  recap: `Преобразуй типы сам, сравнивай через ===, начинай с const. Запомни список falsy: false, 0, "", null, undefined, NaN.`,
  links: [
    ["MDN: if...else", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else"],
    ["MDN: Falsy", "https://developer.mozilla.org/en-US/docs/Glossary/Falsy"],
    ["javascript.info: преобразование типов", "https://javascript.info/type-conversions"]
  ],
  terms: [
    ["type conversion", "Программист сам преобразует тип."],
    ["type coercion", "JavaScript сам преобразует тип."],
    ["оператор", "Знак действия: +, ===, &&."],
    ["truthy", "Значение, которое в условии считается true."],
    ["falsy", "Значение, которое в условии считается false."],
    ["блок", "Код внутри фигурных скобок."]
  ],
  playground: {
    task: "Меняй возраст и билет и проверь все пути. Потом добавь условие «старше 65 — бесплатно».",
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
  title: "Знакомство с DOM",
  summary: "Найдёшь элементы на странице, изменишь их и ответишь на действия пользователя.",
  goals: [
    "Найдёшь элемент через querySelector",
    "Изменишь текст, class и атрибут",
    "Получишь значение из формы",
    "Прослушаешь событие через addEventListener",
    "Решишь задачу FizzBuzz"
  ],
  sections: [
    {
      title: "Выбор элемента",
      body: `**DOM** (Document Object Model) — дерево объектов, которое браузер построил из HTML. JavaScript меняет не файл, а именно это дерево.

[[document.querySelector("selector")]] — первый подходящий элемент, а если нет — [[null]]. [[querySelectorAll]] — все. Селектор пишут как в CSS.`,
      analogy: "Классный журнал: «первый ученик по имени Азиза» или «все ученики 5-А».",
      why: "В старом коде встречаются [[getElementById]], [[getElementsByClassName]], они тоже работают. querySelector заменяет их все.",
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
        why: `Забыта точка: тега [[<btn>]] нет, вернулся null. Ошибка "Cannot read properties of null" почти всегда значит «элемент не найден».`
      }
    },
    {
      title: "Работа с выбранным элементом",
      body: `- [[textContent]] — текст внутри
- [[classList.add / remove / toggle / contains]] — class
- [[setAttribute]], [[getAttribute]] или напрямую: [[img.src]], [[a.href]]
- [[style.xususiyat]] — inline-стиль, имя в camelCase: [[backgroundColor]]
- [[hidden]] — спрятать`,
      analogy: "Пульт от телевизора: громкость, канал, яркость. Телевизор один, кнопки разные.",
      why: "Чтобы менять вид, меняй class, а не style: стили останутся в CSS. style — только для вычисленных значений, например ширины прогресса.",
      code: `const karta = document.querySelector(".karta");
const rasm = document.querySelector("img");
const chiziq = document.querySelector(".chiziq");

karta.classList.add("faol");
karta.classList.toggle("yangi");         // не было — добавился
rasm.src = "shahar.jpg";
rasm.alt = "Kechki shahar";
chiziq.style.width = 25 + 40 + "%";      // вычисленное значение
karta.querySelector("p").textContent = karta.className;`,
      lang: "js",
      demo: `<style>.karta{padding:12px;border:2px solid #ccc}.faol{border-color:#7c5b00;background:#fdf3cf}.chiziq{height:10px;background:#ecc02f;margin-top:10px}</style><div class="karta"><img src="tog.jpg" alt="Tog'" width="120"><p></p><div class="chiziq"></div></div>`,
      mistake: {
        lang: "js",
        bad: `karta.style.background-color = "red";
karta.className = "faol";      // старые class пропали`,
        good: `karta.style.backgroundColor = "red";
karta.classList.add("faol");`,
        why: "Дефис в JavaScript — это вычитание. className заменяет все class сразу, а classList добавляет только один.",
        part: true
      }
    },
    {
      title: "addEventListener()",
      body: `**Event** (событие) — то, что произошло на странице: нажатие, ввод, отправка. [[el.addEventListener("click", funksiya)]] — «когда случится это, сделай то».

В функцию приходит объект [[event]]: [[event.target]] — какой именно элемент.`,
      analogy: "Дверной звонок: ставишь один раз, и он звонит, кто бы ни нажал. Ты не стоишь у двери.",
      why: `Это сердце интерактивного сайта. Одному элементу можно добавить несколько слушателей. [[onclick="..."]] в HTML — старый способ: код перемешивается.`,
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
        why: "Со скобками функция сработает **сейчас**, а слушателю достанется её результат. Без скобок передаётся сама функция.",
        part: true
      }
    },
    {
      title: "input, form, select и trim()",
      body: `Значение поля лежит в [[.value]] и всегда текст. У checkbox — [[.checked]] (true/false). В событии [[submit]] нужен [[event.preventDefault()]]: иначе страница обновится.

[[trim()]] убирает пробелы в начале и конце текста.`,
      analogy: "Почта: прежде чем открыть письмо, обрезаешь край конверта (trim) и проверяешь, есть ли внутри письмо.",
      why: `Пользователь случайно ставит пробел: [["  "]] выглядит как заполненное. submit срабатывает и на кнопку, и на Enter, поэтому слушай submit, а не click.`,
      code: `const forma = document.querySelector("form");
const javob = document.querySelector(".javob");

forma.addEventListener("submit", function (event) {
  event.preventDefault();                    // чтобы страница не обновилась
  const ism = forma.ism.value.trim();        // получить по name
  const shahar = forma.shahar.value;
  const rozi = forma.rozi.checked;

  if (ism === "") {
    javob.textContent = "Ismni yoz";
    return;                                  // здесь остановится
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
  console.log(ism);   // всегда пусто
});`,
        good: `const maydon = document.querySelector("#ism");
forma.addEventListener("submit", function () {
  console.log(maydon.value);
});`,
        why: "Первый взял значение при открытии страницы, когда поле ещё пустое. Читай значение **внутри** события.",
        part: true
      }
    },
    {
      title: "FizzBuzz",
      body: `Известное упражнение: выведи от 1 до 15. Делится на 3 — "Fizz", на 5 — "Buzz", на оба — "FizzBuzz".

Здесь использован цикл [[for]]: он повторяет код. Подробно — на следующем уроке.`,
      analogy: `Детская игра: считают по кругу и на числе, кратном 3, кричат вместо него "Fizz".`,
      why: "Её дают на собеседованиях, потому что она проверяет понимание порядка условий: самое строгое должно быть первым.",
      code: `for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) {          // и на 3, и на 5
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
  else if (i % 15 === 0) console.log("FizzBuzz");   // никогда не сработает
}`,
        good: `for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
}`,
        why: `15 делится и на 3, поэтому в первом варианте до "FizzBuzz" очередь не дойдёт никогда.`
      }
    },
    {
      title: "Сайты с задачами",
      body: "Программирование как спорт: понемногу каждый день. Бесплатные сайты с задачами: **Codewars** (уровни и короткие задачи), **LeetCode** (задачи с собеседований), **Exercism** (упражнения по направлениям), на узбекском — **robocontest.uz**.",
      analogy: "Шахматист решает этюды каждый день: в игре такой позиции может не быть, но глаз тренируется.",
      why: "Хватит 1–2 лёгких задач в день. Не придумал за 20 минут — прочитай решение, а завтра напиши заново по памяти.",
      code: `// Задача: если число чётное, верни "Even", если нечётное — "Odd"
function evenOrOdd(number) {
  if (number % 2 === 0) return "Even";
  return "Odd";
}
console.log(evenOrOdd(4), evenOrOdd(7), evenOrOdd(0));`,
      lang: "js",
      result: "Even Odd Even",
      mistake: {
        lang: "text",
        bad: "Увидел задачу → сразу стал искать решение",
        good: `1. Записал условие своими словами
2. Решил пример на бумаге
3. Написал код, проверил крайние случаи (0, пусто)
4. Потом прочитал чужие решения`,
        why: "Чтение готового решения даёт чувство, что всё понятно, но руки не учатся."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "html",
      task: "Пусть по нажатию кнопки абзац прячется, а по второму появляется.",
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
      task: "Пусть при вводе в поле снизу видно число символов, а если больше 20 — краснеет.",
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
      note: "Второй аргумент toggle: true — добавит, false — уберёт."
    },
    {
      level: "Qiyin",
      lang: "html",
      task: "Калькулятор валют: выбирают сумму и валюту, результат виден сразу. На пустую или отрицательную сумму есть сообщение (курс задай сам).",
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

  // событие input поднимается от полей к форме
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
      note: "Курсы для примера. Брать настоящий курс с сервера научишься в четвёртом месяце."
    }
  ],
  homework: {
    task: "Оживи форму связи из первого месяца: пусть проверка, сообщения об ошибках и успехе работают на JavaScript.",
    checklist: [
      "Слушается submit, есть preventDefault",
      "К каждому значению применён trim",
      "Сообщение об ошибке появляется рядом с полем",
      "Вид меняется через class",
      "Решил 3 задачи на Codewars"
    ]
  },
  quiz: [
    {
      q: `Что вернёт [[querySelector(".yoq")]], если ничего не найдено?`,
      options: [
        ["[[null]]", "Обратишься к его свойству — будет TypeError."],
        ["[[undefined]]", "DOM в этом случае даёт null."],
        ["Пустой массив", "Пустой список даёт querySelectorAll."]
      ],
      answer: 0
    },
    {
      q: "Как не дать странице обновиться при отправке формы?",
      options: [
        ["[[event.preventDefault()]]", "Останавливает обычное действие браузера."],
        ["[[return]]", "Только выходит из функции."],
        ["[[forma.stop()]]", "Такого метода нет."]
      ],
      answer: 0
    },
    {
      q: "Какой тип у [[input.value]]?",
      options: [
        ["Всегда string", `Даже при type="number".`],
        ["Зависит от введённого", "Напишешь число — всё равно придёт текст."],
        ["number", "Преобразуешь сам через Number()."]
      ],
      answer: 0
    },
    {
      q: "Метод, который убирает class, если он есть, и добавляет, если нет?",
      options: [
        ["[[classList.toggle]]", "Как выключатель."],
        ["[[classList.add]]", "Только добавляет."],
        ["[[classList.contains]]", "Только проверяет."]
      ],
      answer: 0
    },
    {
      q: `Почему [[addEventListener("click", f())]] — ошибка?`,
      options: [
        ["f вызовется сразу", "Нужно передать саму функцию."],
        ["click нужно писать большими буквами", "Имя события — маленькими."],
        ["Вместо f нужен текст", "Нужна функция."]
      ],
      answer: 0
    }
  ],
  recap: "Находи через querySelector, меняй через class, слушай через addEventListener. В форме помни тройку: submit, preventDefault, trim.",
  links: [
    ["MDN: введение в DOM", "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction"],
    ["MDN: addEventListener", "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"],
    ["Codewars", "https://www.codewars.com/"],
    ["LeetCode", "https://leetcode.com/"]
  ],
  terms: [
    ["DOM", "Дерево объектов, которое браузер строит из HTML."],
    ["event (событие)", "Действие, случившееся на странице: нажатие, ввод."],
    ["event listener", "Функция, которая ждёт событие."],
    ["preventDefault", "Отмена обычного действия браузера."],
    ["trim()", "Удаление пробелов по краям текста."],
    ["classList", "Инструмент для работы с class элемента."],
    ["FizzBuzz", "Известное упражнение на условия и циклы."]
  ],
  playground: {
    task: `Добавь кнопку «−», и пусть число не падает ниже 0. Если больше 10, цвет красный ([[classList.toggle("kop", soni > 10)]]).`,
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
  title: "Функции",
  summary: "Разделишь код на именованные части и поручишь повторы компьютеру.",
  goals: [
    "Узнаешь основные виды событий",
    "Объяснишь, почему выбирают ===",
    "Обработаешь текст методами",
    "Напишешь цикл for",
    "Создашь функцию с параметром и return"
  ],
  sections: [
    {
      title: "Виды событий",
      body: `Событий много, основные такие:

- Мышь: [[click]], [[dblclick]], [[mouseenter]], [[mouseleave]]
- Клавиатура: [[keydown]], [[keyup]]; [[event.key]] — какая клавиша
- Поле: [[input]] на каждой букве, [[change]] по окончании, [[focus]], [[blur]]
- Страница: [[submit]], [[scroll]], [[DOMContentLoaded]]`,
      analogy: "Датчики в доме: один реагирует на дверь, другой на дым. Нужный ставишь сам.",
      why: "[[input]] — для живого поиска, [[change]] — для select и checkbox, [[keydown]] — чтобы закрыть окно по Escape.",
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
        why: "Приставка [[on]] бывает только в атрибуте HTML ([[onclick]]). В addEventListener имя пишут чистым, а на ошибку браузер промолчит.",
        part: true
      }
    },
    {
      title: "== и ===",
      body: `[[==]] перед сравнением преобразует типы, а [[===]] сравнивает и тип. Всегда пиши [[===]] и [[!==]].

Единственное полезное исключение: [[x == null]] — подходит и null, и undefined.`,
      analogy: "== — «примерно тот человек», === — проверка по паспорту.",
      why: `Правила == запутаны: [[0 == ""]] — true, [[null == 0]] — false. С === неожиданностей нет.`,
      code: `console.log(5 == "5", 5 === "5");
console.log(0 == "", 0 === "");
console.log(null == undefined, null === undefined);
console.log(NaN === NaN, Number.isNaN(NaN));   // NaN не равен даже себе`,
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
        why: "Осознанно преобразуй тип, потом сравнивай строго. Тогда читающий код увидит, что возраст приходит текстом."
      }
    },
    {
      title: "Методы строк",
      body: `У текста есть готовые методы. Они возвращают **новый** текст, исходный не меняется.

- [[length]], [[at(-1)]] — длина, символ
- [[toUpperCase()]], [[toLowerCase()]]
- [[includes()]], [[startsWith()]], [[indexOf()]]
- [[slice(начало, конец)]] — вырезать
- [[replace()]], [[replaceAll()]], [[repeat()]]`,
      analogy: "Текст — печатный лист: стереть и переписать нельзя, можно лишь напечатать исправленную копию.",
      why: "Чтобы написать имя с большой буквы, не различать регистр в поиске, сократить длинный текст.",
      code: `const matn = "Front-end kursi";

console.log(matn.length, matn[0], matn.at(-1));
console.log(matn.toUpperCase());
console.log(matn.includes("end"), matn.indexOf("k"));
console.log(matn.slice(0, 9), "|", matn.slice(-5));
console.log(matn.replace("kursi", "darsi"));

const ism = "aZIZA";
console.log(ism[0].toUpperCase() + ism.slice(1).toLowerCase());
console.log(matn);      // исходный не изменился`,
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
        why: "Если не сохранить результат метода, он пропадёт. Методы никогда не меняют исходный текст."
      }
    },
    {
      title: "Цикл for",
      body: `Цикл — повторение кода. [[for (начало; условие; шаг)]]: начало один раз, условие перед каждым кругом, шаг после каждого.

[[while (условие)]] — когда заранее неизвестно, сколько будет кругов.`,
      analogy: "Бег вокруг стадиона: начинаешь с 0, проверяешь «меньше 5?», бежишь, прибавляешь к счёту один.",
      why: "Чтобы вывести 100 строк, посчитать сумму, пройти по массиву. Начинать i с 0 — привычка: в массиве тоже считают с 0.",
      code: `let yigindi = 0;
for (let i = 1; i <= 5; i++) {
  yigindi += i;
  console.log(\`\${i}-qadam, yig'indi \${yigindi}\`);
}

let pul = 1000;
let yil = 0;
while (pul < 1500) {      // неизвестно, сколько лет нужно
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
        why: "Если условие никогда не станет false, цикл **бесконечен**, и окно браузера зависнет. Проверь, что шаг приближает к условию."
      }
    },
    {
      title: "Функция",
      body: `Функция — именованный кусок кода. **Параметр** — место входа, **аргумент** — переданное настоящее значение, [[return]] — вернуть результат и выйти из функции.

Без return функция возвращает [[undefined]].`,
      analogy: "Кофейный автомат: кнопка (имя), «сахар 2» (аргумент), внутри работа, кофе в чашке (return).",
      why: "Если код повторился дважды или у дела есть ясное имя, вынеси в функцию. Одна функция — одно дело, а имя — глагол: [[hisobla]] («посчитай»), [[topKatta]] («найди большее»).",
      code: `function chegirma(narx, foiz = 10) {     // у foiz есть значение по умолчанию
  const ayirma = (narx * foiz) / 100;
  return narx - ayirma;
}

console.log(chegirma(200000));
console.log(chegirma(200000, 25));

const kitob = chegirma(50000, 20);       // сохранить результат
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
        why: "console.log только показывает, но не отдаёт значение. Если результат нужен дальше, нужен return."
      }
    },
    {
      title: "Точка с запятой",
      body: "В конце каждой команды ставят [[;]]. Если не поставить, JavaScript часто добавит сам — это **ASI** (automatic semicolon insertion). Но иногда не так, как ждёшь: если следующая строка начинается с [[(]] или [[[]].",
      analogy: "Точка в конце предложения: без неё человек поймёт, но иногда две фразы склеиваются и смысл меняется.",
      why: "Команда выбирает один стиль. Prettier при сохранении сам ставит точки с запятой, думать об этом не надо.",
      code: `function xato() {
  return            // ASI ставит ; здесь
  42;
}
console.log(xato());

function togri() {
  return (          // если скобка открыта на этой строке, продолжится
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
        why: "Первый читается как [[5[1, 2].forEach(...)]], и выходит TypeError."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Напиши функцию, которая возвращает большее из двух чисел (без [[Math.max]]).",
      solution: `function kattasi(a, b) {
  if (a > b) return a;
  return b;
}
console.log(kattasi(3, 9));   // 9`
    },
    {
      level: "O'rta",
      lang: "js",
      task: `Напиши две функции: одна возвращает текст наоборот, другая проверяет, **палиндром** ли это (читается одинаково с обеих сторон, например «шалаш»; в узбекском "kiyik").`,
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
      note: "Вторая функция использует первую: большие собираются из маленьких."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши функцию [[tubmi(n)]] (простое число делится только на 1 и на себя). Потом выведи в одну строку все простые от 1 до 50.",
      solution: `function tubmi(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {     // достаточно проверить до корня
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
      note: "Как только найден делитель, return останавливает функцию, остальное проверять не нужно."
    }
  ],
  homework: {
    task: "Создай файл «Инструменты»: минимум 6 полезных функций (формат цены, большая буква, сокращение, простое число, процент, случайное число) и по 3 проверки на каждую.",
    checklist: [
      "Каждая функция делает одно дело и названа глаголом",
      "Результат возвращается через return",
      "Минимум у одной есть параметр по умолчанию",
      "Все сравнения через ===",
      "Проверены крайние случаи (пустой текст, 0)"
    ]
  },
  quiz: [
    {
      q: "Что возвращает функция без return?",
      options: [
        ["[[undefined]]", "Результат не отдан."],
        ["[[null]]", "null нужно вернуть самому."],
        ["Значение последней строки", "В JavaScript не так."]
      ],
      answer: 0
    },
    {
      q: "Чем отличаются параметр и аргумент?",
      options: [
        ["Параметр — имя, аргумент — переданное значение", "В [[f(x)]] x — параметр, в [[f(5)]] 5 — аргумент."],
        ["Ничем", "В речи их путают, но смысл разный."],
        ["Аргумент бывает только числом", "Может быть любое значение."]
      ],
      answer: 0
    },
    {
      q: `Результат [[0 == ""]]?`,
      options: [
        ["[[true]]", "== превращает оба в числа. Поэтому используй ===."],
        ["[[false]]", "Это результат ===."],
        ["Ошибку", "Ошибки не будет."]
      ],
      answer: 0
    },
    {
      q: "Сколько кругов у [[for (let i = 0; i < 4; i++)]]?",
      options: [
        ["4", "i: 0, 1, 2, 3."],
        ["5", "На 4 условие станет false."],
        ["3", "0 тоже считается."]
      ],
      answer: 0
    },
    {
      q: "Какое событие срабатывает на каждой букве?",
      options: [
        ["[[input]]", "Удобно для живого поиска."],
        ["[[change]]", "Срабатывает при выходе из поля."],
        ["[[submit]]", "При отправке формы."]
      ],
      answer: 0
    }
  ],
  recap: "Используй ===, сохраняй результат методов текста, повторы выноси в цикл, дело — в функцию. Нужен результат — пиши return.",
  links: [
    ["MDN: функции", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"],
    ["MDN: String", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String"],
    ["MDN: for", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for"]
  ],
  terms: [
    ["функция", "Именованный кусок кода, который используют повторно."],
    ["параметр", "Имя на входе функции."],
    ["аргумент", "Настоящее значение, переданное функции."],
    ["return", "Вернуть результат и выйти из функции."],
    ["цикл (loop)", "Повторение кода."],
    ["метод", "Функция, принадлежащая объекту или тексту."],
    ["ASI", "Когда JavaScript сам ставит точку с запятой."],
    ["палиндром", "Текст, который читается одинаково с обеих сторон."]
  ],
  playground: {
    task: `Функция [[narxFormat]] выводит 1250000 как "1 250 000 so'm". Добавь ей второй параметр — валюту. Потом напиши функцию таблицы умножения от 1 до 10.`,
    html: "<h2>Funksiyalar</h2>",
    js: `function narxFormat(son) {
  const matn = String(son);
  let natija = "";
  for (let i = 0; i < matn.length; i++) {
    // пробел перед каждыми 3 знаками с конца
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
  title: "Switch и ошибки",
  summary: "Прочитаешь сообщение об ошибке и найдёшь причину. Добавишь на страницу новый элемент и сменишь тему.",
  goals: [
    "Различишь три основных типа ошибок",
    "Проверишь много вариантов через switch",
    "Создашь новый элемент и добавишь на страницу",
    "Сделаешь режим light/dark",
    "Уместно используешь тернарный оператор"
  ],
  sections: [
    {
      title: "Типы ошибок",
      body: `Сообщение об ошибке состоит из трёх частей: тип, причина и строка. Основные типы:

- [[SyntaxError]] — сломана запись, файл вообще не работает
- [[ReferenceError]] — такого имени нет
- [[TypeError]] — тип значения не подходит действию
- **Логическая ошибка** — сообщения нет, результат неверный`,
      analogy: "Врачу мало «болит живот», он спросит, где и когда. Сообщение об ошибке даёт именно это.",
      why: "Не пугайся и прочитай сообщение до конца: [[main.js:14]] — это строка 14. При логической ошибке помогут console.log или **debugger** в DevTools (выполнение кода по шагам).",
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
        why: "Непойманная ошибка останавливает остальную часть скрипта. Если элемента или данных может не быть, сначала проверь."
      }
    },
    {
      title: "switch",
      body: `[[switch]] сравнивает одно значение с несколькими точными вариантами (через ===). В конце каждого [[case]] нужен [[break]], [[default]] — если ничего не подошло.

Если написать несколько case подряд, они попадут в один блок.`,
      analogy: "Кнопки лифта: 1, 2, 3 — каждая ведёт на точный этаж. Кнопки «этажи выше 5» нет, для этого нужен if.",
      why: "Если вариантов больше 4 и все они — точные значения, switch читать легче. Для диапазонов ([[ball > 70]]) удобнее if.",
      code: `function kunTuri(kun) {
  switch (kun) {
    case "shanba":
    case "yakshanba":
      return "dam olish";        // если есть return, break не нужен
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
        why: "Без break сработает и всё после подходящего case: на красный выйдет сразу «стой» и «иди»."
      }
    },
    {
      title: "Создание элемента",
      body: `Три шага: [[document.createElement("li")]] — создать, [[textContent]] и class — заполнить, [[ota.append(el)]] — поставить на страницу. Удалить — [[el.remove()]].

[[prepend]] ставит в начало, [[before]] и [[after]] — рядом.`,
      analogy: "Новый стул: сначала его делают в мастерской (никто не видит), красят, потом вносят в комнату.",
      why: "Чтобы добавить пункт в список, показать сообщение, вывести данные с сервера. Текст пользователя всегда ставь через textContent, а не через [[innerHTML]].",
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
        why: "innerHTML выполняет введённое пользователем как HTML: может пройти чужой код. Такая атака называется **XSS** (cross-site scripting). Кроме того, пропадут слушатели старых кнопок.",
        part: true
      }
    },
    {
      title: "Режим light/dark",
      body: `Если цвета в переменных CSS, смена темы — это смена одного атрибута или class: [[document.documentElement.dataset.theme = "dark"]].

[[dataset]] — путь к атрибутам, которые начинаются с [[data-]]: [[data-theme]] → [[dataset.theme]].`,
      analogy: "Свет в комнате: мебель не меняешь, только цвет лампы, и всё выглядит иначе.",
      why: "Чтобы запомнить выбор, в четвёртом месяце добавишь [[localStorage]]. Состояние кнопки сообщай и через [[aria-pressed]].",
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
        why: "Если красить каждый элемент отдельно, про новый забудешь. Один атрибут и переменные CSS охватят всё."
      }
    },
    {
      title: "Тернарный оператор",
      body: "[[условие ? если_true : если_false]] — короткая форма if/else. Отличие: он даёт **значение**, поэтому его можно записать в переменную или вставить в текст.",
      analogy: "«Идёт дождь? Да — зонт, нет — очки». Один вопрос, два ответа.",
      why: "Когда есть два коротких варианта. Если условий три и больше, пиши if: вложенный тернарный не прочитать.",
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
        why: "Код короткий, но при каждом чтении его приходится разгадывать. Понятный код лучше короткого."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Напиши switch, который по номеру месяца (1–12) возвращает время года.",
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
      task: "Функция-калькулятор: передают два числа и знак действия. На деление на ноль и неизвестное действие вернётся текстовое сообщение.",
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
      task: "Функция уведомления: при вызове [[xabar(matn, turi)]] внизу страницы появляется цветное сообщение, а по нажатию исчезает. Типы: ok, xato.",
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
      note: `[[aria-live="polite"]] — программа чтения с экрана сама прочитает новое сообщение.`
    }
  ],
  homework: {
    task: "Напиши приложение «Список покупок»: добавить, удалить, отметить «куплено» и сменить тему.",
    checklist: [
      "Элементы созданы через createElement",
      "Пустой текст не добавляется",
      "Купленное выделяется через class",
      "Тема меняется через один атрибут",
      "В консоли нет ошибок"
    ]
  },
  quiz: [
    {
      q: `Какой тип у "Cannot read properties of null"?`,
      options: [
        ["TypeError", "У null нельзя взять свойство."],
        ["SyntaxError", "Запись верная, неверно значение."],
        ["ReferenceError", "Переменная есть, просто внутри null."]
      ],
      answer: 0
    },
    {
      q: "Что будет, если в switch забыть break?",
      options: [
        ["Выполнятся и следующие case", "Это называется fall-through."],
        ["Будет ошибка", "Ошибки нет, поэтому найти трудно."],
        ["switch остановится", "Как раз не остановится."]
      ],
      answer: 0
    },
    {
      q: "После createElement элемента не видно. Почему?",
      options: [
        ["Не сделан append", "Он пока только в памяти."],
        ["textContent не пустой", "Даже с текстом его надо поставить на страницу."],
        ["Нет defer", "Скрипт сработал, проблема в другом."]
      ],
      answer: 0
    },
    {
      q: "Как безопасно поставить текст пользователя на страницу?",
      options: [
        ["[[textContent]]", "Текст не выполняется как HTML."],
        ["[[innerHTML]]", "Может сработать чужой код."],
        ["[[eval]]", "Это самое опасное."]
      ],
      answer: 0
    },
    {
      q: "Когда нужен тернарный оператор?",
      options: [
        ["Чтобы выбрать одно из двух коротких значений", "Он возвращает значение."],
        ["Когда есть пять разных условий", "if или switch читаются лучше."],
        ["Вместо цикла", "Тернарный не повторяет."]
      ],
      answer: 0
    }
  ],
  recap: "Читай сообщение об ошибке до конца: тип, причина, строка. В switch нужен break, для элемента createElement + textContent + append.",
  links: [
    ["MDN: справочник ошибок", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors"],
    ["MDN: switch", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch"],
    ["MDN: createElement", "https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement"]
  ],
  terms: [
    ["SyntaxError", "Ошибка при сломанной записи кода."],
    ["ReferenceError", "Ошибка при обращении к несуществующему имени."],
    ["TypeError", "Ошибка, когда тип значения не подходит действию."],
    ["debugger", "Инструмент для проверки кода по шагам."],
    ["switch", "Сравнение одного значения со многими вариантами."],
    ["тернарный оператор", "Короткий выбор вида условие ? a : b."],
    ["dataset", "Путь к атрибутам data- из JavaScript."],
    ["XSS", "Атака, при которой на страницу внедряют чужой код."]
  ],
  playground: {
    task: "Добавь в список дел счётчик: «Всего: 3». Пусть обновляется и при добавлении, и при удалении ([[royxat.children.length]]).",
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
  title: "Массив",
  summary: "Научишься хранить много значений в одной переменной и управлять ими.",
  goals: [
    "Создашь массив и обратишься к элементу",
    "Добавишь и удалишь в начале и в конце",
    "Пройдёшь массив циклом",
    "Разделишь и склеишь текст через split и join"
  ],
  sections: [
    {
      title: "Что такое array",
      body: `**Array** (массив) — упорядоченный список значений. Элементы пишут внутри [[[]]] через запятую, **индекс** (номер) начинается с 0.

[[length]] — длина, последний элемент — [[arr[arr.length - 1]]] или [[arr.at(-1)]].`,
      analogy: "Вагоны поезда: пронумерованы с нулевого, в каждом один груз, а в конец можно прицепить новый.",
      why: "Товары, сообщения, оценки — если однотипных вещей много, нужен массив. Появились переменные вроде [[meva1]], [[meva2]], [[meva3]] — это знак, что нужен массив.",
      code: `const mevalar = ["olma", "anor", "uzum", "behi"];

console.log(mevalar[0], mevalar[2]);
console.log(mevalar.length, mevalar.at(-1));

mevalar[1] = "nok";              // обмен
console.log(mevalar);
console.log(mevalar[10]);        // такого места нет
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
        why: "Длина 3, а индексы 0, 1, 2. Последний всегда на один меньше."
      }
    },
    {
      title: "Добавить и удалить",
      body: `- [[push(x)]] — добавляет в конец, [[pop()]] — убирает последний
- [[unshift(x)]] — добавляет в начало, [[shift()]] — забирает первый

pop и shift возвращают убранный элемент. push и unshift — новую длину.`,
      analogy: "Стопка тарелок: кладёшь сверху (push), берёшь сверху (pop). Очередь: встаёшь в конец (push), вызывают с начала (shift).",
      why: "В большом массиве push и pop быстрые, а shift и unshift медленнее: сдвигаются все индексы. Для объединения есть **spread** (раскрытие): [[[...a, ...b]]].",
      code: `const navbat = ["Ali", "Vali"];

navbat.push("Gani");
navbat.unshift("Shoshilinch");
console.log(navbat);

const birinchi = navbat.shift();
const oxirgi = navbat.pop();
console.log(birinchi, oxirgi, navbat);

const kechki = ["Sobir"];
const hammasi = [...navbat, ...kechki, "Lola"];   // новый массив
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
        why: "push меняет массив и возвращает новую **длину**. Перезапишешь — вместо массива останется число."
      }
    },
    {
      title: "Проход по массиву",
      body: "Самый простой путь — [[for]] и индекс. Сумма, максимум, поиск — всё по одной схеме: снаружи начальное значение, внутри обновление.",
      analogy: "Кассир: проводит каждый товар с ленты по одному и прибавляет к общему счёту.",
      why: "Поймёшь эту схему — сразу увидишь в уроке 10, что делают [[reduce]] и [[filter]].",
      code: `const narxlar = [12000, 8500, 43000, 5000];

let jami = 0;
let engKatta = narxlar[0];        // не 0: все могут быть отрицательными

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
  jami += narxlar[i];   // в конце NaN
}`,
        good: `const narxlar = [100, 200, 300];
let jami = 0;

for (let i = 0; i < narxlar.length; i++) {
  jami += narxlar[i];
}`,
        why: "[[<=]] делает лишний круг: [[narxlar[4]]] — undefined, а число плюс undefined даёт NaN."
      }
    },
    {
      title: "split() и join()",
      body: `[[split(belgi)]] режет текст и делает массив. [[join(belgi)]] склеивает массив в текст. [[split("")]] даёт каждую букву отдельно.`,
      analogy: "Нарезать хлеб и нанизать куски на нитку: где прошёл нож, тот знак пропадает.",
      why: "Чтобы посчитать слова, разобрать дату, сделать из названия slug (текст для ссылки). Многие задачи с текстом решаются по схеме «раздели, измени, склей».",
      code: `const gap = "men front end o'rganyapman";
const sozlar = gap.split(" ");
console.log(sozlar, sozlar.length);

const [kun, oy, yil] = "23.12.2026".split(".");   // сразу дать имена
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
        why: "split возвращает новый массив, а сам текст остаётся текстом. Запиши результат в переменную."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Найди, сколько в массиве чётных чисел.",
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
      task: `Сделай первую букву каждого слова большой: "toshkent shahri" → "Toshkent Shahri".`,
      solution: `function boshHarflar(gap) {
  const sozlar = gap.split(" ");
  for (let i = 0; i < sozlar.length; i++) {
    const s = sozlar[i];
    sozlar[i] = s.slice(0, 1).toUpperCase() + s.slice(1);
  }
  return sozlar.join(" ");
}
console.log(boshHarflar("toshkent shahri"));`,
      note: "[[slice(0, 1)]] не даст ошибки и на пустом тексте, а [[s[0].toUpperCase()]] даст."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Переверни массив без готового [[reverse]] и не создавая новый (на месте).",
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
      note: "Схема двух указателей: меняем местами от краёв к центру, средний остаётся на месте."
    }
  ],
  homework: {
    task: "Перенеси список дел в массив: страница всегда рисуется заново из массива (функция [[chiz()]]).",
    checklist: [
      "Данные в массиве, DOM только показывает",
      "Добавление через push, удаление — из массива",
      "chiz() сначала очищает список",
      "Для пустого списка есть понятная надпись",
      "Общее число берётся из length"
    ]
  },
  quiz: [
    {
      q: `Индекс [["c"]] в [[["a", "b", "c"]]]?`,
      options: [
        ["[[2]]", "Счёт начинается с 0."],
        ["[[3]]", "Это длина."],
        ["[[1]]", `Это "b".`]
      ],
      answer: 0
    },
    {
      q: "Какой метод добавляет в конец массива?",
      options: [
        ["[[push]]", "Возвращает новую длину."],
        ["[[unshift]]", "Добавляет в начало."],
        ["[[pop]]", "Убирает последний."]
      ],
      answer: 0
    },
    {
      q: `Чему равно [["a-b-c".split("-").length]]?`,
      options: [
        ["[[3]]", "Получится три части."],
        ["[[5]]", "Это длина текста."],
        ["[[2]]", "Это число дефисов."]
      ],
      answer: 0
    },
    {
      q: "Как правильно проверить, массив ли это?",
      options: [
        ["[[Array.isArray(x)]]", "Даёт точный ответ."],
        [`[[typeof x === "array"]]`, `typeof вернёт "object".`],
        ["[[x.length > 0]]", "У текста тоже есть length."]
      ],
      answer: 0
    },
    {
      q: "Даст ли ошибку [[const a = []; a.push(1)]]?",
      options: [
        ["Нет, const не защищает содержимое массива", "Нельзя только присвоить a новое значение."],
        ["Да, const не меняется", "Не меняется привязка, а содержимое — меняется."],
        ["Только в strict-режиме", "В strict-режиме тоже работает."]
      ],
      answer: 0
    }
  ],
  recap: "Индекс с 0, последний length - 1. push/pop в конце, unshift/shift в начале. split делит, join склеивает.",
  links: [
    ["MDN: Array", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array"],
    ["javascript.info: массивы", "https://javascript.info/array"]
  ],
  terms: [
    ["array (массив)", "Упорядоченный список значений."],
    ["индекс", "Номер элемента, начиная с 0."],
    ["push / pop", "Добавить в конец массива и взять с конца."],
    ["shift / unshift", "Взять из начала массива и добавить в начало."],
    ["spread (...)", "Раскрытие массива или объекта на элементы."],
    ["slug", "Текст с дефисами для ссылки."]
  ],
  playground: {
    task: "Допиши код, который находит самое длинное слово. Потом выведи слова в обратном порядке, склеив их.",
    html: "<h2>So'zlar</h2>",
    js: `const gap = "Dasturlash sabr va muntazam mashq talab qiladi";
const sozlar = gap.split(" ");

let engUzun = "";
for (let i = 0; i < sozlar.length; i++) {
  // напиши условие: текущее слово длиннее engUzun?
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
  title: "Объект",
  summary: "Опишешь в коде реальные вещи и поймёшь, как значения хранятся в памяти.",
  goals: [
    "Создашь объект, прочитаешь и изменишь его свойство",
    "Различишь обращение через точку и через скобки",
    "Нарисуешь разницу primitive и reference",
    "Уместно используешь parseInt и Number"
  ],
  sections: [
    {
      title: "Object",
      body: `**Object** (объект) — набор именованных значений: [[{ ключ: значение }]]. В других языках его называют **dictionary** (словарь) или **hash-table** (таблица с быстрым поиском по ключу).

[[user.ism]] — через точку, [[user["ism"]]] — через скобки. В скобки можно поставить и переменную.`,
      analogy: "Паспорт: «Фамилия: Каримова», «Год рождения: 2006». Данные находишь не по номеру, а по названию.",
      why: "Разные свойства одной вещи — объект, список одинаковых вещей — массив. Часто они идут вместе: массив объектов.",
      code: `const user = {
  ism: "Aziza",
  yosh: 20,
  manzil: { shahar: "Samarqand" },      // вложенный
  salomlash() {                          // функция внутри объекта: метод
    return \`Salom, men \${this.ism}\`;
  },
};

console.log(user.ism, user.manzil.shahar);
user.yosh = 21;                          // изменить
user.kasb = "dizayner";                  // добавить новое
delete user.yosh;                        // удалить
console.log(user.salomlash());
console.log("kasb" in user, user.telefon);

const kalit = "ism";
console.log(user[kalit]);                // ключ в переменной`,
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
        why: `[[user.kalit]] ищет свойство именно с именем "kalit". Нужно имя из переменной — используй скобки.`
      }
    },
    {
      title: "Массив объектов",
      body: "Большая часть данных с сервера приходит так: объекты внутри массива. Проходишь циклом и берёшь нужное свойство.",
      analogy: "Картотека: каждая карточка — книга (объект), а ящик — все карточки (массив).",
      why: "Страница товаров, таблица пользователей, сообщения чата — везде эта структура. У каждого пусть будет уникальный [[id]]: он нужен для поиска и удаления.",
      code: `const kitoblar = [
  { id: 1, nomi: "O'tkan kunlar", narx: 45000, bor: true },
  { id: 2, nomi: "Shum bola", narx: 30000, bor: false },
  { id: 3, nomi: "Sariq devni minib", narx: 38000, bor: true },
];

let jami = 0;
for (let i = 0; i < kitoblar.length; i++) {
  const k = kitoblar[i];
  if (!k.bor) continue;              // пропустить отсутствующие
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
const narxlar = [100, 200];   // отдельные массивы`,
        good: `const mahsulotlar = [
  { nomi: "A", narx: 100 },
  { nomi: "B", narx: 200 },
];`,
        why: "Если из двух параллельных массивов отсортировать или удалить в одном, они перестанут совпадать."
      }
    },
    {
      title: "Primitive и reference",
      body: `Простые типы (**primitive**) копируются по значению. А для объекта и массива переменная хранит **reference** (адрес): при копировании переносится только адрес, и оба имени смотрят на один объект.

Поэтому [[{} === {}]] — false: два разных адреса.`,
      analogy: "Primitive — число на бумажке: перепишешь себе, и у тебя своё. Reference — адрес дома: дашь другу, он покрасит стену, и у тебя она тоже покрашена.",
      why: "Если объект, переданный в функцию, изменить внутри, он изменится и снаружи — одна из самых частых ошибок. Для копии используй [[{ ...obj }]] или [[[...arr]]].",
      code: `let a = 5;
let b = a;
b = 10;
console.log(a, b);              // a не изменилась

const x = { yosh: 20 };
const y = x;                    // скопирован адрес
y.yosh = 21;
console.log(x.yosh);            // x тоже изменился!

const z = { ...x };             // новый объект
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
  user.yosh++;            // изменил исходный объект
  return user;
}`,
        good: `function yoshQosh(user) {
  return { ...user, yosh: user.yosh + 1 };
}`,
        why: "Если функция молча меняет переданный объект, тот, кто её вызвал, об этом не узнает. Вернуть новую копию безопаснее."
      }
    },
    {
      title: "parseInt и parseFloat",
      body: `[[parseInt("42px")]] берёт целое число в начале текста, [[parseFloat("3.5kg")]] — дробное. А [[Number()]] требует, чтобы числом был весь текст.

Второй аргумент parseInt — система счисления: [[parseInt("1010", 2)]] → 10.`,
      analogy: "Number — строгий контролёр: одна лишняя буква — и не пропустит. parseInt мягче: берёт число в начале, остальное отбрасывает.",
      why: `Для [["16px"]] из CSS удобен parseInt, для числа от пользователя — Number: он покажет, что "12abc" — ошибка.`,
      code: `console.log(parseInt("42px"), Number("42px"));
console.log(parseFloat("3.75 kg"), parseInt("3.75"));
console.log(parseInt("px42"));                // начинается не с цифры
console.log(parseInt("1010", 2), parseInt("ff", 16));
console.log(Number(""), parseInt(""));        // обрати внимание на пустой текст`,
      lang: "js",
      result: `42 NaN
3.75 3
NaN
10 255
0 NaN`,
      mistake: {
        lang: "js",
        bad: `if (parseInt(maydon.value)) saqla();   // проблема с "0" и "12abc"`,
        good: `const son = Number(maydon.value);
if (maydon.value.trim() !== "" && !Number.isNaN(son)) saqla();`,
        why: `0 не пройдёт, потому что falsy, а "12abc" пройдёт как 12.`,
        part: true
      }
    },
    {
      title: "Работа с типами: typeof и типизация",
      body: `**Типизация** — то, как язык относится к типам. JavaScript **динамический**: в один let можно записать число, потом текст. В **статическом** языке, как TypeScript, тип задан заранее.

[[typeof]] хорош для primitive. Для массива нужен [[Array.isArray]], для null — [[=== null]].`,
      analogy: "Динамический — мешок, куда можно положить что угодно. Статический — лоток для яиц: войдёт только яйцо, и об ошибке узнаёшь сразу, как кладёшь.",
      why: "Проверка типа в начале функции, которая работает с внешними данными, рано покажет ошибку. В пятом месяце TypeScript сделает это автоматически.",
      code: `function turi(q) {
  if (q === null) return "null";
  if (Array.isArray(q)) return "array";
  return typeof q;
}
console.log(turi(5), turi("a"), turi(null), turi([1]), turi({}), turi(turi));

let narsa = 5;
narsa = "endi matn";          // динамическая типизация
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
        why: `[[typeof null]] тоже даёт "object", и на следующем шаге будет TypeError.`
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Создай объект о телефоне (название, цена, память) и напиши метод, который выводит это одной фразой.",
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
      task: `Посчитай в объекте, сколько раз встречается каждая буква: "banan" → [[{ b: 1, a: 2, n: 2 }]].`,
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
      note: "Объект сработал как словарь: буква — ключ, количество — значение."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Проверь, одинаково ли содержимое двух простых объектов (без вложенных). Должно совпасть число ключей и каждое значение.",
      solution: `function tengmi(a, b) {
  const kalitlarA = Object.keys(a);     // массив ключей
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
      note: "[[===]] сравнивает только адрес, поэтому содержимое проверяем сами."
    }
  ],
  homework: {
    task: "Напиши приложение «Библиотека»: книги в массиве объектов, на странице карточки, статус «прочитано» переключается.",
    checklist: [
      "У каждой книги есть id, название, автор, статус",
      "Карточки рисуются из массива",
      "При смене статуса обновляются и массив, и страница",
      "Книга удаляется по id",
      "Исходный объект случайно не изменён"
    ]
  },
  quiz: [
    {
      q: "[[const b = a]] (a — объект). Что будет, если изменить b.x?",
      options: [
        ["a.x тоже изменится", "Оба смотрят на один адрес."],
        ["a не изменится", "Так только у primitive."],
        ["Будет ошибка, b — const", "const не защищает содержимое."]
      ],
      answer: 0
    },
    {
      q: "Имя ключа в переменной. Как прочитать?",
      options: [
        ["[[obj[kalit]]]", "В скобках переменная вычисляется."],
        ["[[obj.kalit]]", `Ищет именно имя "kalit".`],
        ["[[obj->kalit]]", "Такой записи нет."]
      ],
      answer: 0
    },
    {
      q: `Результат [[parseInt("15 ta")]]?`,
      options: [
        ["[[15]]", "Берёт число в начале."],
        ["[[NaN]]", "Так сделает Number."],
        [`[["15"]]`, "parseInt возвращает число."]
      ],
      answer: 0
    },
    {
      q: "Почему [[[] === []]] — false?",
      options: [
        ["Два отдельных объекта с разными адресами", "=== сравнивает адрес."],
        ["Пустые массивы запрещены", "Запрета нет."],
        ["Надо было взять ==", "С == тоже false."]
      ],
      answer: 0
    },
    {
      q: "Как сделать поверхностную копию объекта?",
      options: [
        ["[[{ ...obj }]]", "Создаётся новый объект."],
        ["[[const n = obj]]", "Копируется только адрес."],
        ["[[obj.copy()]]", "Такого метода нет."]
      ],
      answer: 0
    }
  ],
  recap: "Объект — ключи и значения, массив — упорядоченный список. Объект передаётся по адресу, для копии используй spread.",
  links: [
    ["MDN: работа с объектами", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects"],
    ["javascript.info: Reference", "https://javascript.info/object-copy"],
    ["MDN: parseInt", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt"]
  ],
  terms: [
    ["object (объект)", "Набор ключей и значений."],
    ["hash-table", "Таблица, которая быстро находит значение по ключу."],
    ["dictionary", "Словарь: другое название структуры с ключами."],
    ["primitive", "Простой тип, который копируется по значению."],
    ["reference", "Адрес объекта в памяти."],
    ["динамическая типизация", "Когда тип переменной может меняться во время работы."],
    ["статическая типизация", "Когда тип задан заранее и не меняется."]
  ],
  playground: {
    task: "Добавь в корзину третий товар и посчитай общую цену ([[narx * soni]]). Потом измени [[nusxa]] и проверь, изменится ли исходный объект.",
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
  title: "Date и циклы",
  summary: "Поработаешь с датами, изучишь короткие виды циклов и стрелочные функции.",
  goals: [
    "Создашь и отформатируешь дату",
    "Объяснишь разницу for...of и for...in",
    "Напишешь стрелочную функцию",
    "Используешь forEach, includes и map"
  ],
  sections: [
    {
      title: "Date",
      body: `[[new Date()]] — текущие дата и время. Внутри хранится число миллисекунд с 1 января 1970 года, поэтому даты можно вычитать.

Ловушка: [[getMonth()]] считает с 0 (январь — 0), [[getDay()]] — день недели (воскресенье — 0), [[getDate()]] — число месяца.`,
      analogy: "Секундомер запустили в 1970 году и не останавливали. Дата — число на нём, а календарь показывает его по-человечески.",
      why: "Для расчёта возраста, оставшихся дней, времени сообщения. Для красивого вывода есть [[toLocaleDateString()]], в сложных случаях берут библиотеку вроде date-fns.",
      code: `const sana = new Date(2026, 11, 23, 9, 5);   // 11 = декабрь!

console.log(sana.getFullYear(), sana.getMonth() + 1, sana.getDate());
console.log(sana.getHours(), sana.getMinutes(), "hafta kuni:", sana.getDay());

const yangiYil = new Date(2027, 0, 1);
const farq = yangiYil - sana;                // миллисекунда
console.log("Qoldi:", Math.floor(farq / (1000 * 60 * 60 * 24)), "kun");`,
      lang: "js",
      result: `2026 12 23
9 5 hafta kuni: 3
Qoldi: 8 kun`,
      mistake: {
        lang: "js",
        bad: "const oy = new Date(2026, 12, 1);   // январь 2027!",
        good: "const dekabr = new Date(2026, 11, 1);",
        why: "Месяцы 0–11. Напишешь 12 — ошибки не будет, дата перейдёт на следующий год."
      }
    },
    {
      title: "padStart",
      body: "[[matn.padStart(длина, знак)]] добавляет знаки **в начало**, пока текст не станет нужной длины. [[padEnd]] — в конец.",
      analogy: "Номера комнат в гостинице: вместо 5 пишут «005», и все одной длины.",
      why: "Для часов и дат: не 9:5, а 09:05. padStart есть только у текста, поэтому число сначала преврати через [[String()]].",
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
        why: "У числа нет метода padStart."
      }
    },
    {
      title: "for...of и for...in",
      body: `[[for (const x of massiv)]] — по значениям: массив, текст. [[for (const k in obyekt)]] — по ключам: объект.

Если нужен и индекс: [[for (const [i, x] of massiv.entries())]].`,
      analogy: "of — доставать вещи из сумки по одной. in — читать названия карманов.",
      why: "Короткая подсказка: **of** — сами элементы массива, **in** — ключи внутри объекта. Не используй in для массива: индексы придут текстом.",
      code: `const ranglar = ["qizil", "yashil"];
for (const rang of ranglar) console.log(rang);

for (const [i, rang] of ranglar.entries()) console.log(i, rang);

const user = { ism: "Ali", yosh: 20 };
for (const kalit in user) console.log(kalit, "=", user[kalit]);

for (const i in ranglar) console.log(i, typeof i);   // поэтому не используй`,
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
        why: `По обычному объекту нельзя пройти через of ("is not iterable"). Можно через [[Object.entries(obj)]], его увидишь в четвёртом месяце.`
      }
    },
    {
      title: "Стрелочная функция",
      body: `Стрелочная функция — короткая запись: [[(a, b) => a + b]]. Если тело — одно выражение, скобки и return не нужны. Открыл фигурные скобки — return обязателен.

При одном параметре круглые скобки необязательны: [[x => x * 2]].`,
      analogy: "СМС вместо официального письма: смысл тот же, лишних слов нет.",
      why: "Удобна для маленьких функций, которые передают в другие: map, addEventListener. Для метода объекта пиши обычную: в стрелочной [[this]] работает иначе (месяц 4).",
      code: `const kvadrat = (x) => x * x;
const salom = () => "Salom!";
const toliq = (ism, familiya) => {
  const natija = \`\${familiya} \${ism}\`;
  return natija;                     // в фигурных скобках return обязателен
};
const obyekt = (id) => ({ id, holat: "yangi" });   // объект в скобках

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
        why: "Фигурные скобки — тело функции, в нём нужен return. Хочешь вернуть объект — возьми его в круглые скобки."
      }
    },
    {
      title: "forEach() и includes()",
      body: `[[forEach(funksiya)]] вызывает функцию для каждого элемента. В неё приходят три вещи: элемент, индекс, весь массив. Он ничего не возвращает.

[[includes(x)]] — есть ли в массиве такое значение: true или false.`,
      analogy: "forEach — раздать тетради каждому в классе. includes — посмотреть в журнал: «Азиза пришла?»",
      why: "forEach — чтобы «сделать дело»: нарисовать на странице, вывести в консоль. Его не остановить через [[break]]: нужна остановка — бери for...of.",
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
        why: "forEach не собирает результат. Нужен новый массив — используй map."
      }
    },
    {
      title: "map()",
      body: "[[map(funksiya)]] меняет каждый элемент и возвращает **новый** массив. Длина та же, исходный не меняется.",
      analogy: "Копир с фильтром: вошло 10 чёрно-белых листов, вышло 10 цветных.",
      why: "Чтобы отформатировать цены, взять из объектов только имена, сделать из данных HTML. В React списки рисуют именно через map.",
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
        why: "Первый меняет исходные объекты и возвращает [[[undefined, undefined]]]. Всегда возвращай из map новое значение."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Из [[[1, 2, 3, 4]]] сделай массив квадратов и массив текстов, где перед каждым стоит "№".`,
      solution: `const sonlar = [1, 2, 3, 4];
console.log(sonlar.map((n) => n ** 2));        // [ 1, 4, 9, 16 ]
console.log(sonlar.map((n) => "№" + n));       // [ '№1', '№2', '№3', '№4' ]`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Посчитай полный возраст по дате рождения. Если день рождения в этом году ещё не был, на единицу меньше.",
      solution: `function yosh(tugilgan, bugun = new Date()) {
  let y = bugun.getFullYear() - tugilgan.getFullYear();
  const oyFarqi = bugun.getMonth() - tugilgan.getMonth();
  const kunFarqi = bugun.getDate() - tugilgan.getDate();
  if (oyFarqi < 0 || (oyFarqi === 0 && kunFarqi < 0)) y--;
  return y;
}
console.log(yosh(new Date(2006, 2, 15), new Date(2026, 1, 1)));   // 19
console.log(yosh(new Date(2006, 2, 15), new Date(2026, 2, 15)));  // 20`,
      note: "Если сделать «сегодня» параметром, функцию легче проверять: результат не зависит от дня."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: `Преврати объект в параметры ссылки: [[{ q: "kitob", bet: 2 }]] → [["q=kitob&bet=2"]]. Пустые значения пусть выпадут.`,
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
      note: "[[encodeURIComponent]] превращает пробел и подобные знаки в безопасный для ссылки вид. Есть и готовый инструмент: [[URLSearchParams]]."
    }
  ],
  homework: {
    task: "Сделай страницу «До события осталось»: выбирают дату, а дни, часы, минуты и секунды обновляются каждую секунду.",
    checklist: [
      "Числа двузначные (padStart)",
      "Для прошедшей даты есть отдельное сообщение",
      "Номер месяца верный (учтён счёт с 0)",
      "Минимум в одном месте использован map",
      "Функции маленькие и с именами"
    ]
  },
  quiz: [
    {
      q: "Какой месяц в [[new Date(2026, 5, 1)]]?",
      options: [
        ["Июнь", "0 — январь, 5 — июнь."],
        ["Май", "Так было бы, если считать 5 с 1."],
        ["Ошибочная дата", "Дата верная."]
      ],
      answer: 0
    },
    {
      q: "Какой цикл идёт по ключам объекта?",
      options: [
        ["[[for...in]]", "Каждый раз приходит имя ключа."],
        ["[[for...of]]", "Для обычного объекта даст TypeError."],
        ["[[forEach]]", "Это метод массива."]
      ],
      answer: 0
    },
    {
      q: "Что вернёт [[x => { x * 2 }]]?",
      options: [
        ["[[undefined]]", "В фигурных скобках не написан return."],
        ["Удвоенный x", "Для этого пиши без скобок или с return."],
        ["Объект", "Это тело функции."]
      ],
      answer: 0
    },
    {
      q: "Чем отличаются map и forEach?",
      options: [
        ["map возвращает новый массив", "forEach возвращает undefined."],
        ["map меняет исходный массив", "Сам он не меняет."],
        ["Ничем", "Задача у них другая."]
      ],
      answer: 0
    },
    {
      q: `Результат [["5".padStart(3, "0")]]?`,
      options: [
        [`[["005"]]`, "В начало добавляется 0, пока не станет 3 знака."],
        [`[["500"]]`, "Это padEnd."],
        [`[["0005"]]`, "3 — общая длина, а не число добавляемых."]
      ],
      answer: 0
    }
  ],
  recap: "Месяцы с 0. of — значения, in — ключи. forEach — сделать дело, map — новый массив.",
  links: [
    ["MDN: Date", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date"],
    ["MDN: Arrow function", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions"],
    ["MDN: map", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map"]
  ],
  terms: [
    ["Date", "Объект даты и времени."],
    ["padStart", "Дополнение начала текста знаком."],
    ["for...of", "Цикл по значениям."],
    ["for...in", "Цикл по ключам объекта."],
    ["arrow function", "Короткая функция, записанная через =>."],
    ["forEach", "Метод, который делает дело для каждого элемента."],
    ["map", "Метод, который меняет каждый элемент и даёт новый массив."],
    ["iterable", "Данные, по которым можно пройти через for...of."]
  ],
  playground: {
    task: `Оживи часы: добавишь [[setInterval(chiz, 1000)]] — будут обновляться каждую секунду. Выведи и дату в виде "23.12.2026".`,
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
  title: "Методы массивов",
  summary: "Отсортируешь, отберёшь и сложишь данные одной строкой.",
  goals: [
    "Правильно отсортируешь числа и объекты",
    "Возьмёшь нужное через filter",
    "Сведёшь к одному результату через reduce",
    "Проверишь через some и every",
    "Соединишь методы в цепочку"
  ],
  sections: [
    {
      title: "sort()",
      body: `[[sort()]] упорядочивает массив. Внимание: по умолчанию он сравнивает всё как **текст**, поэтому 10 встанет раньше 9.

Для чисел нужна функция сравнения: [[(a, b) => a - b]] по возрастанию, [[b - a]] по убыванию. sort меняет исходный массив, а новый [[toSorted()]] даёт копию.`,
      analogy: "Поставить двоих рядом и спросить «кто выше?», повторив вопрос для каждой пары.",
      why: "Чтобы упорядочить по цене, дате, имени. Для текста используй [[a.localeCompare(b)]]: он ближе к правилам языка.",
      code: `const sonlar = [10, 9, 100, 1];
console.log([...sonlar].sort());                  // как текст!
console.log([...sonlar].sort((a, b) => a - b));
console.log(sonlar.toSorted((a, b) => b - a));    // возвращает копию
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
        why: "Функция должна вернуть **число**: отрицательное, 0 или положительное. true/false станут 1 и 0, отрицательного не будет никогда, и порядок сломается."
      }
    },
    {
      title: "reverse()",
      body: "[[reverse()]] переворачивает порядок. Он не сортирует, а только переворачивает и меняет исходный массив. Копию даёт [[toReversed()]].",
      analogy: "Развернуть очередь: последний становится первым.",
      why: "Чтобы вывести сообщения от новых к старым или перевернуть текст. Для убывания reverse после sort не нужен: хватит [[b - a]].",
      code: `const xabarlar = ["birinchi", "ikkinchi", "uchinchi"];
const yangilari = xabarlar.toReversed();
console.log(yangilari);
console.log(xabarlar);

xabarlar.reverse();              // изменил исходный
console.log(xabarlar);`,
      lang: "js",
      result: `[ 'uchinchi', 'ikkinchi', 'birinchi' ]
[ 'birinchi', 'ikkinchi', 'uchinchi' ]
[ 'uchinchi', 'ikkinchi', 'birinchi' ]`,
      mistake: {
        lang: "js",
        bad: `const asl = [1, 2, 3];

const teskari = asl.reverse();   // изменился и исходный`,
        good: `const asl = [1, 2, 3];

const teskari = [...asl].reverse();`,
        why: "И reverse, и sort возвращают тот же самый массив. Хочешь сохранить исходный — сначала скопируй."
      }
    },
    {
      title: "filter()",
      body: "Метод **higher-order** — метод, который принимает функцию: map, filter, reduce. [[filter]] собирает новый массив из элементов, для которых функция вернула true.",
      analogy: "Сито: крупные зёрна остаются, мелкие падают. Сами зёрна не меняются.",
      why: "Поиск, выбор по категории, удаление по id: [[filter(x => x.id !== id)]].",
      code: `const mahsulotlar = [
  { id: 1, nomi: "Kitob", narx: 45000, bor: true },
  { id: 2, nomi: "Ruchka", narx: 3000, bor: true },
  { id: 3, nomi: "Sumka", narx: 210000, bor: false },
];
const arzon = mahsulotlar.filter((m) => m.narx < 50000 && m.bor);
console.log(arzon.map((m) => m.nomi));

const qidiruv = "KI";
console.log(mahsulotlar.filter((m) => m.nomi.toLowerCase().includes(qidiruv.toLowerCase())));

console.log(mahsulotlar.filter((m) => m.id !== 2).length);    // id 2 удалён
console.log([0, "a", "", null, 5].filter(Boolean));           // falsy ушли`,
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
        why: "filter не меняет, а только отбирает. Возвращённое значение понимается как true или false."
      }
    },
    {
      title: "reduce()",
      body: `[[reduce((yigma, element) => yangiYigma, boshlangich)]] сводит массив к одному значению: числу, тексту, объекту.

То, что функция вернула на каждом шаге, на следующем приходит как [[yigma]] (accumulator, накопитель).`,
      analogy: "Катить снежок: сначала маленький, на каждом обороте налипает снег, в конце один большой ком.",
      why: "Для суммы, группировки, подсчёта. Если код запутался, не стесняйся написать обычный for...of.",
      code: `const savat = [
  { nomi: "Kitob", narx: 45000, soni: 2 },
  { nomi: "Ruchka", narx: 3000, soni: 5 },
];
const jami = savat.reduce((s, m) => s + m.narx * m.soni, 0);
console.log(jami);

// Посмотреть шаги
[1, 2, 3].reduce((s, n) => {
  console.log(\`yig'ma \${s}, element \${n}\`);
  return s + n;
}, 0);

// Подсчёт по группам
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
        why: "Без начального значения накопителем станет первый **элемент**. А на пустом массиве будет TypeError. Всегда пиши второй аргумент."
      }
    },
    {
      title: "some(), every() и цепочки",
      body: `[[some]] — подходит ли хотя бы один, [[every]] — подходят ли все. Оба возвращают true/false и останавливаются, как только ответ ясен.

map и filter возвращают массив, поэтому методы можно соединять **цепочкой**.`,
      analogy: "some — «У кого-нибудь есть ручка?» После первого «да» спрашивать перестают. every — «Все пришли?» Хватит одного «нет».",
      why: "Форма: все ли поля верны — every. Есть ли в корзине закончившийся товар — some. В цепочке сначала filter, потом map: меньше работы.",
      code: `const baholar = [
  { ism: "Ali", ball: 82 },
  { ism: "Lola", ball: 95 },
  { ism: "Vali", ball: 47 },
];
console.log(baholar.some((b) => b.ball >= 90));
console.log(baholar.every((b) => b.ball >= 50));
console.log([].every((x) => x > 5), [].some((x) => x > 5));   // пустой массив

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
        why: "Работают оба, но some остановится на первом подходящем и яснее выражает цель."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Возьми из чисел положительные, возведи в квадрат и найди сумму. Одной цепочкой.",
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
      task: "Отсортируй учеников по баллу по убыванию, а при равном балле — по имени в алфавитном порядке.",
      solution: `const oquvchilar = [
  { ism: "Vali", ball: 80 },
  { ism: "Aziza", ball: 95 },
  { ism: "Bobur", ball: 80 },
];
oquvchilar.sort((a, b) => b.ball - a.ball || a.ism.localeCompare(b.ism));
console.log(oquvchilar.map((o) => o.ism));   // [ 'Aziza', 'Bobur', 'Vali' ]`,
      note: "Если разница баллов 0 (falsy), [[||]] берёт сравнение имён справа."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши map и filter сам: [[meningMap(arr, f)]] и [[meningFilter(arr, f)]]. Готовые методы не используй.",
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
      note: "Теперь эти методы — не магия: внутри обычный for и вызов функции."
    }
  ],
  homework: {
    task: "Каталог онлайн-магазина: минимум 10 товаров, поиск, фильтр по категории, сортировка по цене и названию, число найденных и общая цена.",
    checklist: [
      "При сортировке исходный массив не меняется",
      "Фильтр и поиск работают вместе",
      "Если ничего не найдено, есть понятная надпись",
      "В reduce есть начальное значение",
      "Поиск не различает регистр"
    ]
  },
  quiz: [
    {
      q: "Результат [[[10, 9, 1].sort()]]?",
      options: [
        ["[[[1, 10, 9]]]", "Сравнивает как текст."],
        ["[[[1, 9, 10]]]", "Для этого нужно (a, b) => a - b."],
        ["[[[10, 9, 1]]]", "Порядок меняется."]
      ],
      answer: 0
    },
    {
      q: "Какой метод удобен для удаления по id?",
      options: [
        ["[[filter(x => x.id !== id)]]", "Останутся все, кроме этого id."],
        ["[[map]]", "Длина не меняется."],
        ["[[every]]", "Даёт только true или false."]
      ],
      answer: 0
    },
    {
      q: "Что такое второй аргумент reduce?",
      options: [
        ["Начальное значение накопителя", "Писать его всегда безопаснее."],
        ["Длина массива", "Длина не нужна."],
        ["Порядковый номер", "Индекс и так приходит в функцию."]
      ],
      answer: 0
    },
    {
      q: "Что возвращает [[some]]?",
      options: [
        ["true или false", "true, если подошёл хотя бы один."],
        ["Подходящий элемент", "Это делает find."],
        ["Массив подходящих элементов", "Это делает filter."]
      ],
      answer: 0
    },
    {
      q: "Какой метод меняет исходный массив?",
      options: [
        ["[[sort]]", "Так же ведут себя reverse, push, splice."],
        ["[[map]]", "Возвращает новый массив."],
        ["[[filter]]", "Возвращает новый массив."]
      ],
      answer: 0
    }
  ],
  recap: "Сортируй числа через a - b. filter отбирает, map меняет, reduce сводит, some и every проверяют. sort и reverse портят исходный.",
  links: [
    ["MDN: sort", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort"],
    ["MDN: reduce", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce"],
    ["javascript.info: методы массивов", "https://javascript.info/array-methods"]
  ],
  terms: [
    ["метод higher-order", "Метод, который принимает функцию."],
    ["filter", "Отбор элементов по условию."],
    ["reduce", "Сведение массива к одному значению."],
    ["accumulator", "Накапливаемое значение в reduce."],
    ["some / every", "Проверка, подходит ли хотя бы один или все."],
    ["цепочка (chaining)", "Последовательное соединение методов."],
    ["localeCompare", "Сравнение текстов по порядку языка."]
  ],
  playground: {
    task: `Поиск работает. Подключи и список сортировки: если значение [[select]] "arzon" («дешевле»), выводи по возрастанию цены.`,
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
  title: "Вкладки и RegEx",
  summary: "Сделаешь интерфейс с вкладками и научишься искать в тексте по шаблону.",
  goals: [
    "Сделаешь вкладки на data-атрибутах",
    "Прочитаешь и напишешь простое регулярное выражение",
    "Используешь test, match и replace",
    "Проверишь телефон и email"
  ],
  sections: [
    {
      title: "Делаем вкладки",
      body: `Tab (вкладки) — несколько панелей на одном месте, открыта одна. Логика: возьми [[data-tab]] нажатой кнопки, закрой все панели, открой ту, у которой этот id.

Для программ чтения с экрана: [[role="tablist"]], [[role="tab"]], [[aria-selected]], [[role="tabpanel"]].`,
      analogy: "Цветные разделители в папке: открыл «Документы» — остальные разделы закрыты.",
      why: "На странице товара: описание, цена, отзывы. Не прячь важное во вторую вкладку: многие её не откроют.",
      code: `const tugmalar = document.querySelectorAll("[role=tab]");
const panellar = document.querySelectorAll("[role=tabpanel]");

function och(nomi) {
  tugmalar.forEach((t) => {
    t.setAttribute("aria-selected", String(t.dataset.tab === nomi));
  });
  panellar.forEach((p) => {
    p.hidden = p.id !== nomi;        // открыта только нужная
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
        why: "Если писать отдельный код для каждой вкладки, ради четвёртой придётся менять всё. Одна общая функция работает при любом числе вкладок.",
        part: true
      }
    },
    {
      title: "Регулярное выражение",
      body: `**RegEx** (regular expression, регулярное выражение) — шаблон текста. Пишется как [[/шаблон/флаг]].

- [[\\d]] цифра, [[\\w]] буква или цифра, [[\\s]] пробел, [[.]] любой символ
- [[+]] один и больше, [[*]] ноль и больше, [[?]] есть или нет, [[{2,4}]] от 2 до 4
- [[[abc]]] один из этих, [[[^abc]]] любой, кроме этих
- [[^]] начало, [[$]] конец; флаги: [[g]] все, [[i]] регистр не важен`,
      analogy: "Клетки кроссворда: «пять букв, вторая — А». Называешь не точное слово, а его вид.",
      why: "Для проверки, поиска и замены. Не пиши слишком сложных шаблонов: через три месяца сам не поймёшь. Если хватает простого [[includes]], бери его.",
      code: `const matn = "Narxi 45000 so'm, yetkazish 12000 so'm";

console.log(/\\d+/.test(matn));              // есть ли?
console.log(matn.match(/\\d+/g));            // все
console.log(matn.replace(/\\d+/g, "***"));   // обмен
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
        why: "Без флага g заменится только первое. А точка значит «любой символ»; нужна именно точка — поставь перед ней [[\\]]."
      }
    },
    {
      title: "Задачи на RegEx",
      body: `Группа — часть в скобках: в результате [[match]] она выходит отдельно. Ей можно дать имя: [[(?<yil>\\d{4})]].

Шаблон для полной проверки email очень сложный. Обычно хватает простой проверки и письма с подтверждением.`,
      analogy: "Почтальон читает конверт по частям: индекс, город, улица. Группы так же делят текст.",
      why: "Телефон, дата, требования к паролю, поиск хэштегов — ежедневные задачи. Проверяй шаблон на [[regex101.com]] и читай там объяснение.",
      code: `const telefon = /^\\+998\\d{9}$/;
console.log(telefon.test("+998901234567"), telefon.test("90 123 45 67"));

const { yil, oy } = "2026-12-23".match(/^(?<yil>\\d{4})-(?<oy>\\d{2})-\\d{2}$/).groups;
console.log(yil, oy);

console.log("#html va #css o'rgandim".match(/#\\w+/g));

const kuchli = (p) => p.length >= 8 && /\\d/.test(p) && /[A-Z]/.test(p);
console.log(kuchli("salom123"), kuchli("Salom123"));

console.log("1250000".replace(/\\B(?=(\\d{3})+$)/g, " "));   // разделение тысяч`,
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
        why: "Без [[^]] и [[$]] шаблон ищет **в любом месте** текста. Нужно полное совпадение — пиши оба."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: `Возьми из текста все числа и найди сумму: "3 olma, 12 nok" → 15.`,
      solution: `const matn = "3 olma, 12 nok";
const sonlar = matn.match(/\\d+/g) ?? [];       // если не найдено, придёт null
console.log(sonlar.map(Number).reduce((s, n) => s + n, 0));   // 15`
    },
    {
      level: "O'rta",
      lang: "js",
      task: `Сделай из заголовка slug: "  Front-End Kursi: 1-Dars! " → "front-end-kursi-1-dars".`,
      solution: `function slug(matn) {
  return matn
    .toLowerCase()
    .trim()
    .replace(/['‘’ʻ]/g, "")          // убрать знак в o'
    .replace(/[^a-z0-9]+/g, "-")     // остальные знаки — в дефис
    .replace(/^-|-$/g, "");          // дефис по краям
}
console.log(slug("  Front-End Kursi: 1-Dars! "));   // front-end-kursi-1-dars`
    },
    {
      level: "Qiyin",
      lang: "js",
      task: `Напиши две функции: "kebab-case" в "camelCase" и обратно.`,
      solution: `const camel = (s) => s.replace(/-(\\w)/g, (butun, harf) => harf.toUpperCase());
const kebab = (s) => s.replace(/[A-Z]/g, (harf) => "-" + harf.toLowerCase());

console.log(camel("background-color"));    // backgroundColor
console.log(kebab("borderTopWidth"));      // border-top-width`,
      note: "В replace вместо текста можно передать функцию: она вызывается для каждого найденного места, второй аргумент — первая группа."
    }
  ],
  homework: {
    task: "Форма регистрации: имя, телефон, email, пароль. Каждое поле проверяется при вводе. «Вход» и «Регистрация» переключаются вкладками.",
    checklist: [
      "Вкладки работают через одну общую функцию",
      "aria-selected обновляется",
      "Телефон и пароль проверяются через RegEx",
      "Сообщение об ошибке говорит, что нужно",
      "Использованы ^ и $"
    ]
  },
  quiz: [
    {
      q: "Чему соответствует [[\\d{3}]]?",
      options: [
        ["Трём цифрам подряд", "Например, 451."],
        ["Цифре 3", "Для этого пишут просто [[3]]."],
        ["Трём буквам", "Для букв [[[a-z]{3}]]."]
      ],
      answer: 0
    },
    {
      q: "Какой флаг находит все совпадения?",
      options: [
        ["[[g]]", "global."],
        ["[[i]]", "Не различает регистр."],
        ["[[^]]", "Это не флаг, а начало текста."]
      ],
      answer: 0
    },
    {
      q: "Как записать в RegEx обычную точку?",
      options: [
        ["[[\\.]]", "Обратная черта снимает особый смысл."],
        ["[[.]]", "Это любой символ."],
        [`[["."]]`, "Кавычки в шаблоне значат сами себя."]
      ],
      answer: 0
    },
    {
      q: "Что вернёт match, если ничего не нашёл?",
      options: [
        ["[[null]]", "Поэтому защищайся через [[?? []]]."],
        ["Пустой массив", "С g тоже вернётся null."],
        ["[[false]]", "Это test."]
      ],
      answer: 0
    },
    {
      q: "Почему панель вкладок открывают общей функцией?",
      options: [
        ["Добавится новая вкладка — код не изменится", "Принцип DRY."],
        ["Работает быстрее", "Разницу в скорости не заметить."],
        ["Иначе написать нельзя", "Можно, но будут повторы."]
      ],
      answer: 0
    }
  ],
  recap: "Вкладки: закрой все, открой нужную. RegEx: \\d, \\w, +, {n}, ^, $. Для полного совпадения не забудь ^ и $.",
  links: [
    ["MDN: Regular expressions", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions"],
    ["regex101", "https://regex101.com/"],
    ["W3C: образец Tabs", "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/"]
  ],
  terms: [
    ["tab (вкладка)", "Панели, которые сменяют друг друга на одном месте."],
    ["RegEx", "Шаблон текста, regular expression."],
    ["флаг (flag)", "Настройка в конце RegEx: g, i."],
    ["группа (group)", "Часть шаблона в скобках."],
    ["kebab-case", "Способ писать слова через дефис."],
    ["aria-selected", "Атрибут, который сообщает о выбранной вкладке."]
  ],
  playground: {
    task: `Поле телефона проверяется при вводе. Сначала убери пробелы и скобки: [[qiymat.replace(/[\\s()-]/g, "")]]. Потом напиши правило и для имени.`,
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
  title: "Повторение",
  summary: "Напишешь игру, соберёшь полезные функции и решишь экзаменационные задачи.",
  goals: [
    "Напишешь игру «Угадай число» с нуля",
    "Создашь своего помощника findElement",
    "Различишь find, findIndex, slice, splice",
    "Отберёшь уникальные элементы",
    "Самостоятельно решишь экзаменационные задачи"
  ],
  sections: [
    {
      title: "Игра «Угадай число»",
      body: `Компьютер загадывает число от 1 до 100, игрок угадывает. На каждой попытке подсказка: «больше» или «меньше».

Прежде чем писать, перечисли **состояние** (state — данные, которые программа помнит): загаданное число, число попыток, закончилась ли игра.`,
      analogy: "Игра «горячо-холодно»: ближе к спрятанному — «теплее», дальше — «холодно».",
      why: "В этом проекте весь месяц: переменная, условие, функция, DOM, событие. Если каждый раз отбрасывать половину, хватит 7 попыток: 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1.",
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
  // новое число при каждом нажатии!
});`,
        good: `let son = Math.floor(Math.random() * 100) + 1;
forma.addEventListener("submit", () => {
  // число одно на всю игру
});`,
        why: "То, что нужно помнить, держи **вне** функции события.",
        part: true
      }
    },
    {
      title: "Пишем функцию findElement",
      body: "Писать каждый раз [[document.querySelector]] целиком утомляет. Напишем короткого помощника. Бонус: если элемента нет, он даст понятную ошибку.",
      analogy: "Назначить частому собеседнику одну кнопку в телефоне.",
      why: "То, что повторяется в каждом проекте, выноси в файл [[utils.js]] (помощники). Второй параметр сужает поиск: не вся страница, а только эта карточка.",
      code: `function findElement(selector, ota = document) {
  const el = ota.querySelector(selector);
  if (!el) throw new Error(\`Element topilmadi: \${selector}\`);
  return el;
}

const karta = findElement(".karta");
const nomi = findElement("h3", karta);         // только внутри карточки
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
// через 40 строк: Cannot read properties of null`,
        good: `const btn = findElement(".buton");
// сразу: Element topilmadi: .buton`,
        why: "Если ошибка появилась рядом с причиной, найдёшь за секунды, а если далеко — уйдёт полчаса.",
        part: true
      }
    },
    {
      title: "find и findIndex",
      body: "[[find(f)]] — **первый** подходящий элемент, иначе undefined. [[findIndex(f)]] — его индекс, иначе -1. Для поиска с конца есть [[findLast]].",
      analogy: "Библиотекарь: «Дайте первую книгу с таким названием» (find) или «На какой она полке?» (findIndex).",
      why: "Найти один объект по id — самый частый случай. Нужно несколько результатов — filter.",
      code: `const users = [
  { id: 7, ism: "Ali" },
  { id: 12, ism: "Lola" },
  { id: 30, ism: "Lola" },
];
console.log(users.find((u) => u.id === 12));
console.log(users.findIndex((u) => u.ism === "Lola"));
console.log(users.find((u) => u.id === 99), users.findIndex((u) => u.id === 99));
console.log(users.findLast((u) => u.ism === "Lola").id);
console.log([5, 8, 11].indexOf(8));          // для простого значения хватит indexOf`,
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
        why: "Индекс первого элемента 0, а это falsy. Проверяй отсутствие именно через -1."
      }
    },
    {
      title: "slice и splice",
      body: "[[slice(начало, конец)]] — **копия** куска, конечный индекс не входит, исходный не меняется. [[splice(начало, сколько, ...новые)]] — **удаляет** из исходного массива и вставляет новые.",
      analogy: "slice — сфотографировать торт: он цел. splice — отрезать кусок: торт стал меньше.",
      why: "slice — для постраничного вывода (по 10). splice — чтобы удалить или вставить в середину. Современный вариант, который не портит исходный, — [[toSpliced()]].",
      code: `const a = ["a", "b", "c", "d", "e"];

console.log(a.slice(1, 3), a.slice(-2), a);

const olingan = a.splice(1, 2);          // 2 штуки с индекса 1
console.log(olingan, a);

a.splice(1, 0, "YANGI");                 // вставить, ничего не удаляя
console.log(a);

const bet = 2, hajm = 3;                 // постраничный вывод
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
arr.splice(i, 1);               // удалился последний!`,
        good: `const arr = ["olma", "anor"];

const i = arr.indexOf("yoq");
if (i !== -1) arr.splice(i, 1);`,
        why: "splice считает отрицательный индекс с конца. «Удалишь» ненайденный элемент — уйдёт невиновный последний."
      }
    },
    {
      title: "Уникальные элементы",
      body: `Самый короткий способ убрать повторы — [[Set]] (набор, хранящий только уникальные значения): [[[...new Set(arr)]]]. Подробно о Set — в четвёртом месяце.

Но надо уметь и вручную: на собеседовании спрашивают именно это.`,
      analogy: "Список гостей: прежде чем записать имя, смотришь, нет ли его уже.",
      why: "Чтобы собрать из данных теги, города, категории. Объекты надо сравнивать по id, потому что Set сравнивает адрес.",
      code: `const teglar = ["css", "js", "css", "html", "js"];

console.log([...new Set(teglar)]);

const noyob = [];                                  // вручную
for (const t of teglar) if (!noyob.includes(t)) noyob.push(t);
console.log(noyob);

// Встретившиеся только один раз
console.log(teglar.filter((t) => teglar.indexOf(t) === teglar.lastIndexOf(t)));

// Объекты: по id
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
        why: "Даже если содержимое двух объектов одинаково, адреса разные, и Set не считает их повтором."
      }
    },
    {
      title: "Экзаменационные задачи",
      body: "Порядок решения: скажи условие своими словами, запиши 2–3 примера (в том числе пустой и из одного элемента), напиши простое решение, потом улучши.",
      analogy: "Повар сначала осматривает продукты, потом берёт нож. Писать код — второй шаг.",
      why: "Эти четыре задачи часто дают на собеседованиях: анаграмма, второе по величине, раскрытие вложенности, самый частый элемент.",
      code: `// 1. Анаграмма: одинаковы ли буквы?
const tartib = (s) => s.toLowerCase().split("").sort().join("");
const anagramma = (a, b) => tartib(a) === tartib(b);
console.log(anagramma("Osh", "sho"), anagramma("non", "noo"));

// 2. Второе по величине число
const ikkinchi = (arr) => [...new Set(arr)].sort((a, b) => b - a)[1];
console.log(ikkinchi([5, 9, 9, 7]));

// 3. Раскрыть вложенный массив
console.log([1, [2, [3, 4]]].flat(Infinity));

// 4. Самый частый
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
// [9, 9, 7] → 9, и исходный массив испорчен`,
        good: "const ikkinchi = (arr) => [...new Set(arr)].sort((a, b) => b - a)[1];",
        why: "Найдя решение, проверь повторы, пустой массив и не изменился ли исходный. На собеседовании спросят именно это."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Раздели массив на части заданного размера: [[[1,2,3,4,5]]], 2 → [[[[1,2],[3,4],[5]]]].",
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
      task: `Правильно ли закрыты скобки: [["(()())"]] → true, [["())("]] → false.`,
      solution: `function qavslar(matn) {
  let ochiq = 0;
  for (const b of matn) {
    if (b === "(") ochiq++;
    if (b === ")") ochiq--;
    if (ochiq < 0) return false;    // закрылась, не открывшись
  }
  return ochiq === 0;
}
console.log(qavslar("(()())"), qavslar("())("), qavslar("(("));`,
      note: `Сравнить только количество мало: в "())(" поровну, но порядок неверный.`
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Найди число в отсортированном массиве через **binary search** (на каждом шаге отбрасывается половина). Нет — верни -1.",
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
      note: "Это и есть лучшая стратегия в игре «Угадай число». Даже для миллиона элементов хватит 20 шагов."
    }
  ],
  homework: {
    task: "Итоговый проект месяца: преврати «Угадай число» в полное приложение. Три уровня, история попыток, таблица результатов (во вкладке) и смена темы.",
    checklist: [
      "Переменные состояния в одном месте, сверху",
      "Используется помощник findElement",
      "Неверный ввод не считается попыткой",
      "Результаты выводятся отсортированными",
      "Самостоятельно решил 10 экзаменационных задач",
      "Код на GitHub, сайт на Netlify"
    ]
  },
  quiz: [
    {
      q: "Что вернёт find, если не нашёл?",
      options: [
        ["[[undefined]]", "Элемента нет."],
        ["[[-1]]", "Это findIndex."],
        ["[[null]]", "null возвращают методы DOM, а методы массива — undefined."]
      ],
      answer: 0
    },
    {
      q: "[[[1,2,3,4].slice(1, 3)]]?",
      options: [
        ["[[[2, 3]]]", "Индекс 3 не входит."],
        ["[[[2, 3, 4]]]", "Конечный индекс — за границей."],
        ["[[[1, 2, 3]]]", "Начало с индекса 1."]
      ],
      answer: 0
    },
    {
      q: "Меняет ли splice исходный массив?",
      options: [
        ["Да", "Поэтому будь осторожен или бери toSpliced."],
        ["Нет", "Это slice."],
        ["Только если там числа", "Тип не важен."]
      ],
      answer: 0
    },
    {
      q: "Где объявлять загаданное число?",
      options: [
        ["Вне функции события", "Иначе будет меняться при каждом нажатии."],
        ["Внутри submit", "Угадать будет невозможно."],
        ["В HTML", "Игрок откроет код и увидит."]
      ],
      answer: 0
    },
    {
      q: "Самый короткий способ убрать повторы?",
      options: [
        ["[[[...new Set(arr)]]]", "Set хранит только уникальные."],
        ["[[arr.unique()]]", "Такого метода нет."],
        ["[[arr.sort()]]", "Только упорядочивает."]
      ],
      answer: 0
    }
  ],
  recap: "Третий месяц пройден: ты можешь написать приложение с переменными, условиями, циклами, функциями, массивами, объектами и DOM. slice берёт копию, splice вырезает.",
  links: [
    ["MDN: splice", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice"],
    ["MDN: find", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find"],
    ["javascript.info: упражнения", "https://javascript.info/array-methods"]
  ],
  terms: [
    ["state (состояние)", "Данные, которые программа помнит."],
    ["utils", "Файл часто используемых функций-помощников."],
    ["find / findIndex", "Первый подходящий элемент или его индекс."],
    ["slice", "Копия куска массива."],
    ["splice", "Удаление из исходного массива или вставка в него."],
    ["Set", "Набор только уникальных значений."],
    ["анаграмма", "Слова из одинаковых букв в разном порядке."],
    ["binary search", "Поиск, на каждом шаге отбрасывающий половину."]
  ],
  playground: {
    task: `Добавь в игру историю попыток: каждая попадает в массив, а внизу выводится "50, 25, 37".`,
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
