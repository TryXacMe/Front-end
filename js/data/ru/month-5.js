/* Месяц 5. В тексте: [[код]] — вид кода, **текст** — жирный. */
window.COURSE.push(
{
  id: "5-1",
  month: 5,
  day: 1,
  duration: "120 daqiqa",
  title: "Введение в React",
  summary: "Создашь первое приложение на React и соберёшь его из компонентов.",
  goals: [
    "Скажешь, зачем нужны Node.js и npm",
    "Создашь проект React через Vite",
    "Объяснишь Virtual DOM и декларативный подход",
    "Напишешь компонент и используешь JavaScript внутри JSX",
    "Узнаешь задачу каждого файла в проекте"
  ],
  sections: [
    {
      title: "Node.js и npm",
      body: `**Node.js** — программа, которая запускает JavaScript без браузера, на компьютере. Во фронтенде она запускает не сервер, а инструменты: сборку, проверку, тестовый сервер.

**npm** (Node Package Manager) — хранилище готовых пакетов и команда для их установки. Идёт вместе с Node.`,
      analogy: "Node — электросеть, npm — магазин инструментов. Чтобы дрель (Vite) работала, нужны оба.",
      why: "С [[nodejs.org]] ставь версию **LTS** (с долгой поддержкой). Пакеты попадают в папку [[node_modules]], на GitHub её не загружай: [[npm install]] восстановит её заново.",
      code: `node -v                    # проверить, что установлено
npm -v
npm install axios          # добавить пакет
npm install -D prettier    # нужен только при разработке
npm uninstall axios
npm install                # установить всё из package.json`,
      lang: "bash",
      result: `v24.11.0
11.6.1
added 9 packages, and audited 10 packages in 2s

Числа зависят от твоей версии.`,
      mistake: {
        lang: "bash",
        bad: "git add node_modules",
        good: `echo "node_modules" >> .gitignore
git add package.json package-lock.json`,
        why: "В node_modules тысячи файлов. В репозитории нужны только список ([[package.json]]) и точные версии ([[package-lock.json]])."
      }
    },
    {
      title: "Что такое SPA и React",
      body: `**SPA** (Single Page Application) — одна HTML-страница, содержимое которой меняет JavaScript. Нажимаешь меню — страница не белеет и не грузится заново.

**React** — библиотека, которая собирает интерфейс из **компонентов** (кусков, которые используют много раз). Компания Meta открыла её в 2013 году.`,
      analogy: "Обычный сайт — листать книгу. SPA — одна сцена: декорации меняются, зал на месте.",
      why: "Удобно для интерфейса, который часто меняется (почта, карта, панель управления). Для простого сайта-визитки из 5 страниц React может быть лишним.",
      code: `function Salom() {
  return <h2>Salom, React!</h2>;
}

export default function App() {
  return (
    <main>
      <Salom />
      <Salom />
      <p>Bitta komponent ikki marta ishlatildi.</p>
    </main>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
function Salom() {
  return /* @__PURE__ */ React.createElement("h2", null, "Salom, React!");
}
function App() {
  return /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement(Salom, null), /* @__PURE__ */ React.createElement(Salom, null), /* @__PURE__ */ React.createElement("p", null, "Bitta komponent ikki marta ishlatildi."));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "spa-mpa",
      mistake: {
        lang: "jsx",
        bad: `function salom() { return <h2>Salom</h2>; }
const App = () => <salom />;`,
        good: `function Salom() { return <h2>Salom</h2>; }
const App = () => <Salom />;`,
        why: "Имя компонента начинается с **большой буквы**. Имя с маленькой React считает обычным тегом HTML."
      }
    },
    {
      title: "Virtual DOM и настоящий DOM",
      body: "Менять настоящий DOM дорого. **Virtual DOM** — его лёгкая копия на JavaScript. При изменении React делает новую копию, сравнивает со старой и на странице меняет только разницу.",
      analogy: "Ремонт дома: сначала сравниваешь на бумаге новый план со старым, потом, не ломая весь дом, переносишь одну стену.",
      why: "Этим процессом управляешь не ты, а сам React. Но зная его, поймёшь, зачем нужен [[key]] (урок 3) и что такое лишняя отрисовка.",
      code: `import { useState } from "react";

export default function App() {
  const [soni, setSoni] = useState(1);
  return (
    <ul>
      <li>Non (tegilmaydi)</li>
      <li>Sut: {soni} ta</li>
      <li>
        <button type="button" onClick={() => setSoni(soni + 1)}>Sut qo'shish</button>
      </li>
    </ul>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function App() {
  const [soni, setSoni] = (0, import_react.useState)(1);
  return /* @__PURE__ */ React.createElement("ul", null, /* @__PURE__ */ React.createElement("li", null, "Non (tegilmaydi)"), /* @__PURE__ */ React.createElement("li", null, "Sut: ", soni, " ta"), /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setSoni(soni + 1) }, "Sut qo'shish")));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "virtual-dom",
      mistake: {
        lang: "jsx",
        bad: `document.querySelector("li").textContent = "5";   // React об этом не знает`,
        good: "setSoni(5);   // React обновит сам",
        why: "Не меняй вручную элемент, которым управляет React: при следующей отрисовке изменение пропадёт или будет ошибка.",
        part: true
      }
    },
    {
      title: "Декларативный подход",
      body: "**Императивный** — говоришь по шагам, как делать (код DOM из 3–4 месяцев). **Декларативный** — говоришь, каким будет результат, остальное делает React.",
      analogy: "В такси: «налево, 200 метров, направо» — императивно. «На Чорсу» — декларативно.",
      why: "Формула такая: вид = f(состояние). Меняется состояние — вид подстраивается сам. Исчезают ошибки вроде «забыл спрятать кнопку».",
      code: `import { useState } from "react";

export default function App() {
  const [kirgan, setKirgan] = useState(false);
  // Описаны оба состояния, а переключает их React
  return (
    <div>
      {kirgan ? <h3>Xush kelibsiz, Ali!</h3> : <h3>Avval kiring</h3>}
      <button type="button" onClick={() => setKirgan(!kirgan)}>
        {kirgan ? "Chiqish" : "Kirish"}
      </button>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function App() {
  const [kirgan, setKirgan] = (0, import_react.useState)(false);
  return /* @__PURE__ */ React.createElement("div", null, kirgan ? /* @__PURE__ */ React.createElement("h3", null, "Xush kelibsiz, Ali!") : /* @__PURE__ */ React.createElement("h3", null, "Avval kiring"), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setKirgan(!kirgan) }, kirgan ? "Chiqish" : "Kirish"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `if (kirgan) {
  h3.textContent = "Xush kelibsiz";
  tugma.textContent = "Chiqish";
  // забыли показать меню
}`,
        good: `<h3>{kirgan ? "Xush kelibsiz" : "Avval kiring"}</h3>`,
        why: "В императивном коде каждое изменение перечисляешь вручную, и одно обязательно забудешь.",
        part: true
      }
    },
    {
      title: "Создание проекта: Vite",
      body: "**Vite** — быстрый инструмент: создаёт проект, запускает тестовый сервер и собирает сайт. Раньше использовали [[create-react-app]], теперь его не рекомендуют.",
      analogy: "Готовая кухня: шкафы, газ, вода подключены. Тебе остаётся готовить.",
      why: "На тестовом сервере страница обновляется сразу, как сохранишь файл. [[npm run build]] даёт сжатую папку [[dist]], именно её выкладывают в интернет.",
      code: `npm create vite@latest kitobxon -- --template react
cd kitobxon
npm install
npm run dev        # тестовый сервер
npm run build      # папка dist/ для публикации`,
      lang: "bash",
      result: `  VITE ready in 320 ms

  ➜  Local:   http://localhost:5173/

Остановить: Ctrl + C`,
      mistake: {
        lang: "text",
        bad: "открыть index.html двойным щелчком → белый экран",
        good: "npm run dev → открыть http://localhost:5173",
        why: "Проект React состоит из модулей и в [[file://]] не работает. Всегда открывай через тестовый сервер."
      }
    },
    {
      title: "Структура файлов, package.json и manifest.json",
      body: `В [[index.html]] есть один пустой [[<div id="root">]]. [[main.jsx]] ставит туда компонент [[App]].

**package.json** — паспорт проекта: имя, пакеты, команды. **manifest.json** — имя, иконка и цвета, нужные, когда сайт ставят на экран телефона как приложение.`,
      analogy: "package.json — список продуктов в рецепте. manifest.json — этикетка готового товара.",
      why: "В новом проекте первым читай package.json: там видно, какие есть библиотеки и команды. manifest пишут, только если делают устанавливаемое приложение (**PWA**).",
      code: `kitobxon/
├── index.html            <div id="root"></div>
├── package.json
├── vite.config.js
├── public/               файлы, которые копируются без изменений
│   └── manifest.json     { "name": "Kitobxon", "display": "standalone", ... }
└── src/
    ├── main.jsx          createRoot(document.getElementById("root")).render(<App />)
    ├── App.jsx           главный компонент
    └── index.css

package.json:
  "scripts":         { "dev": "vite", "build": "vite build" }
  "dependencies":    то, что нужно сайту (react)
  "devDependencies": только для разработки (vite)`,
      lang: "text",
      result: `npm run dev  → запускается "dev" из scripts
^19.0.0      → можно новые малые версии 19, но не 20`,
      mistake: {
        lang: "text",
        bad: `Менять что-то внутри "vite.config.js" и "node_modules"`,
        good: "Начинать работу внутри src/: с App.jsx",
        why: "Изменения в node_modules пропадут при следующей установке."
      }
    },
    {
      title: "Компоненты, import/export и Fragment",
      body: `Компонент — функция, которая возвращает JSX. Обычно каждый в своём файле: отдаёшь через [[export default]], берёшь через [[import]].

Компонент возвращает **один** корневой элемент. Чтобы не добавлять лишний div, есть **Fragment**: [[<>...</>]].`,
      analogy: "Lego: кирпич, дверь, окно отлиты отдельно. Собираешь из них дом, а эту же дверь ставишь и в другой.",
      why: "Если блок повторяется или длиннее 50–100 строк, выноси в компонент. Если нужен [[key]], полная запись: [[<Fragment key={id}>]].",
      code: `// В Sarlavha.jsx: export default function Sarlavha() ...
function Sarlavha() {
  return (
    <>
      <h2>Kitobxon</h2>
      <p>Kitoblar katalogi</p>
    </>
  );
}
function Karta() {
  return <article className="karta">O'tkan kunlar</article>;
}

export default function App() {
  return (
    <>
      <Sarlavha />
      <Karta />
      <Karta />
    </>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: ".karta { background: #dbe8fb; padding: 12px; margin: 6px 0; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
function Sarlavha() {
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Kitobxon"), /* @__PURE__ */ React.createElement("p", null, "Kitoblar katalogi"));
}
function Karta() {
  return /* @__PURE__ */ React.createElement("article", { className: "karta" }, "O'tkan kunlar");
}
function App() {
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Sarlavha, null), /* @__PURE__ */ React.createElement(Karta, null), /* @__PURE__ */ React.createElement(Karta, null));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "component-tree",
      mistake: {
        lang: "jsx",
        bad: `function App() {
  return (
    <div>
      <h1>Salom</h1>
    </div>
  );
}
import { App } from "./App.jsx";`,
        good: `export default function App() {
  return <h1>Salom</h1>;
}
// В main.jsx: import App from "./App.jsx";`,
        why: "Default-экспорт берут без фигурных скобок. Ещё одна ошибка: перейти на новую строку после [[return]] без скобок, тогда вернётся undefined."
      }
    },
    {
      title: "Атрибуты JSX",
      body: `**JSX** — запись внутри JavaScript, похожая на HTML. Отличия:

- [[class]] → [[className]], [[for]] → [[htmlFor]]
- События в camelCase: [[onClick]], [[onChange]]
- Все теги закрываются: [[<img />]], [[<br />]]
- Значение в фигурных скобках: [[width={200}]], [[disabled={true}]]`,
      analogy: "Диалект: язык тот же, но некоторые слова говорят иначе.",
      why: "class и for в JavaScript — занятые слова, поэтому имена другие. А [[aria-label]] и [[data-id]] остаются с дефисом.",
      code: `export default function App() {
  const id = "email";
  return (
    <form onSubmit={(e) => { e.preventDefault(); }}>
      <label htmlFor={id} className="nom">Email</label>
      <br />
      <input id={id} type="email" autoFocus={false} maxLength={40} />
      <button type="submit" disabled={false} aria-label="Yuborish">Yuborish</button>
    </form>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: ".nom { font-weight: 700; color: #1c55b8; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
function App() {
  const id = "email";
  return /* @__PURE__ */ React.createElement("form", { onSubmit: (e) => {
    e.preventDefault();
  } }, /* @__PURE__ */ React.createElement("label", { htmlFor: id, className: "nom" }, "Email"), /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("input", { id, type: "email", autoFocus: false, maxLength: 40 }), /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: false, "aria-label": "Yuborish" }, "Yuborish"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `<label for="a" class="nom">Ism</label>
<button onclick="yubor()">Ok</button>`,
        good: `<>
  <label htmlFor="a" className="nom">Ism</label>
  <button type="button" onClick={yubor}>Ok</button>
</>`,
        why: "В onClick передают не текст, а функцию. [[onClick={yubor()}]] — тоже ошибка: функция сработает во время отрисовки.",
        part: true
      }
    },
    {
      title: "JavaScript внутри JSX (interpolation)",
      body: `В фигурных скобках можно любое **выражение** (код, который даёт значение): переменная, расчёт, ternary, map, вызов функции. [[if]] и [[for]] — не выражения, их пишут до return.

false, null, undefined на экране не видны, а 0 виден.`,
      analogy: "Письмо-шаблон: «Уважаемый ____». Скобки — пустые места, которые надо заполнить.",
      why: "Значения в JSX защищены сами: текст пользователя не выполнится как HTML, как и с textContent.",
      code: `const kitoblar = [
  { id: 1, nomi: "Shum bola", narx: 30000 },
  { id: 2, nomi: "Alpomish", narx: 52000 },
];

export default function App() {
  const jami = kitoblar.reduce((s, k) => s + k.narx, 0);
  const chegirma = false;
  return (
    <section>
      <h3>{kitoblar.length} ta kitob, jami {jami.toLocaleString("ru-RU")} so'm</h3>
      <ul>
        {kitoblar.map((k) => (
          <li key={k.id}>{k.nomi} {k.narx > 50000 ? "(qimmat)" : ""}</li>
        ))}
      </ul>
      {chegirma && <p>Chegirma bor!</p>}
    </section>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
const kitoblar = [
  { id: 1, nomi: "Shum bola", narx: 3e4 },
  { id: 2, nomi: "Alpomish", narx: 52e3 }
];
function App() {
  const jami = kitoblar.reduce((s, k) => s + k.narx, 0);
  const chegirma = false;
  return /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h3", null, kitoblar.length, " ta kitob, jami ", jami.toLocaleString("ru-RU"), " so'm"), /* @__PURE__ */ React.createElement("ul", null, kitoblar.map((k) => /* @__PURE__ */ React.createElement("li", { key: k.id }, k.nomi, " ", k.narx > 5e4 ? "(qimmat)" : ""))), chegirma && /* @__PURE__ */ React.createElement("p", null, "Chegirma bor!"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: "{savat.length && <p>Savatda mahsulot bor</p>}",
        good: "{savat.length > 0 && <p>Savatda mahsulot bor</p>}",
        why: "Если корзина пуста, [[0 && ...]] даёт 0, и он появится на экране. Пиши условие, которое даёт точное true/false.",
        part: true
      }
    },
    {
      title: "Картинки, inline CSS и Sass",
      body: `Картинку подключают двумя путями: импортом из [[src/assets]] или из [[public/]] как [[/rasm.jpg]]. Путь импортированной проверяется при сборке.

Inline-стиль — **объект**: [[style={{ fontSize: 20 }}]]. Внешние скобки — JSX, внутренние — объект. Для Sass хватит [[npm install -D sass]], потом импортируешь [[.scss]] ([[node-sass]] из старых уроков не нужен).`,
      analogy: "Импортированная картинка — зарегистрированный груз: пропадёт — сразу сообщат. Та, что в public, — оставлена у дороги: есть она или нет, никто не проверяет.",
      why: "Для картинок компонентов — import, для favicon и manifest — public. Inline-стиль используй только для вычисляемых значений (ширина progress).",
      code: `// import tog from "./assets/tog.jpg";      // так в проекте Vite
// import "./App.scss";                     // если установлен sass
const tog = "tog.jpg";

export default function App() {
  const foiz = 65;
  return (
    <figure style={{ margin: 0, maxWidth: 260 }}>
      <img src={tog} alt="Tog' manzarasi" style={{ width: "100%" }} />
      <div style={{ height: 10, background: "#dbe8fb" }}>
        <div style={{ width: \`\${foiz}%\`, height: "100%", backgroundColor: "#1c55b8" }} />
      </div>
      <figcaption>{foiz}% bajarildi</figcaption>
    </figure>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
const tog = "tog.jpg";
function App() {
  const foiz = 65;
  return /* @__PURE__ */ React.createElement("figure", { style: { margin: 0, maxWidth: 260 } }, /* @__PURE__ */ React.createElement("img", { src: tog, alt: "Tog' manzarasi", style: { width: "100%" } }), /* @__PURE__ */ React.createElement("div", { style: { height: 10, background: "#dbe8fb" } }, /* @__PURE__ */ React.createElement("div", { style: { width: \`\${foiz}%\`, height: "100%", backgroundColor: "#1c55b8" } })), /* @__PURE__ */ React.createElement("figcaption", null, foiz, "% bajarildi"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `<img src="./assets/tog.jpg" style="width: 100%" alt="Tog'" />`,
        good: `<img src={tog} style={{ width: "100%" }} alt="Tog'" />`,
        why: "Текстовый путь к src после сборки станет неверным. А style принимает объект, не текст: на текст React бросит ошибку.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Компонент-визитка: имя, профессия и картинка. Используй его в App три раза.",
      solution: `function Vizitka() {
  return (
    <article className="vizitka">
      <img src="/avatar.jpg" alt="Aziza" width="80" />
      <h3>Aziza Karimova</h3>
      <p>Front-end dasturchi</p>
    </article>
  );
}
export default function App() {
  return (
    <>
      <Vizitka />
      <Vizitka />
      <Vizitka />
    </>
  );
}`,
      note: "Пока все три одинаковые. На следующем уроке через props дашь каждой свои данные."
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: `Переведи этот HTML в JSX: [[<label for="q" class="a">Qidir</label><input id="q" maxlength="5"><br><p style="color: red; font-size: 14px">Xato</p>]].`,
      solution: `export default function Qidiruv() {
  return (
    <>
      <label htmlFor="q" className="a">Qidir</label>
      <input id="q" maxLength={5} />
      <br />
      <p style={{ color: "red", fontSize: 14 }}>Xato</p>
    </>
  );
}`
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "Нарисуй список дней недели: сегодня — жирным, выходные — другим цветом, а при пустом списке «Дней нет».",
      solution: `const kunlar = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba"];

export default function Hafta() {
  const bugun = (new Date().getDay() + 6) % 7;     // воскресенье: с 0 на 6
  if (kunlar.length === 0) return <p>Kunlar yo'q</p>;

  return (
    <ol>
      {kunlar.map((kun, i) => (
        <li key={kun} style={{ color: i > 4 ? "crimson" : undefined }}>
          {i === bugun ? <strong>{kun}</strong> : kun}
        </li>
      ))}
    </ol>
  );
}`,
      note: "if стоит до return, а внутри JSX использован ternary."
    }
  ],
  homework: {
    task: "Создай проект через Vite и собери заново личную страницу из первого месяца, разделив на компоненты React.",
    checklist: [
      "Создано через Vite, а не create-react-app",
      "Минимум 5 компонентов в отдельных файлах",
      "Повторяющийся список нарисован через map",
      "В консоли нет предупреждений",
      "В репозитории нет node_modules"
    ]
  },
  quiz: [
    {
      q: "С чего начинается имя компонента?",
      options: [
        ["С большой буквы", "Иначе считается тегом HTML."],
        ["С маленькой буквы", "[[<karta />]] будет неизвестным тегом."],
        ["С use", "Это для хуков."]
      ],
      answer: 0
    },
    {
      q: "Зачем нужен Virtual DOM?",
      options: [
        ["Чтобы найти разницу и менять в настоящем DOM только её", "Лишних изменений меньше."],
        ["Чтобы не писать CSS", "CSS всё равно нужен."],
        ["Чтобы ускорить интернет", "Не связано."]
      ],
      answer: 0
    },
    {
      q: "Чего нельзя написать внутри JSX?",
      options: [
        ["Команду [[if]]", "Это не выражение, используй ternary или &&."],
        ["[[map]]", "Он возвращает значение."],
        ["Ternary", "Это тоже выражение."]
      ],
      answer: 0
    },
    {
      q: "Как сегодня создать новый проект React?",
      options: [
        ["Через Vite", "Или через Next.js."],
        ["Через create-react-app", "Он устарел."],
        ["Скопировать index.html", "Нужен инструмент сборки."]
      ],
      answer: 0
    },
    {
      q: "Что такое [[<>...</>]]?",
      options: [
        ["Fragment: группа без лишнего элемента", "В DOM следа не остаётся."],
        ["Пустой div", "div не создаётся."],
        ["Ошибочная запись", "Запись верная."]
      ],
      answer: 0
    }
  ],
  recap: "Приложение React — дерево компонентов. Создавай через Vite, функция с большой буквы возвращает JSX, в фигурных скобках — выражения.",
  links: [
    ["React: Quick Start", "https://react.dev/learn"],
    ["Vite", "https://vite.dev/guide/"],
    ["Node.js", "https://nodejs.org/en"]
  ],
  terms: [
    ["npm", "Хранилище пакетов и программа их установки."],
    ["SPA", "Приложение из одной страницы."],
    ["React", "Библиотека, которая собирает интерфейс из компонентов."],
    ["компонент", "Функция, которая возвращает JSX и используется много раз."],
    ["Virtual DOM", "Лёгкая копия DOM на JavaScript."],
    ["декларативный", "Описать результат, а выполнение оставить инструменту."],
    ["Vite", "Инструмент для создания и сборки проекта."],
    ["JSX", "Запись внутри JavaScript, похожая на HTML."],
    ["Fragment", "Группировка без лишнего элемента."],
    ["package.json", "Список пакетов и команд проекта."],
    ["manifest.json", "Данные об устанавливаемом приложении."],
    ["PWA", "Сайт, который ставится на телефон как приложение."],
    ["dependency", "Пакет, нужный для работы проекта."]
  ],
  sideBySide: {
    task: "To'liq birinchi ilova: ikki fayl va brauzerdagi natija.",
    code: `// main.jsx
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(<App />);

// App.jsx
export function Kitob() {
  return <li>Shum bola</li>;
}`,
    lang: "jsx",
    result: `index.html dagi bo'sh div:
<div id="root"></div>

React ishlagandan keyin:
<div id="root">
  <h1>Kitobxon</h1>
  <ul>
    <li>Shum bola</li>
  </ul>
</div>

View Source da bo'sh div ko'rinadi,
DevTools > Elements da esa to'ldirilgan.`
  }
},

{
  id: "5-2",
  month: 5,
  day: 2,
  duration: "100 daqiqa",
  title: "Основы: props и state",
  summary: "Передашь компонентам данные, оживишь их и напишешь первое приложение Todo.",
  goals: [
    "Запустишь чужой проект на React",
    "Выложишь проект в интернет",
    "Используешь props, значение по умолчанию и children",
    "Сохранишь состояние через useState",
    "Напишешь приложение Todo"
  ],
  sections: [
    {
      title: "Клонировать и запустить готовый проект",
      body: "В репозитории нет [[node_modules]], поэтому шага три: clone, install, dev. Нужная версия Node и секретные настройки описаны в README.",
      analogy: "Привёз разборную мебель: в коробке есть инструкция (package.json), а детали (пакеты) берёшь в магазине.",
      why: "Первый рабочий день начнётся именно с этого. Если есть файл [[.env.example]], копируешь его в [[.env]] и заполняешь значения. В репозитории, которому не доверяешь, не делай install: пакеты могут запускать код на твоём компьютере.",
      code: `git clone https://github.com/JAMOA/kitobxon.git
cd kitobxon
npm install
cp .env.example .env      # если есть
npm run dev`,
      lang: "bash",
      result: `added 214 packages in 9s
➜  Local:   http://localhost:5173/`,
      mistake: {
        lang: "bash",
        bad: `git clone https://github.com/JAMOA/kitobxon.git
npm run dev
# 'vite' is not recognized as a command`,
        good: `git clone https://github.com/JAMOA/kitobxon.git
cd kitobxon
npm install
npm run dev`,
        why: `"vite is not recognized" или "Cannot find module" почти всегда значит, что забыт npm install.`
      }
    },
    {
      title: "Deploy",
      body: "При публикации проекта React важны две вещи: команда сборки [[npm run build]] и папка результата [[dist]]. В проекте Vite их Netlify и Vercel находят сами.",
      analogy: "В магазин ставят не черновик книги, а напечатанный экземпляр. src — черновик, dist — печать.",
      why: "Если страницы сделаны на React Router, при обновлении [[/kitoblar]] будет 404. Для Netlify в файл [[public/_redirects]] пишут [[/* /index.html 200]].",
      code: `npm run build
npm run preview      # посмотреть собранное до публикации`,
      lang: "bash",
      result: `dist/index.html                 0.46 kB
dist/assets/index-DkP2x.css     1.39 kB
dist/assets/index-B8fLw.js    143.20 kB │ gzip: 46.10 kB
✓ built in 1.02s

Настройки Netlify:  Build command: npm run build
                    Publish directory: dist`,
      mistake: {
        lang: "text",
        bad: "Publish directory: src",
        good: "Publish directory: dist",
        why: "Браузер не понимает JSX. Выложишь src — будет белый экран."
      }
    },
    {
      title: "Структура папок",
      body: `React не требует строгого порядка, но широко распространён такой:

- [[components/]] — общие части: кнопка, карточка
- [[pages/]] — страницы
- [[assets/]] — [[images]], [[fonts]], иконки
- [[hooks/]] — свои хуки
- [[lib/]] или [[utils/]] — помощники, не связанные с React, API`,
      analogy: "Дом: посуда на кухне, инструменты в гараже. Даже гость найдёт, что ищет.",
      why: "Если файлов 5, делить на папки не нужно. Когда их станет больше, держи файлы одного дела рядом: [[features/savat/]].",
      code: `src/
├── assets/
│   ├── images/  logo.svg
│   └── fonts/   rubik.woff2
├── components/
│   ├── Button.jsx
│   └── Card/
│       ├── Card.jsx
│       └── Card.module.css
├── hooks/       useLocalStorage.js
├── lib/         api.js, format.js
├── pages/       Home.jsx, Books.jsx
├── App.jsx
└── main.jsx`,
      lang: "text",
      result: `import Button from "./components/Button.jsx";
import { narx } from "./lib/format.js";`,
      mistake: {
        lang: "text",
        bad: `в components/ 80 файлов вперемешку:
Button.jsx, api.js, HomePage2.jsx, test.jsx`,
        good: `components/  только общие части
pages/       страницы
lib/         api.js`,
        why: "Важно и имя файла: компонент [[PascalCase.jsx]], помощник [[camelCase.js]]."
      }
    },
    {
      title: "Props, значение по умолчанию и children",
      body: `**Props** (properties) — данные от родителя к потомку. Потомок их только читает, но не меняет. Берут через destructuring, там же пишут значение по умолчанию.

[[children]] — то, что написано **между** тегами компонента.`,
      analogy: "Props — аргументы функции: в один шаблон «открытки» каждый раз вписываешь другое имя. children — письмо в конверте: конверт не знает, что внутри.",
      why: "Чтобы использовать один компонент с разными данными. children — для компонентов-«контейнеров»: карточка, modal, оболочка страницы. Прежний [[defaultProps]] в функциональных компонентах больше не работает.",
      code: `function Tugma({ matn, turi = "oddiy", onBos }) {      // значение по умолчанию
  return (
    <button type="button" className={\`tugma \${turi}\`} onClick={onBos}>{matn}</button>
  );
}
function Karta({ sarlavha, children }) {
  return (
    <section className="karta">
      <h3>{sarlavha}</h3>
      {children}
    </section>
  );
}
export default function App() {
  return (
    <Karta sarlavha="Shum bola">
      <p>30 000 so'm</p>
      <Tugma matn="Sotib olish" turi="asosiy" onBos={() => alert("Savatga")} />
      <Tugma matn="Batafsil" />
    </Karta>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: ".karta { border: 1px solid #9db9e8; padding: 14px; } .tugma { padding: 8px 14px; margin-right: 6px; border: 1px solid #1c55b8; background: none; } .asosiy { background: #1c55b8; color: white; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
function Tugma({ matn, turi = "oddiy", onBos }) {
  return /* @__PURE__ */ React.createElement("button", { type: "button", className: \`tugma \${turi}\`, onClick: onBos }, matn);
}
function Karta({ sarlavha, children }) {
  return /* @__PURE__ */ React.createElement("section", { className: "karta" }, /* @__PURE__ */ React.createElement("h3", null, sarlavha), children);
}
function App() {
  return /* @__PURE__ */ React.createElement(Karta, { sarlavha: "Shum bola" }, /* @__PURE__ */ React.createElement("p", null, "30 000 so'm"), /* @__PURE__ */ React.createElement(Tugma, { matn: "Sotib olish", turi: "asosiy", onBos: () => alert("Savatga") }), /* @__PURE__ */ React.createElement(Tugma, { matn: "Batafsil" }));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "props-state",
      mistake: {
        lang: "jsx",
        bad: `function Hisob({ soni }) {
  soni = soni + 1;          // изменение props
  return <b>{soni}</b>;
}`,
        good: `function Hisob({ soni }) {
  const keyingi = soni + 1;
  return <b>{keyingi}</b>;
}`,
        why: "Props принадлежат родителю. Хочет потомок изменить — вызывает функцию от родителя ([[onOzgar(yangi)]])."
      }
    },
    {
      title: "useState",
      body: `**State** (состояние) — данные, которые компонент помнит и при изменении которых экран обновляется. [[const [soni, setSoni] = useState(0)]]: первое — текущее значение, второе — функция изменения.

Особые функции на [[use]] называются **hook** (хук).`,
      analogy: "Счёт на табло: забили гол — обновляешь табло, и видят все. Запишешь на бумажке (обычная переменная) — никто не узнает.",
      why: "Если новое зависит от старого, передавай функцию: [[setSoni((s) => s + 1)]]. Массив и объект не меняй, создавай новый.",
      code: `import { useState } from "react";

export default function App() {
  const [soni, setSoni] = useState(0);
  const [user, setUser] = useState({ ism: "Ali", yosh: 20 });

  function uchtaQosh() {
    setSoni((s) => s + 1);
    setSoni((s) => s + 1);
    setSoni((s) => s + 1);
  }
  return (
    <div>
      <p>Soni: <b>{soni}</b></p>
      <button type="button" onClick={() => setSoni(soni + 1)}>+1</button>
      <button type="button" onClick={uchtaQosh}>+3</button>
      <p>{user.ism}, {user.yosh} yosh</p>
      <button type="button" onClick={() => setUser({ ...user, yosh: user.yosh + 1 })}>Yosh +1</button>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function App() {
  const [soni, setSoni] = (0, import_react.useState)(0);
  const [user, setUser] = (0, import_react.useState)({ ism: "Ali", yosh: 20 });
  function uchtaQosh() {
    setSoni((s) => s + 1);
    setSoni((s) => s + 1);
    setSoni((s) => s + 1);
  }
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Soni: ", /* @__PURE__ */ React.createElement("b", null, soni)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setSoni(soni + 1) }, "+1"), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: uchtaQosh }, "+3"), /* @__PURE__ */ React.createElement("p", null, user.ism, ", ", user.yosh, " yosh"), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setUser({ ...user, yosh: user.yosh + 1 }) }, "Yosh +1"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `user.yosh = 21;
setUser(user);            // адрес тот же: перерисовки не будет`,
        good: "setUser({ ...user, yosh: 21 });",
        why: "React сравнивает старое и новое по адресу. Вернулся тот же объект — он думает, что ничего не изменилось.",
        part: true
      }
    },
    {
      title: "Приложение Todo",
      body: `Соединим изученное: state у родителя, строка в отдельном компоненте, потомок сообщает родителю через функцию.

Заметь: DOM мы вообще не трогали. Только заменяем массив, остальное делает React.`,
      analogy: "Начальник (App) ведёт список, работники (Qator) только сообщают: «это готово».",
      why: "Любое приложение со списком строится так: добавить — spread, удалить — filter, изменить — map. Доведи их до автоматизма.",
      code: `import { useState } from "react";

function Qator({ ish, onBelgi, onOchir }) {
  return (
    <li>
      <label style={{ textDecoration: ish.bajarildi ? "line-through" : "none" }}>
        <input type="checkbox" checked={ish.bajarildi} onChange={() => onBelgi(ish.id)} /> {ish.matn}
      </label>{" "}
      <button type="button" onClick={() => onOchir(ish.id)} aria-label={\`\${ish.matn} ni o'chirish\`}>✕</button>
    </li>
  );
}

export default function App() {
  const [ishlar, setIshlar] = useState([{ id: 1, matn: "Props ni takrorlash", bajarildi: true }]);
  const [matn, setMatn] = useState("");

  function qosh(e) {
    e.preventDefault();
    if (!matn.trim()) return;
    setIshlar([...ishlar, { id: Date.now(), matn: matn.trim(), bajarildi: false }]);
    setMatn("");
  }
  const belgi = (id) => setIshlar(ishlar.map((i) => (i.id === id ? { ...i, bajarildi: !i.bajarildi } : i)));
  const ochir = (id) => setIshlar(ishlar.filter((i) => i.id !== id));

  return (
    <main>
      <form onSubmit={qosh}>
        <input value={matn} onChange={(e) => setMatn(e.target.value)} aria-label="Yangi ish" placeholder="Yangi ish" />
        <button type="submit">Qo'shish</button>
      </form>
      <ul>{ishlar.map((i) => <Qator key={i.id} ish={i} onBelgi={belgi} onOchir={ochir} />)}</ul>
      <p>Qoldi: {ishlar.filter((i) => !i.bajarildi).length}</p>
    </main>
  );
}`,
      lang: "jsx",
      demoH: 210,
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function Qator({ ish, onBelgi, onOchir }) {
  return /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("label", { style: { textDecoration: ish.bajarildi ? "line-through" : "none" } }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: ish.bajarildi, onChange: () => onBelgi(ish.id) }), " ", ish.matn), " ", /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => onOchir(ish.id), "aria-label": \`\${ish.matn} ni o'chirish\` }, "✕"));
}
function App() {
  const [ishlar, setIshlar] = (0, import_react.useState)([{ id: 1, matn: "Props ni takrorlash", bajarildi: true }]);
  const [matn, setMatn] = (0, import_react.useState)("");
  function qosh(e) {
    e.preventDefault();
    if (!matn.trim()) return;
    setIshlar([...ishlar, { id: Date.now(), matn: matn.trim(), bajarildi: false }]);
    setMatn("");
  }
  const belgi = (id) => setIshlar(ishlar.map((i) => i.id === id ? { ...i, bajarildi: !i.bajarildi } : i));
  const ochir = (id) => setIshlar(ishlar.filter((i) => i.id !== id));
  return /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement("form", { onSubmit: qosh }, /* @__PURE__ */ React.createElement("input", { value: matn, onChange: (e) => setMatn(e.target.value), "aria-label": "Yangi ish", placeholder: "Yangi ish" }), /* @__PURE__ */ React.createElement("button", { type: "submit" }, "Qo'shish")), /* @__PURE__ */ React.createElement("ul", null, ishlar.map((i) => /* @__PURE__ */ React.createElement(Qator, { key: i.id, ish: i, onBelgi: belgi, onOchir: ochir }))), /* @__PURE__ */ React.createElement("p", null, "Qoldi: ", ishlar.filter((i) => !i.bajarildi).length));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `const [ishlar, setIshlar] = useState([]);
const [qolgan, setQolgan] = useState(0);   // надо согласовывать вручную`,
        good: `const [ishlar, setIshlar] = useState([]);
const qolgan = ishlar.filter((i) => !i.bajarildi).length;`,
        why: "То, что можно вычислить из другого state, не делай state: однажды они разойдутся.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Компонент [[Avatar]]: [[ism]], [[olcham]] (по умолчанию 48) и необязательный [[rasm]]. Если картинки нет, выводи первую букву имени.",
      solution: `export default function Avatar({ ism, olcham = 48, rasm }) {
  const stil = { width: olcham, height: olcham, borderRadius: "50%" };
  if (rasm) return <img src={rasm} alt={ism} style={{ ...stil, objectFit: "cover" }} />;
  return (
    <span role="img" aria-label={ism} style={{ ...stil, display: "grid", placeItems: "center", background: "#dbe8fb" }}>
      {ism[0].toUpperCase()}
    </span>
  );
}`
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: "Счётчик: не ниже 0, не выше 10, на границе кнопка отключается. Шаг передаётся через props.",
      solution: `import { useState } from "react";

export default function Hisoblagich({ qadam = 1, min = 0, max = 10 }) {
  const [n, setN] = useState(min);
  return (
    <div>
      <button type="button" disabled={n - qadam < min} onClick={() => setN(n - qadam)}>−</button>
      <output>{n}</output>
      <button type="button" disabled={n + qadam > max} onClick={() => setN(n + qadam)}>+</button>
    </div>
  );
}`
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "Аккордеон: одновременно открыт только один. Где должен быть state?",
      solution: `import { useState } from "react";

function Band({ savol, javob, ochiq, onBos }) {
  return (
    <div>
      <button type="button" aria-expanded={ochiq} onClick={onBos}>{savol}</button>
      {ochiq && <p>{javob}</p>}
    </div>
  );
}
export default function Akkordeon({ bandlar }) {
  const [ochiqId, setOchiqId] = useState(null);
  return bandlar.map((b) => (
    <Band key={b.id} {...b} ochiq={ochiqId === b.id}
      onBos={() => setOchiqId(ochiqId === b.id ? null : b.id)} />
  ));
}`,
      note: "State у родителя: на вопрос «какой открыт» ответит только он. Если хранить в каждом пункте, они не будут знать друг о друге."
    }
  ],
  homework: {
    task: "Расширь Todo: правка, фильтр «все / сделанные / оставшиеся», очистка всего. Выложи на Netlify.",
    checklist: [
      "Строка — отдельный компонент",
      "State только там, где нужен, вычисляемое — не state",
      "Массив и объект нигде не меняются напрямую",
      "У каждого элемента есть постоянный key",
      "Сайт работает, dist нет в репозитории"
    ]
  },
  quiz: [
    {
      q: "Разница props и state?",
      options: [
        ["Props приходят от родителя, state принадлежит компоненту", "Потомок не меняет props."],
        ["Ничем", "Владелец разный."],
        ["State бывает только числом", "Может быть любым типом."]
      ],
      answer: 0
    },
    {
      q: "Что такое [[children]]?",
      options: [
        ["Содержимое между тегами компонента", "[[<Karta>shu yer</Karta>]]."],
        ["Число дочерних компонентов", "Это не число."],
        ["Особый хук", "Это обычный prop."]
      ],
      answer: 0
    },
    {
      q: "Как добавить элемент в массив в state?",
      options: [
        ["[[setX([...x, yangi])]]", "Новый массив, React увидит разницу."],
        ["[[x.push(yangi)]]", "Экран не обновится."],
        ["[[x = [...x, yangi]]]", "В const нельзя записать заново."]
      ],
      answer: 0
    },
    {
      q: `Ошибка "vite is not recognized"?`,
      options: [
        ["Не сделан npm install", "Пакетов нет."],
        ["Медленный интернет", "Если установлено, интернет не нужен."],
        ["React устарел", "Не связано."]
      ],
      answer: 0
    },
    {
      q: "[[setSoni(soni + 1)]] три раза подряд. Результат?",
      options: [
        ["Вырастет на один", "Все три видят старое soni."],
        ["Вырастет на три", "Для этого нужно [[(s) => s + 1]]."],
        ["Будет ошибка", "Не ошибка, а неожиданный результат."]
      ],
      answer: 0
    }
  ],
  recap: "Props идут сверху вниз, сообщения — вверх через функцию. State обновляй копией. Вычисляемое не делай state.",
  links: [
    ["React: Props", "https://react.dev/learn/passing-props-to-a-component"],
    ["React: State", "https://react.dev/learn/state-a-components-memory"],
    ["Vite: Deploy", "https://vite.dev/guide/static-deploy"]
  ],
  terms: [
    ["props", "Данные от родителя к потомку."],
    ["children", "Содержимое между тегами компонента."],
    ["state", "Данные, которые компонент помнит и при изменении которых экран обновляется."],
    ["hook", "Особая функция React, имя которой начинается с use."],
    ["build", "Сборка кода для публикации сайта."],
    ["dist", "Папка с готовыми собранными файлами."],
    ["PascalCase", "Способ записи имён, где каждое слово с большой буквы."],
    [".env", "Файл настроек, зависящих от окружения."]
  ],
  sideBySide: {
    task: "Props va state farqi bitta misolda.",
    code: `function Karta({ nomi }) {              // props: tashqaridan
  const [ochiq, setOchiq] = useState(false);   // state: o'ziniki
  return (
    <div>
      <button type="button" onClick={() => setOchiq(!ochiq)}>{nomi}</button>
      {ochiq && <p>Batafsil matn</p>}
    </div>
  );
}
// <Karta nomi="HTML" /> <Karta nomi="CSS" />`,
    lang: "jsx",
    result: `[HTML]  ← bosildi
Batafsil matn
[CSS]   ← yopiq qoldi

Har kartaning o'z state i bor:
biri ochilsa, ikkinchisi o'zgarmaydi.

props  tashqaridan keladi, o'zgartirib bo'lmaydi
state  ichkarida, set funksiyasi bilan o'zgaradi`
  }
},

{
  id: "5-3",
  month: 5,
  day: 3,
  duration: "110 daqiqa",
  title: "useRef и useState",
  summary: "Обратишься к элементу напрямую, свяжешь компоненты между собой и сделаешь приложение на двух языках.",
  goals: [
    "Поймёшь, когда нужен useRef",
    "Поднимешь state к общему родителю",
    "Различишь controlled и uncontrolled поля",
    "Покажешь, зачем нужен key",
    "Напишешь приложение на двух языках"
  ],
  sections: [
    {
      title: "useRef",
      body: `[[useRef]] — коробка, которая сохраняется между отрисовками, но при изменении **не обновляет** экран. Значение в [[ref.current]].

Два применения: поймать элемент DOM (focus, scroll, видео) и хранить невидимое значение вроде id таймера.`,
      analogy: "State — табло на стене: меняется — видят все. Ref — бумажка в кармане: записал для себя, никто не заметил.",
      why: "То, что видно на экране, — state. Невидимое вспомогательное значение или «императивная» работа с элементом — ref.",
      code: `import { useRef, useState } from "react";

export default function App() {
  const maydon = useRef(null);
  const taymer = useRef(null);
  const [soniya, setSoniya] = useState(0);

  function boshla() {
    clearInterval(taymer.current);
    taymer.current = setInterval(() => setSoniya((s) => s + 1), 1000);
  }
  return (
    <div>
      <input ref={maydon} aria-label="Ism" placeholder="Ism" />
      <button type="button" onClick={() => maydon.current.focus()}>Focus</button>
      <p>{soniya} soniya</p>
      <button type="button" onClick={boshla}>Boshla</button>
      <button type="button" onClick={() => clearInterval(taymer.current)}>To'xtat</button>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function App() {
  const maydon = (0, import_react.useRef)(null);
  const taymer = (0, import_react.useRef)(null);
  const [soniya, setSoniya] = (0, import_react.useState)(0);
  function boshla() {
    clearInterval(taymer.current);
    taymer.current = setInterval(() => setSoniya((s) => s + 1), 1e3);
  }
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("input", { ref: maydon, "aria-label": "Ism", placeholder: "Ism" }), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => maydon.current.focus() }, "Focus"), /* @__PURE__ */ React.createElement("p", null, soniya, " soniya"), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: boshla }, "Boshla"), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => clearInterval(taymer.current) }, "To'xtat"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `const soni = useRef(0);
return <button type="button" onClick={() => { soni.current++; }}>{soni.current}</button>;`,
        good: `const [soni, setSoni] = useState(0);
return <button type="button" onClick={() => setSoni(soni + 1)}>{soni}</button>;`,
        why: "При изменении ref перерисовки нет, поэтому число на кнопке останется 0.",
        part: true
      }
    },
    {
      title: "forwardRef и ref как prop",
      body: `Если нужно дать ref своему компоненту, он передаёт его внутреннему элементу. В React 19 [[ref]] — обычный prop: [[function Maydon({ ref, ...props })]].

Раньше для этого оборачивали в [[forwardRef]]. В старых проектах он встречается часто.`,
      analogy: "Почта: письмо отдаёшь в приёмную, а она передаёт в нужную комнату.",
      why: "Когда у тебя свой компонент input, кнопки или modal, а родителю нужно поставить на него focus.",
      code: `import { useRef } from "react";

function Maydon({ nomi, ref, ...qolgani }) {          // React 19
  return (
    <label>
      {nomi} <input ref={ref} {...qolgani} />
    </label>
  );
}
/* В коде React 18 и раньше:
const Maydon = forwardRef(function Maydon({ nomi, ...qolgani }, ref) { ... }); */

export default function App() {
  const email = useRef(null);
  return (
    <form onSubmit={(e) => { e.preventDefault(); email.current.focus(); email.current.select(); }}>
      <Maydon nomi="Email" ref={email} type="email" defaultValue="ali@example.com" />
      <button type="submit">Tekshir</button>
    </form>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function Maydon({ nomi, ref, ...qolgani }) {
  return /* @__PURE__ */ React.createElement("label", null, nomi, " ", /* @__PURE__ */ React.createElement("input", { ref, ...qolgani }));
}
function App() {
  const email = (0, import_react.useRef)(null);
  return /* @__PURE__ */ React.createElement("form", { onSubmit: (e) => {
    e.preventDefault();
    email.current.focus();
    email.current.select();
  } }, /* @__PURE__ */ React.createElement(Maydon, { nomi: "Email", ref: email, type: "email", defaultValue: "ali@example.com" }), /* @__PURE__ */ React.createElement("button", { type: "submit" }, "Tekshir"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `function Maydon({ nomi }) {
  return <input aria-label={nomi} />;
}
// <Maydon ref={email} /> → email.current = null`,
        good: `function Maydon({ nomi, ref }) {
  return <input aria-label={nomi} ref={ref} />;
}`,
        why: "Если принять ref и не подключить к внутреннему элементу, родитель получит пустой ref."
      }
    },
    {
      title: "Обмен данными между компонентами",
      body: `Данные текут только вниз, через props. Если двум соседним компонентам нужны одни данные, state поднимают к ближайшему **общему родителю** (lifting state up).

А вверх сообщают через функцию.`,
      analogy: "Двое детей не могут договориться напрямую: один говорит маме, мама передаёт второму.",
      why: "Поле поиска и список, кнопка корзины и её иконка. Если слоёв между ними станет много, понадобится Context (урок 6).",
      code: `import { useState } from "react";

function Qidiruv({ qiymat, onOzgar }) {
  return <input value={qiymat} onChange={(e) => onOzgar(e.target.value)} aria-label="Qidirish" placeholder="Qidirish" />;
}
function Royxat({ bandlar }) {
  if (bandlar.length === 0) return <p>Topilmadi</p>;
  return <ul>{bandlar.map((b) => <li key={b}>{b}</li>)}</ul>;
}
export default function App() {
  const [q, setQ] = useState("");                    // общий родитель
  const hammasi = ["HTML", "CSS", "JavaScript", "React"];
  const mos = hammasi.filter((b) => b.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <Qidiruv qiymat={q} onOzgar={setQ} />
      <Royxat bandlar={mos} />
    </>
  );
}`,
      lang: "jsx",
      demoH: 170,
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function Qidiruv({ qiymat, onOzgar }) {
  return /* @__PURE__ */ React.createElement("input", { value: qiymat, onChange: (e) => onOzgar(e.target.value), "aria-label": "Qidirish", placeholder: "Qidirish" });
}
function Royxat({ bandlar }) {
  if (bandlar.length === 0) return /* @__PURE__ */ React.createElement("p", null, "Topilmadi");
  return /* @__PURE__ */ React.createElement("ul", null, bandlar.map((b) => /* @__PURE__ */ React.createElement("li", { key: b }, b)));
}
function App() {
  const [q, setQ] = (0, import_react.useState)("");
  const hammasi = ["HTML", "CSS", "JavaScript", "React"];
  const mos = hammasi.filter((b) => b.toLowerCase().includes(q.toLowerCase()));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Qidiruv, { qiymat: q, onOzgar: setQ }), /* @__PURE__ */ React.createElement(Royxat, { bandlar: mos }));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "lift-state",
      mistake: {
        lang: "jsx",
        bad: `function Royxat({ bandlar }) {
  const [mos, setMos] = useState(bandlar);   // застынет на первом props
  return <p>{mos.length}</p>;
}`,
        good: `function Royxat({ bandlar }) {
  return <p>{bandlar.length}</p>;
}`,
        why: "useState берёт начальное значение только один раз. Скопируешь props в state — потом он не обновится."
      }
    },
    {
      title: "Controlled и uncontrolled, stateless и stateful",
      body: `**Controlled** — значение поля в state: [[value]] и [[onChange]]. **Uncontrolled** — в самом поле, а читают его, когда нужно, через ref или FormData: [[defaultValue]].

В **stateful**-компоненте есть state, **stateless** только рисует props. Второй легче проверять и использовать снова.`,
      analogy: "Controlled — секретарь записывает каждую букву, и ты можешь исправить. Uncontrolled — человек пишет сам, а листок берёшь в конце.",
      why: "Нужны живая проверка, поиск, отключение кнопки — controlled. Для простой формы с отправкой uncontrolled короче. Поле file всегда uncontrolled.",
      code: `import { useState } from "react";

export default function App() {
  const [tel, setTel] = useState("");
  const [yuborilgan, setYuborilgan] = useState("");

  function yubor(e) {
    e.preventDefault();
    const malumot = Object.fromEntries(new FormData(e.target));   // uncontrolled
    setYuborilgan(JSON.stringify(malumot));
  }
  return (
    <form onSubmit={yubor}>
      <p><label>Telefon (controlled) <input name="tel" value={tel}
        onChange={(e) => setTel(e.target.value.replace(/\\D/g, "").slice(0, 9))} /></label> {tel.length}/9</p>
      <p><label>Izoh (uncontrolled) <input name="izoh" defaultValue="Salom" /></label></p>
      <button type="submit" disabled={tel.length !== 9}>Yuborish</button>
      <pre>{yuborilgan}</pre>
    </form>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function App() {
  const [tel, setTel] = (0, import_react.useState)("");
  const [yuborilgan, setYuborilgan] = (0, import_react.useState)("");
  function yubor(e) {
    e.preventDefault();
    const malumot = Object.fromEntries(new FormData(e.target));
    setYuborilgan(JSON.stringify(malumot));
  }
  return /* @__PURE__ */ React.createElement("form", { onSubmit: yubor }, /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("label", null, "Telefon (controlled) ", /* @__PURE__ */ React.createElement(
    "input",
    {
      name: "tel",
      value: tel,
      onChange: (e) => setTel(e.target.value.replace(/\\D/g, "").slice(0, 9))
    }
  )), " ", tel.length, "/9"), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("label", null, "Izoh (uncontrolled) ", /* @__PURE__ */ React.createElement("input", { name: "izoh", defaultValue: "Salom" }))), /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: tel.length !== 9 }, "Yuborish"), /* @__PURE__ */ React.createElement("pre", null, yuborilgan));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "controlled",
      mistake: {
        lang: "jsx",
        bad: "<input value={ism} />",
        good: "<input value={ism} onChange={(e) => setIsm(e.target.value)} />",
        why: `Без onChange в поле нельзя писать: React каждый раз возвращает старое значение. И начальный state делай [[""]], а не undefined.`,
        part: true
      }
    },
    {
      title: "list и key",
      body: "[[key]] — постоянная метка элемента списка. При перерисовке React именно по key решает: «это тот же элемент?» Он должен быть уникальным в списке и постоянным: [[id]] из данных.",
      analogy: "Жетон в гардеробе: даже если пальто перевесят, своё найдёшь по номеру. Возьмёшь по порядку — уйдёшь в чужом.",
      why: "Индекс годится только для списка, который никогда не меняется. А [[Math.random()]] хуже всего: каждый раз всё создаётся заново и введённый текст пропадает. Намеренно сменить key — способ сбросить компонент.",
      code: `import { useState } from "react";

export default function App() {
  const [odamlar, setOdamlar] = useState([{ id: "a", ism: "Ali" }, { id: "b", ism: "Lola" }]);
  const boshigaQosh = () => setOdamlar([{ id: crypto.randomUUID?.() ?? String(Date.now()), ism: "Yangi" }, ...odamlar]);

  return (
    <div>
      <p>Maydonlarga biror narsa yoz, keyin tugmani bos:</p>
      <button type="button" onClick={boshigaQosh}>Boshiga qo'shish</button>
      <div className="ikki">
        <ul><b>key = indeks</b>{odamlar.map((o, i) => <li key={i}>{o.ism} <input aria-label={o.ism} /></li>)}</ul>
        <ul><b>key = id</b>{odamlar.map((o) => <li key={o.id}>{o.ism} <input aria-label={o.ism} /></li>)}</ul>
      </div>
    </div>
  );
}`,
      lang: "jsx",
      demoH: 200,
      demo: {
        html: `<div id="root"></div>`,
        css: ".ikki { display: flex; gap: 20px; flex-wrap: wrap; } input { width: 90px; } ul { padding-left: 16px; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function App() {
  const [odamlar, setOdamlar] = (0, import_react.useState)([{ id: "a", ism: "Ali" }, { id: "b", ism: "Lola" }]);
  const boshigaQosh = () => setOdamlar([{ id: crypto.randomUUID?.() ?? String(Date.now()), ism: "Yangi" }, ...odamlar]);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Maydonlarga biror narsa yoz, keyin tugmani bos:"), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: boshigaQosh }, "Boshiga qo'shish"), /* @__PURE__ */ React.createElement("div", { className: "ikki" }, /* @__PURE__ */ React.createElement("ul", null, /* @__PURE__ */ React.createElement("b", null, "key = indeks"), odamlar.map((o, i) => /* @__PURE__ */ React.createElement("li", { key: i }, o.ism, " ", /* @__PURE__ */ React.createElement("input", { "aria-label": o.ism })))), /* @__PURE__ */ React.createElement("ul", null, /* @__PURE__ */ React.createElement("b", null, "key = id"), odamlar.map((o) => /* @__PURE__ */ React.createElement("li", { key: o.id }, o.ism, " ", /* @__PURE__ */ React.createElement("input", { "aria-label": o.ism }))))));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "react-key",
      mistake: {
        lang: "jsx",
        bad: "{odamlar.map((o) => <li key={Math.random()}>{o.ism}</li>)}",
        good: "{odamlar.map((o) => <li key={o.id}>{o.ism}</li>)}",
        why: "Случайный key новый при каждой отрисовке. React удаляет старый элемент и создаёт новый: пропадают focus и введённый текст.",
        part: true
      }
    },
    {
      title: "Сайт на двух языках (localization)",
      body: `**Localization** (l10n, локализация) — подстроить сайт под язык и регион. Идея: тексты не в коде, а в объекте-словаре. Ключ один, значение зависит от языка.

В больших проектах берут [[react-i18next]]: там готовы множественное число, даты, загрузка из файлов.`,
      analogy: "Субтитры к фильму: картинка одна, а текст внизу меняется на выбранный язык.",
      why: "Числа и даты выводи через [[Intl]]: формат тоже зависит от языка. Меняй и атрибут [[lang]] страницы. Длина текста на разных языках разная, оставляй в дизайне запас.",
      code: `import { useState } from "react";

const lugat = {
  uz: { salom: "Salom", savat: (n) => \`Savatda \${n} ta mahsulot\`, qosh: "Qo'shish" },
  en: { salom: "Hello", savat: (n) => \`\${n} item\${n === 1 ? "" : "s"} in cart\`, qosh: "Add" },
};

export default function App() {
  const [til, setTil] = useState("uz");
  const [n, setN] = useState(1);
  const t = lugat[til];
  return (
    <div lang={til}>
      <select value={til} onChange={(e) => setTil(e.target.value)} aria-label="Til / Language">
        <option value="uz">O'zbekcha</option>
        <option value="en">English</option>
      </select>
      <h3>{t.salom}!</h3>
      <p>{t.savat(n)}</p>
      <button type="button" onClick={() => setN(n + 1)}>{t.qosh}</button>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const lugat = {
  uz: { salom: "Salom", savat: (n) => \`Savatda \${n} ta mahsulot\`, qosh: "Qo'shish" },
  en: { salom: "Hello", savat: (n) => \`\${n} item\${n === 1 ? "" : "s"} in cart\`, qosh: "Add" }
};
function App() {
  const [til, setTil] = (0, import_react.useState)("uz");
  const [n, setN] = (0, import_react.useState)(1);
  const t = lugat[til];
  return /* @__PURE__ */ React.createElement("div", { lang: til }, /* @__PURE__ */ React.createElement("select", { value: til, onChange: (e) => setTil(e.target.value), "aria-label": "Til / Language" }, /* @__PURE__ */ React.createElement("option", { value: "uz" }, "O'zbekcha"), /* @__PURE__ */ React.createElement("option", { value: "en" }, "English")), /* @__PURE__ */ React.createElement("h3", null, t.salom, "!"), /* @__PURE__ */ React.createElement("p", null, t.savat(n)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setN(n + 1) }, t.qosh));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `<p>{til === "uz" ? "Savat" : til === "ru" ? "Корзина" : "Cart"}</p>`,
        good: "<p>{t.savat}</p>",
        why: "С ternary для каждого текста ради третьего языка придётся менять сотни мест. А в словарь добавляется один объект.",
        part: true
      }
    },
    {
      title: "Приложение Todos и настройка Vite",
      body: `Теперь сделаем Todo с сохранением: начальное значение даём функцией ([[useState(() => oqi())]]), тогда localStorage читается только один раз.

**Vite** настраивают в [[vite.config.js]]: например, короткий путь [[@]]. Переменные окружения начинаются с [[VITE_]] и читаются через [[import.meta.env.VITE_API]].`,
      analogy: "Закрывая магазин, записываешь счёт в тетрадь, утром один раз читаешь и продолжаешь.",
      why: "Если начальное значение — тяжёлый расчёт, всегда передавай функцию. Переменные VITE_ попадают в браузер: секретный ключ туда не пиши.",
      code: `import { useState } from "react";

const KALIT = "todos";
const oqi = () => JSON.parse(localStorage.getItem(KALIT) ?? '[{"id":1,"matn":"Vite ni o\\'rnatish"}]');

export default function App() {
  const [todos, setTodos] = useState(oqi);          // передаётся сама функция

  function yangila(yangi) {
    setTodos(yangi);
    localStorage.setItem(KALIT, JSON.stringify(yangi));
  }
  function qosh(e) {
    e.preventDefault();
    const matn = new FormData(e.target).get("matn").trim();
    if (matn) yangila([...todos, { id: Date.now(), matn }]);
    e.target.reset();
  }
  return (
    <>
      <form onSubmit={qosh}><input name="matn" aria-label="Ish" /> <button type="submit">Qo'shish</button></form>
      <ol>{todos.map((t) => (
        <li key={t.id}>{t.matn} <button type="button" onClick={() => yangila(todos.filter((x) => x.id !== t.id))}>✕</button></li>
      ))}</ol>
    </>
  );
}`,
      lang: "jsx",
      demoH: 150,
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const KALIT = "todos";
const oqi = () => JSON.parse(localStorage.getItem(KALIT) ?? \`[{"id":1,"matn":"Vite ni o'rnatish"}]\`);
function App() {
  const [todos, setTodos] = (0, import_react.useState)(oqi);
  function yangila(yangi) {
    setTodos(yangi);
    localStorage.setItem(KALIT, JSON.stringify(yangi));
  }
  function qosh(e) {
    e.preventDefault();
    const matn = new FormData(e.target).get("matn").trim();
    if (matn) yangila([...todos, { id: Date.now(), matn }]);
    e.target.reset();
  }
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("form", { onSubmit: qosh }, /* @__PURE__ */ React.createElement("input", { name: "matn", "aria-label": "Ish" }), " ", /* @__PURE__ */ React.createElement("button", { type: "submit" }, "Qo'shish")), /* @__PURE__ */ React.createElement("ol", null, todos.map((t) => /* @__PURE__ */ React.createElement("li", { key: t.id }, t.matn, " ", /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => yangila(todos.filter((x) => x.id !== t.id)) }, "✕")))));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: "const [todos, setTodos] = useState(oqi());   // читает при каждой отрисовке",
        good: "const [todos, setTodos] = useState(oqi);",
        why: "С [[oqi()]] результат нужен только в первый раз, но функция работает при каждой отрисовке.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Пусть при открытии страницы focus сам встаёт в поле поиска, а после «Очистить» возвращается туда.",
      solution: `import { useRef, useState } from "react";

export default function Qidiruv() {
  const [q, setQ] = useState("");
  const maydon = useRef(null);
  return (
    <>
      <input ref={maydon} autoFocus value={q} onChange={(e) => setQ(e.target.value)} aria-label="Qidirish" />
      <button type="button" onClick={() => { setQ(""); maydon.current.focus(); }}>Tozalash</button>
    </>
  );
}`
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: "Конвертер температуры: поля Цельсия и Фаренгейта. Пишешь в одно — обновляется другое. State должен быть один.",
      solution: `import { useState } from "react";

export default function Harorat() {
  const [c, setC] = useState("");                       // хранится только Цельсий
  const f = c === "" ? "" : String(Math.round((Number(c) * 9 / 5 + 32) * 10) / 10);
  return (
    <>
      <label>°C <input type="number" value={c} onChange={(e) => setC(e.target.value)} /></label>
      <label>°F <input type="number" value={f} onChange={(e) =>
        setC(e.target.value === "" ? "" : String(Math.round((Number(e.target.value) - 32) * 5 / 9 * 10) / 10))} /></label>
    </>
  );
}`,
      note: "С двумя state они могли бы по кругу обновлять друг друга. Если источник один, второе вычисляется."
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "Форма в несколько шагов: 1 — имя, 2 — телефон, 3 — подтверждение. При возврате назад введённое сохраняется.",
      solution: `import { useState } from "react";

const qadamlar = [
  { nom: "ism", yorliq: "Ismingiz" },
  { nom: "tel", yorliq: "Telefon" },
];
export default function Bosqichli() {
  const [i, setI] = useState(0);
  const [m, setM] = useState({ ism: "", tel: "" });
  const joriy = qadamlar[i];

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (joriy) setI(i + 1); else console.log(m); }}>
      <p>{i + 1} / {qadamlar.length + 1}</p>
      {joriy ? (
        <label key={joriy.nom}>{joriy.yorliq}
          <input required autoFocus value={m[joriy.nom]} onChange={(e) => setM({ ...m, [joriy.nom]: e.target.value })} />
        </label>
      ) : (
        <p>{m.ism}, {m.tel}. To'g'rimi?</p>
      )}
      {i > 0 && <button type="button" onClick={() => setI(i - 1)}>Orqaga</button>}
      <button type="submit">{joriy ? "Keyingi" : "Yuborish"}</button>
    </form>
  );
}`,
      note: "Данные лежат у родителя одним объектом, поэтому при смене шага не пропадают. key создаёт на каждом шаге новое поле, и срабатывает autoFocus."
    }
  ],
  homework: {
    task: "Сделай Todos на двух языках: сохраняются язык и дела, есть поиск, а после добавления focus возвращается в поле.",
    checklist: [
      "Тексты в файле-словаре, а не в коде",
      "Язык и дела в localStorage",
      "У каждого поля есть label или aria-label",
      "В качестве key использован id",
      "Настроен короткий путь @"
    ]
  },
  quiz: [
    {
      q: "Что будет, если изменить ref.current?",
      options: [
        ["Экран не обновится", "Для видимого нужен state."],
        ["Компонент перерисуется", "Это свойство state."],
        ["Будет ошибка", "Это не ошибка."]
      ],
      answer: 0
    },
    {
      q: "Двум соседним компонентам нужно одно значение. Где state?",
      options: [
        ["У общего родителя", "Оба получат его через props."],
        ["В первом", "Второй не дотянется."],
        ["В обоих", "Они перестанут совпадать."]
      ],
      answer: 0
    },
    {
      q: "Лучший выбор для key?",
      options: [
        ["id из данных", "Постоянный и уникальный."],
        ["Индекс", "При смене порядка запутается."],
        ["Math.random()", "Создаётся заново при каждой отрисовке."]
      ],
      answer: 0
    },
    {
      q: "В [[<input value={x} />]] нельзя писать. Почему?",
      options: [
        ["Нет onChange", "State не меняется, значение возвращается."],
        ["Нет type", "По умолчанию работает text."],
        ["Нет ref", "Controlled-полю ref не нужен."]
      ],
      answer: 0
    },
    {
      q: "Как передать ref компоненту в React 19?",
      options: [
        ["Как обычный prop", "forwardRef больше не обязателен."],
        ["Вообще нельзя", "Можно."],
        ["Только через class", "Класс не нужен."]
      ],
      answer: 0
    }
  ],
  recap: "Видимое — state, невидимое — ref. Общие данные поднимай к родителю. key — это id. Тексты выноси в словарь.",
  links: [
    ["React: useRef", "https://react.dev/reference/react/useRef"],
    ["React: общий state", "https://react.dev/learn/sharing-state-between-components"],
    ["React: списки", "https://react.dev/learn/rendering-lists"],
    ["react-i18next", "https://react.i18next.com/"]
  ],
  terms: [
    ["useRef", "Коробка, которая сохраняется и не обновляет экран."],
    ["forwardRef", "Старый способ передать ref внутрь."],
    ["lifting state up", "Поднять state к общему родителю."],
    ["controlled", "Поле, значение которого в state."],
    ["uncontrolled", "Поле, которое хранит значение само."],
    ["stateful / stateless", "Компонент со своим state и без него."],
    ["key", "Постоянная метка элемента списка."],
    ["localization", "Подстройка сайта под язык и регион."]
  ],
  sideBySide: {
    task: "vite.config.js va .env bilan ishlash.",
    code: `// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": "/src" } },
  server: { port: 3000, open: true },
});

// .env faylida:  VITE_API=https://api.kitobxon.uz
// kodda:         fetch(import.meta.env.VITE_API + "/kitoblar")
// import:        import Karta from "@/components/Karta.jsx";`,
    lang: "js",
    result: `npm run dev
➜  Local:   http://localhost:3000/   (brauzer o'zi ochildi)

"@/components/Karta.jsx" = "src/components/Karta.jsx"
Chuqur papkada "../../../components" yozish kerak emas.

.env o'zgarsa, serverni qayta ishga tushir.`
  }
},

{
  id: "5-4",
  month: 5,
  day: 4,
  duration: "90 daqiqa",
  title: "useReducer",
  summary: "Управишь сложным состоянием из одного места и точно узнаешь, когда React перерисовывает.",
  goals: [
    "Объяснишь render и re-render",
    "Назовёшь правила хуков",
    "Напишешь reducer",
    "Обоснованно выберешь useState или useReducer"
  ],
  sections: [
    {
      title: "State и re-render",
      body: `**Render** — React вызывает функцию компонента и сравнивает результат. **Re-render** бывает в трёх случаях: изменился state, перерисован родитель, изменился используемый context.

State — «снимок»: внутри одного render он не меняется. [[setX]] делает заказ на следующий render.`,
      analogy: "Фотоальбом: каждый render — новый снимок. Человек на снимке не двигается, для новой позы нужен новый снимок.",
      why: "[[console.log(soni)]] сразу после set покажет старое значение, это не ошибка. Несколько set в одном событии объединяются в один render (**batching**).",
      code: `import { useRef, useState } from "react";

export default function App() {
  const [soni, setSoni] = useState(0);
  const [jurnal, setJurnal] = useState("");
  const render = useRef(0);
  render.current++;

  function bos() {
    setSoni(soni + 1);
    setJurnal(\`set dan keyin ham soni = \${soni}\`);   // два set, один render
  }
  return (
    <div>
      <button type="button" onClick={bos}>Soni: {soni}</button>
      <p>{jurnal}</p>
      <p>Komponent {render.current} marta chizildi</p>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function App() {
  const [soni, setSoni] = (0, import_react.useState)(0);
  const [jurnal, setJurnal] = (0, import_react.useState)("");
  const render = (0, import_react.useRef)(0);
  render.current++;
  function bos() {
    setSoni(soni + 1);
    setJurnal(\`set dan keyin ham soni = \${soni}\`);
  }
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: bos }, "Soni: ", soni), /* @__PURE__ */ React.createElement("p", null, jurnal), /* @__PURE__ */ React.createElement("p", null, "Komponent ", render.current, " marta chizildi"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "rerender",
      mistake: {
        lang: "jsx",
        bad: `function App() {
  const [n, setN] = useState(0);
  setN(n + 1);              // бесконечный render
  return <p>{n}</p>;
}`,
        good: `function App() {
  const [n, setN] = useState(0);
  return <button type="button" onClick={() => setN(n + 1)}>{n}</button>;
}`,
        why: `Если менять state во время отрисовки, он снова рисует, снова меняет... Будет ошибка "Too many re-renders". set — только в событии или эффекте.`,
        part: true
      }
    },
    {
      title: "Правила хуков",
      body: `Правил два:

- Хук вызывают только на **верхнем уровне** компонента: не в if, цикле, вложенной функции и не после раннего return
- Только внутри компонента React или другого хука

Причина: React различает хуки не по имени, а по **порядку вызова**.`,
      analogy: "Очередь без номеров: «третий — это Али». Уйдёт первый — третьим станет другой.",
      why: "[[eslint-plugin-react-hooks]] сам показывает эти ошибки, в шаблоне Vite он уже есть. Не отключай его предупреждения.",
      code: `import { useState } from "react";

export default function App() {
  const [kirgan, setKirgan] = useState(false);   // 1-й хук
  const [ism, setIsm] = useState("Ali");         // 2-й хук: вызывается всегда

  if (!kirgan) {                                  // условие после хуков
    return <button type="button" onClick={() => setKirgan(true)}>Kirish</button>;
  }
  return (
    <label>
      Ism <input value={ism} onChange={(e) => setIsm(e.target.value)} />
    </label>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function App() {
  const [kirgan, setKirgan] = (0, import_react.useState)(false);
  const [ism, setIsm] = (0, import_react.useState)("Ali");
  if (!kirgan) {
    return /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setKirgan(true) }, "Kirish");
  }
  return /* @__PURE__ */ React.createElement("label", null, "Ism ", /* @__PURE__ */ React.createElement("input", { value: ism, onChange: (e) => setIsm(e.target.value) }));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `if (kirgan) {
  const [ism, setIsm] = useState("");
}`,
        good: `const [ism, setIsm] = useState("");
if (!kirgan) return null;`,
        why: "Внутри условия хук то вызывается, то нет. Порядок сдвигается, и React отдаёт значение другого хука.",
        part: true
      }
    },
    {
      title: "useReducer",
      body: `[[const [state, dispatch] = useReducer(reducer, boshlangich)]]. **Reducer** — чистая функция вида [[(state, action) => yangiState]]. **Action** — объект, который говорит, что случилось: [[{ type: "qosh", nomi: "Non" }]]. **Dispatch** — отправить action.`,
      analogy: "Заказ на кухню: официант даёт только листок «плов на 3-й стол» (action). Как готовить, знает повар (reducer).",
      why: "Правила изменений собраны в одной функции: компонент проще, а reducer можно проверять и без React. Redux построен на той же идее.",
      code: `import { useReducer } from "react";

const boshlangich = { mollar: [] };

function reducer(state, action) {
  switch (action.type) {
    case "qosh": {
      const bor = state.mollar.some((m) => m.nomi === action.nomi);
      return {
        mollar: bor
          ? state.mollar.map((m) => (m.nomi === action.nomi ? { ...m, soni: m.soni + 1 } : m))
          : [...state.mollar, { nomi: action.nomi, soni: 1 }],
      };
    }
    case "kamaytir":
      return {
        mollar: state.mollar
          .map((m) => (m.nomi === action.nomi ? { ...m, soni: m.soni - 1 } : m))
          .filter((m) => m.soni > 0),
      };
    case "tozala":
      return boshlangich;
    default:
      throw new Error("Noma'lum amal: " + action.type);
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, boshlangich);
  return (
    <div>
      {["Non", "Sut", "Tuxum"].map((nomi) => (
        <button key={nomi} type="button" onClick={() => dispatch({ type: "qosh", nomi })}>+ {nomi}</button>
      ))}
      <ul>{state.mollar.map((m) => (
        <li key={m.nomi}>{m.nomi} × {m.soni} <button type="button" onClick={() => dispatch({ type: "kamaytir", nomi: m.nomi })}>−</button></li>
      ))}</ul>
      <button type="button" onClick={() => dispatch({ type: "tozala" })}>Tozalash</button>
    </div>
  );
}`,
      lang: "jsx",
      demoH: 180,
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const boshlangich = { mollar: [] };
function reducer(state, action) {
  switch (action.type) {
    case "qosh": {
      const bor = state.mollar.some((m) => m.nomi === action.nomi);
      return {
        mollar: bor ? state.mollar.map((m) => m.nomi === action.nomi ? { ...m, soni: m.soni + 1 } : m) : [...state.mollar, { nomi: action.nomi, soni: 1 }]
      };
    }
    case "kamaytir":
      return {
        mollar: state.mollar.map((m) => m.nomi === action.nomi ? { ...m, soni: m.soni - 1 } : m).filter((m) => m.soni > 0)
      };
    case "tozala":
      return boshlangich;
    default:
      throw new Error("Noma'lum amal: " + action.type);
  }
}
function App() {
  const [state, dispatch] = (0, import_react.useReducer)(reducer, boshlangich);
  return /* @__PURE__ */ React.createElement("div", null, ["Non", "Sut", "Tuxum"].map((nomi) => /* @__PURE__ */ React.createElement("button", { key: nomi, type: "button", onClick: () => dispatch({ type: "qosh", nomi }) }, "+ ", nomi)), /* @__PURE__ */ React.createElement("ul", null, state.mollar.map((m) => /* @__PURE__ */ React.createElement("li", { key: m.nomi }, m.nomi, " × ", m.soni, " ", /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => dispatch({ type: "kamaytir", nomi: m.nomi }) }, "−")))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => dispatch({ type: "tozala" }) }, "Tozalash"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "reducer-flow",
      mistake: {
        lang: "js",
        bad: `case "qosh":
  state.mollar.push({ nomi: action.nomi });
  return state;`,
        good: `function qosh(state, action) {
  return { mollar: [...state.mollar, { nomi: action.nomi }] };
}`,
        why: "Reducer должен быть чистым: не меняй старый state, не отправляй запросы, не бери время и случайные числа. На одинаковый вход — одинаковый ответ."
      }
    },
    {
      title: "Сравнение useReducer и useState",
      body: `[[useState]] — для простых независимых значений. [[useReducer]] — если несколько значений связаны или видов изменений много.

Признак: пишешь 3–4 set в одном событии — пора к reducer.`,
      analogy: "Чтобы включить лампу, хватит кнопки. А для электрики всего дома нужен щиток.",
      why: "Если описать загрузку через reducer, не будет невозможного состояния «и загружается, и ошибка»: оно всегда одно.",
      code: `// Reducer — обычная функция: проверяется и без React
function reducer(state, action) {
  switch (action.type) {
    case "boshlandi": return { holat: "yuklanmoqda", data: null, xato: null };
    case "keldi":     return { holat: "tayyor", data: action.data, xato: null };
    case "buzildi":   return { holat: "xato", data: null, xato: action.xato };
    default:          return state;
  }
}
let s = { holat: "bosh", data: null, xato: null };
for (const a of [{ type: "boshlandi" }, { type: "keldi", data: [1, 2] }, { type: "buzildi", xato: "500" }]) {
  s = reducer(s, a);
  console.log(a.type.padEnd(10), JSON.stringify(s));
}`,
      lang: "js",
      result: `boshlandi  {"holat":"yuklanmoqda","data":null,"xato":null}
keldi      {"holat":"tayyor","data":[1,2],"xato":null}
buzildi    {"holat":"xato","data":null,"xato":"500"}`,
      mistake: {
        lang: "jsx",
        bad: `setYuklanmoqda(false);
setData(d);
setXato(null);       // забудешь один — состояние сломается`,
        good: `dispatch({ type: "keldi", data: d });`,
        why: "Reducer одним action меняет все связанные поля вместе, забыть нельзя.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Светофор: красный → зелёный → жёлтый → красный. Через useReducer, action не нужен.",
      solution: `import { useReducer } from "react";

const keyingi = { qizil: "yashil", yashil: "sariq", sariq: "qizil" };

export default function Svetofor() {
  const [rang, almashtir] = useReducer((r) => keyingi[r], "qizil");
  return <button type="button" onClick={almashtir}>{rang}</button>;
}`
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: "Напиши reducer для формы с несколькими полями: изменение поля, ошибки и очистка.",
      solution: `import { useReducer } from "react";

const bosh = { qiymat: { ism: "", tel: "" }, xato: {} };

function reducer(s, a) {
  switch (a.type) {
    case "yoz":
      return { qiymat: { ...s.qiymat, [a.nom]: a.qiymat }, xato: { ...s.xato, [a.nom]: undefined } };
    case "xato":
      return { ...s, xato: a.xato };
    case "tozala":
      return bosh;
    default:
      return s;
  }
}
export default function Forma() {
  const [s, dispatch] = useReducer(reducer, bosh);
  const yoz = (e) => dispatch({ type: "yoz", nom: e.target.name, qiymat: e.target.value });

  function yubor(e) {
    e.preventDefault();
    const xato = {};
    if (!s.qiymat.ism.trim()) xato.ism = "Ism kerak";
    if (!/^\\d{9}$/.test(s.qiymat.tel)) xato.tel = "9 ta raqam yoz";
    if (Object.keys(xato).length) dispatch({ type: "xato", xato });
    else dispatch({ type: "tozala" });
  }
  return (
    <form onSubmit={yubor}>
      {["ism", "tel"].map((nom) => (
        <p key={nom}>
          <input name={nom} value={s.qiymat[nom]} onChange={yoz} aria-label={nom} />
          {s.xato[nom] && <span role="alert">{s.xato[nom]}</span>}
        </p>
      ))}
      <button type="submit">Yuborish</button>
    </form>
  );
}`,
      note: "Одной функции [[yoz]] хватает для всех полей: name — это ключ."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши [[tarixli(reducer)]], который добавляет к любому reducer «отменить / вернуть» (undo / redo).",
      solution: `function tarixli(reducer) {
  return (state, action) => {
    const { otgan, hozir, kelgusi } = state;
    if (action.type === "undo") {
      if (!otgan.length) return state;
      return { otgan: otgan.slice(0, -1), hozir: otgan.at(-1), kelgusi: [hozir, ...kelgusi] };
    }
    if (action.type === "redo") {
      if (!kelgusi.length) return state;
      return { otgan: [...otgan, hozir], hozir: kelgusi[0], kelgusi: kelgusi.slice(1) };
    }
    const yangi = reducer(hozir, action);
    if (yangi === hozir) return state;
    return { otgan: [...otgan, hozir], hozir: yangi, kelgusi: [] };
  };
}
const son = tarixli((s, a) => (a.type === "qosh" ? s + 1 : s));
let s = { otgan: [], hozir: 0, kelgusi: [] };
for (const type of ["qosh", "qosh", "undo", "redo", "undo"]) s = son(s, { type });
console.log(s.hozir);   // 1`,
      note: "Функция принимает reducer и возвращает reducer: идея higher-order из четвёртого месяца."
    }
  ],
  homework: {
    task: "Переведи корзину на useReducer: добавить, уменьшить, удалить, промокод, очистить. Reducer в отдельном файле.",
    checklist: [
      "Reducer чистый, старый state не меняется",
      "Для каждого действия есть минимум одна проверка в консоли",
      "Неизвестный action даёт ошибку",
      "Хуки нигде не стоят внутри условия",
      "Итоговая цена — не state, а вычисляется"
    ]
  },
  quiz: [
    {
      q: "Чему равно soni на строке после [[setSoni(5)]]?",
      options: [
        ["Ещё старое значение", "State — снимок этого render."],
        ["5", "5 будет в следующем render."],
        ["undefined", "Старое значение сохраняется."]
      ],
      answer: 0
    },
    {
      q: "Можно ли вызвать хук внутри if?",
      options: [
        ["Нет", "React опирается на порядок."],
        ["Да, если условие true", "Порядок нарушится."],
        ["Только useState", "Правило одно для всех хуков."]
      ],
      answer: 0
    },
    {
      q: "Что должен вернуть reducer?",
      options: [
        ["Новый state", "Не меняя старый."],
        ["Action", "Action приходит на вход."],
        ["Ничего", "Тогда state станет undefined."]
      ],
      answer: 0
    },
    {
      q: `Причина "Too many re-renders"?`,
      options: [
        ["set вызван во время отрисовки", "Например, [[onClick={setN(1)}]]."],
        ["Компонент слишком большой", "От размера не зависит."],
        ["нет key", "Это другое предупреждение."]
      ],
      answer: 0
    },
    {
      q: "Когда полезен useReducer?",
      options: [
        ["Когда несколько полей связаны между собой", "Один action меняет все вместе."],
        ["Всегда", "Для простого состояния лишний."],
        ["Только с сервером", "Сервер не обязателен."]
      ],
      answer: 0
    }
  ],
  recap: "State — снимок этого render. Хуки всегда сверху, в одном порядке. Сложное состояние отдай чистому reducer, пусть компонент только делает dispatch.",
  links: [
    ["React: render и commit", "https://react.dev/learn/render-and-commit"],
    ["React: useReducer", "https://react.dev/reference/react/useReducer"],
    ["React: правила хуков", "https://react.dev/reference/rules/rules-of-hooks"]
  ],
  terms: [
    ["render", "Вызвать компонент и вычислить его вид."],
    ["re-render", "Повторное вычисление после изменения."],
    ["batching", "Объединение нескольких set в один render."],
    ["reducer", "Чистая функция, которая из старого state и action делает новый state."],
    ["action", "Объект, который сообщает, что случилось."],
    ["dispatch", "Отправить action в reducer."]
  ],
  sideBySide: {
    task: "Bir masalaning ikki yechimi: hisoblagich.",
    code: `// useState: 3 qator, oddiy holat uchun yetarli
const [n, setN] = useState(0);
<button type="button" onClick={() => setN(n + 1)}>+</button>;

// useReducer: qoidalar ko'paysa foydali
const [m, dispatch] = useReducer((s, a) => {
  if (a === "qosh") return Math.min(s + 1, 10);
  if (a === "ayir") return Math.max(s - 1, 0);
  return 0;
}, 0);
<button type="button" onClick={() => dispatch("qosh")}>+</button>;`,
    lang: "jsx",
    result: `Mezon                     useState      useReducer
Bitta oddiy qiymat        qulay         ortiqcha
Bog'liq 3+ maydon         chalkash      qulay
Ko'p xil amal             tarqoq        bir joyda
React siz tekshirish      qiyin         oson
Kod hajmi                 kam           ko'proq`
  }
},

{
  id: "5-5",
  month: 5,
  day: 5,
  duration: "100 daqiqa",
  title: "useEffect и стили",
  summary: "Свяжешь компонент с внешним миром: запрос, таймер, события браузера. Сравнишь способы задавать стили.",
  goals: [
    "Скажешь, когда срабатывает useEffect",
    "Правильно заполнишь массив dependency",
    "Напишешь cleanup",
    "Узнаешь, где эффект не нужен",
    "Выберешь один из пяти способов стилей"
  ],
  sections: [
    {
      title: "useEffect",
      body: `**Эффект** — связь с тем, что вне React: запрос, таймер, [[document.title]], событие браузера. [[useEffect(f, [bogliqliklar])]] срабатывает **после** того, как компонент нарисован.

Раньше в class-компонентах для этого были методы lifecycle вроде [[componentDidMount]], теперь всё в одном хуке.`,
      analogy: "Магазин открылся (нарисован), потом включают радио и вешают табличку «Открыто». Это не сам магазин, но связано с ним.",
      why: "Ответ на **действие** пользователя (нажал кнопку) пиши не в эффекте, а в функции события. Эффект — работа, которая нужна потому, что компонент виден.",
      code: `import { useEffect, useState } from "react";

export default function App() {
  const [eni, setEni] = useState(window.innerWidth);
  const [n, setN] = useState(0);

  useEffect(() => {
    document.title = \`Bosildi: \${n}\`;
  }, [n]);                                   // когда меняется n

  useEffect(() => {
    const f = () => setEni(window.innerWidth);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);   // очистка
  }, []);                                    // только один раз

  return (
    <div>
      <p>Oyna eni: {eni}px</p>
      <button type="button" onClick={() => setN(n + 1)}>Bosildi: {n}</button>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function App() {
  const [eni, setEni] = (0, import_react.useState)(window.innerWidth);
  const [n, setN] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    document.title = \`Bosildi: \${n}\`;
  }, [n]);
  (0, import_react.useEffect)(() => {
    const f = () => setEni(window.innerWidth);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Oyna eni: ", eni, "px"), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setN(n + 1) }, "Bosildi: ", n));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "effect-cycle",
      mistake: {
        lang: "jsx",
        bad: `useEffect(async () => {
  const r = await fetch("/api");
}, []);`,
        good: `useEffect(() => {
  async function yukla() {
    const r = await fetch("/api");
    setData(await r.json());
  }
  yukla();
}, []);`,
        why: "Эффект должен вернуть функцию очистки или ничего. А async-функция возвращает Promise.",
        part: true
      }
    },
    {
      title: "Массив dependency",
      body: `Второй аргумент говорит, когда эффект сработает **снова**:

- не написан — при каждом render
- [[[]]] — только в первый раз
- [[[id, til]]] — когда меняется id или til

Правило: каждый props и state, использованный в эффекте, должен быть в списке.`,
      analogy: "Сказать охраннику: «сообщай, только если откроют эти две двери». Откроют дверь не из списка — он промолчит.",
      why: "ESLint скажет, чего не хватает, не отключай его. Чтобы сократить список, раздели эффект на два или перенеси функцию внутрь эффекта.",
      code: `import { useEffect, useState } from "react";

const server = (id) => new Promise((ha) => setTimeout(() => ha({ 1: "Ali", 2: "Lola", 3: "Bobur" }[id]), 500));

export default function App() {
  const [id, setId] = useState(1);
  const [ism, setIsm] = useState("...");

  useEffect(() => {
    let kerakmi = true;
    setIsm("yuklanmoqda...");
    server(id).then((x) => { if (kerakmi) setIsm(x); });
    return () => { kerakmi = false; };       // отбросить устаревший ответ
  }, [id]);

  return (
    <div>
      {[1, 2, 3].map((n) => (
        <button key={n} type="button" onClick={() => setId(n)} disabled={n === id}>{n}</button>
      ))}
      <p>Foydalanuvchi: {ism}</p>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const server = (id) => new Promise((ha) => setTimeout(() => ha({ 1: "Ali", 2: "Lola", 3: "Bobur" }[id]), 500));
function App() {
  const [id, setId] = (0, import_react.useState)(1);
  const [ism, setIsm] = (0, import_react.useState)("...");
  (0, import_react.useEffect)(() => {
    let kerakmi = true;
    setIsm("yuklanmoqda...");
    server(id).then((x) => {
      if (kerakmi) setIsm(x);
    });
    return () => {
      kerakmi = false;
    };
  }, [id]);
  return /* @__PURE__ */ React.createElement("div", null, [1, 2, 3].map((n) => /* @__PURE__ */ React.createElement("button", { key: n, type: "button", onClick: () => setId(n), disabled: n === id }, n)), /* @__PURE__ */ React.createElement("p", null, "Foydalanuvchi: ", ism));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: "useEffect(() => { yukla(id); }, []);    // id меняется, а остаётся старое",
        good: "useEffect(() => { yukla(id); }, [id]);",
        why: "Пустой массив — это «один раз»: выберут 2-го пользователя, а виден всё ещё 1-й.",
        part: true
      }
    },
    {
      title: "Cleanup",
      body: `Если эффект возвращает функцию, это **cleanup** (очистка): она работает перед следующим эффектом и когда компонент исчезает. Выключить то, что включил, — таймер, слушатель, подписку.

При разработке [[StrictMode]] нарочно запускает эффект дважды: проверить, верно ли написана очистка.`,
      analogy: "Выходя из гостиницы, выключить свет и кондиционер. Не выключишь — каждый гость будет добавлять по одному.",
      why: "Неубранные таймеры и слушатели копятся, и сайт замедляется (**memory leak**, утечка памяти).",
      code: `import { useEffect, useState } from "react";

function Soat({ onXabar }) {
  const [vaqt, setVaqt] = useState(0);
  useEffect(() => {
    onXabar("taymer yoqildi");
    const id = setInterval(() => setVaqt((v) => v + 1), 1000);
    return () => { clearInterval(id); onXabar("taymer o'chirildi"); };
  }, [onXabar]);
  return <h3>{vaqt} s</h3>;
}

export default function App() {
  const [bor, setBor] = useState(true);
  const [xabar, setXabar] = useState("");
  return (
    <div>
      <button type="button" onClick={() => setBor(!bor)}>{bor ? "Soatni olib tashla" : "Soatni qaytar"}</button>
      {bor && <Soat onXabar={setXabar} />}
      <p>{xabar}</p>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function Soat({ onXabar }) {
  const [vaqt, setVaqt] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    onXabar("taymer yoqildi");
    const id = setInterval(() => setVaqt((v) => v + 1), 1e3);
    return () => {
      clearInterval(id);
      onXabar("taymer o'chirildi");
    };
  }, [onXabar]);
  return /* @__PURE__ */ React.createElement("h3", null, vaqt, " s");
}
function App() {
  const [bor, setBor] = (0, import_react.useState)(true);
  const [xabar, setXabar] = (0, import_react.useState)("");
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setBor(!bor) }, bor ? "Soatni olib tashla" : "Soatni qaytar"), bor && /* @__PURE__ */ React.createElement(Soat, { onXabar: setXabar }), /* @__PURE__ */ React.createElement("p", null, xabar));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `useEffect(() => {
  setInterval(() => setVaqt(vaqt + 1), 1000);
}, []);`,
        good: `useEffect(() => {
  const id = setInterval(() => setVaqt((v) => v + 1), 1000);
  return () => clearInterval(id);
}, []);`,
        why: "Две ошибки сразу: таймер не выключается, а vaqt навсегда запомнен как 0 (closure), поэтому не растёт выше 1.",
        part: true
      }
    },
    {
      title: "Где эффект не нужен",
      body: `Самая частая ошибка новичка — писать всё в эффект. **Не нужен** для:

- того, что вычисляется из props или state, — обычная переменная
- работы по нажатию кнопки — функция события
- сброса state при смене props — [[key]]`,
      analogy: "Чтобы сложить два числа, не пишут письмо секретарю и не ждут ответа, а складывают сами.",
      why: "Лишний эффект даёт лишний render и ошибки «отстаёт на шаг». Прежде чем писать, спроси: «Это что-то **вне** React?»",
      code: `import { useState } from "react";

function Izoh({ user }) {
  const [matn, setMatn] = useState("");
  return <label>{user} ga xabar: <input value={matn} onChange={(e) => setMatn(e.target.value)} /></label>;
}

export default function App() {
  const [ism, setIsm] = useState("Ali");
  const [narx, setNarx] = useState(100);
  const jami = narx * 1.12;                       // без эффекта, обычный расчёт
  return (
    <div>
      <button type="button" onClick={() => setNarx(narx + 50)}>Narx: {narx}, jami {jami.toFixed(0)}</button>
      <p><button type="button" onClick={() => setIsm(ism === "Ali" ? "Lola" : "Ali")}>Odamni almashtir</button></p>
      <Izoh key={ism} user={ism} />               {/* сменится key — текст очистится */}
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function Izoh({ user }) {
  const [matn, setMatn] = (0, import_react.useState)("");
  return /* @__PURE__ */ React.createElement("label", null, user, " ga xabar: ", /* @__PURE__ */ React.createElement("input", { value: matn, onChange: (e) => setMatn(e.target.value) }));
}
function App() {
  const [ism, setIsm] = (0, import_react.useState)("Ali");
  const [narx, setNarx] = (0, import_react.useState)(100);
  const jami = narx * 1.12;
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setNarx(narx + 50) }, "Narx: ", narx, ", jami ", jami.toFixed(0)), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setIsm(ism === "Ali" ? "Lola" : "Ali") }, "Odamni almashtir")), /* @__PURE__ */ React.createElement(Izoh, { key: ism, user: ism }), "               ");
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `const [toliq, setToliq] = useState("");
useEffect(() => { setToliq(ism + " " + familiya); }, [ism, familiya]);`,
        good: `const toliq = ism + " " + familiya;`,
        why: "Первый рисует дважды: сначала со старым значением, потом с новым.",
        part: true
      }
    },
    {
      title: "Способы задавать стили в React",
      body: `- **Обычный CSS** — [[import "./App.css"]], имена глобальные
- **CSS Modules** — [[Karta.module.css]]: имена автоматически уникальны
- **Sass** — все возможности из второго месяца, работает и с модулями
- **Tailwind** — готовые маленькие классы: [[className="p-4 flex"]]
- **CSS-in-JS** (styled-components) — стиль внутри JavaScript`,
      analogy: "Выбор одежды: готовая из магазина (Tailwind), на заказ у портного (CSS), общежитие, где у каждого свой шкаф (Modules).",
      why: "Если только начинаешь — CSS Modules: используешь свои знания CSS, и имена не сталкиваются. В вакансиях часто встречается Tailwind. styled-components сейчас только поддерживают, для нового проекта выбери другое.",
      code: `// Karta.module.css:
//   .karta { padding: 14px; border: 2px solid; }
//   .faol  { border-color: #1c55b8; background: #dbe8fb; }
// import s from "./Karta.module.css";
const s = { karta: "Karta_karta_x7a1", faol: "Karta_faol_k2b9" };   // Vite даёт такое имя

import { useState } from "react";

export default function App() {
  const [faol, setFaol] = useState(false);
  const cls = [s.karta, faol && s.faol].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      <p>class = {cls}</p>
      <button type="button" onClick={() => setFaol(!faol)}>Almashtir</button>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: ".Karta_karta_x7a1 { padding: 14px; border: 2px solid #aaa; } .Karta_faol_k2b9 { border-color: #1c55b8; background: #dbe8fb; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const s = { karta: "Karta_karta_x7a1", faol: "Karta_faol_k2b9" };
function App() {
  const [faol, setFaol] = (0, import_react.useState)(false);
  const cls = [s.karta, faol && s.faol].filter(Boolean).join(" ");
  return /* @__PURE__ */ React.createElement("div", { className: cls }, /* @__PURE__ */ React.createElement("p", null, "class = ", cls), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setFaol(!faol) }, "Almashtir"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `import "./Karta.module.css";
<div className="karta" />;`,
        good: `import s from "./Karta.module.css";
<div className={s.karta} />;`,
        why: "Имена в модуле изменены, поэтому берут их не текстом, а через импортированный объект."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: `Свяжи заголовок страницы с числом непрочитанных сообщений: "(3) Chat", а при 0 — "Chat".`,
      solution: `import { useEffect } from "react";

export default function Sarlavha({ soni }) {
  useEffect(() => {
    document.title = soni > 0 ? \`(\${soni}) Chat\` : "Chat";
  }, [soni]);
  return <h1>Chat</h1>;
}`
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: "Компонент, который загружает данные: три состояния и отмена запроса (AbortController).",
      solution: `import { useEffect, useState } from "react";

export default function Kitoblar({ turkum }) {
  const [s, setS] = useState({ holat: "yuklanmoqda", data: [] });

  useEffect(() => {
    const bekor = new AbortController();
    setS({ holat: "yuklanmoqda", data: [] });
    fetch(\`/api/kitoblar?turkum=\${encodeURIComponent(turkum)}\`, { signal: bekor.signal })
      .then((r) => {
        if (!r.ok) throw new Error(\`Status \${r.status}\`);
        return r.json();
      })
      .then((data) => setS({ holat: "tayyor", data }))
      .catch((x) => { if (x.name !== "AbortError") setS({ holat: "xato", data: [] }); });
    return () => bekor.abort();
  }, [turkum]);

  if (s.holat === "yuklanmoqda") return <p>Yuklanmoqda...</p>;
  if (s.holat === "xato") return <p role="alert">Yuklanmadi. Qayta urinib ko'r.</p>;
  if (s.data.length === 0) return <p>Bu turkumda kitob yo'q</p>;
  return <ul>{s.data.map((k) => <li key={k.id}>{k.nomi}</li>)}</ul>;
}`,
      note: "Если быстро сменить категорию, старый запрос отменится и его ответ не перекроет новый."
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "Поиск: запрос уходит через 400 мс после того, как перестали печатать. Напиши debounce через useEffect.",
      solution: `import { useEffect, useState } from "react";

export default function Qidiruv({ qidir }) {
  const [q, setQ] = useState("");
  const [natija, setNatija] = useState([]);

  useEffect(() => {
    const matn = q.trim();
    if (!matn) { setNatija([]); return; }
    let kerakmi = true;
    const id = setTimeout(async () => {
      const r = await qidir(matn);
      if (kerakmi) setNatija(r);
    }, 400);
    return () => { kerakmi = false; clearTimeout(id); };   // на каждой букве старый таймер удаляется
  }, [q, qidir]);

  return (
    <>
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Qidirish" />
      <ul>{natija.map((n) => <li key={n}>{n}</li>)}</ul>
    </>
  );
}`,
      note: "Роль debounce сыграл сам cleanup."
    }
  ],
  homework: {
    task: "Напиши погоду из четвёртого месяца на React: выбор города, состояния загрузки, автообновление (каждые 10 минут), стили в CSS Modules.",
    checklist: [
      "У каждого эффекта есть cleanup или ясно, что он не нужен",
      "Массив dependency полный, ESLint молчит",
      "Вычисляемое не в эффекте",
      "Устаревший ответ не попадает на экран",
      "Стили в CSS Modules"
    ]
  },
  quiz: [
    {
      q: "Когда сработает [[useEffect(f, [])]]?",
      options: [
        ["Один раз после первой отрисовки", "В StrictMode для проверки — дважды."],
        ["При каждом render", "Для этого второй аргумент не пишут."],
        ["Никогда", "Он работает один раз."]
      ],
      answer: 0
    },
    {
      q: "Когда работает cleanup?",
      options: [
        ["Перед следующим эффектом и при исчезновении компонента", "Старое всегда убирается."],
        ["Только при закрытии страницы", "Работает намного чаще."],
        ["До эффекта", "Сначала эффект, потом очистка."]
      ],
      answer: 0
    },
    {
      q: "Как получить полное имя (имя + фамилия)?",
      options: [
        ["Вычислить в обычной переменной", "Не нужны ни эффект, ни state."],
        ["Через useEffect и useState", "Лишний render."],
        ["Через useRef", "Экран не обновится."]
      ],
      answer: 0
    },
    {
      q: "Польза CSS Modules?",
      options: [
        ["Имена классов не сталкиваются", "Для каждого файла уникальны автоматически."],
        ["Не нужно писать CSS", "Пишешь обычный CSS."],
        ["Работает только с Sass", "И с обычным .css."]
      ],
      answer: 0
    },
    {
      q: "Почему функция эффекта не бывает async?",
      options: [
        ["async возвращает Promise, а React ждёт cleanup", "Напиши внутри отдельную async-функцию."],
        ["async устарел", "Не устарел."],
        ["Не работает с fetch", "Во внутренней функции работает спокойно."]
      ],
      answer: 0
    }
  ],
  recap: "Эффект — связь с внешним миром. Всё использованное — в dependency, всё включённое — в cleanup. Вычисляемое в эффект не пиши.",
  links: [
    ["React: useEffect", "https://react.dev/reference/react/useEffect"],
    ["React: эффект может быть не нужен", "https://react.dev/learn/you-might-not-need-an-effect"],
    ["Vite: CSS Modules", "https://vite.dev/guide/features#css-modules"]
  ],
  terms: [
    ["эффект (useEffect)", "Связь с тем, что находится вне React."],
    ["массив dependency", "Значения, за которыми следят, чтобы запустить эффект снова."],
    ["cleanup", "Функция очистки после эффекта."],
    ["lifecycle", "Этапы компонента: появление, обновление, исчезновение."],
    ["StrictMode", "Режим, который запускает эффект дважды, чтобы найти ошибки."],
    ["memory leak", "Накопление неосвобождённой памяти."],
    ["CSS Modules", "Файл CSS, который делает имена классов уникальными."],
    ["Tailwind", "Набор CSS из готовых маленьких классов."]
  ],
  sideBySide: {
    task: "useEffect tartibini konsolda kuzatish (StrictMode siz).",
    code: `function Bola({ id }) {
  console.log("render", id);
  useEffect(() => {
    console.log("effekt", id);
    return () => console.log("cleanup", id);
  }, [id]);
  return null;
}
// 1) <Bola id={1} />  paydo bo'ldi
// 2) <Bola id={2} />  props o'zgardi
// 3) Bola olib tashlandi`,
    lang: "jsx",
    result: `render 1
effekt 1

render 2
cleanup 1      ← avval eskisi tozalanadi
effekt 2

cleanup 2      ← yo'qolganda`
  }
},

{
  id: "5-6",
  month: 5,
  day: 6,
  duration: "90 daqiqa",
  title: "Context API",
  summary: "Доставишь данные прямо нужному компоненту, не передавая через каждый слой.",
  goals: [
    "Покажешь проблему props drilling",
    "Создашь Context и передашь через Provider",
    "Сделаешь смену языка в context",
    "Обезопасишь context своим хуком",
    "Узнаешь, когда Context не подходит"
  ],
  sections: [
    {
      title: "Что такое Context",
      body: `**Props drilling** — проводить данные через промежуточные компоненты, которым они не нужны. **Context** решает это: сверху дают, а любой компонент внутри берёт напрямую.

Три шага: [[createContext(standart)]] — создать, [[<Ctx value={...}>]] — дать, [[useContext(Ctx)]] — взять. До React 19 писали [[<Ctx.Provider value>]], это тоже работает.`,
      analogy: "Вместо того чтобы передавать воду вёдрами из рук в руки (drilling), провести в дом трубу: кому нужно, откроет кран.",
      why: "Для того, что нужно всему приложению и редко меняется: язык, тема, вошедший пользователь. На 2–3 слоя спокойно хватает props, не беги сразу к context.",
      code: `import { createContext, useContext, useState } from "react";

const TemaContext = createContext("light");

function Tugma() {
  const tema = useContext(TemaContext);          // взял, не спрашивая промежуточных
  return <button type="button" className={tema}>Men {tema} temadaman</button>;
}
function Panel() { return <section>Panel: <Tugma /></section>; }     // о tema ничего не знает
function Sahifa() { return <main>Sahifa: <Panel /></main>; }

export default function App() {
  const [tema, setTema] = useState("light");
  return (
    <TemaContext value={tema}>
      <button type="button" onClick={() => setTema(tema === "light" ? "dark" : "light")}>Almashtir</button>
      <Sahifa />
    </TemaContext>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: ".light { background: #fff; color: #222; } .dark { background: #18222a; color: #fff; } main, section { padding: 8px; border: 1px dashed #9db9e8; margin-top: 6px; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const TemaContext = (0, import_react.createContext)("light");
function Tugma() {
  const tema = (0, import_react.useContext)(TemaContext);
  return /* @__PURE__ */ React.createElement("button", { type: "button", className: tema }, "Men ", tema, " temadaman");
}
function Panel() {
  return /* @__PURE__ */ React.createElement("section", null, "Panel: ", /* @__PURE__ */ React.createElement(Tugma, null));
}
function Sahifa() {
  return /* @__PURE__ */ React.createElement("main", null, "Sahifa: ", /* @__PURE__ */ React.createElement(Panel, null));
}
function App() {
  const [tema, setTema] = (0, import_react.useState)("light");
  return /* @__PURE__ */ React.createElement(TemaContext, { value: tema }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setTema(tema === "light" ? "dark" : "light") }, "Almashtir"), /* @__PURE__ */ React.createElement(Sahifa, null));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "context",
      mistake: {
        lang: "jsx",
        bad: `export default function App() {
  const tema = useContext(TemaContext);   // не может взять то, что сам даёт
  return <TemaContext value="dark"><p>{tema}</p></TemaContext>;
}`,
        good: `function Ichki() {
  const tema = useContext(TemaContext);
  return <p>{tema}</p>;
}
export default function App() {
  return <TemaContext value="dark"><Ichki /></TemaContext>;
}`,
        why: "useContext смотрит на ближайший Provider **выше**. А Provider, который вернул сам компонент, находится ниже него.",
        part: true
      }
    },
    {
      title: "На примере смены языка",
      body: "В уроке 3 язык жил в одном компоненте. Теперь любой компонент берёт перевод через [[useTil()]]. Context, state и хук собираем в одном файле — это самая частая схема.",
      analogy: "Музей на многих языках: язык выбираешь на входе, и дальше наушник в каждом зале говорит на нём.",
      why: "Свой хук ([[useTil]]) даёт две пользы: один import и понятная ошибка, если забыт Provider.",
      code: `import { createContext, useContext, useState } from "react";

const lugat = {
  uz: { bosh: "Bosh sahifa", kitob: "Kitoblar", salom: (ism) => \`Xush kelibsiz, \${ism}!\` },
  en: { bosh: "Home", kitob: "Books", salom: (ism) => \`Welcome, \${ism}!\` },
};
const TilContext = createContext(null);

function TilProvider({ children }) {
  const [til, setTil] = useState(() => localStorage.getItem("til") ?? "uz");
  function almashtir(yangi) {
    setTil(yangi);
    localStorage.setItem("til", yangi);
  }
  return <TilContext value={{ til, almashtir, t: lugat[til] }}>{children}</TilContext>;
}
function useTil() {
  const qiymat = useContext(TilContext);
  if (!qiymat) throw new Error("useTil faqat TilProvider ichida ishlaydi");
  return qiymat;
}

function Menyu() {
  const { t } = useTil();
  return <nav><a href="#a">{t.bosh}</a> <a href="#b">{t.kitob}</a></nav>;
}
function TilTanlash() {
  const { til, almashtir } = useTil();
  return (
    <select value={til} onChange={(e) => almashtir(e.target.value)} aria-label="Til">
      <option value="uz">UZ</option><option value="en">EN</option>
    </select>
  );
}
function Salom() { return <h3>{useTil().t.salom("Aziza")}</h3>; }

export default function App() {
  return (
    <TilProvider>
      <TilTanlash /> <Menyu /> <Salom />
    </TilProvider>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const lugat = {
  uz: { bosh: "Bosh sahifa", kitob: "Kitoblar", salom: (ism) => \`Xush kelibsiz, \${ism}!\` },
  en: { bosh: "Home", kitob: "Books", salom: (ism) => \`Welcome, \${ism}!\` }
};
const TilContext = (0, import_react.createContext)(null);
function TilProvider({ children }) {
  const [til, setTil] = (0, import_react.useState)(() => localStorage.getItem("til") ?? "uz");
  function almashtir(yangi) {
    setTil(yangi);
    localStorage.setItem("til", yangi);
  }
  return /* @__PURE__ */ React.createElement(TilContext, { value: { til, almashtir, t: lugat[til] } }, children);
}
function useTil() {
  const qiymat = (0, import_react.useContext)(TilContext);
  if (!qiymat) throw new Error("useTil faqat TilProvider ichida ishlaydi");
  return qiymat;
}
function Menyu() {
  const { t } = useTil();
  return /* @__PURE__ */ React.createElement("nav", null, /* @__PURE__ */ React.createElement("a", { href: "#a" }, t.bosh), " ", /* @__PURE__ */ React.createElement("a", { href: "#b" }, t.kitob));
}
function TilTanlash() {
  const { til, almashtir } = useTil();
  return /* @__PURE__ */ React.createElement("select", { value: til, onChange: (e) => almashtir(e.target.value), "aria-label": "Til" }, /* @__PURE__ */ React.createElement("option", { value: "uz" }, "UZ"), /* @__PURE__ */ React.createElement("option", { value: "en" }, "EN"));
}
function Salom() {
  return /* @__PURE__ */ React.createElement("h3", null, useTil().t.salom("Aziza"));
}
function App() {
  return /* @__PURE__ */ React.createElement(TilProvider, null, /* @__PURE__ */ React.createElement(TilTanlash, null), " ", /* @__PURE__ */ React.createElement(Menyu, null), " ", /* @__PURE__ */ React.createElement(Salom, null));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `const { t } = useContext(TilContext);
// Нет Provider: Cannot destructure property 't' of null`,
        good: `const { t } = useTil();
// Нет Provider: "useTil faqat TilProvider ichida ishlaydi"`,
        why: "Сообщение об ошибке должно говорить, что именно исправить (здесь: «useTil работает только внутри TilProvider»). Пишешь это один раз внутри хука.",
        part: true
      }
    },
    {
      title: "Практика: context корзины",
      body: "Reducer + Context — общее состояние для небольшого приложения без Redux. Если разделить состояние и dispatch на два context, кнопки, которым нужен только dispatch, не перерисуются при смене состояния.",
      analogy: "Склад: тетрадь учёта (state) в одном месте, ящик для заказов (dispatch) в каждом отделе. Чтобы бросить листок в ящик, видеть тетрадь не нужно.",
      why: "При смене значения Context перерисуются **все** компоненты, которые его используют. Для большого часто меняющегося состояния (чат, таблица) подойдут Redux Toolkit или Zustand.",
      code: `import { createContext, useContext, useReducer } from "react";

const Holat = createContext(null);
const Amal = createContext(null);

function reducer(savat, a) {
  if (a.type === "qosh") return { ...savat, [a.nomi]: (savat[a.nomi] ?? 0) + 1 };
  if (a.type === "tozala") return {};
  return savat;
}
function SavatProvider({ children }) {
  const [savat, dispatch] = useReducer(reducer, {});
  return <Holat value={savat}><Amal value={dispatch}>{children}</Amal></Holat>;
}
function Ikonka() {
  const jami = Object.values(useContext(Holat)).reduce((s, n) => s + n, 0);
  return <b>Savat: {jami}</b>;
}
function Mahsulot({ nomi }) {
  const dispatch = useContext(Amal);
  return <p>{nomi} <button type="button" onClick={() => dispatch({ type: "qosh", nomi })}>Qo'shish</button></p>;
}
export default function App() {
  return (
    <SavatProvider>
      <Ikonka />
      <Mahsulot nomi="Kitob" /><Mahsulot nomi="Ruchka" />
    </SavatProvider>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const Holat = (0, import_react.createContext)(null);
const Amal = (0, import_react.createContext)(null);
function reducer(savat, a) {
  if (a.type === "qosh") return { ...savat, [a.nomi]: (savat[a.nomi] ?? 0) + 1 };
  if (a.type === "tozala") return {};
  return savat;
}
function SavatProvider({ children }) {
  const [savat, dispatch] = (0, import_react.useReducer)(reducer, {});
  return /* @__PURE__ */ React.createElement(Holat, { value: savat }, /* @__PURE__ */ React.createElement(Amal, { value: dispatch }, children));
}
function Ikonka() {
  const jami = Object.values((0, import_react.useContext)(Holat)).reduce((s, n) => s + n, 0);
  return /* @__PURE__ */ React.createElement("b", null, "Savat: ", jami);
}
function Mahsulot({ nomi }) {
  const dispatch = (0, import_react.useContext)(Amal);
  return /* @__PURE__ */ React.createElement("p", null, nomi, " ", /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => dispatch({ type: "qosh", nomi }) }, "Qo'shish"));
}
function App() {
  return /* @__PURE__ */ React.createElement(SavatProvider, null, /* @__PURE__ */ React.createElement(Ikonka, null), /* @__PURE__ */ React.createElement(Mahsulot, { nomi: "Kitob" }), /* @__PURE__ */ React.createElement(Mahsulot, { nomi: "Ruchka" }));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `<HammaNarsa value={{ user, tema, til, savat, xabarlar }}>
  <App />
</HammaNarsa>`,
        good: `<UserProvider>
  <TilProvider>
    <App />
  </TilProvider>
</UserProvider>`,
        why: "В одном огромном context при новом сообщении перерисуется и кнопка темы. Дели по темам.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Создай [[FoydalanuvchiContext]] (пользователь) и выведи имя в глубоко лежащем компоненте [[Avatar]].",
      solution: `import { createContext, useContext } from "react";

const FoydalanuvchiContext = createContext(null);

function Avatar() {
  const user = useContext(FoydalanuvchiContext);
  return <span>{user ? user.ism : "Mehmon"}</span>;
}
function Header() { return <header><Avatar /></header>; }

export default function App() {
  return (
    <FoydalanuvchiContext value={{ ism: "Aziza" }}>
      <Header />
    </FoydalanuvchiContext>
  );
}`
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: "Context темы: light/dark, сохраняется в localStorage, обновляется и [[<html data-theme>]], а при первом открытии берётся настройка системы.",
      solution: `import { createContext, useContext, useEffect, useState } from "react";

const TemaContext = createContext(null);

const boshlangich = () =>
  localStorage.getItem("tema") ??
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

export function TemaProvider({ children }) {
  const [tema, setTema] = useState(boshlangich);
  useEffect(() => {
    document.documentElement.dataset.theme = tema;    // Вне React: эффект
    localStorage.setItem("tema", tema);
  }, [tema]);
  const almashtir = () => setTema((t) => (t === "dark" ? "light" : "dark"));
  return <TemaContext value={{ tema, almashtir }}>{children}</TemaContext>;
}
export function useTema() {
  const q = useContext(TemaContext);
  if (!q) throw new Error("useTema faqat TemaProvider ichida ishlaydi");
  return q;
}`
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: `Система уведомлений, которую вызывают откуда угодно: [[const xabar = useXabar(); xabar("Saqlandi")]]. Через 3 секунды исчезает сама.`,
      solution: `import { createContext, useCallback, useContext, useState } from "react";

const XabarContext = createContext(null);
export const useXabar = () => useContext(XabarContext);

export function XabarProvider({ children }) {
  const [xabarlar, setXabarlar] = useState([]);

  const xabar = useCallback((matn) => {
    const id = Date.now() + Math.random();
    setXabarlar((x) => [...x, { id, matn }]);
    setTimeout(() => setXabarlar((x) => x.filter((y) => y.id !== id)), 3000);
  }, []);                       // адрес функции не меняется

  return (
    <XabarContext value={xabar}>
      {children}
      <div role="status" aria-live="polite" className="xabarlar">
        {xabarlar.map((x) => <p key={x.id}>{x.matn}</p>)}
      </div>
    </XabarContext>
  );
}`,
      note: "Значение Context — только функция, и она не меняется. Поэтому при новом уведомлении компоненты, которые его используют, не перерисовываются. useCallback — в уроке 8."
    }
  ],
  homework: {
    task: "Добавь в книжный магазин три context: язык, тема и корзина. Каждый в своём файле и со своим хуком.",
    checklist: [
      "Каждый context в отдельном файле, с Provider и хуком",
      "Без Provider выходит понятная ошибка",
      "Язык и тема сохраняются",
      "Промежуточные компоненты не получают props о языке",
      "Быстро меняющееся состояние не лежит в context"
    ]
  },
  quiz: [
    {
      q: "Какую проблему решает Context?",
      options: [
        ["Передачу props через лишние слои", "Props drilling."],
        ["Медленный интернет", "Не связано."],
        ["Столкновение CSS", "Это решает CSS Modules."]
      ],
      answer: 0
    },
    {
      q: "Какое значение берёт useContext?",
      options: [
        ["Ближайшего Provider выше", "Если его нет — значение по умолчанию."],
        ["Самого внешнего", "Главнее ближний."],
        ["Созданного последним", "Важно место в дереве."]
      ],
      answer: 0
    },
    {
      q: "Кто перерисуется при смене значения Context?",
      options: [
        ["Все компоненты, которые его используют", "Поэтому делят по темам."],
        ["Только Provider", "Получатели тоже."],
        ["Никто", "Тогда в нём не было бы пользы."]
      ],
      answer: 0
    },
    {
      q: "Что подходит для context?",
      options: [
        ["Выбранный язык", "Редко меняется, нужен всем."],
        ["Каждая буква в input", "Меняется часто, её место в своём компоненте."],
        ["Открыта ли одна карточка", "Это локальный state."]
      ],
      answer: 0
    },
    {
      q: "Что даёт свой хук ([[useTil]])?",
      options: [
        ["Короткое использование и понятную ошибку", "Сразу скажет, что забыт Provider."],
        ["Скорость", "Скорость не меняется."],
        ["Не нужен Provider", "Provider всё равно нужен."]
      ],
      answer: 0
    }
  ],
  recap: "createContext, Provider, useContext. Язык, тема, пользователь — в context; быстро меняющееся и локальное — нет. Оборачивай каждый context своим хуком.",
  links: [
    ["React: Context", "https://react.dev/learn/passing-data-deeply-with-context"],
    ["React: useContext", "https://react.dev/reference/react/useContext"],
    ["React: Reducer и Context", "https://react.dev/learn/scaling-up-with-reducer-and-context"]
  ],
  terms: [
    ["Context", "Способ передать данные, минуя слои."],
    ["Provider", "Компонент, который даёт значение Context."],
    ["props drilling", "Передача props через лишние слои."],
    ["useContext", "Хук, который берёт значение Context."],
    ["Zustand", "Маленькая библиотека для общего состояния."]
  ],
  sideBySide: {
    task: "Context qiymati qayerdan olinadi: eng yaqin Provider.",
    code: `const Rang = createContext("kulrang");        // Provider bo'lmasa

function Quti() { return <p>{useContext(Rang)}</p>; }

export default function App() {
  return (
    <>
      <Quti />
      <Rang value="ko'k">
        <Quti />
        <Rang value="qizil">
          <Quti />
        </Rang>
      </Rang>
    </>
  );
}`,
    lang: "jsx",
    result: `kulrang     ← Provider yo'q, standart qiymat
ko'k        ← tashqi Provider
qizil       ← eng yaqini yutadi

Sahifaning bir qismiga boshqa tema berish
aynan shu usulda qilinadi.`
  }
},

{
  id: "5-7",
  month: 5,
  day: 7,
  duration: "110 daqiqa",
  title: "Routing",
  summary: "Построишь многостраничное приложение на React, защитишь страницы и добавишь движение.",
  goals: [
    "Сделаешь две разные темы",
    "Подключишь готовые библиотеки анимации и слайдера",
    "Сделаешь страницы через React Router",
    "Прочитаешь параметр из адреса",
    "Закроешь страницу по роли"
  ],
  sections: [
    {
      title: "Две разные темы",
      body: "Для темы все цвета лежат в переменных CSS, а React только меняет атрибут [[data-theme]]. Компоненты о теме ничего не знают.",
      analogy: "Свет в театре: актёры те же, осветитель только меняет цветной фильтр.",
      why: `Так же, кроме «день / ночь», дают каждому бренду свою тему. А запись [[tema === "dark" ? ... : ...]] внутри компонентов заставит при каждой новой теме менять все файлы.`,
      code: `import { useState } from "react";

export default function App() {
  const [tema, setTema] = useState("kun");
  return (
    <div data-theme={tema} className="sahna">
      <h3>Kitobxon</h3>
      <p>Ranglar o'zgaruvchidan olinadi.</p>
      {["kun", "tun", "qum"].map((t) => (
        <button key={t} type="button" aria-pressed={t === tema} onClick={() => setTema(t)}>{t}</button>
      ))}
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: ".sahna { --fon: #fff; --matn: #222; --urgu: #1c55b8; background: var(--fon); color: var(--matn); padding: 16px; transition: background .3s; } [data-theme=tun] { --fon: #18222a; --matn: #e6edf0; --urgu: #8db6ff; } [data-theme=qum] { --fon: #f3e6cf; --matn: #4a3418; --urgu: #a8560a; } .sahna button { border: 2px solid var(--urgu); background: none; color: inherit; padding: 6px 12px; margin-right: 6px; } .sahna button[aria-pressed=true] { background: var(--urgu); color: var(--fon); }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function App() {
  const [tema, setTema] = (0, import_react.useState)("kun");
  return /* @__PURE__ */ React.createElement("div", { "data-theme": tema, className: "sahna" }, /* @__PURE__ */ React.createElement("h3", null, "Kitobxon"), /* @__PURE__ */ React.createElement("p", null, "Ranglar o'zgaruvchidan olinadi."), ["kun", "tun", "qum"].map((t) => /* @__PURE__ */ React.createElement("button", { key: t, type: "button", "aria-pressed": t === tema, onClick: () => setTema(t) }, t)));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `<p style={{ color: tema === "dark" ? "#fff" : "#222" }}>Matn</p>`,
        good: `<p className="matn">Matn</p>
// CSS: .matn { color: var(--matn); }`,
        why: "Если цвета разбросаны по компонентам, ради одного цвета придётся искать сотни строк."
      }
    },
    {
      title: "Framer Motion и Swiper.js",
      body: `**Framer Motion** — библиотека анимации для React. Сейчас называется **Motion**: пакет [[motion]], импорт [[motion/react]]. [[initial]] → [[animate]], а для исчезновения компонента [[AnimatePresence]] и [[exit]].

**Swiper.js** — готовый слайдер: листание пальцем, точки, бесконечный круг.`,
      analogy: "Агентство сценических эффектов: дым и свет не делаешь сам, только говоришь, когда их включить.",
      why: "Не ставь библиотеку там, где хватает CSS transition. Если движение нужно, когда элемент **уходит из DOM**, Motion очень удобен: сам CSS так не умеет.",
      code: `// npm install motion swiper
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function App() {
  const [ochiq, setOchiq] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOchiq(!ochiq)}>Menyu</button>
      <AnimatePresence>
        {ochiq && (
          <motion.nav initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            Bosh sahifa
          </motion.nav>
        )}
      </AnimatePresence>
      <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} slidesPerView={1}>
        <SwiperSlide>Birinchi</SwiperSlide>
        <SwiperSlide>Ikkinchi</SwiperSlide>
      </Swiper>
    </>
  );
}`,
      lang: "jsx",
      result: `При нажатии меню: сдвигается сверху на 12px и плавно появляется.
При повторном: плавно исчезает, потом удаляется из DOM.

Swiper: стрелки, точки, листание пальцем уже готовы.

В старых уроках встречается import { motion } from "framer-motion".`,
      mistake: {
        lang: "jsx",
        bad: `{ochiq && (
  <AnimatePresence>
    <motion.div exit={{ opacity: 0 }}>Menyu</motion.div>
  </AnimatePresence>
)}`,
        good: `<AnimatePresence>
  {ochiq && <motion.div exit={{ opacity: 0 }}>Menyu</motion.div>}
</AnimatePresence>`,
        why: "AnimatePresence всегда должен быть на экране. Если исчезнет и он, показать exit-анимацию будет некому.",
        part: true
      }
    },
    {
      title: "React Router",
      body: `**React Router** выбирает компонент по адресу. [[BrowserRouter]] оборачивает приложение, внутри [[Routes]] — [[Route path element]], для перехода [[Link]] или [[NavLink]], который знает активную ссылку.

[[:id]] — изменяемая часть, читается через [[useParams()]]. [[*]] — страница «не найдено». Переход из кода: [[useNavigate()]].`,
      analogy: "Стойка в гостинице: называешь номер — направят к нужной двери. Нет такого номера — скажут «нет».",
      why: "Страницы лежат в [[pages/]], общие части в [[components/]]. Адрес — состояние, которым можно делиться: если в нём фильтр, страница, выбранный товар, ссылку можно отправить.",
      code: `import { BrowserRouter, NavLink, Route, Routes, useNavigate, useParams } from "react-router";

const kitoblar = { 1: "Shum bola", 2: "Alpomish" };

function Bosh() { return <h3>Bosh sahifa</h3>; }
function Royxat() {
  return <ul>{Object.entries(kitoblar).map(([id, nomi]) => <li key={id}><NavLink to={\`/kitob/\${id}\`}>{nomi}</NavLink></li>)}</ul>;
}
function Kitob() {
  const { id } = useParams();                 // приходит текстом
  const ot = useNavigate();
  if (!kitoblar[id]) return <p>Bunday kitob yo'q</p>;
  return <><h3>{kitoblar[id]}</h3><button type="button" onClick={() => ot(-1)}>Orqaga</button></>;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav><NavLink to="/">Bosh</NavLink> <NavLink to="/kitoblar">Kitoblar</NavLink> <NavLink to="/kitob/99">Xato id</NavLink></nav>
      <Routes>
        <Route path="/" element={<Bosh />} />
        <Route path="/kitoblar" element={<Royxat />} />
        <Route path="/kitob/:id" element={<Kitob />} />
        <Route path="*" element={<h3>404: sahifa topilmadi</h3>} />
      </Routes>
    </BrowserRouter>
  );
}`,
      lang: "jsx",
      demoH: 150,
      demo: {
        html: `<div id="root"></div>`,
        css: "nav a { margin-right: 12px; } a.active { font-weight: 700; color: #1c55b8; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react_router = require("react-router");
const kitoblar = { 1: "Shum bola", 2: "Alpomish" };
function Bosh() {
  return /* @__PURE__ */ React.createElement("h3", null, "Bosh sahifa");
}
function Royxat() {
  return /* @__PURE__ */ React.createElement("ul", null, Object.entries(kitoblar).map(([id, nomi]) => /* @__PURE__ */ React.createElement("li", { key: id }, /* @__PURE__ */ React.createElement(import_react_router.NavLink, { to: \`/kitob/\${id}\` }, nomi))));
}
function Kitob() {
  const { id } = (0, import_react_router.useParams)();
  const ot = (0, import_react_router.useNavigate)();
  if (!kitoblar[id]) return /* @__PURE__ */ React.createElement("p", null, "Bunday kitob yo'q");
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h3", null, kitoblar[id]), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => ot(-1) }, "Orqaga"));
}
function App() {
  return /* @__PURE__ */ React.createElement(import_react_router.BrowserRouter, null, /* @__PURE__ */ React.createElement("nav", null, /* @__PURE__ */ React.createElement(import_react_router.NavLink, { to: "/" }, "Bosh"), " ", /* @__PURE__ */ React.createElement(import_react_router.NavLink, { to: "/kitoblar" }, "Kitoblar"), " ", /* @__PURE__ */ React.createElement(import_react_router.NavLink, { to: "/kitob/99" }, "Xato id")), /* @__PURE__ */ React.createElement(import_react_router.Routes, null, /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "/", element: /* @__PURE__ */ React.createElement(Bosh, null) }), /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "/kitoblar", element: /* @__PURE__ */ React.createElement(Royxat, null) }), /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "/kitob/:id", element: /* @__PURE__ */ React.createElement(Kitob, null) }), /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "*", element: /* @__PURE__ */ React.createElement("h3", null, "404: sahifa topilmadi") })));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "routing",
      mistake: {
        lang: "jsx",
        bad: `<a href="/kitoblar">Kitoblar</a>`,
        good: `<Link to="/kitoblar">Kitoblar</Link>`,
        why: "Обычный a грузит всю страницу заново: state пропадает, и SPA теряет смысл. А для внешних сайтов a — правильно.",
        part: true
      }
    },
    {
      title: "Nested routes",
      body: "Вложенные пути для страниц с общей оболочкой (кабинет, админ-панель). Родительский Route рисует оболочку, а на место [[<Outlet />]] встаёт внутренняя страница. [[index]] — страница самого адреса родителя.",
      analogy: "Фоторамка: рамка висит на стене, а снимок внутри меняешь.",
      why: "Меню кабинета не повторяется на каждой странице и не перерисовывается при переходе. Внутренние пути пишут без [[/]]: они прибавляются к родителю.",
      code: `import { BrowserRouter, NavLink, Outlet, Route, Routes } from "react-router";

function Kabinet() {
  return (
    <div className="kabinet">
      <aside>
        <NavLink to="/" end>Umumiy</NavLink>
        <NavLink to="/buyurtmalar">Buyurtmalar</NavLink>
        <NavLink to="/sozlama">Sozlama</NavLink>
      </aside>
      <main><Outlet /></main>
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Kabinet />}>
          <Route index element={<h3>Salom, Aziza</h3>} />
          <Route path="buyurtmalar" element={<p>2 ta buyurtma</p>} />
          <Route path="sozlama" element={<label><input type="checkbox" /> Xabar yuborilsin</label>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}`,
      lang: "jsx",
      demoH: 130,
      demo: {
        html: `<div id="root"></div>`,
        css: ".kabinet { display: grid; grid-template-columns: 130px 1fr; gap: 12px; } aside { display: grid; gap: 6px; background: #dbe8fb; padding: 10px; } a.active { font-weight: 700; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react_router = require("react-router");
function Kabinet() {
  return /* @__PURE__ */ React.createElement("div", { className: "kabinet" }, /* @__PURE__ */ React.createElement("aside", null, /* @__PURE__ */ React.createElement(import_react_router.NavLink, { to: "/", end: true }, "Umumiy"), /* @__PURE__ */ React.createElement(import_react_router.NavLink, { to: "/buyurtmalar" }, "Buyurtmalar"), /* @__PURE__ */ React.createElement(import_react_router.NavLink, { to: "/sozlama" }, "Sozlama")), /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement(import_react_router.Outlet, null)));
}
function App() {
  return /* @__PURE__ */ React.createElement(import_react_router.BrowserRouter, null, /* @__PURE__ */ React.createElement(import_react_router.Routes, null, /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "/", element: /* @__PURE__ */ React.createElement(Kabinet, null) }, /* @__PURE__ */ React.createElement(import_react_router.Route, { index: true, element: /* @__PURE__ */ React.createElement("h3", null, "Salom, Aziza") }), /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "buyurtmalar", element: /* @__PURE__ */ React.createElement("p", null, "2 ta buyurtma") }), /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "sozlama", element: /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement("input", { type: "checkbox" }), " Xabar yuborilsin") }))));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "nested-routes",
      mistake: {
        lang: "jsx",
        bad: `<Route path="/kabinet" element={<Kabinet />}>
  <Route path="/buyurtmalar" element={<Buyurtmalar />} />
</Route>`,
        good: `<Route path="/kabinet" element={<Kabinet />}>
  <Route path="buyurtmalar" element={<Buyurtmalar />} />
</Route>`,
        why: "Путь с [[/]] в начале считается абсолютным и не подходит родителю: router даст ошибку. Ещё одна ошибка — забыть Outlet в Kabinet: адрес меняется, а страница пустая.",
        part: true
      }
    },
    {
      title: "Аутентификация и авторизация: RBAC",
      body: `**RBAC** (role-based access control) — давать права через роль: админ, редактор, читатель. Защищённый путь — компонент-проверка: не вошёл — [[<Navigate to="/kirish">]], роль не подходит — «нет доступа», всё в порядке — Outlet.`,
      analogy: "Офисное здание: на входе смотрят пропуск (аутентификация), а у двери серверной — уровень карты (авторизация).",
      why: "Передай на страницу входа и то, откуда пришёл человек ([[state={{ qayerdan: joy }}]]), чтобы потом вернуть его туда. Это только удобство: сервер обязан сам проверять данные при каждом запросе.",
      code: `import { createContext, useContext, useState } from "react";
import { BrowserRouter, Link, Navigate, Outlet, Route, Routes, useLocation, useNavigate } from "react-router";

const Auth = createContext(null);

function Himoya({ rollar }) {
  const { user } = useContext(Auth);
  const joy = useLocation();
  if (!user) return <Navigate to="/kirish" state={{ qayerdan: joy.pathname }} replace />;
  if (rollar && !rollar.includes(user.rol)) return <p>403: bu sahifa {rollar.join(", ")} uchun</p>;
  return <Outlet />;
}
function Kirish() {
  const { setUser } = useContext(Auth);
  const ot = useNavigate();
  const qayerdan = useLocation().state?.qayerdan ?? "/";
  const kir = (rol) => { setUser({ rol }); ot(qayerdan, { replace: true }); };
  return <p>Kirish: {["oquvchi", "admin"].map((r) => <button key={r} type="button" onClick={() => kir(r)}>{r}</button>)}</p>;
}
export default function App() {
  const [user, setUser] = useState(null);
  return (
    <Auth value={{ user, setUser }}>
      <BrowserRouter>
        <nav>
          <Link to="/">Bosh</Link> <Link to="/kabinet">Kabinet</Link> <Link to="/admin">Admin</Link>{" "}
          {user && <button type="button" onClick={() => setUser(null)}>Chiqish ({user.rol})</button>}
        </nav>
        <Routes>
          <Route path="/" element={<p>Hammaga ochiq</p>} />
          <Route path="/kirish" element={<Kirish />} />
          <Route element={<Himoya />}><Route path="/kabinet" element={<p>Shaxsiy kabinet</p>} /></Route>
          <Route element={<Himoya rollar={["admin"]} />}><Route path="/admin" element={<p>Admin panel</p>} /></Route>
        </Routes>
      </BrowserRouter>
    </Auth>
  );
}`,
      lang: "jsx",
      demoH: 110,
      demo: {
        html: `<div id="root"></div>`,
        css: "nav a { margin-right: 10px; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
var import_react_router = require("react-router");
const Auth = (0, import_react.createContext)(null);
function Himoya({ rollar }) {
  const { user } = (0, import_react.useContext)(Auth);
  const joy = (0, import_react_router.useLocation)();
  if (!user) return /* @__PURE__ */ React.createElement(import_react_router.Navigate, { to: "/kirish", state: { qayerdan: joy.pathname }, replace: true });
  if (rollar && !rollar.includes(user.rol)) return /* @__PURE__ */ React.createElement("p", null, "403: bu sahifa ", rollar.join(", "), " uchun");
  return /* @__PURE__ */ React.createElement(import_react_router.Outlet, null);
}
function Kirish() {
  const { setUser } = (0, import_react.useContext)(Auth);
  const ot = (0, import_react_router.useNavigate)();
  const qayerdan = (0, import_react_router.useLocation)().state?.qayerdan ?? "/";
  const kir = (rol) => {
    setUser({ rol });
    ot(qayerdan, { replace: true });
  };
  return /* @__PURE__ */ React.createElement("p", null, "Kirish: ", ["oquvchi", "admin"].map((r) => /* @__PURE__ */ React.createElement("button", { key: r, type: "button", onClick: () => kir(r) }, r)));
}
function App() {
  const [user, setUser] = (0, import_react.useState)(null);
  return /* @__PURE__ */ React.createElement(Auth, { value: { user, setUser } }, /* @__PURE__ */ React.createElement(import_react_router.BrowserRouter, null, /* @__PURE__ */ React.createElement("nav", null, /* @__PURE__ */ React.createElement(import_react_router.Link, { to: "/" }, "Bosh"), " ", /* @__PURE__ */ React.createElement(import_react_router.Link, { to: "/kabinet" }, "Kabinet"), " ", /* @__PURE__ */ React.createElement(import_react_router.Link, { to: "/admin" }, "Admin"), " ", user && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setUser(null) }, "Chiqish (", user.rol, ")")), /* @__PURE__ */ React.createElement(import_react_router.Routes, null, /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "/", element: /* @__PURE__ */ React.createElement("p", null, "Hammaga ochiq") }), /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "/kirish", element: /* @__PURE__ */ React.createElement(Kirish, null) }), /* @__PURE__ */ React.createElement(import_react_router.Route, { element: /* @__PURE__ */ React.createElement(Himoya, null) }, /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "/kabinet", element: /* @__PURE__ */ React.createElement("p", null, "Shaxsiy kabinet") })), /* @__PURE__ */ React.createElement(import_react_router.Route, { element: /* @__PURE__ */ React.createElement(Himoya, { rollar: ["admin"] }) }, /* @__PURE__ */ React.createElement(import_react_router.Route, { path: "/admin", element: /* @__PURE__ */ React.createElement("p", null, "Admin panel") })))));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "rbac",
      mistake: {
        lang: "jsx",
        bad: `{user.rol === "admin" && <button type="button">O'chirish</button>}
// а сервер роль не проверяет`,
        good: `{user.rol === "admin" && <button type="button">O'chirish</button>}
// сервер: если роль не админ, вернёт 403`,
        why: "Спрятать кнопку — удобство, а не защита. Запрос можно отправить и из Postman.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Напиши пути для приложения из трёх страниц: главная, о нас, не найдено. Активная ссылка в меню жирная.",
      solution: `import { NavLink, Route, Routes } from "react-router";

export default function App() {
  return (
    <>
      <nav>
        <NavLink to="/" end>Bosh</NavLink>
        <NavLink to="/haqida">Haqida</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Bosh</h1>} />
        <Route path="/haqida" element={<h1>Haqida</h1>} />
        <Route path="*" element={<h1>Topilmadi</h1>} />
      </Routes>
    </>
  );
}
// CSS: nav a.active { font-weight: 700; }`,
      note: `Без [[end]] адрес "/" подходит ко всем и всегда выглядит активным.`
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: "Храни текст поиска и номер страницы в адресе ([[?q=...&bet=2]]). При смене поиска страница возвращается на 1.",
      solution: `import { useSearchParams } from "react-router";

export default function Kitoblar() {
  const [p, setP] = useSearchParams();
  const q = p.get("q") ?? "";
  const bet = Number(p.get("bet") ?? 1);

  const yangila = (o) => setP({ ...(q && { q }), bet: String(bet), ...o }, { replace: true });

  return (
    <>
      <input value={q} aria-label="Qidirish" onChange={(e) => yangila({ q: e.target.value, bet: "1" })} />
      <p>{bet}-bet</p>
      <button type="button" disabled={bet === 1} onClick={() => yangila({ bet: String(bet - 1) })}>Oldingi</button>
      <button type="button" onClick={() => yangila({ bet: String(bet + 1) })}>Keyingi</button>
    </>
  );
}`,
      note: "Отдельного useState нет: сам адрес и есть state. Обновишь страницу — фильтр останется на месте."
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "При смене страницы пусть scroll вернётся наверх, заголовок сменится, а focus для пользователя клавиатуры перейдёт на главный заголовок.",
      solution: `import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

export default function Sahifa({ nomi, children }) {
  const { pathname } = useLocation();
  const h1 = useRef(null);

  useEffect(() => {
    document.title = \`\${nomi} | Kitobxon\`;
    window.scrollTo(0, 0);
    h1.current?.focus();
  }, [pathname, nomi]);

  return (
    <main>
      <h1 ref={h1} tabIndex={-1}>{nomi}</h1>
      {children}
    </main>
  );
}`,
      note: "На обычном сайте это делает браузер. В SPA страница не грузится заново, поэтому программа чтения с экрана не замечает перемены, а focus об этом сообщает."
    }
  ],
  homework: {
    task: "Сделай книжный магазин многостраничным: главная, каталог (с фильтром в адресе), книга, вход, кабинет (с внутренними страницами), админ.",
    checklist: [
      "Использованы Link и NavLink, для внутренних переходов нет a",
      "Есть страница 404",
      "После входа пользователь возвращается туда, откуда пришёл",
      "Страница админа закрыта по роли",
      "На хостинге /kitoblar открывается и при обновлении"
    ]
  },
  quiz: [
    {
      q: "Как получить id из [[/kitob/:id]]?",
      options: [
        ["[[useParams()]]", "Приходит текстом."],
        ["[[useState()]]", "Не связан с адресом."],
        ["[[props.id]]", "Router не передаёт его через props."]
      ],
      answer: 0
    },
    {
      q: "Каким компонентом отмечают место внутренней страницы?",
      options: [
        ["[[<Outlet />]]", "Стоит внутри оболочки."],
        ["[[<Link />]]", "Это ссылка."],
        ["[[<Routes />]]", "Это список путей."]
      ],
      answer: 0
    },
    {
      q: "Почему для внутренних ссылок Link, а не a?",
      options: [
        ["Страница не грузится заново, state сохраняется", "Так работает SPA."],
        ["a в React запрещён", "Нужен для внешних ссылок."],
        ["Link красивее", "Вид одинаковый."]
      ],
      answer: 0
    },
    {
      q: "К чему в RBAC привязаны права?",
      options: [
        ["К роли", "Пользователю дают роль."],
        ["К длине пароля", "Не связано."],
        ["К устройству", "Не связано."]
      ],
      answer: 0
    },
    {
      q: "Что нужно, чтобы работала exit-анимация?",
      options: [
        ["AnimatePresence всегда должен быть на экране", "Условие пишут внутри него."],
        ["Нужен setTimeout", "Библиотека ждёт сама."],
        ["Не должно быть key", "Если элементов несколько, key обязателен."]
      ],
      answer: 0
    }
  ],
  recap: "Router связывает адрес с компонентом. Outlet — место внутри оболочки, useParams — изменяемая часть. Компонент-защита нужен для удобства, настоящая проверка на сервере.",
  links: [
    ["React Router", "https://reactrouter.com/home"],
    ["Motion", "https://motion.dev/docs/react"],
    ["Swiper React", "https://swiperjs.com/react"]
  ],
  terms: [
    ["React Router", "Библиотека, которая выбирает компонент по адресу."],
    ["route", "Связь адреса и компонента."],
    ["Outlet", "Место, куда встаёт внутренняя страница."],
    ["useParams", "Хук, который читает изменяемую часть адреса."],
    ["nested routes", "Вложенные пути."],
    ["RBAC", "Управление правами через роли."],
    ["Motion (Framer Motion)", "Библиотека анимации для React."],
    ["Swiper", "Библиотека готовых слайдеров."]
  ],
  sideBySide: {
    task: "Loyiha tuzilishi va manzil → komponent jadvali.",
    code: `src/
├── main.jsx            <BrowserRouter><App /></BrowserRouter>
├── App.jsx             faqat <Routes>
├── layouts/
│   ├── Umumiy.jsx      Header + <Outlet /> + Footer
│   └── Kabinet.jsx
├── pages/
│   ├── Bosh.jsx
│   ├── Kitoblar.jsx
│   ├── Kitob.jsx
│   └── Topilmadi.jsx
└── components/
    └── Himoya.jsx`,
    lang: "text",
    result: `/                       Umumiy > Bosh
/kitoblar?turkum=roman  Umumiy > Kitoblar   (useSearchParams)
/kitob/7                Umumiy > Kitob      (useParams → id: "7")
/kabinet                Himoya > Kabinet > index
/kabinet/sozlama        Himoya > Kabinet > Sozlama
/yoq                    Umumiy > Topilmadi`
  }
},

{
  id: "5-8",
  month: 5,
  day: 8,
  duration: "110 daqiqa",
  title: "Auth и свои хуки",
  summary: "Уменьшишь лишние отрисовки и вынесешь повторяющуюся логику в свой хук.",
  goals: [
    "Скажешь разницу memo, useMemo, useCallback",
    "Измеришь скорость, а потом улучшишь",
    "Напишешь вход в виде хука",
    "Создашь свой custom hook",
    "Научишься выбирать UI-библиотеку"
  ],
  sections: [
    {
      title: "Оптимизация: memo, useMemo, useCallback",
      body: `Перерисовался родитель — рисуются и все потомки. Обычно это быстро и безвредно. Только если заметно медленно:

- [[memo(Komponent)]] — не рисовать, если props не изменились
- [[useMemo(() => hisob, [d])]] — хранить **результат** тяжёлого расчёта
- [[useCallback(f, [d])]] — хранить **адрес функции** (чтобы передать потомку с memo)`,
      analogy: "Списать домашнее задание: если условие не изменилось, отдаёшь вчерашний ответ. Но вести тетрадь ответов тоже требует времени.",
      why: "Сначала измерь через **Profiler** в React DevTools. **React Compiler** делает большую часть этого автоматически: в проекте с ним memo вручную нужен реже.",
      code: `import { memo, useCallback, useMemo, useRef, useState } from "react";

const Bola = memo(function Bola({ nomi, onBos }) {
  const n = useRef(0);
  n.current++;
  return <p>{nomi}: {n.current} marta chizildi <button type="button" onClick={onBos}>Bos</button></p>;
});

export default function App() {
  const [soni, setSoni] = useState(0);
  const [q, setQ] = useState(3000);

  const barqaror = useCallback(() => setSoni((s) => s + 1), []);     // адрес не меняется
  const yangi = () => setSoni(soni + 1);                             // каждый раз новый

  const tublar = useMemo(() => {                                     // только когда меняется q
    let k = 0;
    for (let i = 2; i < q; i++) { let t = true; for (let j = 2; j * j <= i; j++) if (i % j === 0) { t = false; break; } if (t) k++; }
    return k;
  }, [q]);

  return (
    <div>
      <button type="button" onClick={() => setSoni(soni + 1)}>Ota: {soni}</button>
      <Bola nomi="useCallback bilan" onBos={barqaror} />
      <Bola nomi="oddiy funksiya" onBos={yangi} />
      <p>{q} gacha {tublar} ta tub son <button type="button" onClick={() => setQ(q * 2)}>×2</button></p>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const Bola = (0, import_react.memo)(function Bola2({ nomi, onBos }) {
  const n = (0, import_react.useRef)(0);
  n.current++;
  return /* @__PURE__ */ React.createElement("p", null, nomi, ": ", n.current, " marta chizildi ", /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onBos }, "Bos"));
});
function App() {
  const [soni, setSoni] = (0, import_react.useState)(0);
  const [q, setQ] = (0, import_react.useState)(3e3);
  const barqaror = (0, import_react.useCallback)(() => setSoni((s) => s + 1), []);
  const yangi = () => setSoni(soni + 1);
  const tublar = (0, import_react.useMemo)(() => {
    let k = 0;
    for (let i = 2; i < q; i++) {
      let t = true;
      for (let j = 2; j * j <= i; j++) if (i % j === 0) {
        t = false;
        break;
      }
      if (t) k++;
    }
    return k;
  }, [q]);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setSoni(soni + 1) }, "Ota: ", soni), /* @__PURE__ */ React.createElement(Bola, { nomi: "useCallback bilan", onBos: barqaror }), /* @__PURE__ */ React.createElement(Bola, { nomi: "oddiy funksiya", onBos: yangi }), /* @__PURE__ */ React.createElement("p", null, q, " gacha ", tublar, " ta tub son ", /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setQ(q * 2) }, "×2")));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "memo",
      mistake: {
        lang: "jsx",
        bad: `<Bola sozlama={{ rang: "red" }} onBos={() => bos()} />   // memo бесполезен`,
        good: `const sozlama = useMemo(() => ({ rang: "red" }), []);
const onBos = useCallback(() => bos(), []);
<Bola sozlama={sozlama} onBos={onBos} />;`,
        why: "При каждом render создаются новые объект и функция с другим адресом. memo считает, что они «изменились».",
        part: true
      }
    },
    {
      title: "Custom hook",
      body: "**Custom hook** (свой хук) — твоя функция, имя которой начинается с [[use]] и которая внутри использует другие хуки. Она повторяет **логику**, а не вид. У каждого компонента, который её вызвал, свой state.",
      analogy: "Карточка рецепта: две кухни готовят по одному рецепту, но казан у каждой свой.",
      why: "Если одинаковая пара useState + useEffect повторилась второй раз, выноси в хук. Есть и готовые: наборы вроде usehooks-ts.",
      code: `import { useEffect, useState } from "react";

function useLocalStorage(kalit, boshlangich) {
  const [qiymat, setQiymat] = useState(() => {
    try { return JSON.parse(localStorage.getItem(kalit)) ?? boshlangich; }
    catch { return boshlangich; }
  });
  useEffect(() => { localStorage.setItem(kalit, JSON.stringify(qiymat)); }, [kalit, qiymat]);
  return [qiymat, setQiymat];
}
function useDebounce(qiymat, ms) {
  const [kech, setKech] = useState(qiymat);
  useEffect(() => {
    const id = setTimeout(() => setKech(qiymat), ms);
    return () => clearTimeout(id);
  }, [qiymat, ms]);
  return kech;
}

export default function App() {
  const [matn, setMatn] = useLocalStorage("qoralama", "");
  const kech = useDebounce(matn, 500);
  return (
    <div>
      <input value={matn} onChange={(e) => setMatn(e.target.value)} aria-label="Matn" placeholder="Yoz" />
      <p>Darhol: {matn}</p>
      <p>500 ms dan keyin: {kech}</p>
    </div>
  );
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
function useLocalStorage(kalit, boshlangich) {
  const [qiymat, setQiymat] = (0, import_react.useState)(() => {
    try {
      return JSON.parse(localStorage.getItem(kalit)) ?? boshlangich;
    } catch {
      return boshlangich;
    }
  });
  (0, import_react.useEffect)(() => {
    localStorage.setItem(kalit, JSON.stringify(qiymat));
  }, [kalit, qiymat]);
  return [qiymat, setQiymat];
}
function useDebounce(qiymat, ms) {
  const [kech, setKech] = (0, import_react.useState)(qiymat);
  (0, import_react.useEffect)(() => {
    const id = setTimeout(() => setKech(qiymat), ms);
    return () => clearTimeout(id);
  }, [qiymat, ms]);
  return kech;
}
function App() {
  const [matn, setMatn] = useLocalStorage("qoralama", "");
  const kech = useDebounce(matn, 500);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("input", { value: matn, onChange: (e) => setMatn(e.target.value), "aria-label": "Matn", placeholder: "Yoz" }), /* @__PURE__ */ React.createElement("p", null, "Darhol: ", matn), /* @__PURE__ */ React.createElement("p", null, "500 ms dan keyin: ", kech));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "custom-hook",
      mistake: {
        lang: "jsx",
        bad: `function getMalumot() {
  const [d, setD] = useState(null);
  return d;
}`,
        good: `function useMalumot() {
  const [d, setD] = useState(null);
  return d;
}`,
        why: "Если имя не начинается с use, ESLint не сможет проверить правила хуков, и ты можешь вызвать его внутри if.",
        part: true
      }
    },
    {
      title: "Работа с API",
      body: `Выносим логику запроса в хук [[useSorov]]: состояние, отмена, повтор в одном месте.

В реальных проектах обычно берут **TanStack Query**: в нём готовы кеш, объединение повторных запросов, обновление в фоне.`,
      analogy: "Служба доставки: отделы не бегают на почту сами, одна служба привозит всё и следит за опозданиями.",
      why: "Даже если запрос нужен в одном месте, вынос в хук делает компонент чище: в нём остаётся только «что видно».",
      code: `import { useCallback, useEffect, useState } from "react";

let urinish = 0;
const server = () => new Promise((ha, yoq) => setTimeout(() =>
  (++urinish % 2 ? yoq(new Error("Server band")) : ha(["Shum bola", "Alpomish"])), 600));

function useSorov(sorov) {
  const [s, setS] = useState({ holat: "yuklanmoqda" });
  const [raqam, setRaqam] = useState(0);

  useEffect(() => {
    let kerakmi = true;
    setS({ holat: "yuklanmoqda" });
    sorov()
      .then((data) => kerakmi && setS({ holat: "tayyor", data }))
      .catch((xato) => kerakmi && setS({ holat: "xato", xato }));
    return () => { kerakmi = false; };
  }, [sorov, raqam]);

  const qayta = useCallback(() => setRaqam((r) => r + 1), []);
  return { ...s, qayta };
}

export default function App() {
  const { holat, data, xato, qayta } = useSorov(server);
  if (holat === "yuklanmoqda") return <p>Yuklanmoqda...</p>;
  if (holat === "xato") return <p role="alert">{xato.message}. <button type="button" onClick={qayta}>Qayta urin</button></p>;
  return <><ul>{data.map((k) => <li key={k}>{k}</li>)}</ul><button type="button" onClick={qayta}>Yangila</button></>;
}`,
      lang: "jsx",
      demoH: 120,
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
let urinish = 0;
const server = () => new Promise((ha, yoq) => setTimeout(() => ++urinish % 2 ? yoq(new Error("Server band")) : ha(["Shum bola", "Alpomish"]), 600));
function useSorov(sorov) {
  const [s, setS] = (0, import_react.useState)({ holat: "yuklanmoqda" });
  const [raqam, setRaqam] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    let kerakmi = true;
    setS({ holat: "yuklanmoqda" });
    sorov().then((data) => kerakmi && setS({ holat: "tayyor", data })).catch((xato) => kerakmi && setS({ holat: "xato", xato }));
    return () => {
      kerakmi = false;
    };
  }, [sorov, raqam]);
  const qayta = (0, import_react.useCallback)(() => setRaqam((r) => r + 1), []);
  return { ...s, qayta };
}
function App() {
  const { holat, data, xato, qayta } = useSorov(server);
  if (holat === "yuklanmoqda") return /* @__PURE__ */ React.createElement("p", null, "Yuklanmoqda...");
  if (holat === "xato") return /* @__PURE__ */ React.createElement("p", { role: "alert" }, xato.message, ". ", /* @__PURE__ */ React.createElement("button", { type: "button", onClick: qayta }, "Qayta urin"));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("ul", null, data.map((k) => /* @__PURE__ */ React.createElement("li", { key: k }, k))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: qayta }, "Yangila"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: "const { data } = useSorov(() => fetch(`/api/${id}`));   // бесконечные запросы",
        good: `const sorov = useCallback(() => fetch(\`/api/\${id}\`), [id]);
const { data } = useSorov(sorov);`,
        why: "Стрелка новая при каждом render, эффект считает её «изменённой» и спрашивает снова, ответ вызывает render, и начинается круг.",
        part: true
      }
    },
    {
      title: "Хук авторизации",
      body: `Собираем вход в [[useAuth()]]: пользователь, вход, выход и [[ruxsat(amal)]]. Таблица прав связывает роль со списком действий.

Компонент не знает имени роли, а только спрашивает: «есть ли право на это действие?»`,
      analogy: "Охранник у двери не помнит твою должность, а смотрит, есть ли в пропуске эта комната.",
      why: `Появится завтра роль "moderator" — допишешь одну строку в таблицу, компоненты не тронешь. Обновление и хранение токена тоже прячут внутри этого хука.`,
      code: `import { createContext, useContext, useState } from "react";

const RUXSAT = {
  mehmon: ["oqish"],
  muharrir: ["oqish", "tahrir"],
  admin: ["oqish", "tahrir", "ochirish"],
};
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

function AuthProvider({ children }) {
  const [user, setUser] = useState({ ism: "Mehmon", rol: "mehmon" });
  const ruxsat = (amal) => RUXSAT[user.rol].includes(amal);
  return <AuthContext value={{ user, setUser, ruxsat }}>{children}</AuthContext>;
}
function Ruxsat({ amal, children }) {
  return useAuth().ruxsat(amal) ? children : null;
}
function Maqola() {
  return (
    <article>
      <h3>Flexbox haqida</h3>
      <Ruxsat amal="tahrir"><button type="button">Tahrirlash</button></Ruxsat>
      <Ruxsat amal="ochirish"><button type="button">O'chirish</button></Ruxsat>
    </article>
  );
}
function RolTanlash() {
  const { user, setUser } = useAuth();
  return (
    <select value={user.rol} onChange={(e) => setUser({ ism: "Ali", rol: e.target.value })} aria-label="Rol">
      {Object.keys(RUXSAT).map((r) => <option key={r}>{r}</option>)}
    </select>
  );
}
export default function App() {
  return <AuthProvider><RolTanlash /><Maqola /></AuthProvider>;
}`,
      lang: "jsx",
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const RUXSAT = {
  mehmon: ["oqish"],
  muharrir: ["oqish", "tahrir"],
  admin: ["oqish", "tahrir", "ochirish"]
};
const AuthContext = (0, import_react.createContext)(null);
const useAuth = () => (0, import_react.useContext)(AuthContext);
function AuthProvider({ children }) {
  const [user, setUser] = (0, import_react.useState)({ ism: "Mehmon", rol: "mehmon" });
  const ruxsat = (amal) => RUXSAT[user.rol].includes(amal);
  return /* @__PURE__ */ React.createElement(AuthContext, { value: { user, setUser, ruxsat } }, children);
}
function Ruxsat({ amal, children }) {
  return useAuth().ruxsat(amal) ? children : null;
}
function Maqola() {
  return /* @__PURE__ */ React.createElement("article", null, /* @__PURE__ */ React.createElement("h3", null, "Flexbox haqida"), /* @__PURE__ */ React.createElement(Ruxsat, { amal: "tahrir" }, /* @__PURE__ */ React.createElement("button", { type: "button" }, "Tahrirlash")), /* @__PURE__ */ React.createElement(Ruxsat, { amal: "ochirish" }, /* @__PURE__ */ React.createElement("button", { type: "button" }, "O'chirish")));
}
function RolTanlash() {
  const { user, setUser } = useAuth();
  return /* @__PURE__ */ React.createElement("select", { value: user.rol, onChange: (e) => setUser({ ism: "Ali", rol: e.target.value }), "aria-label": "Rol" }, Object.keys(RUXSAT).map((r) => /* @__PURE__ */ React.createElement("option", { key: r }, r)));
}
function App() {
  return /* @__PURE__ */ React.createElement(AuthProvider, null, /* @__PURE__ */ React.createElement(RolTanlash, null), /* @__PURE__ */ React.createElement(Maqola, null));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `{(user.rol === "admin" || user.rol === "bosh-admin") && <Ochirish />}`,
        good: `{ruxsat("ochirish") && <Ochirish />}`,
        why: "Если имена ролей разбросаны по сотням файлов, добавить роль или изменить право будет очень трудно.",
        part: true
      }
    },
    {
      title: "UI-библиотеки",
      body: `Набор готовых компонентов React: кнопка, таблица, календарь, modal.

- **MUI** — стиль Google Material, очень широкий
- **Ant Design** — силён в админ-панелях и таблицах
- **Reactstrap** — компоненты Bootstrap в React
- **MDB** — Bootstrap в стиле Material
- **react-slick** — только слайдер

В новых проектах популярен и **shadcn/ui**: код компонента копируется в твой проект.`,
      analogy: "Готовая мебель: быстро и надёжно, но у всех похожа. Заранее узнай, насколько её можно подстроить.",
      why: "Админ-панель — с библиотекой. Сайт с особым дизайном — со своими компонентами. Не используй две UI-библиотеки в одном проекте. Выбирая, проверь, обновляется ли она, есть ли документация и работает ли клавиатура.",
      code: `// npm install antd
import { useState } from "react";
import { Button, Modal, Table } from "antd";

const ustunlar = [
  { title: "Nomi", dataIndex: "nomi" },
  { title: "Narxi", dataIndex: "narx", sorter: (a, b) => a.narx - b.narx },
];
const kitoblar = [
  { key: 1, nomi: "Shum bola", narx: 30000 },
  { key: 2, nomi: "Alpomish", narx: 52000 },
];

export default function App() {
  const [ochiq, setOchiq] = useState(false);
  return (
    <>
      <Button type="primary" onClick={() => setOchiq(true)}>Yangi kitob</Button>
      <Table columns={ustunlar} dataSource={kitoblar} pagination={false} />
      <Modal title="Yangi kitob" open={ochiq} onCancel={() => setOchiq(false)} onOk={() => setOchiq(false)}>
        Forma shu yerda
      </Modal>
    </>
  );
}`,
      lang: "jsx",
      result: `[Yangi kitob]           ← синяя кнопка

Nomi         Narxi ⇅    ← нажатие сортирует
Shum bola    30000
Alpomish     52000

По нажатию кнопки откроется готовый modal
с затемнением, анимацией и закрытием по Esc.`,
      mistake: {
        lang: "text",
        bad: "MUI + Ant Design + Bootstrap в одном проекте",
        good: "Одна UI-библиотека + недостающее пишешь сам",
        why: "Три разных стиля, тройной вес и CSS, который ломает друг друга."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Напиши хук [[useToggle(boshlangich)]] и используй, чтобы открывать меню.",
      solution: `import { useCallback, useState } from "react";

function useToggle(boshlangich = false) {
  const [yoniq, setYoniq] = useState(boshlangich);
  const almashtir = useCallback(() => setYoniq((y) => !y), []);
  return [yoniq, almashtir];
}
export default function Menyu() {
  const [ochiq, almashtir] = useToggle();
  return (
    <>
      <button type="button" aria-expanded={ochiq} onClick={almashtir}>Menyu</button>
      {ochiq && <nav>Bosh sahifa</nav>}
    </>
  );
}`
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: "[[useTashqariBosish(ref, f)]]: функция вызывается, если нажали вне элемента или клавишу Escape.",
      solution: `import { useEffect } from "react";

export function useTashqariBosish(ref, f) {
  useEffect(() => {
    const bos = (e) => { if (ref.current && !ref.current.contains(e.target)) f(); };
    const tugma = (e) => { if (e.key === "Escape") f(); };
    document.addEventListener("pointerdown", bos);
    document.addEventListener("keydown", tugma);
    return () => {
      document.removeEventListener("pointerdown", bos);
      document.removeEventListener("keydown", tugma);
    };
  }, [ref, f]);
}`,
      note: "Пригодится для dropdown и modal. Если там, где вызываешь, обернуть f в useCallback, слушатель не будет подключаться заново при каждом render."
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "[[useSevimlilar()]]: набор id избранного, хранится в localStorage, а изменение в одной вкладке обновляет и другую.",
      solution: `import { useCallback, useEffect, useState } from "react";

const KALIT = "sevimli";
const oqi = () => {
  try { return new Set(JSON.parse(localStorage.getItem(KALIT)) ?? []); }
  catch { return new Set(); }
};
export function useSevimlilar() {
  const [idlar, setIdlar] = useState(oqi);

  useEffect(() => {                      // изменение в другой вкладке
    const f = (e) => { if (e.key === KALIT) setIdlar(oqi()); };
    window.addEventListener("storage", f);
    return () => window.removeEventListener("storage", f);
  }, []);

  const almashtir = useCallback((id) => {
    const yangi = oqi();
    if (!yangi.delete(id)) yangi.add(id);
    localStorage.setItem(KALIT, JSON.stringify([...yangi]));
    setIdlar(yangi);
  }, []);

  return { bormi: (id) => idlar.has(id), almashtir, soni: idlar.size };
}`,
      note: "Событие [[storage]] срабатывает только в **других** вкладках. Если [[delete]] вернул true, элемент был и удалён."
    }
  ],
  homework: {
    task: "Вынеси повторяющуюся логику магазина минимум в четыре хука: запрос, хранение, debounce, auth. Таблицу админа сделай на Ant Design или MUI.",
    checklist: [
      "Хуки в папке hooks/, каждый в своём файле",
      "В компонентах нет прямого fetch",
      "Через Profiler найдено одно медленное место, замер записан",
      "memo только там, где видна польза",
      "Использована одна UI-библиотека"
    ]
  },
  quiz: [
    {
      q: "Разница useMemo и useCallback?",
      options: [
        ["useMemo хранит результат, useCallback — функцию", "useCallback(f) = useMemo(() => f)."],
        ["Ничем", "Хранят разное."],
        ["useCallback для сервера", "Не связано."]
      ],
      answer: 0
    },
    {
      q: "Если custom hook используют два компонента, state общий?",
      options: [
        ["Нет, у каждого свой", "Логика общая, состояние отдельное."],
        ["Да, общий", "Для этого нужен Context."],
        ["Работает только в первом", "Работает в обоих."]
      ],
      answer: 0
    },
    {
      q: "С чего начинать оптимизацию?",
      options: [
        ["С измерения через Profiler", "Догадки часто ошибочны."],
        ["Поставить memo на все компоненты", "Лишний код без пользы."],
        ["Перейти на другую библиотеку", "Причина ещё неизвестна."]
      ],
      answer: 0
    },
    {
      q: "Потомок с memo всё равно рисуется. Причина?",
      options: [
        ["В props каждый раз новый объект или функция", "Меняется адрес."],
        ["memo только для class", "Для функций тоже."],
        ["Есть key", "key не мешает."]
      ],
      answer: 0
    },
    {
      q: "Почему имя хука начинается с use?",
      options: [
        ["Чтобы React и ESLint узнавали хук", "Правила проверяются."],
        ["Просто привычка", "Есть практическая польза."],
        ["Чтобы работал быстрее", "На скорость не влияет."]
      ],
      answer: 0
    }
  ],
  recap: "Сначала измерь, потом улучшай. memo — компонент, useMemo — результат, useCallback — функция. Повторяющуюся логику выноси в хук use....",
  links: [
    ["React: memo", "https://react.dev/reference/react/memo"],
    ["React: свои хуки", "https://react.dev/learn/reusing-logic-with-custom-hooks"],
    ["TanStack Query", "https://tanstack.com/query/latest"],
    ["Ant Design", "https://ant.design/"],
    ["MUI", "https://mui.com/"]
  ],
  terms: [
    ["memo", "Не рисовать компонент, если props не изменились."],
    ["useMemo", "Хук, который хранит результат расчёта."],
    ["useCallback", "Хук, который хранит адрес функции."],
    ["Profiler", "Инструмент, который измеряет время отрисовки."],
    ["React Compiler", "Инструмент, который оптимизирует автоматически."],
    ["custom hook", "Свой хук, имя которого начинается с use."],
    ["TanStack Query", "Библиотека для работы с данными сервера."],
    ["UI-библиотека", "Набор готовых компонентов."]
  ],
  sideBySide: {
    task: "Tezlikni taxmin qilmay o'lchash.",
    code: `1. Brauzerga "React Developer Tools" ni o'rnat
2. DevTools > Profiler > yozishni boshla
3. Sekin tuyulgan amalni bajar, to'xtat
4. Eng uzun ustunni bos: qaysi komponent, necha ms, nega

Keyin tartib bilan:
  a) state ni pastroqqa ko'chir (kamroq komponent chizilsin)
  b) uzun ro'yxatni qisqartir (pagination)
  c) shundan keyingina memo / useMemo`,
    lang: "text",
    result: `Namuna: qidiruvga har harf yozilganda

Oldin:  Jadval 48 ms, 200 qator har safar chizildi
Keyin:  state Qidiruv ga ko'chdi + memo(Qator): 4 ms

"Why did this render?" sozlamasini yoqsang,
Profiler sababini ham aytadi: props, state yoki ota.`
  }
},

{
  id: "5-9",
  month: 5,
  day: 9,
  duration: "90 daqiqa",
  title: "Redux",
  summary: "Управишь общим состоянием большого приложения из одного места по строгим правилам.",
  goals: [
    "Назовёшь три правила Redux",
    "Свяжешь store, action, reducer, dispatch",
    "Используешь useSelector и useDispatch",
    "Узнаешь, когда Redux не нужен"
  ],
  sections: [
    {
      title: "Что такое Redux и когда нужен",
      body: "**Redux** — библиотека, которая хранит состояние всего приложения в одном месте (**store**). Три правила: состояние одно, меняют его только через **action**, изменение вычисляет чистый **reducer**.",
      analogy: "Банк: деньги в одном хранилище, сам туда не зайдёшь. Пишешь заявление (action), сотрудник (reducer) по правилам меняет счёт, а каждое заявление остаётся в архиве.",
      why: "Для состояния, которое нужно многим страницам и часто меняется из разных мест: корзина, фильтры, сложная форма. Маленькому приложению хватает useState и Context. А для данных сервера удобнее TanStack Query или RTK Query.",
      code: `// Сердце Redux: напишем сами за 15 строк
function createStore(reducer) {
  let state = reducer(undefined, { type: "@@init" });
  const tinglovchilar = new Set();
  return {
    getState: () => state,
    dispatch(action) {
      state = reducer(state, action);
      tinglovchilar.forEach((f) => f());
      return action;
    },
    subscribe(f) { tinglovchilar.add(f); return () => tinglovchilar.delete(f); },
  };
}
const reducer = (state = { soni: 0 }, action) =>
  action.type === "oshir" ? { ...state, soni: state.soni + action.payload } : state;

const store = createStore(reducer);
store.subscribe(() => console.log("yangi holat:", store.getState()));
store.dispatch({ type: "oshir", payload: 2 });
store.dispatch({ type: "oshir", payload: 5 });`,
      lang: "js",
      result: `yangi holat: { soni: 2 }
yangi holat: { soni: 7 }`,
      mistake: {
        lang: "js",
        bad: "store.getState().soni = 100;   // никто об этом не узнает",
        good: `store.dispatch({ type: "oshir", payload: 100 });`,
        why: "Если менять состояние напрямую, слушатели не вызываются, экран не обновляется, и неизвестно, кто изменил.",
        part: true
      }
    },
    {
      title: "Action и reducer",
      body: `**Action** — обычный объект вида [[{ type, payload }]]. type говорит, что случилось ([["savat/qoshildi"]]), payload — данные. **Action creator** — функция, которая создаёт action.

Reducer такой же, как в useReducer: из старого state и action — **новый** state.`,
      analogy: "Дневник: «14:05 — добавлена книга, 45 000». Прочитаешь записи с начала — сам придёшь к сегодняшнему состоянию.",
      why: `Называй type как событие ("qoshildi" — «добавлено»), а не как команду ("setSavat"): на одно событие могут ответить несколько reducer. Все изменения записаны, поэтому в Redux DevTools можно отмотать назад.`,
      code: `const qoshildi = (nomi, narx) => ({ type: "savat/qoshildi", payload: { nomi, narx } });
const ochirildi = (nomi) => ({ type: "savat/ochirildi", payload: nomi });

function savatReducer(state = [], action) {
  switch (action.type) {
    case "savat/qoshildi":
      return [...state, action.payload];
    case "savat/ochirildi":
      return state.filter((m) => m.nomi !== action.payload);
    default:
      return state;                 // чужой action: без изменений
  }
}
const tarix = [qoshildi("Kitob", 45000), qoshildi("Ruchka", 3000), ochirildi("Kitob"), { type: "boshqa" }];
tarix.reduce((s, a) => {
  const yangi = savatReducer(s, a);
  console.log(a.type, "→", yangi.map((m) => m.nomi), yangi === s ? "(o'sha manzil)" : "");
  return yangi;
}, []);`,
      lang: "js",
      result: `savat/qoshildi → [ 'Kitob' ] 
savat/qoshildi → [ 'Kitob', 'Ruchka' ] 
savat/ochirildi → [ 'Ruchka' ] 
boshqa → [ 'Ruchka' ] (o'sha manzil)`,
      mistake: {
        lang: "js",
        bad: `function reducer(state = [], action) {
  if (action.type === "qosh") state.push(action.payload);
  return state;
}`,
        good: `function reducer(state = [], action) {
  if (action.type === "qosh") return [...state, action.payload];
  return state;
}`,
        why: "push меняет старый массив, адрес остаётся тем же. Redux решает «изменений нет» и не обновляет экран."
      }
    },
    {
      title: "Store и dispatch",
      body: `**Store** хранит состояние. [[dispatch(action)]] — отправить ему action. Несколько reducer объединяет [[combineReducers]]: каждый отвечает за свой раздел.

Раньше store создавали через [[createStore]], теперь он помечен устаревшим. Сейчас — [[configureStore]] (Redux Toolkit, следующий урок).`,
      analogy: "Большой магазин: отдел продуктов, отдел одежды. Объявление слышат все, а отвечает только нужный отдел.",
      why: "Store в приложении один. Создаёшь его в файле [[store.js]] и подключаешь в main.jsx.",
      code: `import { combineReducers, configureStore } from "@reduxjs/toolkit";

const savat = (s = [], a) => (a.type === "savat/qoshildi" ? [...s, a.payload] : s);
const user = (s = null, a) =>
  a.type === "user/kirdi" ? a.payload : a.type === "user/chiqdi" ? null : s;

const store = configureStore({ reducer: combineReducers({ savat, user }) });
console.log(store.getState());

store.dispatch({ type: "user/kirdi", payload: { ism: "Aziza" } });
store.dispatch({ type: "savat/qoshildi", payload: "Kitob" });
console.log(store.getState());`,
      lang: "js",
      result: `{ savat: [], user: null }
{ savat: [ 'Kitob' ], user: { ism: 'Aziza' } }`,
      illustration: "redux-flow",
      mistake: {
        lang: "js",
        bad: `import { createStore } from "redux";
const store = createStore(reducer);`,
        good: `import { configureStore } from "@reduxjs/toolkit";
const store = configureStore({ reducer });`,
        why: "createStore ещё работает, но официальная документация для нового кода просит configureStore: DevTools и проверки там уже готовы.",
        part: true
      }
    },
    {
      title: "react-redux",
      body: "[[react-redux]] подключает React к store. [[<Provider store={store}>]] оборачивает приложение, [[useSelector(f)]] берёт нужную часть состояния и обновляет компонент при её изменении, [[useDispatch()]] даёт функцию dispatch.",
      analogy: "Provider — электричество в доме, useSelector — нужная розетка: ток получает только этот прибор.",
      why: "Selector пусть возвращает как можно **меньшую** часть. Возьмёшь весь state — компонент будет рисоваться при каждом изменении: вернётся проблема Context.",
      code: `import { Provider, useDispatch, useSelector } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

const savat = (s = {}, a) => {
  if (a.type === "savat/qoshildi") return { ...s, [a.payload]: (s[a.payload] ?? 0) + 1 };
  if (a.type === "savat/tozalandi") return {};
  return s;
};
const store = configureStore({ reducer: { savat } });

function Ikonka() {
  const soni = useSelector((s) => Object.values(s.savat).reduce((a, b) => a + b, 0));
  return <h3>Savatda: {soni}</h3>;
}
function Katalog() {
  const dispatch = useDispatch();
  return ["Kitob", "Ruchka", "Daftar"].map((n) => (
    <button key={n} type="button" onClick={() => dispatch({ type: "savat/qoshildi", payload: n })}>+ {n}</button>
  ));
}
function Savat() {
  const mollar = useSelector((s) => s.savat);
  const dispatch = useDispatch();
  return (
    <>
      <ul>{Object.entries(mollar).map(([n, k]) => <li key={n}>{n} × {k}</li>)}</ul>
      <button type="button" onClick={() => dispatch({ type: "savat/tozalandi" })}>Tozalash</button>
    </>
  );
}
export default function App() {
  return <Provider store={store}><Ikonka /><Katalog /><Savat /></Provider>;
}`,
      lang: "jsx",
      demoH: 170,
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react_redux = require("react-redux");
var import_toolkit = require("@reduxjs/toolkit");
const savat = (s = {}, a) => {
  if (a.type === "savat/qoshildi") return { ...s, [a.payload]: (s[a.payload] ?? 0) + 1 };
  if (a.type === "savat/tozalandi") return {};
  return s;
};
const store = (0, import_toolkit.configureStore)({ reducer: { savat } });
function Ikonka() {
  const soni = (0, import_react_redux.useSelector)((s) => Object.values(s.savat).reduce((a, b) => a + b, 0));
  return /* @__PURE__ */ React.createElement("h3", null, "Savatda: ", soni);
}
function Katalog() {
  const dispatch = (0, import_react_redux.useDispatch)();
  return ["Kitob", "Ruchka", "Daftar"].map((n) => /* @__PURE__ */ React.createElement("button", { key: n, type: "button", onClick: () => dispatch({ type: "savat/qoshildi", payload: n }) }, "+ ", n));
}
function Savat() {
  const mollar = (0, import_react_redux.useSelector)((s) => s.savat);
  const dispatch = (0, import_react_redux.useDispatch)();
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("ul", null, Object.entries(mollar).map(([n, k]) => /* @__PURE__ */ React.createElement("li", { key: n }, n, " × ", k))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => dispatch({ type: "savat/tozalandi" }) }, "Tozalash"));
}
function App() {
  return /* @__PURE__ */ React.createElement(import_react_redux.Provider, { store }, /* @__PURE__ */ React.createElement(Ikonka, null), /* @__PURE__ */ React.createElement(Katalog, null), /* @__PURE__ */ React.createElement(Savat, null));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: "const { savat } = useSelector((s) => ({ savat: s.savat }));",
        good: "const savat = useSelector((s) => s.savat);",
        why: "Первый каждый раз возвращает **новый объект**, Redux считает это изменением, и компонент перерисовывается при каждом action.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Напиши reducer и action creator для темы: light и dark переключаются, неизвестный action не влияет.",
      solution: `const almashtirildi = () => ({ type: "tema/almashtirildi" });

function temaReducer(state = "light", action) {
  if (action.type === "tema/almashtirildi") return state === "light" ? "dark" : "light";
  return state;
}
console.log(temaReducer(undefined, { type: "x" }));       // light
console.log(temaReducer("light", almashtirildi()));       // dark`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "**Нормализуй** состояние книг по id: [[{ ids: [], byId: {} }]]. Напиши action для добавления, изменения, удаления.",
      solution: `const bosh = { ids: [], byId: {} };

function kitoblar(s = bosh, { type, payload }) {
  switch (type) {
    case "kitob/qoshildi":
      return { ids: [...s.ids, payload.id], byId: { ...s.byId, [payload.id]: payload } };
    case "kitob/ozgardi":
      return { ...s, byId: { ...s.byId, [payload.id]: { ...s.byId[payload.id], ...payload } } };
    case "kitob/ochirildi": {
      const { [payload]: _, ...qolgan } = s.byId;
      return { ids: s.ids.filter((id) => id !== payload), byId: qolgan };
    }
    default:
      return s;
  }
}
let s = kitoblar(undefined, { type: "kitob/qoshildi", payload: { id: 1, nomi: "Alpomish" } });
s = kitoblar(s, { type: "kitob/ozgardi", payload: { id: 1, narx: 52000 } });
console.log(s.byId[1]);   // { id: 1, nomi: 'Alpomish', narx: 52000 }`,
      note: "Поиск по id быстрее, чем find в массиве, а при изменении одной книги адреса остальных сохраняются."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Напиши **middleware** (слой между dispatch и reducer), который записывает в консоль каждый action и состояние после него.",
      solution: `const jurnal = (store) => (keyingi) => (action) => {
  console.log("→", action.type);
  const natija = keyingi(action);          // передать reducer
  console.log("  holat:", JSON.stringify(store.getState()));
  return natija;
};
// Подключение:
// configureStore({ reducer, middleware: (d) => d().concat(jurnal) });

// Для проверки подключаем вручную:
let state = 0;
const store = { getState: () => state };
const dispatch = jurnal(store)((a) => { if (a.type === "oshir") state++; return a; });
dispatch({ type: "oshir" });`,
      note: "Функция в три слоя — currying. Thunk — точно такой же middleware."
    }
  ],
  homework: {
    task: "Переведи корзину магазина на Redux (пока с reducer, написанными вручную): добавить, изменить количество, удалить, промокод.",
    checklist: [
      "Store один, в отдельном файле",
      "Reducer чистые, нет push и прямых изменений",
      `Имена action в виде "раздел/событие"`,
      "useSelector берёт маленькую часть",
      "В Redux DevTools видна история action"
    ]
  },
  quiz: [
    {
      q: "Как меняется состояние в Redux?",
      options: [
        ["Только через dispatch action", "Новое состояние вычислит reducer."],
        ["Через store.state = ...", "Это запрещено."],
        ["Через useState", "Это локальное состояние."]
      ],
      answer: 0
    },
    {
      q: "Чего нельзя делать внутри reducer?",
      options: [
        ["Отправлять запрос", "Reducer обязан быть чистым."],
        ["Писать switch", "Это обычный способ."],
        ["Возвращать новый массив", "Именно так и надо."]
      ],
      answer: 0
    },
    {
      q: "Что делает useSelector?",
      options: [
        ["Берёт часть из store и обновляет при изменении", "Подписывает компонент."],
        ["Отправляет action", "Это useDispatch."],
        ["Выбирает элемент", "К DOM не относится."]
      ],
      answer: 0
    },
    {
      q: "Когда Redux лишний?",
      options: [
        ["Когда состояние нужно одному-двум компонентам", "Хватит useState."],
        ["Никогда", "Маленькому приложению добавит сложности."],
        ["Вместе с React", "Как раз с React его часто используют."]
      ],
      answer: 0
    },
    {
      q: "Что такое payload?",
      options: [
        ["Данные, которые приходят с action", "type — что случилось, payload — с чем."],
        ["Имя reducer", "Reducer — отдельная функция."],
        ["Ответ сервера", "Может быть, но не обязательно."]
      ],
      answer: 0
    }
  ],
  recap: "View → action → reducer → store → view: круг в одну сторону. Reducer чистый, action называет событие, selector берёт маленькую часть.",
  links: [
    ["Redux: основные понятия", "https://redux.js.org/tutorials/fundamentals/part-1-overview"],
    ["Хуки React Redux", "https://react-redux.js.org/api/hooks"]
  ],
  terms: [
    ["Redux", "Библиотека, которая управляет общим состоянием из одного места."],
    ["store", "Место, где хранится всё состояние."],
    ["payload", "Данные, которые приходят с action."],
    ["action creator", "Функция, которая создаёт action."],
    ["selector", "Функция, которая берёт нужную часть состояния."],
    ["middleware", "Слой, который работает между dispatch и reducer."],
    ["нормализация (state)", "Хранение данных по id."]
  ],
  sideBySide: {
    task: "Redux DevTools da nima ko'rinadi (brauzer kengaytmasi).",
    code: `dispatch({ type: "savat/qoshildi", payload: "Kitob" });
dispatch({ type: "savat/qoshildi", payload: "Kitob" });
dispatch({ type: "savat/tozalandi" });`,
    lang: "js",
    result: `Actions                 State (bosilganda)
@@INIT                  { savat: {} }
savat/qoshildi          { savat: { Kitob: 1 } }
savat/qoshildi          { savat: { Kitob: 2 } }
savat/tozalandi         { savat: {} }

"Jump" bosilsa, ekran o'sha paytdagi holatga qaytadi.
Xato qaysi actiondan keyin paydo bo'lganini
shu ro'yxatdan topasan.`
  }
},

{
  id: "5-10",
  month: 5,
  day: 10,
  duration: "100 daqiqa",
  title: "Redux Toolkit",
  summary: "Напишешь Redux современным коротким способом и свяжешь запросы с состоянием.",
  goals: [
    "Через createSlice напишешь reducer и action вместе",
    "Соберёшь store через configureStore",
    "Отправишь запрос через createAsyncThunk",
    "Скажешь разницу thunk и saga"
  ],
  sections: [
    {
      title: "Redux Toolkit и createSlice",
      body: `**Redux Toolkit** (RTK) — официальная короткая запись Redux. [[createSlice]] принимает имя, начальное состояние и reducer одного раздела (**slice**, «ломтик»), а action создаёт сам.

Внутри есть **Immer**: можно писать [[state.push(...)]], а он за кулисами сделает новую копию.`,
      analogy: "Бланк вместо письма от руки: места для адреса, даты, подписи готовы, пишешь только содержание.",
      why: "Новый код Redux пишут только так. Разрешение «менять» действует **только** внутри createSlice, а не в обычном reducer и не в useState.",
      code: `import { createSlice } from "@reduxjs/toolkit";

const savatSlice = createSlice({
  name: "savat",
  initialState: { mollar: [] },
  reducers: {
    qoshildi(state, action) {
      const bor = state.mollar.find((m) => m.id === action.payload.id);
      if (bor) bor.soni++;                               // Immer: безопасно
      else state.mollar.push({ ...action.payload, soni: 1 });
    },
    ochirildi(state, action) {
      state.mollar = state.mollar.filter((m) => m.id !== action.payload);
    },
  },
});
const { qoshildi, ochirildi } = savatSlice.actions;
const reducer = savatSlice.reducer;

console.log(qoshildi({ id: 1, nomi: "Kitob" }));          // готовый action creator
const eski = reducer(undefined, { type: "@@init" });
const yangi = [qoshildi({ id: 1, nomi: "Kitob" }), qoshildi({ id: 1, nomi: "Kitob" })].reduce(reducer, eski);
console.log(yangi.mollar, "eskisi:", eski.mollar);
console.log(reducer(yangi, ochirildi(1)).mollar);`,
      lang: "js",
      result: `{ type: 'savat/qoshildi', payload: { id: 1, nomi: 'Kitob' } }
[ { id: 1, nomi: 'Kitob', soni: 2 } ] eskisi: []
[]`,
      mistake: {
        lang: "js",
        bad: `const reducers = {
  tozalandi(state) {
    state = { mollar: [] };      // ничего не изменится
  },
};`,
        good: `const reducers = {
  tozalandi() {
    return { mollar: [] };
  },
};`,
        why: "[[state = ...]] заменяет только локальную переменную. Или меняй внутри ([[state.mollar = []]]), или верни новое через return, но не то и другое сразу."
      }
    },
    {
      title: "configureStore",
      body: "[[configureStore]] собирает store из slice. DevTools, thunk и проверки ошибок подключены сразу: например, при разработке он предупредит, если state случайно изменили.",
      analogy: "Готовый компьютер вместо сборки по частям: процессор, память и кулер подходят друг к другу.",
      why: "Структура: [[features/savat/savatSlice.js]] — каждая тема в своей папке, [[app/store.js]] — место, где всё соединяется. Selector тоже пиши рядом со slice.",
      code: `import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useDispatch, useSelector } from "react-redux";

// features/savat/savatSlice.js
const savatSlice = createSlice({
  name: "savat",
  initialState: [],
  reducers: {
    qoshildi(s, { payload }) {
      const bor = s.find((m) => m.nomi === payload.nomi);
      if (bor) bor.soni++; else s.push({ ...payload, soni: 1 });
    },
    kamaydi(s, { payload }) {
      const i = s.findIndex((m) => m.nomi === payload);
      if (--s[i].soni === 0) s.splice(i, 1);
    },
  },
});
const { qoshildi, kamaydi } = savatSlice.actions;
const jamiTanla = (st) => st.savat.reduce((a, m) => a + m.narx * m.soni, 0);

// app/store.js
const store = configureStore({ reducer: { savat: savatSlice.reducer } });

function Dokon() {
  const savat = useSelector((s) => s.savat);
  const jami = useSelector(jamiTanla);
  const dispatch = useDispatch();
  return (
    <div>
      {[{ nomi: "Kitob", narx: 45 }, { nomi: "Ruchka", narx: 3 }].map((m) => (
        <button key={m.nomi} type="button" onClick={() => dispatch(qoshildi(m))}>+ {m.nomi}</button>
      ))}
      <ul>{savat.map((m) => (
        <li key={m.nomi}>{m.nomi} × {m.soni} <button type="button" onClick={() => dispatch(kamaydi(m.nomi))}>−</button></li>
      ))}</ul>
      <b>Jami: {jami} ming so'm</b>
    </div>
  );
}
export default function App() {
  return <Provider store={store}><Dokon /></Provider>;
}`,
      lang: "jsx",
      demoH: 160,
      demo: {
        html: `<div id="root"></div>`,
        css: "",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_toolkit = require("@reduxjs/toolkit");
var import_react_redux = require("react-redux");
const savatSlice = (0, import_toolkit.createSlice)({
  name: "savat",
  initialState: [],
  reducers: {
    qoshildi(s, { payload }) {
      const bor = s.find((m) => m.nomi === payload.nomi);
      if (bor) bor.soni++;
      else s.push({ ...payload, soni: 1 });
    },
    kamaydi(s, { payload }) {
      const i = s.findIndex((m) => m.nomi === payload);
      if (--s[i].soni === 0) s.splice(i, 1);
    }
  }
});
const { qoshildi, kamaydi } = savatSlice.actions;
const jamiTanla = (st) => st.savat.reduce((a, m) => a + m.narx * m.soni, 0);
const store = (0, import_toolkit.configureStore)({ reducer: { savat: savatSlice.reducer } });
function Dokon() {
  const savat = (0, import_react_redux.useSelector)((s) => s.savat);
  const jami = (0, import_react_redux.useSelector)(jamiTanla);
  const dispatch = (0, import_react_redux.useDispatch)();
  return /* @__PURE__ */ React.createElement("div", null, [{ nomi: "Kitob", narx: 45 }, { nomi: "Ruchka", narx: 3 }].map((m) => /* @__PURE__ */ React.createElement("button", { key: m.nomi, type: "button", onClick: () => dispatch(qoshildi(m)) }, "+ ", m.nomi)), /* @__PURE__ */ React.createElement("ul", null, savat.map((m) => /* @__PURE__ */ React.createElement("li", { key: m.nomi }, m.nomi, " × ", m.soni, " ", /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => dispatch(kamaydi(m.nomi)) }, "−")))), /* @__PURE__ */ React.createElement("b", null, "Jami: ", jami, " ming so'm"));
}
function App() {
  return /* @__PURE__ */ React.createElement(import_react_redux.Provider, { store }, /* @__PURE__ */ React.createElement(Dokon, null));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: "dispatch(qoshildi);",
        good: `dispatch(qoshildi({ nomi: "Kitob", narx: 45 }));`,
        why: "В dispatch нужен action, а не сама функция, которая его создаёт. Забудешь вызов — он примет её за thunk и запустит с неверным аргументом.",
        part: true
      }
    },
    {
      title: "Асинхронный Redux: thunk",
      body: `Reducer чистый, поэтому запрос отправить не может. **Thunk** — **функция**, которую передают в dispatch вместо объекта: она отправляет запрос, а в конце выдаёт обычный action.

[[createAsyncThunk]] сам создаёт три action: [[pending]], [[fulfilled]], [[rejected]]. Их ловят в [[extraReducers]].`,
      analogy: "Поручить покупку курьеру: приходят сообщения «поехал» (pending), «привёз» (fulfilled), «магазин закрыт» (rejected).",
      why: "Если главное — данные сервера, посмотри **RTK Query** внутри RTK: сам управляет кешем, повтором запросов и состояниями, и thunk писать не нужно.",
      code: `import { configureStore, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const server = async (turkum) => {
  if (turkum === "yoq") throw new Error("Bunday turkum yo'q");
  return ["Shum bola", "Alpomish"];
};
const kitoblarniOl = createAsyncThunk("kitob/ol", (turkum) => server(turkum));

const kitobSlice = createSlice({
  name: "kitob",
  initialState: { holat: "bosh", royxat: [], xato: null },
  reducers: {},
  extraReducers: (b) => b
    .addCase(kitoblarniOl.pending, (s) => { s.holat = "yuklanmoqda"; s.xato = null; })
    .addCase(kitoblarniOl.fulfilled, (s, a) => { s.holat = "tayyor"; s.royxat = a.payload; })
    .addCase(kitoblarniOl.rejected, (s, a) => { s.holat = "xato"; s.xato = a.error.message; }),
});
const store = configureStore({ reducer: { kitob: kitobSlice.reducer } });
store.subscribe(() => console.log(JSON.stringify(store.getState().kitob)));

await store.dispatch(kitoblarniOl("roman"));
await store.dispatch(kitoblarniOl("yoq"));`,
      lang: "js",
      result: `{"holat":"yuklanmoqda","royxat":[],"xato":null}
{"holat":"tayyor","royxat":["Shum bola","Alpomish"],"xato":null}
{"holat":"yuklanmoqda","royxat":["Shum bola","Alpomish"],"xato":null}
{"holat":"xato","royxat":["Shum bola","Alpomish"],"xato":"Bunday turkum yo'q"}`,
      illustration: "thunk",
      mistake: {
        lang: "js",
        bad: `const reducers = {
  async yukla(state) {
    state.royxat = await server("roman");   // reducer не бывает async
  },
};`,
        good: `const yukla = createAsyncThunk("kitob/ol", () => server("roman"));
// состояние обновляет extraReducers`,
        why: "Reducer должен сразу вернуть новый state. async-функция вернёт Promise, и состояние сломается.",
        part: true
      }
    },
    {
      title: "Saga",
      body: "**Redux-Saga** — другой middleware для асинхронной работы. Основан на функциях-**генераторах** ([[function*]], их выполнение можно останавливать и продолжать): saga следит за action и в ответ делает работу.",
      analogy: "Thunk — идёшь и приносишь сам. Saga — дежурный диспетчер: слушает рацию, скажут «пожар» — отправит машину, «отмена» — вернёт.",
      why: "Сильна в сложных потоках (отмена, гонка, долгое наблюдение), но учить трудно. В новых проектах её выбирают редко: официальная документация советует thunk, RTK Query и [[listener middleware]] из RTK. В больших старых проектах ещё встретишь.",
      code: `// Посмотрим, как работает генератор
function* yuklaSaga() {
  const data = yield { type: "CALL", qayerdan: "server" };   // останавливается и ждёт ответа
  yield { type: "PUT", action: { type: "kitob/keldi", payload: data } };
}
const saga = yuklaSaga();
console.log(saga.next().value);                    // команда 1: отправь запрос
console.log(saga.next(["Alpomish"]).value);        // ответ дан, команда 2
console.log(saga.next().done);

/* Настоящая saga:
import { call, put, takeLatest } from "redux-saga/effects";
function* yukla({ payload }) {
  try { yield put(keldi(yield call(api.kitoblar, payload))); }
  catch (x) { yield put(xatoBoldi(x.message)); }
}
export function* kuzatuvchi() { yield takeLatest("kitob/soraldi", yukla); }  // остаётся последний */`,
      lang: "js",
      result: `{ type: 'CALL', qayerdan: 'server' }
{
  type: 'PUT',
  action: { type: 'kitob/keldi', payload: [ 'Alpomish' ] }
}
true`,
      mistake: {
        lang: "text",
        bad: "Ставить saga ради простого «загрузи список»",
        good: `Простой запрос  → createAsyncThunk или RTK Query
Сложные потоки  → saga или listener middleware`,
        why: "Ради одного запроса генератор, наблюдатель и отдельный файл увеличат код втрое."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Напиши [[sozlamaSlice]] для темы и размера шрифта: тема сменена, шрифт увеличен (не больше 24), сброшено.",
      solution: `import { createSlice } from "@reduxjs/toolkit";

const initialState = { tema: "light", shrift: 16 };

const sozlamaSlice = createSlice({
  name: "sozlama",
  initialState,
  reducers: {
    temaAlmashdi(s) { s.tema = s.tema === "light" ? "dark" : "light"; },
    shriftOshdi(s) { s.shrift = Math.min(s.shrift + 2, 24); },
    tiklandi: () => initialState,
  },
});
export const { temaAlmashdi, shriftOshdi, tiklandi } = sozlamaSlice.actions;
export default sozlamaSlice.reducer;`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Напиши **мемоизированный** selector для отфильтрованных книг: пока список и фильтр те же, заново не считает.",
      solution: `import { createSelector } from "@reduxjs/toolkit";

const kitoblar = (s) => s.kitob.royxat;
const qidiruv = (s) => s.filtr.q;

export const korinadigan = createSelector([kitoblar, qidiruv], (r, q) => {
  console.log("hisoblandi");
  return r.filter((k) => k.toLowerCase().includes(q.toLowerCase()));
});
const st = { kitob: { royxat: ["Alpomish", "Shum bola"] }, filtr: { q: "alp" } };
console.log(korinadigan(st), korinadigan(st) === korinadigan(st));
// hisoblandi (один раз), [ 'Alpomish' ] true`,
      note: "Если писать filter прямо в useSelector, каждый раз возвращается новый массив, и компонент рисуется при каждом action."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "**Оптимистичное обновление**: «нравится» видно сразу, а если сервер дал ошибку, всё возвращается.",
      solution: `import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const yoqdi = createAsyncThunk("post/yoqdi", async (id, { rejectWithValue }) => {
  const r = await fetch(\`/api/postlar/\${id}/yoqdi\`, { method: "POST" });
  if (!r.ok) return rejectWithValue("Saqlanmadi, qayta urin");
  return r.json();
});
const almashtir = (s, id) => {
  const p = s.royxat.find((x) => x.id === id);
  p.yoqdi = !p.yoqdi;
  p.soni += p.yoqdi ? 1 : -1;
};
const postSlice = createSlice({
  name: "post",
  initialState: { royxat: [], xato: null },
  reducers: {},
  extraReducers: (b) => b
    .addCase(yoqdi.pending, (s, a) => { s.xato = null; almashtir(s, a.meta.arg); })   // сразу
    .addCase(yoqdi.rejected, (s, a) => { almashtir(s, a.meta.arg); s.xato = a.payload; }),   // возврат
});
export default postSlice.reducer;`,
      note: "[[a.meta.arg]] — аргумент, переданный в thunk. Пользователь не ждёт, а при ошибке всё возвращается с сообщением."
    }
  ],
  homework: {
    task: "Переведи код Redux с прошлого урока на RTK: slice для корзины, фильтра, книг, createAsyncThunk для запроса.",
    checklist: [
      "Нет createStore и констант type, написанных вручную",
      "Папки по features/",
      "На экране видны три состояния (загрузка, готово, ошибка)",
      "Отфильтрованный список через createSelector",
      "Изменения только внутри createSlice"
    ]
  },
  quiz: [
    {
      q: "Что создаёт createSlice?",
      options: [
        ["Reducer и action вместе", "Имена в виде name/ключ."],
        ["Только store", "Это configureStore."],
        ["Компонент", "К React не привязан."]
      ],
      answer: 0
    },
    {
      q: "Почему в slice можно [[state.push()]]?",
      options: [
        ["Immer за кулисами создаёт новую копию", "Исходный state не меняется."],
        ["Правило Redux изменилось", "Правило то же, запись проще."],
        ["Разрешено только для массива", "С объектом тоже работает."]
      ],
      answer: 0
    },
    {
      q: "Какие action выдаёт createAsyncThunk?",
      options: [
        ["pending, fulfilled, rejected", "Как состояния Promise."],
        ["start и stop", "Таких имён нет."],
        ["Только один", "Состояний три."]
      ],
      answer: 0
    },
    {
      q: "Что такое thunk?",
      options: [
        ["Функция, которую передают в dispatch", "Внутри отправляет запрос и выдаёт action."],
        ["Вид reducer", "Reducer не отправляет запросы."],
        ["Копия store", "Не связано."]
      ],
      answer: 0
    },
    {
      q: "На какую возможность JavaScript опирается saga?",
      options: [
        ["На функции-генераторы", "[[function*]] и [[yield]]."],
        ["На классы", "Не связано."],
        ["На Proxy", "Proxy использует Immer."]
      ],
      answer: 0
    }
  ],
  recap: "createSlice даёт reducer и action вместе, configureStore всё соединяет. Для запроса createAsyncThunk, для сложного потока saga.",
  links: [
    ["Redux Toolkit: Quick Start", "https://redux-toolkit.js.org/tutorials/quick-start"],
    ["createAsyncThunk", "https://redux-toolkit.js.org/api/createAsyncThunk"],
    ["Redux-Saga", "https://redux-saga.js.org/"]
  ],
  terms: [
    ["Redux Toolkit (RTK)", "Официальная короткая запись Redux."],
    ["slice", "Один раздел состояния: reducer и action."],
    ["Immer", "Библиотека, которая из записи «изменить» делает новую копию."],
    ["configureStore", "Сборка store с готовыми настройками."],
    ["thunk", "Асинхронная функция, которую передают в dispatch."],
    ["extraReducers", "Место, где ловят action, созданные в другом месте."],
    ["saga", "Асинхронный middleware на генераторах."],
    ["генератор", "Функция, которую можно остановить и продолжить."],
    ["RTK Query", "Инструмент внутри RTK для запросов и кеша."]
  ],
  sideBySide: {
    task: "Bir xil ish: qo'lda yozilgan Redux va Redux Toolkit.",
    code: `// Avval shunday edi
const QOSH = "savat/qosh";
const qosh = (m) => ({ type: QOSH, payload: m });
function savat(s = [], a) {
  switch (a.type) {
    case QOSH: return [...s, a.payload];
    default: return s;
  }
}
// Hozir
import { createSlice } from "@reduxjs/toolkit";
const slice = createSlice({
  name: "savat", initialState: [],
  reducers: { qosh(s, a) { s.push(a.payload); } },
});`,
    lang: "js",
    result: `                      Oddiy Redux        Redux Toolkit
Store                 createStore        configureStore
Action turi           qo'lda konstanta   avtomatik "savat/qosh"
Nusxa olish           qo'lda ...spread   Immer o'zi
DevTools              alohida ulanadi    tayyor
So'rovlar             thunk o'rnatiladi  tayyor

Tushuncha bir xil: action → reducer → store.`
  }
},

{
  id: "5-11",
  month: 5,
  day: 11,
  duration: "110 daqiqa",
  title: "Next.js",
  summary: "Ускоришь открытие приложения, будешь рисовать на сервере и поработаешь с готовой облачной базой.",
  goals: [
    "Разделишь код через lazy и Suspense",
    "Нарисуешь разницу SSR и CSR",
    "Создашь страницу в Next.js",
    "Напишешь формы React современным способом",
    "Сохранишь запись в Firestore"
  ],
  sections: [
    {
      title: "lazy и Suspense",
      body: `**Code splitting** — разделить код на части и грузить нужное тогда, когда нужно. [[lazy(() => import("./Admin.jsx"))]] выносит компонент в отдельный файл, [[<Suspense fallback={...}>]] показывает вид ожидания, пока он не пришёл.`,
      analogy: "Из книжного приносишь не весь шкаф, а том, который читаешь. Понадобится следующий — тогда и сходишь.",
      why: "Для страниц и тяжёлых частей (график, редактор, карта). Мелкую кнопку не выноси: за каждой частью идёт отдельный запрос.",
      code: `import { lazy, Suspense, useState } from "react";

// В реальном проекте: const Grafik = lazy(() => import("./Grafik.jsx"));
const Grafik = lazy(() => new Promise((ha) => setTimeout(() => ha({
  default: () => <div className="grafik">{[40, 80, 55, 95].map((h, i) => <i key={i} style={{ height: h }} />)}</div>,
}), 1200)));

export default function App() {
  const [ochiq, setOchiq] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOchiq(true)}>Hisobotni ochish</button>
      {ochiq && (
        <Suspense fallback={<p>Grafik yuklanmoqda...</p>}>
          <Grafik />
        </Suspense>
      )}
    </div>
  );
}`,
      lang: "jsx",
      demoH: 170,
      demo: {
        html: `<div id="root"></div>`,
        css: ".grafik { display: flex; gap: 8px; align-items: end; margin-top: 12px; } .grafik i { width: 34px; background: #5b93ea; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
const Grafik = (0, import_react.lazy)(() => new Promise((ha) => setTimeout(() => ha({
  default: () => /* @__PURE__ */ React.createElement("div", { className: "grafik" }, [40, 80, 55, 95].map((h, i) => /* @__PURE__ */ React.createElement("i", { key: i, style: { height: h } })))
}), 1200)));
function App() {
  const [ochiq, setOchiq] = (0, import_react.useState)(false);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setOchiq(true) }, "Hisobotni ochish"), ochiq && /* @__PURE__ */ React.createElement(import_react.Suspense, { fallback: /* @__PURE__ */ React.createElement("p", null, "Grafik yuklanmoqda...") }, /* @__PURE__ */ React.createElement(Grafik, null)));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      illustration: "lazy",
      mistake: {
        lang: "jsx",
        bad: `function App() {
  const Admin = lazy(() => import("./Admin.jsx"));   // новый при каждом render
  return <Admin />;
}`,
        good: `const Admin = lazy(() => import("./Admin.jsx"));
function App() {
  return <Suspense fallback={<p>Yuklanmoqda...</p>}><Admin /></Suspense>;
}`,
        why: "Вызывай lazy **вне** компонента, в начале файла. Иначе при каждой отрисовке компонент создаётся заново и state пропадает.",
        part: true
      }
    },
    {
      title: "SSR и CSR",
      body: `**CSR** (client-side rendering) — браузер получает пустой HTML и сам строит страницу. **SSR** (server-side rendering) — сервер присылает готовый HTML, потом JavaScript его оживляет (**hydration**).

**SSG** (static generation) — HTML готовят заранее, при сборке: самый быстрый вариант.`,
      analogy: "CSR — привезли разборную мебель, собираешь сам. SSR — привезли собранную, осталось поставить на место и отрегулировать ящики.",
      why: "Магазин, блог, новости — SSR или SSG: поисковик сразу видит содержимое, и первое открытие быстрое. Для панели за входом хватит CSR.",
      code: `CSR: HTML с сервера
<body>
  <div id="root"></div>
  <script src="/app.js"></script>
</body>

SSR: HTML с сервера
<body>
  <main>
    <h1>Alpomish</h1>
    <p>52 000 so'm</p>
  </main>
  <script src="/app.js"></script>
</body>`,
      lang: "text",
      result: `Проверка: на странице Ctrl + U (View Source).
Видно содержимое — SSR или SSG.
Виден пустой div — CSR.`,
      illustration: "ssr-csr",
      mistake: {
        lang: "jsx",
        bad: `export default function Vaqt() {
  return <p>{new Date().toLocaleTimeString()}</p>;   // на сервере и в браузере разное
}`,
        good: `export default function Vaqt() {
  const [vaqt, setVaqt] = useState("");
  useEffect(() => { setVaqt(new Date().toLocaleTimeString()); }, []);
  return <p>{vaqt}</p>;
}`,
        why: `Если сервер и браузер выдают разный HTML, будет ошибка "Hydration failed". Время, случайные числа и localStorage используй в эффекте.`,
        part: true
      }
    },
    {
      title: "Next.js",
      body: `**Next.js** — framework поверх React: готовы router, SSR, оптимизация картинок, код для сервера. Пути получаются из папок: [[app/kitob/[id]/page.jsx]] → [[/kitob/7]].

Компоненты по умолчанию — **server component**: работают только на сервере и могут обращаться к базе напрямую. Если нужен state или onClick, в начале файла пишут [["use client"]].`,
      analogy: "React — мотор и колёса. Next.js — готовая машина: руль, сиденья, фары на месте.",
      why: "Новый проект: [[npx create-next-app@latest]]. Начинай, когда хорошо знаешь React: иначе запутаешься, что относится к React, а что к Next.",
      code: `// app/layout.jsx — оболочка всех страниц
export function Layout({ children }) {
  return <html lang="uz"><body><header>Kitobxon</header>{children}</body></html>;
}

// app/kitob/[id]/page.jsx — server component: может быть async
export default async function KitobSahifa({ params }) {
  const { id } = await params;
  const r = await fetch(\`https://api.kitobxon.uz/kitob/\${id}\`, { next: { revalidate: 3600 } });
  if (!r.ok) return <p>Kitob topilmadi</p>;
  const kitob = await r.json();
  return (
    <main>
      <h1>{kitob.nomi}</h1>
      <SavatTugma id={kitob.id} />
    </main>
  );
}

// components/SavatTugma.jsx
// "use client";              ← первая строка файла
import { useState } from "react";
export function SavatTugma({ id }) {
  const [bor, setBor] = useState(false);
  return <button type="button" onClick={() => setBor(true)}>{bor ? \`Savatda (\${id})\` : "Savatga"}</button>;
}`,
      lang: "jsx",
      result: `Когда открывают /kitob/7:
1. Сервер берёт книгу из API (хранит в кеше 1 час)
2. Отправляет готовый HTML: <h1>Alpomish</h1>...
3. В браузер идёт только JavaScript от SavatTugma

Не понадобились ни useEffect, ни state «загружается».`,
      mistake: {
        lang: "jsx",
        bad: `// page.jsx (server component)
import { useState } from "react";
export default function Page() {
  const [n, setN] = useState(0);   // ошибка
  return <p>{n}</p>;
}`,
        good: `"use client";
import { useState } from "react";
export default function Hisoblagich() {
  const [n, setN] = useState(0);
  return <button type="button" onClick={() => setN(n + 1)}>{n}</button>;
}`,
        why: `Хуки и события работают только в браузере. Ставь "use client" не на всю страницу, а только на маленький интерактивный компонент.`
      }
    },
    {
      title: "Формы в React",
      body: `В React 19 форма принимает функцию в [[action]]: FormData приходит сама. [[useActionState]] даёт результат и состояние ожидания.

Для больших форм широко используют пару **React Hook Form** (мало render) и **Zod** (схема проверки).`,
      analogy: "Раньше сам заполнял заявление, ставил печать и ждал в очереди. Теперь кидаешь в окошко, а статус пришлют по СМС.",
      why: "Простая форма — useActionState. Много полей и сложная проверка — React Hook Form. Нужен ответ на каждую букву — controlled-поле.",
      code: `import { useActionState } from "react";

async function yubor(oldingi, forma) {
  const email = forma.get("email").trim();
  const ism = forma.get("ism").trim();
  const xato = {};
  if (ism.length < 2) xato.ism = "Ism kamida 2 harf";
  if (!email.includes("@")) xato.email = "Email da @ bo'lsin";
  if (Object.keys(xato).length) return { xato, qiymat: { ism, email } };
  await new Promise((ha) => setTimeout(ha, 800));          // сервер
  return { tayyor: \`\${ism}, tasdiqlash xati \${email} ga ketdi\` };
}

export default function App() {
  const [holat, amal, kutilmoqda] = useActionState(yubor, {});
  if (holat.tayyor) return <p role="status">{holat.tayyor}</p>;
  return (
    <form action={amal} noValidate>
      {["ism", "email"].map((n) => (
        <p key={n}>
          <label>{n} <input name={n} defaultValue={holat.qiymat?.[n]} aria-invalid={!!holat.xato?.[n]} /></label>
          {holat.xato?.[n] && <small role="alert"> {holat.xato[n]}</small>}
        </p>
      ))}
      <button type="submit" disabled={kutilmoqda}>{kutilmoqda ? "Yuborilmoqda..." : "Yuborish"}</button>
    </form>
  );
}`,
      lang: "jsx",
      demoH: 140,
      demo: {
        html: `<div id="root"></div>`,
        css: "small { color: #a8281e; }",
        js: `(function(){var module={exports:{}},exports=module.exports,React=__M.react;function require(n){if(!__M[n])throw new Error("Paket yoq: "+n);return __M[n]}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  default: () => App
});
module.exports = __toCommonJS(stdin_exports);
var import_react = require("react");
async function yubor(oldingi, forma) {
  const email = forma.get("email").trim();
  const ism = forma.get("ism").trim();
  const xato = {};
  if (ism.length < 2) xato.ism = "Ism kamida 2 harf";
  if (!email.includes("@")) xato.email = "Email da @ bo'lsin";
  if (Object.keys(xato).length) return { xato, qiymat: { ism, email } };
  await new Promise((ha) => setTimeout(ha, 800));
  return { tayyor: \`\${ism}, tasdiqlash xati \${email} ga ketdi\` };
}
function App() {
  const [holat, amal, kutilmoqda] = (0, import_react.useActionState)(yubor, {});
  if (holat.tayyor) return /* @__PURE__ */ React.createElement("p", { role: "status" }, holat.tayyor);
  return /* @__PURE__ */ React.createElement("form", { action: amal, noValidate: true }, ["ism", "email"].map((n) => /* @__PURE__ */ React.createElement("p", { key: n }, /* @__PURE__ */ React.createElement("label", null, n, " ", /* @__PURE__ */ React.createElement("input", { name: n, defaultValue: holat.qiymat?.[n], "aria-invalid": !!holat.xato?.[n] })), holat.xato?.[n] && /* @__PURE__ */ React.createElement("small", { role: "alert" }, " ", holat.xato[n]))), /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: kutilmoqda }, kutilmoqda ? "Yuborilmoqda..." : "Yuborish"));
}

__M["react-dom/client"].createRoot(document.getElementById("root")).render(React.createElement(module.exports.default))})()`,
        react: true
      },
      mistake: {
        lang: "jsx",
        bad: `<form onSubmit={() => yubor(malumot)}><button type="submit">Ok</button></form>`,
        good: `<form onSubmit={(e) => { e.preventDefault(); yubor(malumot); }}><button type="submit">Ok</button></form>`,
        why: "С onSubmit не забудь preventDefault: страница обновится и state пропадёт. А если дать функцию в action, React сделает это сам.",
        part: true
      }
    },
    {
      title: "Firebase и Firestore",
      body: `**Firebase** — готовый back-end от Google: вход (Authentication), база (**Firestore**), хранение файлов. В Firestore данные лежат в **document** (документах) внутри **collection** (коллекций).

[[onSnapshot]] — живое наблюдение: изменилось на другом устройстве — сразу обновится и у тебя.`,
      analogy: "Общая онлайн-тетрадь: сервер строить не нужно, открываешь лист и пишешь, а записи друга видишь сразу.",
      why: "Быстрый путь для портфолио, образца, маленького приложения. Самое важное — **Security Rules** (правила безопасности): именно они решают, кто что может читать и писать. Сверх бесплатного лимита — платно.",
      code: `// lib/firebase.js:
//   const app = initializeApp({ apiKey: "...", projectId: "kitobxon" });
//   export const db = getFirestore(app);
import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp } from "firebase/firestore";
import { db } from "./lib/firebase.js";

export default function Eslatmalar({ user }) {
  const [royxat, setRoyxat] = useState([]);
  const yoli = \`users/\${user.uid}/eslatmalar\`;

  useEffect(() => {
    const q = query(collection(db, yoli), orderBy("vaqt", "desc"));
    return onSnapshot(q, (s) =>                       // возвращаемая функция — отмена подписки
      setRoyxat(s.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
  }, [yoli]);

  const qosh = (forma) => addDoc(collection(db, yoli), { matn: forma.get("matn"), vaqt: serverTimestamp() });
  return (
    <>
      <form action={qosh}><input name="matn" required aria-label="Eslatma" /><button type="submit">Qo'shish</button></form>
      <ul>{royxat.map((e) => (
        <li key={e.id}>{e.matn} <button type="button" onClick={() => deleteDoc(doc(db, yoli, e.id))}>✕</button></li>
      ))}</ul>
    </>
  );
}`,
      lang: "jsx",
      result: `Как выглядит в Firestore:
users / aziza123 / eslatmalar / Xk2p...  { matn: "Non olish", vaqt: ... }

Security Rules:
match /users/{uid}/eslatmalar/{id} {
  allow read, write: if request.auth.uid == uid;
}
→ каждый видит только своё`,
      mistake: {
        lang: "text",
        bad: "allow read, write: if true;      // кто угодно может удалить всё",
        good: `allow read, write: if request.auth != null
                   && request.auth.uid == uid;`,
        why: `apiKey открыт в браузере, и это нормально. Защита не в ключе, а в правилах: останется "if true" — база открыта всем.`
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Раздели три страницы React Router через lazy, вид ожидания пусть будет один общий.",
      solution: `import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";

const Bosh = lazy(() => import("./pages/Bosh.jsx"));
const Kitoblar = lazy(() => import("./pages/Kitoblar.jsx"));
const Admin = lazy(() => import("./pages/Admin.jsx"));

export default function App() {
  return (
    <Suspense fallback={<p>Sahifa yuklanmoqda...</p>}>
      <Routes>
        <Route path="/" element={<Bosh />} />
        <Route path="/kitoblar" element={<Kitoblar />} />
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
    </Suspense>
  );
}`
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: "Напиши на Next.js страницу списка книг: данные берутся на сервере, есть заголовок страницы (metadata).",
      solution: `// app/kitoblar/page.jsx
import Link from "next/link";

export const metadata = {
  title: "Kitoblar | Kitobxon",
  description: "O'zbek adabiyoti katalogi",
};

export default async function Kitoblar() {
  const r = await fetch("https://api.kitobxon.uz/kitoblar", { next: { revalidate: 600 } });
  if (!r.ok) throw new Error("Kitoblar yuklanmadi");      // поймает error.jsx
  const kitoblar = await r.json();
  return (
    <ul>
      {kitoblar.map((k) => (
        <li key={k.id}><Link href={\`/kitob/\${k.id}\`}>{k.nomi}</Link></li>
      ))}
    </ul>
  );
}`,
      note: "metadata попадает в head HTML: это важно для поисковиков и вида ссылки в соцсетях."
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "Напиши **Error Boundary**: если компонент внутри дал ошибку, пусть не белеет всё приложение, а появятся сообщение и «Попробовать снова».",
      solution: `import { Component } from "react";

export default class XatoChegarasi extends Component {
  state = { xato: null };

  static getDerivedStateFromError(xato) {
    return { xato };
  }
  componentDidCatch(xato, malumot) {
    console.error("Ushlandi:", xato, malumot.componentStack);
  }
  render() {
    if (this.state.xato) {
      return (
        <div role="alert">
          <p>Bu qism yuklanmadi.</p>
          <button type="button" onClick={() => this.setState({ xato: null })}>Qayta urin</button>
        </div>
      );
    }
    return this.props.children;
  }
}
// <XatoChegarasi><Suspense fallback="..."><Admin /></Suspense></XatoChegarasi>`,
      note: "Это единственное распространённое место, где до сих пор нужен class-компонент. Готовый вариант: пакет [[react-error-boundary]]."
    }
  ],
  homework: {
    task: "Перенеси книжный магазин на Next.js: каталог и страница книги на сервере, корзина в браузере, отзывы в Firestore.",
    checklist: [
      `"use client" только у интерактивных компонентов`,
      "В View Source видно название книги",
      "На каждой странице есть metadata",
      "Правила Firestore пускают только владельца",
      "Админ-часть через lazy или на отдельном пути"
    ]
  },
  quiz: [
    {
      q: "Где вызывают lazy?",
      options: [
        ["Вне компонента, в начале файла", "Внутри он обновлялся бы при каждом render."],
        ["Внутри useEffect", "Это не место для создания компонента."],
        ["При нажатии кнопки", "import вызовет сам React, когда нужно."]
      ],
      answer: 0
    },
    {
      q: "Главная польза SSR?",
      options: [
        ["Содержимое приходит уже в первом HTML", "Видно быстрее, удобно для поиска."],
        ["Не нужен сервер", "Наоборот, сервер нужен."],
        ["Не пишут CSS", "Не связано."]
      ],
      answer: 0
    },
    {
      q: "Что нужно, чтобы использовать useState в Next.js?",
      options: [
        [`[["use client"]] в начале файла`, "По умолчанию компонент работает на сервере."],
        ["Ничего", "Будет ошибка."],
        ["Написать async", "Client component не бывает async."]
      ],
      answer: 0
    },
    {
      q: "Что такое hydration?",
      options: [
        ["К готовому HTML подключается JavaScript и оживляет его", "После этого работают кнопки."],
        ["Загрузка картинки", "Не связано."],
        ["Заполнение базы", "Не связано."]
      ],
      answer: 0
    },
    {
      q: "Что защищает Firestore?",
      options: [
        ["Security Rules", "Определяют, кто что может читать."],
        ["Спрятанный apiKey", "В браузере всё равно виден."],
        ["Сам HTTPS", "Этого мало."]
      ],
      answer: 0
    }
  ],
  recap: "Тяжёлые части выноси через lazy. Для открытого сайта SSR, в Next.js по умолчанию server component. В Firebase первым делом напиши правила безопасности.",
  links: [
    ["React: lazy", "https://react.dev/reference/react/lazy"],
    ["Next.js: Learn", "https://nextjs.org/learn"],
    ["Firebase: Firestore", "https://firebase.google.com/docs/firestore"],
    ["React Hook Form", "https://react-hook-form.com/"]
  ],
  terms: [
    ["code splitting", "Загрузка кода по частям."],
    ["Suspense", "Компонент, который показывает ожидание, пока не готово."],
    ["CSR", "Построение страницы в браузере."],
    ["SSR", "Подготовка страницы на сервере."],
    ["SSG", "HTML собирают заранее."],
    ["hydration", "Подключение JavaScript к готовому HTML."],
    ["Next.js", "Полный framework для React."],
    ["server component", "Компонент, который работает только на сервере."],
    ["Firebase", "Готовый back-end от Google."],
    ["Firestore", "База документов в Firebase."],
    ["Error Boundary", "Компонент, который ловит внутреннюю ошибку и показывает запасной вид."]
  ],
  sideBySide: {
    task: "Yo'llar: React Router va Next.js solishtiruvi.",
    code: `Next.js papkalari:
app/
├── layout.jsx              umumiy qobiq
├── page.jsx                /
├── kitoblar/
│   ├── page.jsx            /kitoblar
│   └── loading.jsx         kutish ko'rinishi (Suspense)
├── kitob/[id]/page.jsx     /kitob/7
├── not-found.jsx           404
└── api/salom/route.js      GET /api/salom  → server kodi`,
    lang: "text",
    result: `React Router                  Next.js
<Route path="/kitob/:id">     app/kitob/[id]/page.jsx
useParams()                   params (server) / useParams()
<Link to="/">                 <Link href="/">
<Outlet />                    {children} (layout.jsx)
useEffect + fetch             async komponent + fetch
fallback="Yuklanmoqda"        loading.jsx`
  }
},

{
  id: "5-12",
  month: 5,
  day: 12,
  duration: "120 daqiqa",
  title: "TypeScript и тесты",
  summary: "Защитишь код от ошибок и завершишь курс профессиональным проектом.",
  goals: [
    "Будешь вести проект React на GitHub как профессионал",
    "Напишешь типы TypeScript",
    "Задашь типы для props",
    "Напишешь тест на Jest",
    "Спланируешь следующий шаг"
  ],
  sections: [
    {
      title: "Работа с GitHub",
      body: "Во втором месяце ты изучил branch и pull request. В проекте React к ним добавляют **CI**: при каждом push автоматически идут тесты, проверка и сборка. На GitHub это делает **GitHub Actions**, настройки лежат в [[.github/workflows/]].",
      analogy: "Пост контроля на заводе: каждое изделие проверяют перед выходом, и «сегодня забыл» не бывает.",
      why: "Если в pull request красный знак, не объединяй. Во многих командах имена commit начинают с [[feat:]], [[fix:]], [[docs:]]. CI в проекте из портфолио тоже произведёт хорошее впечатление.",
      code: `# .github/workflows/tekshiruv.yml
name: Tekshiruv
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: lts/*
          cache: npm
      - run: npm ci            # ставит точные версии
      - run: npm run lint
      - run: npm test
      - run: npm run build`,
      lang: "text",
      result: `На странице pull request:

✓ Tekshiruv / test (push)     41s
✓ npm run lint
✓ npm test
✗ npm run build               ← если красное, открываешь и читаешь причину`,
      mistake: {
        lang: "bash",
        bad: `git commit -m "hammasi tayyor"    # 3000 строк, 40 файлов`,
        good: `git commit -m "feat: savatga promokod qo'shildi"
git commit -m "fix: bo'sh savatda jami NaN chiqishi tuzatildi"`,
        why: "Маленький commit легко проверить, понять и при необходимости вернуть."
      }
    },
    {
      title: "Основы TypeScript",
      body: `**TypeScript** (TS) — JavaScript с типами. Браузер его не знает: после проверки типы убирают и остаётся обычный JavaScript.

- Простые: [[let yosh: number]], [[string[]]]
- Объект: [[type User = { ism: string; yosh?: number }]] (? — необязательно)
- Выбор (**union**): [[type Holat = "yangi" | "tayyor"]]
- Общий тип (**generic**): [[function birinchi<T>(a: T[]): T | undefined]]`,
      analogy: "Отверстия разборной мебели: каждый винт подходит только к своему. Об ошибке узнаёшь, когда закручиваешь, а не когда стул сломался под тобой.",
      why: "Часто тип не пишут, TS находит его сам (**inference**). Пиши для параметров функций, props и данных сервера. В большинстве новых вакансий спрашивают TS.",
      code: `type Kitob = {
  id: number;
  nomi: string;
  narx: number;
  muallif?: string;                       // может и не быть
};
type Tartib = "arzon" | "qimmat";          // только эти два значения

function sarala(kitoblar: Kitob[], tartib: Tartib): Kitob[] {
  const belgi = tartib === "arzon" ? 1 : -1;
  return [...kitoblar].sort((a, b) => (a.narx - b.narx) * belgi);
}
function top<T extends { id: number }>(royxat: T[], id: number): T | undefined {
  return royxat.find((x) => x.id === id);
}
const kitoblar: Kitob[] = [{ id: 1, nomi: "Alpomish", narx: 52000 }, { id: 2, nomi: "Shum bola", narx: 30000 }];

console.log(sarala(kitoblar, "arzon").map((k) => k.nomi));
console.log(top(kitoblar, 2)?.nomi, top(kitoblar, 9)?.muallif ?? "topilmadi");`,
      lang: "ts",
      result: `[ 'Shum bola', 'Alpomish' ]
Shum bola topilmadi`,
      illustration: "ts-check",
      mistake: {
        lang: "ts",
        bad: `function hisobla(savat: any) {
  return savat.jamii;          // опечатка, TS молчит
}`,
        good: `type Savat = { jami: number };
function hisobla(savat: Savat) {
  return savat.jami;
}`,
        why: "[[any]] значит «не проверяй». Если тип неизвестен, бери [[unknown]]: он заставит проверить перед использованием."
      }
    },
    {
      title: "TypeScript и React",
      body: `Props задают тип: [[function Tugma({ matn, onBos }: TugmaProps)]]. Тип state TS найдёт по начальному значению, а если начинаешь с пустого, скажи сам: [[useState<User | null>(null)]].

Новый проект: [[npm create vite@latest nom -- --template react-ts]], файлы [[.tsx]].`,
      analogy: "Рецепт врача: название и доза записаны точно. Аптекарь не гадает, а если записано неверно — возвращает.",
      why: "Редактор сам подсказывает имена props и говорит, что забыто. Если описать состояние через union, невозможное вроде «есть и ошибка, и данные» не пройдёт проверку.",
      code: `import { useState, type ReactNode } from "react";

type Holat =
  | { tur: "yuklanmoqda" }
  | { tur: "xato"; xabar: string }
  | { tur: "tayyor"; kitoblar: string[] };

type KartaProps = {
  sarlavha: string;
  rang?: "kok" | "yashil";
  onYop: (id: number) => void;
  children: ReactNode;
};

function Karta({ sarlavha, rang = "kok", onYop, children }: KartaProps) {
  return (
    <section className={rang}>
      <h3>{sarlavha}</h3>
      {children}
      <button type="button" onClick={() => onYop(1)}>Yopish</button>
    </section>
  );
}
export default function App() {
  const [holat] = useState<Holat>({ tur: "tayyor", kitoblar: ["Alpomish"] });
  if (holat.tur === "yuklanmoqda") return <p>Yuklanmoqda...</p>;
  if (holat.tur === "xato") return <p>{holat.xabar}</p>;        // TS знает, что xabar есть
  return <Karta sarlavha="Kitoblar" onYop={(id) => console.log(id)}>{holat.kitoblar.join(", ")}</Karta>;
}`,
      lang: "tsx",
      result: `<Karta sarlavha="Kitoblar" />
  ✗ Type '{ sarlavha: string; }' is missing the following
    properties from type 'KartaProps': onYop, children

<Karta sarlavha="A" rang="qizil" onYop={f}>...</Karta>
  ✗ Type '"qizil"' is not assignable to type '"kok" | "yashil" | undefined'`,
      mistake: {
        lang: "tsx",
        bad: `const [user, setUser] = useState(null);
setUser({ ism: "Ali" });    // ошибка: ничего, кроме null, нельзя`,
        good: `type User = { ism: string };
const [user, setUser] = useState<User | null>(null);
setUser({ ism: "Ali" });`,
        why: "Если начать с null, TS решит, что state бывает только null. Укажи возможные типы.",
        part: true
      }
    },
    {
      title: "Тесты на Jest",
      body: `**Тест** — код, который проверяет код. **Jest** — известная программа для тестов: [[test("nima", () => { expect(natija).toBe(kutilgan) })]].

В проекте Vite чаще берут **Vitest**: запись почти та же, настроек меньше. Для компонентов — [[@testing-library/react]].`,
      analogy: "Список перед взлётом: каждый раз проверяют одни и те же пункты, уверенности «вчера работало» мало.",
      why: "Не тестируй всё подряд. Начни с важных расчётов (цена, скидка), мест, где уже была ошибка, и главного пути (вход, покупка). Тест состоит из трёх частей: подготовь, выполни, проверь.",
      code: `// narx.js
function chegirma(narx, foiz) {
  if (foiz < 0 || foiz > 100) throw new RangeError("Foiz 0 dan 100 gacha");
  return Math.round(narx * (1 - foiz / 100));
}

// narx.test.js (в Jest уже готовы describe, test, expect)
const { describe, test } = require("node:test");
const assert = require("node:assert");
const expect = (x) => ({
  toBe: (y) => assert.strictEqual(x, y),
  toThrow: (tur) => assert.throws(x, tur),
});

describe("chegirma", () => {
  test("20% ni to'g'ri hisoblaydi", () => { expect(chegirma(50000, 20)).toBe(40000); });
  test("0% da narx o'zgarmaydi", () => { expect(chegirma(50000, 0)).toBe(50000); });
  test("noto'g'ri foizda xato beradi", () => { expect(() => chegirma(100, 150)).toThrow(RangeError); });
});`,
      lang: "js",
      result: `PASS  ./narx.test.js
  chegirma
    ✓ 20% ni to'g'ri hisoblaydi (2 ms)
    ✓ 0% da narx o'zgarmaydi
    ✓ noto'g'ri foizda xato beradi

Tests:       3 passed, 3 total`,
      illustration: "test-pyramid",
      mistake: {
        lang: "js",
        bad: `test("ishlaydi", () => {
  const r = chegirma(100, 10);
  console.log(r);              // ничего не проверено
});`,
        good: `test("10% chegirma", () => {
  expect(chegirma(100, 10)).toBe(90);
});`,
        why: "Без expect тест всегда «проходит» и даёт ложную уверенность. Имя тоже должно говорить, что проверяется.",
        part: true
      }
    },
    {
      title: "Следующие шаги",
      body: `Курс закончен, а учёба только начинается. Советуемый порядок:

- Доведи до конца один **большой** проект: это лучше 10 недоделанных
- Примени в нём TypeScript и Next.js
- Добавь тесты и CI
- Подготовь резюме, GitHub и LinkedIn
- Отправляй отклики и учись на собеседованиях`,
      analogy: "Права получены: теперь выезжаешь на дорогу и набираешься опыта в настоящих ситуациях.",
      why: "Чувство «я ещё не готов» бывает у большинства. Если подходишь под 60–70 процентов требований вакансии, отклик отправить стоит. Подробный план — на странице «Следующий шаг» в конце курса.",
      code: `План итогового проекта: "Kitobxon"

1-я неделя  дизайн, страницы, компоненты, router
2-я неделя  API, фильтр, поиск, корзина (RTK)
3-я неделя  вход, кабинет, админ (RBAC), язык и тема
4-я неделя  TypeScript, 10 тестов, CI, скорость, README, deploy`,
      lang: "text",
      result: `В готовом проекте:
✓ рабочая ссылка
✓ README: что, зачем, как запустить, скриншот
✓ 30+ осмысленных commit, есть pull request
✓ проверено на телефоне, с клавиатуры, на медленном интернете
✓ в консоли нет ошибок`,
      mistake: {
        lang: "text",
        bad: "«Посмотрю ещё один курс, потом начну проект»",
        good: "Начни проект → застрянь → изучи это место → продолжай",
        why: `Кажется, что курсы подряд дают знания, но навык не появится, пока не решишь задачу сам. Это называют "tutorial hell".`
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "ts",
      task: "Напиши на TypeScript тип товара и функцию, которая считает общую цену. [[soni]] пусть будет необязательным.",
      solution: `type Mahsulot = { nomi: string; narx: number; soni?: number };

function jami(savat: Mahsulot[]): number {
  return savat.reduce((s, { narx, soni = 1 }) => s + narx * soni, 0);
}
console.log(jami([{ nomi: "Kitob", narx: 45, soni: 2 }, { nomi: "Ruchka", narx: 3 }]));   // 93`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "Напиши тесты для функции palindrom из третьего месяца: обычный случай, большие буквы, пустой текст, не палиндром.",
      solution: `import { describe, expect, test } from "@jest/globals";
import { palindrommi } from "./matn.js";

describe("palindrommi", () => {
  test.each([
    ["kiyik", true],
    ["Kiyik", true],
    ["  non ", true],
    ["", true],
    ["salom", false],
  ])("%s → %s", (matn, kutilgan) => {
    expect(palindrommi(matn)).toBe(kutilgan);
  });
});`,
      note: "[[test.each]] повторяет один тест по таблице. Тест заодно документирует ответ на вопрос, палиндром ли пустой текст."
    },
    {
      level: "Qiyin",
      lang: "ts",
      task: "Напиши switch, который охватывает все состояния: если добавят новое и забудут, пусть TypeScript даст ошибку.",
      solution: `type Holat =
  | { tur: "bosh" }
  | { tur: "xato"; xabar: string }
  | { tur: "tayyor"; soni: number };

function matn(h: Holat): string {
  switch (h.tur) {
    case "bosh":
      return "Hali yuklanmagan";
    case "xato":
      return \`Xato: \${h.xabar}\`;
    case "tayyor":
      return \`\${h.soni} ta natija\`;
    default: {
      const qolmadi: never = h;      // добавят новый тип — эта строка покраснеет
      return qolmadi;
    }
  }
}
console.log(matn({ tur: "tayyor", soni: 5 }));   // 5 ta natija`,
      note: "[[never]] — тип «сюда никогда не попадают». Забытое состояние попадёт сюда, и сборка остановится."
    }
  ],
  homework: {
    task: `Итоговый проект: заверши "Kitobxon" по плану на четыре недели. Нужны TypeScript, минимум 10 тестов, GitHub Actions и рабочая ссылка.`,
    checklist: [
      "any не используется или причина объяснена",
      "Расчёты цены и корзины покрыты тестами",
      "CI зелёный",
      "В README есть скриншот, ссылка и запуск",
      "В Lighthouse Accessibility выше 90",
      "Подготовил устный рассказ о проекте на 2 минуты"
    ]
  },
  quiz: [
    {
      q: "Когда TypeScript показывает ошибку?",
      options: [
        ["Когда пишешь и при сборке", "До того, как дойдёт до пользователя."],
        ["Когда работает в браузере", "Типы к тому времени убраны."],
        ["Только в тесте", "Тест — отдельный инструмент."]
      ],
      answer: 0
    },
    {
      q: "Что значит [[muallif?: string]]?",
      options: [
        ["Поля может не быть", "string или undefined."],
        ["Задать вопрос", "? — знак необязательности."],
        ["Поле запрещено", "Наоборот, разрешено."]
      ],
      answer: 0
    },
    {
      q: "Чем вреден any?",
      options: [
        ["Выключает проверку", "Пройдёт даже опечатка."],
        ["Замедляет код", "Во время работы типов нет."],
        ["Даёт ошибку", "Наоборот, молчит на всё."]
      ],
      answer: 0
    },
    {
      q: "Что тестировать первым?",
      options: [
        ["Важные расчёты и главный путь", "Там ошибка обходится дороже всего."],
        ["Цвет всех кнопок", "Быстро меняется, пользы мало."],
        ["Сам React", "Его тестирует команда React."]
      ],
      answer: 0
    },
    {
      q: "Что делает CI?",
      options: [
        ["Автоматически запускает проверки при каждом push", "Lint, test, build."],
        ["Пишет код за тебя", "Писать — твоя работа."],
        ["Рисует дизайн", "Не связано."]
      ],
      answer: 0
    }
  ],
  recap: "TypeScript показывает ошибку, когда пишешь, тест — после изменений, а CI не даёт забыть о них. Теперь доведи до конца один проект.",
  links: [
    ["Справочник TypeScript", "https://www.typescriptlang.org/docs/handbook/intro.html"],
    ["React и TypeScript", "https://react.dev/learn/typescript"],
    ["Jest", "https://jestjs.io/docs/getting-started"],
    ["Testing Library", "https://testing-library.com/docs/react-testing-library/intro/"],
    ["GitHub Actions", "https://docs.github.com/en/actions"]
  ],
  terms: [
    ["CI", "Автоматическая проверка при каждом изменении."],
    ["GitHub Actions", "Служба автоматизации на GitHub."],
    ["TypeScript", "JavaScript с типами."],
    ["union", "Один из нескольких типов: A | B."],
    ["generic", "Параметр типа: функция работает с любым типом."],
    ["inference", "Когда TypeScript сам находит тип."],
    ["any / unknown", "Неизвестный тип: непроверяемый и требующий проверки."],
    ["Jest", "Известная программа для тестов."],
    ["Vitest", "Программа для тестов, работающая с Vite."],
    ["unit test", "Тест, проверяющий одну функцию."],
    ["E2E test", "Проверка приложения от начала до конца, как это делает пользователь."],
    ["lint", "Автоматическая проверка стиля кода и ошибок."]
  ],
  sideBySide: {
    task: "Komponent testi: foydalanuvchi ko'zi bilan tekshirish.",
    code: `// Hisoblagich.test.jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Hisoblagich from "./Hisoblagich.jsx";

test("tugma bosilganda son oshadi", async () => {
  render(<Hisoblagich />);                                    // tayyorla
  const tugma = screen.getByRole("button", { name: "+1" });
  await userEvent.click(tugma);                               // bajar
  await userEvent.click(tugma);
  expect(screen.getByText("Soni: 2")).toBeInTheDocument();    // tekshir
});`,
    lang: "jsx",
    result: `PASS  src/Hisoblagich.test.jsx
  ✓ tugma bosilganda son oshadi (48 ms)

Element class bo'yicha emas, foydalanuvchi ko'radigan
nomi va roli bo'yicha topiladi (getByRole).
Tugma topilmasa, ehtimol ekran o'quvchi ham topolmaydi:
test accessibility ni ham tekshiradi.`
  }
}
);
