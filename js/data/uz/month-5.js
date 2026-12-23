/* 5-OY darslari. Matn ichida: [[kod]] kod ko'rinishi, **matn** qalin. */
window.COURSE.push(
{
  id: "5-1",
  month: 5,
  day: 1,
  duration: "120 daqiqa",
  title: "React ga kirish",
  summary: "Birinchi React ilovangni yaratasan va uni komponentlardan yig'asan.",
  goals: [
    "Node.js va npm nima uchunligini aytasan",
    "Vite bilan React loyiha yaratasan",
    "Virtual DOM va deklarativ yondashuvni tushuntirasan",
    "Komponent yozib, JSX ichida JavaScript ishlatasan",
    "Loyihadagi har faylning vazifasini bilasan"
  ],
  sections: [
    {
      title: "Node.js va npm",
      body: `**Node.js** — JavaScript ni brauzersiz, kompyuterda ishlatadigan dastur. Front-endda u serverni emas, vositalarni ishga tushiradi: yig'ish, tekshirish, sinov serveri.

**npm** (Node Package Manager) — tayyor paketlar ombori va ularni o'rnatuvchi buyruq. Node bilan birga keladi.`,
      analogy: "Node — elektr tarmog'i, npm — asboblar do'koni. Drel (Vite) ishlashi uchun ikkalasi ham kerak.",
      why: "[[nodejs.org]] dan **LTS** (uzoq qo'llab-quvvatlanadigan) versiyasini o'rnat. Paketlar [[node_modules]] papkasiga tushadi, uni GitHubga yuklama: [[npm install]] uni qaytadan tiklaydi.",
      code: `node -v                    # o'rnatilganini tekshirish
npm -v
npm install axios          # paket qo'shish
npm install -D prettier    # faqat ishlab chiqishda kerak
npm uninstall axios
npm install                # package.json dagi hammasini o'rnatish`,
      lang: "bash",
      result: `v24.11.0
11.6.1
added 9 packages, and audited 10 packages in 2s

Raqamlar sendagi versiyaga qarab boshqacha bo'ladi.`,
      mistake: {
        lang: "bash",
        bad: "git add node_modules",
        good: `echo "node_modules" >> .gitignore
git add package.json package-lock.json`,
        why: "node_modules da minglab fayl bor. Repoga faqat ro'yxat ([[package.json]]) va aniq versiyalar ([[package-lock.json]]) kerak."
      }
    },
    {
      title: "SPA va React nima",
      body: `**SPA** (Single Page Application) — bitta HTML sahifa, ichi JavaScript bilan almashadi. Menyuni bossang, sahifa oqarib qayta yuklanmaydi.

**React** — interfeysni **komponent** (qayta ishlatiladigan bo'lak) lardan yig'adigan kutubxona. Uni Meta kompaniyasi 2013-yilda ochiq qilgan.`,
      analogy: "Oddiy sayt — kitob varaqlash. SPA — bitta sahna: dekoratsiya almashadi, zal joyida turadi.",
      why: "Tez-tez o'zgaradigan interfeys (pochta, xarita, boshqaruv paneli) uchun qulay. Oddiy 5 sahifali tanishuv saytiga React ortiqcha bo'lishi mumkin.",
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
        why: "Komponent nomi **katta harf** bilan boshlanadi. Kichik harfni React oddiy HTML teg deb biladi."
      }
    },
    {
      title: "Virtual DOM va haqiqiy DOM",
      body: "Haqiqiy DOM ni o'zgartirish qimmat. **Virtual DOM** — uning yengil JavaScript nusxasi. O'zgarish bo'lsa, React yangi nusxa yasaydi, eskisi bilan solishtiradi va haqiqiy sahifada faqat farqini o'zgartiradi.",
      analogy: "Uy ta'miri: avval qog'ozdagi yangi rejani eskisi bilan solishtirasan, keyin butun uyni buzmasdan faqat bitta devorni ko'chirasan.",
      why: "Bu jarayonni sen boshqarmaysan, React o'zi qiladi. Lekin bilsang, [[key]] nega kerakligini (3-dars) va ortiqcha chizishni tushunasan.",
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
        bad: `document.querySelector("li").textContent = "5";   // React bilmaydi`,
        good: "setSoni(5);   // React o'zi yangilaydi",
        why: "React boshqarayotgan elementni qo'lda o'zgartirma: keyingi chizishda o'zgarishing yo'qoladi yoki xato chiqadi.",
        part: true
      }
    },
    {
      title: "Deklarativ yondashuv",
      body: "**Imperativ** — qanday qilishni qadamma-qadam aytasan (3–4-oydagi DOM kodi). **Deklarativ** — natija qanday bo'lishini aytasan, qolganini React qiladi.",
      analogy: `Taksida: "chapga, 200 metr, o'ngga" — imperativ. "Chorsuga" — deklarativ.`,
      why: `Formula shunday: ko'rinish = f(holat). Holat o'zgarsa, ko'rinish o'zi mos keladi. "Tugmani yashirishni unutdim" kabi xatolar yo'qoladi.`,
      code: `import { useState } from "react";

export default function App() {
  const [kirgan, setKirgan] = useState(false);
  // Ikkala holat ham tasvirlab qo'yilgan, almashtirishni React qiladi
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
  // menyuni ko'rsatishni unutdik
}`,
        good: `<h3>{kirgan ? "Xush kelibsiz" : "Avval kiring"}</h3>`,
        why: "Imperativ kodda har o'zgarishni qo'lda sanaysan va bittasi albatta esdan chiqadi.",
        part: true
      }
    },
    {
      title: "Loyiha yaratish: Vite",
      body: "**Vite** — loyihani yaratib, sinov serverini ishga tushiradigan va saytga yig'ib beradigan tez vosita. Avval [[create-react-app]] ishlatilar edi, u endi tavsiya etilmaydi.",
      analogy: "Tayyor oshxona to'plami: javon, gaz, suv ulangan. Sen faqat ovqat pishirasan.",
      why: "Sinov serverida faylni saqlashing bilan sahifa o'sha zahoti yangilanadi. [[npm run build]] siqilgan [[dist]] papkasini beradi, internetga aynan u joylanadi.",
      code: `npm create vite@latest kitobxon -- --template react
cd kitobxon
npm install
npm run dev        # sinov serveri
npm run build      # joylash uchun dist/ papkasi`,
      lang: "bash",
      result: `  VITE ready in 320 ms

  ➜  Local:   http://localhost:5173/

To'xtatish: Ctrl + C`,
      mistake: {
        lang: "text",
        bad: "index.html ni ikki marta bosib ochish → oq ekran",
        good: "npm run dev → http://localhost:5173 ni ochish",
        why: "React loyiha modullardan iborat, [[file://]] da ishlamaydi. Doim sinov serveri orqali och."
      }
    },
    {
      title: "Fayl tuzilishi, package.json va manifest.json",
      body: `[[index.html]] da bitta bo'sh [[<div id="root">]] bor. [[main.jsx]] shu joyga [[App]] komponentini o'rnatadi.

**package.json** — loyiha pasporti: nomi, paketlari, buyruqlari. **manifest.json** — sayt telefon ekraniga ilova kabi o'rnatilganda kerak bo'ladigan nom, ikonka va ranglar.`,
      analogy: "package.json — retseptdagi masalliqlar ro'yxati. manifest.json — tayyor mahsulot yorlig'i.",
      why: "Yangi loyihaga kirganda birinchi package.json ni o'qi: qaysi kutubxonalar va qaysi buyruqlar borligi shu yerda. manifest ni faqat o'rnatiladigan ilova (**PWA**) qilmoqchi bo'lsang yozasan.",
      code: `kitobxon/
├── index.html            <div id="root"></div>
├── package.json
├── vite.config.js
├── public/               o'zgarmasdan ko'chiriladigan fayllar
│   └── manifest.json     { "name": "Kitobxon", "display": "standalone", ... }
└── src/
    ├── main.jsx          createRoot(document.getElementById("root")).render(<App />)
    ├── App.jsx           asosiy komponent
    └── index.css

package.json:
  "scripts":         { "dev": "vite", "build": "vite build" }
  "dependencies":    saytda kerak bo'ladiganlar (react)
  "devDependencies": faqat ishlab chiqishda (vite)`,
      lang: "text",
      result: `npm run dev  → scripts dagi "dev" ishlaydi
^19.0.0      → 19 ning yangi kichik versiyalariga ruxsat, 20 ga yo'q`,
      mistake: {
        lang: "text",
        bad: `"vite.config.js" va "node_modules" ichini o'zgartirib ko'rish`,
        good: "Ishni src/ ichida boshlash: App.jsx dan",
        why: "node_modules ichidagi o'zgarish keyingi o'rnatishda yo'qoladi."
      }
    },
    {
      title: "Komponentlar, import/export va Fragment",
      body: `Komponent — JSX qaytaradigan funksiya. Odatda har biri alohida faylda: [[export default]] bilan chiqarasan, [[import]] bilan olasan.

Komponent **bitta** ildiz element qaytaradi. Ortiqcha div qo'shmaslik uchun **Fragment** bor: [[<>...</>]].`,
      analogy: "Lego: g'isht, eshik, deraza alohida quyilgan. Uyni ulardan yig'asan, keyin shu eshikni boshqa uyda ham ishlatasan.",
      why: "Blok takrorlansa yoki 50–100 qatordan oshsa, komponentga ajrat. [[key]] kerak bo'lsa, to'liq yozuvi: [[<Fragment key={id}>]].",
      code: `// Sarlavha.jsx da: export default function Sarlavha() ...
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
// main.jsx da: import App from "./App.jsx";`,
        why: "default eksport jingalak qavssiz olinadi. Yana bir xato: [[return]] dan keyin yangi qatorga qavssiz o'tish, unda undefined qaytadi."
      }
    },
    {
      title: "JSX atributlari",
      body: `**JSX** — JavaScript ichida HTML ga o'xshash yozuv. Farqlari:

- [[class]] → [[className]], [[for]] → [[htmlFor]]
- Hodisalar camelCase: [[onClick]], [[onChange]]
- Hamma teg yopiladi: [[<img />]], [[<br />]]
- Qiymat jingalak qavsda: [[width={200}]], [[disabled={true}]]`,
      analogy: "Lahja: til o'sha, lekin ba'zi so'zlar boshqacha aytiladi.",
      why: "class va for JavaScript da band so'zlar, shuning uchun nomi boshqa. [[aria-label]] va [[data-id]] esa chiziqcha bilan o'z holicha qoladi.",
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
        why: "onClick ga matn emas, funksiya beriladi. [[onClick={yubor()}]] ham xato: funksiya chizish paytida ishlab ketadi.",
        part: true
      }
    },
    {
      title: "JSX ichida JavaScript (interpolation)",
      body: `Jingalak qavs ichiga istalgan **ifoda** (qiymat beradigan kod) yoziladi: o'zgaruvchi, hisob, ternary, map, funksiya chaqiruvi. [[if]] va [[for]] ifoda emas, ular return dan oldin yoziladi.

false, null, undefined ekranda ko'rinmaydi, 0 esa ko'rinadi.`,
      analogy: `Shablon xat: "Hurmatli ____". Qavslar — to'ldiriladigan bo'sh joylar.`,
      why: "JSX dagi qiymatlar o'zi himoyalangan: foydalanuvchi matni HTML bo'lib bajarilmaydi, textContent kabi.",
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
        why: "Savat bo'sh bo'lsa, [[0 && ...]] natijasi 0 va u ekranga chiqib qoladi. Aniq true/false shart yoz.",
        part: true
      }
    },
    {
      title: "Rasm ulash, inline CSS va Sass",
      body: `Rasm ikki yo'l bilan ulanadi: [[src/assets]] dan import qilib yoki [[public/]] dan [[/rasm.jpg]] deb. Import qilingan rasm yo'li yig'ishda tekshiriladi.

Inline stil — **obyekt**: [[style={{ fontSize: 20 }}]]. Tashqi qavs — JSX, ichkisi — obyekt. Sass uchun [[npm install -D sass]] yetadi, keyin [[.scss]] ni import qilasan (eski darslardagi [[node-sass]] kerak emas).`,
      analogy: "Import qilingan rasm — ro'yxatdan o'tgan yuk: yo'qolsa, darhol xabar beriladi. public dagisi — yo'l chetiga qo'yilgan: bormi-yo'qmi, hech kim tekshirmaydi.",
      why: "Komponent rasmlari uchun import, favicon va manifest uchun public. Inline stilni faqat hisoblanadigan qiymatga ishlat (progress eni).",
      code: `// import tog from "./assets/tog.jpg";      // Vite loyihasida shunday
// import "./App.scss";                     // sass o'rnatilgan bo'lsa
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
        why: "src dagi matn yo'l yig'ilgandan keyin noto'g'ri bo'lib qoladi. style esa matn emas, obyekt oladi: matn bersang, React xato tashlaydi.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Vizitka komponenti: ism, kasb va rasm. Uni App da uch marta ishlat.",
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
      note: "Hozircha uchalasi bir xil. Keyingi darsda props bilan har biriga boshqa ma'lumot berasan."
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: `Shu HTML ni JSX ga o'tkaz: [[<label for="q" class="a">Qidir</label><input id="q" maxlength="5"><br><p style="color: red; font-size: 14px">Xato</p>]].`,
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
      task: `Hafta kunlari ro'yxatini chiz: bugungi kun qalin, dam olish kunlari boshqa rangda, bo'sh ro'yxatda "Kunlar yo'q" chiqsin.`,
      solution: `const kunlar = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba"];

export default function Hafta() {
  const bugun = (new Date().getDay() + 6) % 7;     // yakshanba 0 dan 6 ga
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
      note: "if return dan oldin turibdi, JSX ichida esa ternary ishlatildi."
    }
  ],
  homework: {
    task: "Vite bilan loyiha yarat va 1-oydagi shaxsiy sahifangni React komponentlariga bo'lib qayta yig'.",
    checklist: [
      "Vite bilan yaratilgan, create-react-app emas",
      "Kamida 5 ta komponent alohida faylda",
      "Takrorlanadigan ro'yxat map bilan chizilgan",
      "Konsolda ogohlantirish yo'q",
      "node_modules repoda yo'q"
    ]
  },
  quiz: [
    {
      q: "Komponent nomi qanday boshlanadi?",
      options: [
        ["Katta harf bilan", "Aks holda HTML teg deb qaraladi."],
        ["Kichik harf bilan", "[[<karta />]] noma'lum teg bo'ladi."],
        ["use bilan", "Bu hooklar uchun."]
      ],
      answer: 0
    },
    {
      q: "Virtual DOM nima uchun kerak?",
      options: [
        ["Farqni topib, haqiqiy DOM da faqat shuni o'zgartirish uchun", "Ortiqcha o'zgarish kamayadi."],
        ["CSS yozmaslik uchun", "CSS baribir kerak."],
        ["Internetni tezlashtirish uchun", "Aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "JSX ichida nima yozib bo'lmaydi?",
      options: [
        ["[[if]] buyrug'i", "Ifoda emas, ternary yoki && ishlat."],
        ["[[map]]", "U qiymat qaytaradi."],
        ["Ternary", "U ham ifoda."]
      ],
      answer: 0
    },
    {
      q: "Bugun yangi React loyiha qanday yaratiladi?",
      options: [
        ["Vite bilan", "Yoki Next.js bilan."],
        ["create-react-app bilan", "U eskirgan."],
        ["index.html ni nusxalab", "Yig'uvchi vosita kerak."]
      ],
      answer: 0
    },
    {
      q: "[[<>...</>]] nima?",
      options: [
        ["Fragment: ortiqcha elementsiz guruhlash", "DOM da iz qoldirmaydi."],
        ["Bo'sh div", "div yaratilmaydi."],
        ["Xato yozuv", "To'g'ri yozuv."]
      ],
      answer: 0
    }
  ],
  recap: "React ilovasi — komponentlar daraxti. Vite bilan yarat, katta harfli funksiya JSX qaytarsin, jingalak qavsda ifoda yoz.",
  links: [
    ["React: Quick Start", "https://react.dev/learn"],
    ["Vite", "https://vite.dev/guide/"],
    ["Node.js", "https://nodejs.org/en"]
  ],
  terms: [
    ["npm", "Paketlar ombori va o'rnatuvchisi."],
    ["SPA", "Bitta sahifali ilova."],
    ["React", "Komponentlardan interfeys yig'adigan kutubxona."],
    ["komponent", "JSX qaytaradigan, qayta ishlatiladigan funksiya."],
    ["Virtual DOM", "DOM ning yengil JavaScript nusxasi."],
    ["deklarativ", "Natijani tasvirlab, bajarilishini vositaga qoldirish."],
    ["Vite", "Loyiha yaratish va yig'ish vositasi."],
    ["JSX", "JavaScript ichidagi HTML ga o'xshash yozuv."],
    ["Fragment", "Ortiqcha elementsiz guruhlash."],
    ["package.json", "Loyiha paketlari va buyruqlari ro'yxati."],
    ["manifest.json", "O'rnatiladigan ilova haqida ma'lumot."],
    ["PWA", "Telefonga ilova kabi o'rnatiladigan sayt."],
    ["dependency", "Loyiha ishlashi uchun kerak bo'lgan paket."]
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
  title: "Asoslar: props va state",
  summary: "Komponentlarga ma'lumot berasan, ularni jonlantirasan va birinchi Todo ilovani yozasan.",
  goals: [
    "Boshqaning React loyihasini ishga tushirasan",
    "Loyihani internetga joylaysan",
    "Props, standart qiymat va children ishlatasan",
    "useState bilan holat saqlaysan",
    "Todo ilova yozasan"
  ],
  sections: [
    {
      title: "Tayyor loyihani klonlab ishlatish",
      body: "Repoda [[node_modules]] bo'lmaydi, shuning uchun uch qadam: clone, install, dev. Kerakli Node versiyasi va maxfiy sozlamalar README da yozilgan bo'ladi.",
      analogy: "Yig'iladigan mebelni ko'chirib keltirding: qutida yo'riqnoma (package.json) bor, detallarni (paketlarni) esa do'kondan olasan.",
      why: "Ishga kirgan birinchi kuning aynan shundan boshlanadi. [[.env.example]] fayli bo'lsa, uni [[.env]] ga nusxalab, qiymatlarini to'ldirasan. Ishonmagan repongda install qilma: paketlar kompyuteringda kod ishga tushirishi mumkin.",
      code: `git clone https://github.com/JAMOA/kitobxon.git
cd kitobxon
npm install
cp .env.example .env      # bo'lsa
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
        why: `"vite is not recognized" yoki "Cannot find module" deyarli doim npm install unutilganini bildiradi.`
      }
    },
    {
      title: "Deploy",
      body: "React loyihani hostingga joylashda ikki narsa muhim: yig'ish buyrug'i [[npm run build]] va natija papkasi [[dist]]. Netlify va Vercel ularni Vite loyihada o'zi topadi.",
      analogy: "Kitobning qoralamasini emas, bosmadan chiqqan nusxasini do'konga qo'yasan. src — qoralama, dist — bosma.",
      why: "Sahifalar React Router bilan qilingan bo'lsa, [[/kitoblar]] ni yangilaganda 404 chiqadi. Netlify uchun [[public/_redirects]] fayliga [[/* /index.html 200]] yozasan.",
      code: `npm run build
npm run preview      # yig'ilganini joylashdan oldin ko'rish`,
      lang: "bash",
      result: `dist/index.html                 0.46 kB
dist/assets/index-DkP2x.css     1.39 kB
dist/assets/index-B8fLw.js    143.20 kB │ gzip: 46.10 kB
✓ built in 1.02s

Netlify sozlamasi:  Build command: npm run build
                    Publish directory: dist`,
      mistake: {
        lang: "text",
        bad: "Publish directory: src",
        good: "Publish directory: dist",
        why: "Brauzer JSX ni tushunmaydi. src ni joylasang, oq ekran chiqadi."
      }
    },
    {
      title: "Papkalar tuzilishi",
      body: `React qat'iy tartib talab qilmaydi, lekin shu tuzilish keng tarqalgan:

- [[components/]] — tugma, karta kabi umumiy bo'laklar
- [[pages/]] — sahifalar
- [[assets/]] — [[images]], [[fonts]], ikonkalar
- [[hooks/]] — o'z hooklaring
- [[lib/]] yoki [[utils/]] — React ga bog'liq bo'lmagan yordamchilar, API`,
      analogy: "Uy: oshxona anjomlari oshxonada, asboblar garajda. Kelgan mehmon ham qidirgan narsasini topadi.",
      why: "5 ta fayl bo'lsa, papkaga bo'lish shart emas. Fayl ko'paygach, bir ishga tegishli fayllarni yonma-yon saqla: [[features/savat/]].",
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
        bad: `components/ ichida 80 ta aralash fayl:
Button.jsx, api.js, HomePage2.jsx, test.jsx`,
        good: `components/  faqat umumiy bo'laklar
pages/       sahifalar
lib/         api.js`,
        why: "Fayl nomi ham muhim: komponent [[PascalCase.jsx]], yordamchi [[camelCase.js]]."
      }
    },
    {
      title: "Props, standart qiymat va children",
      body: `**Props** (properties) — otadan bolaga beriladigan ma'lumot. Bola uni faqat o'qiydi, o'zgartirmaydi. Destructuring bilan olinadi, standart qiymat ham shu yerda yoziladi.

[[children]] — komponent teglari **orasiga** yozilgan narsa.`,
      analogy: `Props — funksiya argumentlari: bitta "tabriknoma" qolipiga har safar boshqa ism yozasan. children — konvert ichiga solingan xat: konvert ichida nima borligini bilmaydi.`,
      why: `Bir xil komponentni har xil ma'lumot bilan ishlatish uchun. children — karta, modal, sahifa qobig'i kabi "idish" komponentlarga. Avvalgi [[defaultProps]] funksiyali komponentlarda endi ishlamaydi.`,
      code: `function Tugma({ matn, turi = "oddiy", onBos }) {      // standart qiymat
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
  soni = soni + 1;          // props ni o'zgartirish
  return <b>{soni}</b>;
}`,
        good: `function Hisob({ soni }) {
  const keyingi = soni + 1;
  return <b>{keyingi}</b>;
}`,
        why: "Props — otaning mulki. Bola o'zgartirmoqchi bo'lsa, otadan kelgan funksiyani chaqiradi ([[onOzgar(yangi)]])."
      }
    },
    {
      title: "useState",
      body: `**State** (holat) — komponent eslab qoladigan va o'zgarsa ekranni yangilaydigan ma'lumot. [[const [soni, setSoni] = useState(0)]]: birinchisi hozirgi qiymat, ikkinchisi o'zgartiruvchi.

[[use]] bilan boshlangan maxsus funksiyalar **hook** (ilgak) deyiladi.`,
      analogy: "Doskadagi hisob: o'yinchi gol ursa, tabloni yangilaysan va hamma ko'radi. Qog'ozga yozib qo'ysang (oddiy o'zgaruvchi), hech kim bilmaydi.",
      why: "Eski qiymatga bog'liq o'zgarishda funksiya ber: [[setSoni((s) => s + 1)]]. Massiv va obyektni o'zgartirma, yangisini yarat.",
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
setUser(user);            // manzil o'sha: qayta chizilmaydi`,
        good: "setUser({ ...user, yosh: 21 });",
        why: `React eski va yangi qiymatni manzil bo'yicha solishtiradi. Bir xil obyekt qaytsa, "hech narsa o'zgarmadi" deb o'ylaydi.`,
        part: true
      }
    },
    {
      title: "Todo ilova",
      body: `O'rganganlaringni birlashtiramiz: state otada, qator alohida komponentda, bola otaga funksiya orqali xabar beradi.

E'tibor ber: DOM ga umuman tegmadik. Faqat massivni almashtiramiz, qolganini React qiladi.`,
      analogy: `Boshliq (App) ro'yxatni yuritadi, xodimlar (Qator) faqat "shu tugadi" deb xabar beradi.`,
      why: "Har qanday ro'yxatli ilova shu qolipda: qo'shish — spread, o'chirish — filter, o'zgartirish — map. Ularni ko'r-ko'rona yozadigan darajaga yetkaz.",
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
const [qolgan, setQolgan] = useState(0);   // qo'lda moslab turish kerak`,
        good: `const [ishlar, setIshlar] = useState([]);
const qolgan = ishlar.filter((i) => !i.bajarildi).length;`,
        why: "Boshqa state dan hisoblab chiqarsa bo'ladigan narsani state qilma: ikkisi bir kun kelib mos kelmay qoladi.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "[[Avatar]] komponenti: [[ism]], [[olcham]] (standart 48) va ixtiyoriy [[rasm]]. Rasm bo'lmasa, ismning bosh harfi chiqsin.",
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
      task: "Hisoblagich: 0 dan past tushmasin, 10 dan oshmasin, chegarada tugma o'chsin. Qadam props orqali berilsin.",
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
      task: "Akkordeon: bir vaqtda faqat bittasi ochiq. State qayerda turishi kerak?",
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
      note: `State otada: "qaysi biri ochiq" degan savolga faqat ota javob bera oladi. Har bandda alohida bo'lsa, ular bir-biridan bexabar qoladi.`
    }
  ],
  homework: {
    task: `Todo ilovani kengaytir: tahrirlash, "hammasi / bajarilgan / qolgan" filtri, hammasini tozalash. Netlify ga joyla.`,
    checklist: [
      "Qator alohida komponent",
      "State faqat zarur joyda, hisoblanadiganlar state emas",
      "Massiv va obyekt hech qayerda to'g'ridan-to'g'ri o'zgartirilmagan",
      "Har elementda barqaror key bor",
      "Sayt ishlab turibdi, dist repoda yo'q"
    ]
  },
  quiz: [
    {
      q: "Props va state farqi?",
      options: [
        ["Props otadan keladi, state komponentniki", "Props ni bola o'zgartirmaydi."],
        ["Farqi yo'q", "Egasi boshqa."],
        ["State faqat son bo'ladi", "Istalgan tur bo'lishi mumkin."]
      ],
      answer: 0
    },
    {
      q: "[[children]] nima?",
      options: [
        ["Komponent teglari orasiga yozilgan mazmun", "[[<Karta>shu yer</Karta>]]."],
        ["Bola komponentlar soni", "Bu son emas."],
        ["Maxsus hook", "Bu oddiy prop."]
      ],
      answer: 0
    },
    {
      q: "State dagi massivga element qo'shish?",
      options: [
        ["[[setX([...x, yangi])]]", "Yangi massiv, React farqni ko'radi."],
        ["[[x.push(yangi)]]", "Ekran yangilanmaydi."],
        ["[[x = [...x, yangi]]]", "const ga qayta yozib bo'lmaydi."]
      ],
      answer: 0
    },
    {
      q: `"vite is not recognized" xatosi?`,
      options: [
        ["npm install qilinmagan", "Paketlar yo'q."],
        ["Internet sekin", "O'rnatilgan bo'lsa, internet kerak emas."],
        ["React eskirgan", "Aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "[[setSoni(soni + 1)]] uch marta ketma-ket. Natija?",
      options: [
        ["Bittaga oshadi", "Uchalasi ham eski soni ni ko'radi."],
        ["Uchtaga oshadi", "Buning uchun [[(s) => s + 1]] kerak."],
        ["Xato chiqadi", "Xato emas, kutilmagan natija."]
      ],
      answer: 0
    }
  ],
  recap: "Props yuqoridan pastga, xabar funksiya orqali yuqoriga. State ni nusxa bilan yangila. Hisoblab bo'ladigan narsani state qilma.",
  links: [
    ["React: Props", "https://react.dev/learn/passing-props-to-a-component"],
    ["React: State", "https://react.dev/learn/state-a-components-memory"],
    ["Vite: Deploy", "https://vite.dev/guide/static-deploy"]
  ],
  terms: [
    ["props", "Otadan bolaga beriladigan ma'lumot."],
    ["children", "Komponent teglari orasidagi mazmun."],
    ["state", "Komponent eslab qoladigan, o'zgarsa ekran yangilanadigan ma'lumot."],
    ["hook", "use bilan boshlanadigan maxsus React funksiyasi."],
    ["build", "Kodni saytga joylash uchun yig'ish."],
    ["dist", "Yig'ilgan tayyor fayllar papkasi."],
    ["PascalCase", "Har so'zi katta harfli nomlash usuli."],
    [".env", "Muhitga bog'liq sozlamalar fayli."]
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
  title: "useRef va useState",
  summary: "Elementga to'g'ridan-to'g'ri murojaat qilasan, komponentlarni bir-biri bilan gaplashtirasan va ikki tilli ilova yasaysan.",
  goals: [
    "useRef ni qachon ishlatishni bilasan",
    "State ni umumiy otaga ko'tarasan",
    "Controlled va uncontrolled maydonni farqlaysan",
    "key nima uchun kerakligini ko'rsatasan",
    "Ikki tilli ilova yozasan"
  ],
  sections: [
    {
      title: "useRef",
      body: `[[useRef]] — qayta chizishlar orasida saqlanadigan, lekin o'zgarsa ekranni **yangilamaydigan** quti. Qiymati [[ref.current]] da.

Ikki ishlatilishi: DOM elementini ushlash (focus, scroll, video) va taymer id si kabi ko'rinmas qiymatni saqlash.`,
      analogy: "State — devordagi tablo: o'zgarsa, hamma ko'radi. Ref — cho'ntakdagi qog'oz: o'zing uchun yozib qo'yasan, hech kim sezmaydi.",
      why: `Ekranda ko'rinadigan narsa — state. Ko'rinmaydigan yordamchi qiymat yoki element bilan "imperativ" ish — ref.`,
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
        why: "ref o'zgarganda qayta chizilmaydi, shuning uchun tugmadagi raqam 0 ligicha qoladi.",
        part: true
      }
    },
    {
      title: "forwardRef va ref props",
      body: `O'z komponentingga ref berish kerak bo'lsa, u ichidagi elementga uzatiladi. React 19 da [[ref]] oddiy prop: [[function Maydon({ ref, ...props })]].

Avval buning uchun [[forwardRef]] bilan o'rash kerak edi. Eski loyihalarda uni ko'p uchratasan.`,
      analogy: "Pochta: xatni qabulxonaga berasan, qabulxona uni kerakli xonaga uzatadi.",
      why: "O'z input, tugma yoki modal komponenting bo'lsa va ota unga focus berishi kerak bo'lsa.",
      code: `import { useRef } from "react";

function Maydon({ nomi, ref, ...qolgani }) {          // React 19
  return (
    <label>
      {nomi} <input ref={ref} {...qolgani} />
    </label>
  );
}
/* React 18 va oldingi kodda:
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
        why: "ref ni qabul qilib, ichki elementga ulamasang, ota bo'sh ref oladi."
      }
    },
    {
      title: "Komponentlararo ma'lumot almashish",
      body: `Ma'lumot faqat pastga, props orqali oqadi. Ikki aka-uka komponentga bitta ma'lumot kerak bo'lsa, state ni eng yaqin **umumiy otaga ko'tarasan** (lifting state up).

Yuqoriga esa funksiya orqali xabar beriladi.`,
      analogy: "Ikki farzand bir-biriga gap yetkazolmayapti: ikkalasi ham onasiga aytadi, onasi ikkinchisiga yetkazadi.",
      why: "Qidiruv maydoni va ro'yxat, savat tugmasi va savat ikonkasi. Agar oradagi qavatlar ko'payib ketsa, Context (6-dars) kerak bo'ladi.",
      code: `import { useState } from "react";

function Qidiruv({ qiymat, onOzgar }) {
  return <input value={qiymat} onChange={(e) => onOzgar(e.target.value)} aria-label="Qidirish" placeholder="Qidirish" />;
}
function Royxat({ bandlar }) {
  if (bandlar.length === 0) return <p>Topilmadi</p>;
  return <ul>{bandlar.map((b) => <li key={b}>{b}</li>)}</ul>;
}
export default function App() {
  const [q, setQ] = useState("");                    // umumiy ota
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
  const [mos, setMos] = useState(bandlar);   // birinchi props da qotib qoladi
  return <p>{mos.length}</p>;
}`,
        good: `function Royxat({ bandlar }) {
  return <p>{bandlar.length}</p>;
}`,
        why: "useState boshlang'ich qiymatni faqat bir marta oladi. Props ni state ga nusxalasang, u keyin yangilanmaydi."
      }
    },
    {
      title: "Controlled va uncontrolled, stateless va stateful",
      body: `**Controlled** — maydon qiymati state da: [[value]] va [[onChange]]. **Uncontrolled** — maydonning o'zida, kerak paytda ref yoki FormData bilan o'qiladi: [[defaultValue]].

**Stateful** komponentda state bor, **stateless** — faqat props ni chizadi. Ikkinchisini tekshirish va qayta ishlatish oson.`,
      analogy: "Controlled — har harfni sen yozib berayotgan kotib: istasang tuzatasan. Uncontrolled — odam o'zi yozadi, oxirida qog'ozni olasan.",
      why: "Jonli tekshiruv, qidiruv, tugmani o'chirish kerak bo'lsa controlled. Oddiy yuboriladigan forma uchun uncontrolled qisqaroq. File input doim uncontrolled.",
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
        why: `onChange bo'lmasa, maydonga yozib bo'lmaydi: React har safar eski qiymatni qaytarib qo'yadi. Boshlang'ich state ni ham [[""]] qil, undefined emas.`,
        part: true
      }
    },
    {
      title: "list va key",
      body: `[[key]] — ro'yxat elementining doimiy belgisi. React qayta chizishda "bu o'sha elementmi?" deb aynan key ga qaraydi. U bir ro'yxat ichida noyob va barqaror bo'lsin: ma'lumotning [[id]] si.`,
      analogy: "Garderobdagi jeton: paltolar joyi almashsa ham, jeton raqami bo'yicha seniki topiladi. Joy tartibiga qarab olsang, birovnikini kiyib ketasan.",
      why: "Indeksni faqat hech qachon o'zgarmaydigan ro'yxatda ishlatish mumkin. [[Math.random()]] esa eng yomoni: har safar hammasi qaytadan yaratiladi va yozilgan matn yo'qoladi. key ni ataylab o'zgartirish — komponentni nolga qaytarish usuli.",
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
        why: "Tasodifiy key har chizishda yangi. React eski elementni o'chirib, yangisini yaratadi: focus va yozilgan matn yo'qoladi.",
        part: true
      }
    },
    {
      title: "Ikki tilli sayt (localization)",
      body: `**Localization** (l10n) — saytni til va mintaqaga moslash. G'oya: matnlar kodda emas, lug'at obyektida. Kalit bir xil, qiymat tilga qarab.

Katta loyihada [[react-i18next]] ishlatiladi: ko'plik, sana, fayldan yuklash tayyor.`,
      analogy: "Film subtitri: tasvir bitta, tagidagi matn tanlangan tilda almashadi.",
      why: "Son va sanani [[Intl]] orqali chiqar: formati ham tilga bog'liq. Sahifa [[lang]] atributini ham almashtir. Matn uzunligi tillarda farq qiladi, dizaynda joy qoldir.",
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
        why: "Har matnga ternary yozsang, uchinchi til qo'shilganda yuzlab joyni o'zgartirasan. Lug'atga esa bitta obyekt qo'shiladi.",
        part: true
      }
    },
    {
      title: "Todos ilova va Vite sozlamasi",
      body: `Todo ni endi saqlanadigan qilamiz: boshlang'ich qiymatni funksiya bilan beramiz ([[useState(() => oqi())]]), shunda localStorage faqat bir marta o'qiladi.

**Vite** da [[vite.config.js]] orqali sozlaysan: masalan [[@]] qisqartma yo'li. Muhit o'zgaruvchilari [[VITE_]] bilan boshlanadi va [[import.meta.env.VITE_API]] orqali o'qiladi.`,
      analogy: "Do'konni yopishda hisobni daftarga yozib qo'yasan, ertalab bir marta o'qib, ishni davom ettirasan.",
      why: "Boshlang'ich qiymat og'ir hisob bo'lsa, doim funksiya ber. VITE_ o'zgaruvchilari brauzerga tushadi: maxfiy kalit yozma.",
      code: `import { useState } from "react";

const KALIT = "todos";
const oqi = () => JSON.parse(localStorage.getItem(KALIT) ?? '[{"id":1,"matn":"Vite ni o\\'rnatish"}]');

export default function App() {
  const [todos, setTodos] = useState(oqi);          // funksiyaning o'zi beriladi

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
        bad: "const [todos, setTodos] = useState(oqi());   // har chizishda o'qiydi",
        good: "const [todos, setTodos] = useState(oqi);",
        why: "[[oqi()]] deb yozsang, natija faqat birinchi safar kerak bo'lsa ham, funksiya har chizishda qaytadan ishlaydi.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: `Sahifa ochilganda qidiruv maydoniga o'zi focus tushsin va "Tozalash" bosilganda yana focus qaytsin.`,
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
      task: "Harorat o'giruvchi: Selsiy va Farengeyt maydonlari. Birini yozsang, ikkinchisi yangilansin. State bitta bo'lsin.",
      solution: `import { useState } from "react";

export default function Harorat() {
  const [c, setC] = useState("");                       // faqat Selsiy saqlanadi
  const f = c === "" ? "" : String(Math.round((Number(c) * 9 / 5 + 32) * 10) / 10);
  return (
    <>
      <label>°C <input type="number" value={c} onChange={(e) => setC(e.target.value)} /></label>
      <label>°F <input type="number" value={f} onChange={(e) =>
        setC(e.target.value === "" ? "" : String(Math.round((Number(e.target.value) - 32) * 5 / 9 * 10) / 10))} /></label>
    </>
  );
}`,
      note: "Ikki state bo'lganda ular aylana bo'lib bir-birini yangilab qolishi mumkin edi. Bitta manba bo'lsa, ikkinchisi hisoblanadi."
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "Ko'p bosqichli forma: 1-qadam ism, 2-qadam telefon, 3-qadam tasdiqlash. Orqaga qaytganda yozilganlar saqlansin.",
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
      note: "Ma'lumot otada bitta obyektda, shuning uchun qadam almashganda yo'qolmaydi. key har qadamda yangi maydon yaratib, autoFocus ni ishlatadi."
    }
  ],
  homework: {
    task: "Todos ilovasini ikki tilli qil: til tanlovi va ishlar saqlansin, qidiruv maydoni bo'lsin, qo'shilgandan keyin focus maydonga qaytsin.",
    checklist: [
      "Matnlar lug'at faylida, kodda emas",
      "Til va ishlar localStorage da",
      "Hamma maydonda label yoki aria-label bor",
      "key sifatida id ishlatilgan",
      "@ qisqartmasi sozlangan"
    ]
  },
  quiz: [
    {
      q: "ref.current o'zgarsa nima bo'ladi?",
      options: [
        ["Ekran yangilanmaydi", "Ko'rinadigan narsa uchun state kerak."],
        ["Komponent qayta chiziladi", "Bu state xususiyati."],
        ["Xato chiqadi", "Xato emas."]
      ],
      answer: 0
    },
    {
      q: "Ikki aka-uka komponentga bitta qiymat kerak. State qayerda?",
      options: [
        ["Umumiy otada", "Ikkalasiga props bo'lib tushadi."],
        ["Birinchisida", "Ikkinchisi yetolmaydi."],
        ["Ikkalasida ham", "Ular bir-biriga mos kelmay qoladi."]
      ],
      answer: 0
    },
    {
      q: "key uchun eng yaxshi tanlov?",
      options: [
        ["Ma'lumotning id si", "Barqaror va noyob."],
        ["Indeks", "Tartib o'zgarsa, adashadi."],
        ["Math.random()", "Har chizishda yangidan yaratiladi."]
      ],
      answer: 0
    },
    {
      q: "[[<input value={x} />]] ga yozib bo'lmayapti. Nega?",
      options: [
        ["onChange yo'q", "State o'zgarmaydi, qiymat qaytib qoladi."],
        ["type yo'q", "Standart text ishlaydi."],
        ["ref yo'q", "Controlled maydonga ref kerak emas."]
      ],
      answer: 0
    },
    {
      q: "React 19 da ref ni komponentga qanday uzatasan?",
      options: [
        ["Oddiy prop sifatida", "forwardRef endi shart emas."],
        ["Umuman mumkin emas", "Mumkin."],
        ["Faqat class orqali", "Class kerak emas."]
      ],
      answer: 0
    }
  ],
  recap: "Ko'rinadigani state, ko'rinmaydigani ref. Umumiy ma'lumotni otaga ko'tar. key — id. Matnlarni lug'atga chiqar.",
  links: [
    ["React: useRef", "https://react.dev/reference/react/useRef"],
    ["React: Umumiy state", "https://react.dev/learn/sharing-state-between-components"],
    ["React: Ro'yxatlar", "https://react.dev/learn/rendering-lists"],
    ["react-i18next", "https://react.i18next.com/"]
  ],
  terms: [
    ["useRef", "Ekranni yangilamaydigan, saqlanadigan quti."],
    ["forwardRef", "ref ni ichkariga uzatishning eski usuli."],
    ["lifting state up", "State ni umumiy otaga ko'tarish."],
    ["controlled", "Qiymati state da turadigan maydon."],
    ["uncontrolled", "Qiymati o'zida turadigan maydon."],
    ["stateful / stateless", "State i bor va yo'q komponent."],
    ["key", "Ro'yxat elementining doimiy belgisi."],
    ["localization", "Saytni til va mintaqaga moslash."]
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
  summary: "Murakkab holatni bitta joydan boshqarasan va React qachon qayta chizishini aniq bilasan.",
  goals: [
    "Render va re-render ni tushuntirasan",
    "Hook qoidalarini aytasan",
    "Reducer yozasan",
    "useState va useReducer dan birini asoslab tanlaysan"
  ],
  sections: [
    {
      title: "State va re-render",
      body: `**Render** — React komponent funksiyasini chaqirib, natijani solishtirishi. **Re-render** uch holatda bo'ladi: state o'zgardi, ota qayta chizildi, ishlatilgan context o'zgardi.

State — "surat": bitta render ichida u o'zgarmaydi. [[setX]] keyingi render uchun buyurtma beradi.`,
      analogy: "Fotoalbom: har render — yangi surat. Suratdagi odam qimirlamaydi, yangi holatni ko'rish uchun yangi surat kerak.",
      why: "set dan keyin darhol [[console.log(soni)]] eski qiymatni ko'rsatadi, bu xato emas. Bir hodisadagi bir nechta set birlashtirilib, bitta render bo'ladi (**batching**).",
      code: `import { useRef, useState } from "react";

export default function App() {
  const [soni, setSoni] = useState(0);
  const [jurnal, setJurnal] = useState("");
  const render = useRef(0);
  render.current++;

  function bos() {
    setSoni(soni + 1);
    setJurnal(\`set dan keyin ham soni = \${soni}\`);   // ikki set, bitta render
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
  setN(n + 1);              // cheksiz render
  return <p>{n}</p>;
}`,
        good: `function App() {
  const [n, setN] = useState(0);
  return <button type="button" onClick={() => setN(n + 1)}>{n}</button>;
}`,
        why: `Chizish paytida state ni o'zgartirsang, u yana chizadi, yana o'zgartiradi... "Too many re-renders" xatosi chiqadi. set faqat hodisa yoki effekt ichida.`,
        part: true
      }
    },
    {
      title: "Hook qoidalari",
      body: `Ikki qoida bor:

- Hook faqat komponentning **eng yuqori qavatida** chaqiriladi: if, sikl, ichki funksiya yoki erta return dan keyin emas
- Faqat React komponenti yoki boshqa hook ichida

Sababi: React hooklarni nomi bilan emas, **chaqirilish tartibi** bilan ajratadi.`,
      analogy: `Navbatda raqamsiz turgan odamlar: "uchinchi turgan odam — Ali". Birinchi odam ketib qolsa, uchinchi endi boshqa odam.`,
      why: "[[eslint-plugin-react-hooks]] bu xatolarni o'zi ko'rsatadi, Vite qolipida tayyor turadi. Uning ogohlantirishini o'chirma.",
      code: `import { useState } from "react";

export default function App() {
  const [kirgan, setKirgan] = useState(false);   // 1-hook
  const [ism, setIsm] = useState("Ali");         // 2-hook: doim chaqiriladi

  if (!kirgan) {                                  // shart hooklardan keyin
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
        why: "Shart ichida hook ba'zan chaqiriladi, ba'zan yo'q. Tartib siljiydi va React boshqa hookning qiymatini berib yuboradi.",
        part: true
      }
    },
    {
      title: "useReducer",
      body: `[[const [state, dispatch] = useReducer(reducer, boshlangich)]]. **Reducer** — [[(state, action) => yangiState]] ko'rinishidagi sof funksiya. **Action** — nima bo'lganini aytadigan obyekt: [[{ type: "qosh", nomi: "Non" }]]. **Dispatch** — action ni yuborish.`,
      analogy: `Oshxonaga buyurtma: ofitsiant faqat "3-stolga osh" degan qog'oz (action) beradi. Qanday pishirishni oshpaz (reducer) biladi.`,
      why: "O'zgarish qoidalari bitta funksiyada to'planadi: komponent soddalashadi, reducerni esa React siz ham tekshirish mumkin. Redux ham aynan shu g'oyada.",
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
        why: "Reducer sof bo'lsin: eski state ni o'zgartirma, so'rov yuborma, vaqt yoki tasodifiy son olma. Bir xil kirishga bir xil javob."
      }
    },
    {
      title: "useReducer va useState taqqoslash",
      body: `[[useState]] — oddiy va mustaqil qiymatlar uchun. [[useReducer]] — bir-biriga bog'liq bir necha qiymat yoki ko'p turdagi o'zgarish bo'lsa.

Belgi: bitta hodisada 3–4 ta set yozayotgan bo'lsang, reducer vaqti keldi.`,
      analogy: "Chiroqni yoqish uchun tugma yetadi. Butun uyning elektr tarmog'iga esa boshqaruv paneli kerak.",
      why: `Yuklanish holatini reducer bilan yozsang, "ham yuklanmoqda, ham xato" degan imkonsiz holat bo'lmaydi: holat doim bittasi.`,
      code: `// Reducer oddiy funksiya: React siz ham tekshiriladi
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
setXato(null);       // bittasini unutsang, holat buziladi`,
        good: `dispatch({ type: "keldi", data: d });`,
        why: "Reducer bitta action bilan hamma bog'liq maydonni birga o'zgartiradi, unutib bo'lmaydi.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Svetofor: qizil → yashil → sariq → qizil. useReducer bilan, action kerak emas.",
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
      task: "Bir nechta maydonli forma uchun reducer yoz: maydon o'zgarishi, xatolar va tozalash.",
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
      note: "Bitta [[yoz]] funksiyasi hamma maydonga yetadi: name — kalit."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: `Istalgan reducerga "bekor qilish / qaytarish" (undo / redo) qo'shadigan [[tarixli(reducer)]] yoz.`,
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
      note: "Reducerni qabul qilib, reducer qaytaradigan funksiya: 4-oydagi higher-order g'oyasi."
    }
  ],
  homework: {
    task: "Savat ilovasini useReducer ga o'tkaz: qo'shish, kamaytirish, o'chirish, promokod, tozalash. Reducer alohida faylda bo'lsin.",
    checklist: [
      "Reducer sof, eski state o'zgarmaydi",
      "Har amal uchun kamida bitta konsol tekshiruvi yozilgan",
      "Noma'lum action xato beradi",
      "Hooklar hech qayerda shart ichida emas",
      "Jami narx state emas, hisoblanadi"
    ]
  },
  quiz: [
    {
      q: "[[setSoni(5)]] dan keyingi qatorda soni?",
      options: [
        ["Hali eski qiymat", "State shu render uchun surat."],
        ["5", "5 keyingi renderda bo'ladi."],
        ["undefined", "Eski qiymat saqlanib turadi."]
      ],
      answer: 0
    },
    {
      q: "Hook ni if ichida chaqirsa bo'ladimi?",
      options: [
        ["Yo'q", "React tartibga tayanadi."],
        ["Ha, shart true bo'lsa", "Tartib buziladi."],
        ["Faqat useState ni", "Hamma hookka bir xil qoida."]
      ],
      answer: 0
    },
    {
      q: "Reducer nima qaytarishi kerak?",
      options: [
        ["Yangi state", "Eskisini o'zgartirmasdan."],
        ["Action", "Action kirishda keladi."],
        ["Hech narsa", "Unda state undefined bo'lib qoladi."]
      ],
      answer: 0
    },
    {
      q: `"Too many re-renders" sababi?`,
      options: [
        ["Chizish paytida set chaqirilgan", "Masalan [[onClick={setN(1)}]]."],
        ["Komponent juda katta", "Hajmga bog'liq emas."],
        ["key yo'q", "Bu boshqa ogohlantirish."]
      ],
      answer: 0
    },
    {
      q: "useReducer qachon foydali?",
      options: [
        ["Bir-biriga bog'liq bir necha maydon bo'lsa", "Bitta action hammasini birga o'zgartiradi."],
        ["Doim", "Oddiy holatga ortiqcha."],
        ["Faqat server bilan", "Server shart emas."]
      ],
      answer: 0
    }
  ],
  recap: "State — shu renderning surati. Hooklar doim yuqorida, bir xil tartibda. Murakkab holatni sof reducerga top, komponent faqat dispatch qilsin.",
  links: [
    ["React: Render va commit", "https://react.dev/learn/render-and-commit"],
    ["React: useReducer", "https://react.dev/reference/react/useReducer"],
    ["React: Hook qoidalari", "https://react.dev/reference/rules/rules-of-hooks"]
  ],
  terms: [
    ["render", "Komponentni chaqirib, ko'rinishini hisoblash."],
    ["re-render", "O'zgarishdan keyin qayta hisoblash."],
    ["batching", "Bir nechta set ni bitta renderga birlashtirish."],
    ["reducer", "Eski state va action dan yangi state yasaydigan sof funksiya."],
    ["action", "Nima bo'lganini bildiradigan obyekt."],
    ["dispatch", "Action ni reducerga yuborish."]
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
  title: "useEffect va stillar",
  summary: "Komponentni tashqi dunyo bilan bog'laysan: so'rov, taymer, brauzer hodisalari. Stil berish usullarini solishtirasan.",
  goals: [
    "useEffect qachon ishlashini aytasan",
    "Dependency massivini to'g'ri to'ldirasan",
    "Cleanup yozasan",
    "Qayerda effekt keraksiz ekanini bilasan",
    "Stil berishning besh usulidan birini tanlaysan"
  ],
  sections: [
    {
      title: "useEffect",
      body: `**Effekt** — React dan tashqaridagi narsa bilan bog'lanish: so'rov, taymer, [[document.title]], brauzer hodisasi. [[useEffect(f, [bogliqliklar])]] komponent ekranga chizilgandan **keyin** ishlaydi.

Avvalgi class komponentlarda buning uchun [[componentDidMount]] kabi lifecycle metodlari bor edi, hozir hammasi bitta hookda.`,
      analogy: `Do'kon ochildi (chizildi), keyin radio yoqiladi va eshikka "Ochiq" yozuvi osiladi. Bular do'konning o'zi emas, lekin u bilan bog'liq.`,
      why: "Foydalanuvchi **harakatiga** javob (tugma bosildi) effektda emas, hodisa funksiyasida bo'lsin. Effekt — komponent ko'rinib turgani uchun kerak bo'lgan ish.",
      code: `import { useEffect, useState } from "react";

export default function App() {
  const [eni, setEni] = useState(window.innerWidth);
  const [n, setN] = useState(0);

  useEffect(() => {
    document.title = \`Bosildi: \${n}\`;
  }, [n]);                                   // n o'zgarganda

  useEffect(() => {
    const f = () => setEni(window.innerWidth);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);   // tozalash
  }, []);                                    // faqat bir marta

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
        why: "Effekt tozalash funksiyasini yoki hech narsani qaytarishi kerak. async funksiya esa Promise qaytaradi.",
        part: true
      }
    },
    {
      title: "Dependency massivi",
      body: `Ikkinchi argument effekt qachon **qayta** ishlashini aytadi:

- yozilmasa — har renderda
- [[[]]] — faqat birinchi safar
- [[[id, til]]] — id yoki til o'zgarganda

Qoida: effekt ichida ishlatilgan har props va state ro'yxatda bo'lsin.`,
      analogy: `Qo'riqchiga "faqat shu ikki eshik ochilsa, menga xabar ber" deyish. Ro'yxatga kirmagan eshik ochilsa, u indamaydi.`,
      why: "ESLint yetishmaganini aytadi, uni o'chirib qo'yma. Ro'yxatni qisqartirish uchun effektni ikkiga bo'l yoki funksiyani effekt ichiga ko'chir.",
      code: `import { useEffect, useState } from "react";

const server = (id) => new Promise((ha) => setTimeout(() => ha({ 1: "Ali", 2: "Lola", 3: "Bobur" }[id]), 500));

export default function App() {
  const [id, setId] = useState(1);
  const [ism, setIsm] = useState("...");

  useEffect(() => {
    let kerakmi = true;
    setIsm("yuklanmoqda...");
    server(id).then((x) => { if (kerakmi) setIsm(x); });
    return () => { kerakmi = false; };       // eskirgan javobni tashlash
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
        bad: "useEffect(() => { yukla(id); }, []);    // id o'zgarsa ham eskisi turadi",
        good: "useEffect(() => { yukla(id); }, [id]);",
        why: `Bo'sh massiv "bir marta" degani: 2-foydalanuvchi tanlansa ham, 1-si ko'rinib turaveradi.`,
        part: true
      }
    },
    {
      title: "Cleanup",
      body: `Effekt funksiya qaytarsa, u **cleanup** (tozalash) bo'ladi: keyingi effektdan oldin va komponent yo'qolganda ishlaydi. Yoqilgan narsani o'chirish — taymer, tinglovchi, obuna.

Ishlab chiqish rejimida [[StrictMode]] effektni ataylab ikki marta ishlatadi: tozalash to'g'ri yozilganini tekshirish uchun.`,
      analogy: "Mehmonxonadan chiqishda chiroq va konditsionerni o'chirish. O'chirmasang, har mehmon bittadan qo'shib ketaveradi.",
      why: "Tozalanmagan taymer va tinglovchilar to'planib, sayt sekinlashadi (**memory leak**, xotira sizishi).",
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
        why: "Ikki xato birga: taymer o'chirilmaydi va vaqt doim 0 bo'lib eslab qolingan (closure), shuning uchun 1 dan oshmaydi.",
        part: true
      }
    },
    {
      title: "Effekt kerak bo'lmagan joylar",
      body: `Yangi boshlovchining eng ko'p xatosi — hamma narsani effektga yozish. Kerak **emas**:

- props yoki state dan hisoblab chiqariladigan narsa — oddiy o'zgaruvchi
- tugma bosilgandagi ish — hodisa funksiyasi
- props o'zgarganda state ni nolga qaytarish — [[key]]`,
      analogy: "Ikki sonning yig'indisi kerak bo'lsa, kotibga xat yozib javob kutmaysan, o'zing qo'shasan.",
      why: `Keraksiz effekt ortiqcha render va "bir qadam orqada qolish" xatolarini keltiradi. Yozishdan oldin so'ra: "Bu React dan **tashqaridagi** narsami?"`,
      code: `import { useState } from "react";

function Izoh({ user }) {
  const [matn, setMatn] = useState("");
  return <label>{user} ga xabar: <input value={matn} onChange={(e) => setMatn(e.target.value)} /></label>;
}

export default function App() {
  const [ism, setIsm] = useState("Ali");
  const [narx, setNarx] = useState(100);
  const jami = narx * 1.12;                       // effektsiz, oddiy hisob
  return (
    <div>
      <button type="button" onClick={() => setNarx(narx + 50)}>Narx: {narx}, jami {jami.toFixed(0)}</button>
      <p><button type="button" onClick={() => setIsm(ism === "Ali" ? "Lola" : "Ali")}>Odamni almashtir</button></p>
      <Izoh key={ism} user={ism} />               {/* key almashsa, matn tozalanadi */}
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
        why: "Birinchisi ikki marta chizadi: avval eski, keyin yangi qiymat bilan.",
        part: true
      }
    },
    {
      title: "React da stil berish usullari",
      body: `- **Oddiy CSS** — [[import "./App.css"]], nomlar global
- **CSS Modules** — [[Karta.module.css]]: nomlar avtomatik noyob bo'ladi
- **Sass** — 2-oydagi hamma imkoniyat, modul bilan ham ishlaydi
- **Tailwind** — tayyor kichik class lar: [[className="p-4 flex"]]
- **CSS-in-JS** (styled-components) — stil JavaScript ichida`,
      analogy: "Kiyim tanlash: tayyor do'kondan (Tailwind), buyurtma tikuvchidan (CSS), har kimga alohida shkafli yotoqxona (Modules).",
      why: "Yangi boshlagan bo'lsang, CSS Modules: CSS bilimingdan foydalanasan va nomlar to'qnashmaydi. Ish e'lonlarida Tailwind ko'p uchraydi. styled-components hozir faqat qo'llab-quvvatlash rejimida, yangi loyihaga boshqasini tanla.",
      code: `// Karta.module.css:
//   .karta { padding: 14px; border: 2px solid; }
//   .faol  { border-color: #1c55b8; background: #dbe8fb; }
// import s from "./Karta.module.css";
const s = { karta: "Karta_karta_x7a1", faol: "Karta_faol_k2b9" };   // Vite shunday nom beradi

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
        why: "Modulda nomlar o'zgartirilgan, shuning uchun matn emas, import qilingan obyekt orqali olasan."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: `Sahifa sarlavhasini o'qilmagan xabarlar soniga bog'la: "(3) Chat", 0 bo'lsa "Chat".`,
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
      task: "Ma'lumot yuklaydigan komponent: uch holat va so'rovni bekor qilish (AbortController) bilan.",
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
      note: "Turkum tez almashtirilsa, eski so'rov bekor bo'ladi va uning javobi yangisini bosib qo'ymaydi."
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "Qidiruv: yozish to'xtaganidan 400 ms keyin so'rov ketsin. Debounce ni useEffect bilan yoz.",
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
    return () => { kerakmi = false; clearTimeout(id); };   // har harfda eski taymer o'chadi
  }, [q, qidir]);

  return (
    <>
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Qidirish" />
      <ul>{natija.map((n) => <li key={n}>{n}</li>)}</ul>
    </>
  );
}`,
      note: "Cleanup ning o'zi debounce vazifasini bajardi."
    }
  ],
  homework: {
    task: "4-oydagi ob-havo ilovasini React da yoz: shahar tanlash, yuklanish holatlari, avtomatik yangilanish (10 daqiqada), CSS Modules bilan stil.",
    checklist: [
      "Har effektning cleanup i bor yoki kerak emasligi aniq",
      "Dependency massivi to'liq, ESLint indamaydi",
      "Hisoblanadigan narsa effektda emas",
      "Eskirgan javob ekranga chiqmaydi",
      "Stil CSS Modules da"
    ]
  },
  quiz: [
    {
      q: "[[useEffect(f, [])]] qachon ishlaydi?",
      options: [
        ["Birinchi chizishdan keyin bir marta", "StrictMode da sinov uchun ikki marta."],
        ["Har renderda", "Buning uchun ikkinchi argument yozilmaydi."],
        ["Hech qachon", "Bir marta ishlaydi."]
      ],
      answer: 0
    },
    {
      q: "Cleanup qachon ishlaydi?",
      options: [
        ["Keyingi effektdan oldin va komponent yo'qolganda", "Eskisi doim tozalanadi."],
        ["Faqat sahifa yopilganda", "Ancha tez-tez ishlaydi."],
        ["Effektdan oldin", "Avval effekt, keyin tozalash."]
      ],
      answer: 0
    },
    {
      q: "To'liq ismni (ism + familiya) qanday olasan?",
      options: [
        ["Oddiy o'zgaruvchi bilan hisoblab", "Effekt ham, state ham kerak emas."],
        ["useEffect va useState bilan", "Ortiqcha render."],
        ["useRef bilan", "Ekran yangilanmaydi."]
      ],
      answer: 0
    },
    {
      q: "CSS Modules ning foydasi?",
      options: [
        ["Class nomlari to'qnashmaydi", "Har faylniki avtomatik noyob."],
        ["CSS yozish shart emas", "Oddiy CSS yozasan."],
        ["Faqat Sass bilan ishlaydi", "Oddiy .css bilan ham."]
      ],
      answer: 0
    },
    {
      q: "Nega effekt funksiyasi async bo'lmaydi?",
      options: [
        ["async Promise qaytaradi, React esa cleanup kutadi", "Ichida alohida async funksiya yoz."],
        ["async eskirgan", "Eskirmagan."],
        ["fetch bilan ishlamaydi", "Ichki funksiyada bemalol ishlaydi."]
      ],
      answer: 0
    }
  ],
  recap: "Effekt — tashqi dunyo bilan bog'lanish. Ishlatilgan hamma narsa dependency da, yoqilgan hamma narsa cleanup da. Hisoblab bo'ladiganini effektga yozma.",
  links: [
    ["React: useEffect", "https://react.dev/reference/react/useEffect"],
    ["React: Effekt kerak bo'lmasligi mumkin", "https://react.dev/learn/you-might-not-need-an-effect"],
    ["Vite: CSS Modules", "https://vite.dev/guide/features#css-modules"]
  ],
  terms: [
    ["effekt (useEffect)", "React dan tashqaridagi narsa bilan bog'lanish."],
    ["dependency massivi", "Effekt qayta ishlashi uchun kuzatiladigan qiymatlar."],
    ["cleanup", "Effektdan keyin tozalash funksiyasi."],
    ["lifecycle", "Komponentning paydo bo'lish, yangilanish, yo'qolish bosqichlari."],
    ["StrictMode", "Xatolarni topish uchun effektni ikki marta ishlatadigan rejim."],
    ["memory leak", "Bo'shatilmagan xotira to'planib qolishi."],
    ["CSS Modules", "Class nomlarini noyob qiladigan CSS fayl."],
    ["Tailwind", "Tayyor kichik class lardan iborat CSS to'plami."]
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
  summary: "Ma'lumotni qavatma-qavat uzatmasdan, kerakli komponentga to'g'ridan-to'g'ri yetkazasan.",
  goals: [
    "Props drilling muammosini ko'rsatasan",
    "Context yaratib, Provider bilan beradigan bo'lasan",
    "Til almashtirishni context da yozasan",
    "O'z hooking orqali context ni xavfsiz qilasan",
    "Context qachon mos emasligini bilasan"
  ],
  sections: [
    {
      title: "Context nima",
      body: `**Props drilling** — ma'lumotni unga keraksiz oraliq komponentlardan o'tkazib borish. **Context** buni yechadi: yuqorida beriladi, ichkaridagi istalgan komponent to'g'ridan-to'g'ri oladi.

Uch qadam: [[createContext(standart)]] — yaratish, [[<Ctx value={...}>]] — berish, [[useContext(Ctx)]] — olish. React 19 gacha [[<Ctx.Provider value>]] yozilar edi, u ham ishlaydi.`,
      analogy: "Suvni chelakda qo'ldan-qo'lga uzatish (drilling) o'rniga uyga quvur tortish: kimga kerak bo'lsa, jo'mragini ochadi.",
      why: "Butun ilovaga kerak, kam o'zgaradigan narsa uchun: til, tema, kirgan foydalanuvchi. 2–3 qavatga props bemalol yetadi, darhol context ga yugurma.",
      code: `import { createContext, useContext, useState } from "react";

const TemaContext = createContext("light");

function Tugma() {
  const tema = useContext(TemaContext);          // oradagilardan so'ramay oldi
  return <button type="button" className={tema}>Men {tema} temadaman</button>;
}
function Panel() { return <section>Panel: <Tugma /></section>; }     // tema haqida bilmaydi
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
  const tema = useContext(TemaContext);   // o'zi bergan qiymatni ololmaydi
  return <TemaContext value="dark"><p>{tema}</p></TemaContext>;
}`,
        good: `function Ichki() {
  const tema = useContext(TemaContext);
  return <p>{tema}</p>;
}
export default function App() {
  return <TemaContext value="dark"><Ichki /></TemaContext>;
}`,
        why: "useContext **yuqoridagi** eng yaqin Provider ga qaraydi. O'sha komponentning o'zi qaytargan Provider undan pastda.",
        part: true
      }
    },
    {
      title: "Til almashtirish misolida",
      body: "3-darsda til bitta komponentda edi. Endi har qanday joydagi komponent [[useTil()]] deb tarjimani oladi. Context, state va hookni bitta faylga yig'amiz — bu eng ko'p uchraydigan qolip.",
      analogy: "Ko'p tilli muzey: kirishda tilni tanlaysan, keyin har zaldagi quloqchin o'sha tilda gapiradi.",
      why: "O'z hooking ([[useTil]]) ikki foyda beradi: import bitta, Provider unutilsa, tushunarli xato chiqadi.",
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
// Provider yo'q: Cannot destructure property 't' of null`,
        good: `const { t } = useTil();
// Provider yo'q: "useTil faqat TilProvider ichida ishlaydi"`,
        why: "Xato xabari aynan nimani tuzatish kerakligini aytsin. Buni bir marta hook ichida yozasan.",
        part: true
      }
    },
    {
      title: "Amaliyot: savat context i",
      body: "Reducer + Context — kichik ilova uchun Redux siz umumiy holat. Holat va dispatch ni ikki alohida context ga bo'lsak, faqat dispatch ishlatadigan tugmalar holat o'zgarganda qayta chizilmaydi.",
      analogy: "Omborxona: hisob daftari (state) bir joyda, buyurtma qutisi (dispatch) hamma bo'limda. Qutiga qog'oz tashlash uchun daftarni ko'rish shart emas.",
      why: "Context qiymati o'zgarsa, uni ishlatgan **hamma** komponent qayta chiziladi. Tez-tez o'zgaradigan katta holat (chat, jadval) uchun Redux Toolkit yoki Zustand kabi vosita mos.",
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
        why: "Bitta ulkan context da xabar kelsa, tema tugmasi ham qayta chiziladi. Mavzu bo'yicha bo'l.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "[[FoydalanuvchiContext]] yarat va chuqurdagi [[Avatar]] komponentida ismni chiqar.",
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
      task: "Tema context i: light/dark, localStorage da saqlansin, [[<html data-theme>]] ham yangilansin, birinchi ochilishda tizim sozlamasi olinsin.",
      solution: `import { createContext, useContext, useEffect, useState } from "react";

const TemaContext = createContext(null);

const boshlangich = () =>
  localStorage.getItem("tema") ??
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

export function TemaProvider({ children }) {
  const [tema, setTema] = useState(boshlangich);
  useEffect(() => {
    document.documentElement.dataset.theme = tema;    // React dan tashqari: effekt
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
      task: `Istalgan joydan chaqiriladigan xabarnoma tizimi: [[const xabar = useXabar(); xabar("Saqlandi")]]. 3 soniyadan keyin o'zi yo'qolsin.`,
      solution: `import { createContext, useCallback, useContext, useState } from "react";

const XabarContext = createContext(null);
export const useXabar = () => useContext(XabarContext);

export function XabarProvider({ children }) {
  const [xabarlar, setXabarlar] = useState([]);

  const xabar = useCallback((matn) => {
    const id = Date.now() + Math.random();
    setXabarlar((x) => [...x, { id, matn }]);
    setTimeout(() => setXabarlar((x) => x.filter((y) => y.id !== id)), 3000);
  }, []);                       // funksiya manzili o'zgarmaydi

  return (
    <XabarContext value={xabar}>
      {children}
      <div role="status" aria-live="polite" className="xabarlar">
        {xabarlar.map((x) => <p key={x.id}>{x.matn}</p>)}
      </div>
    </XabarContext>
  );
}`,
      note: "Context qiymati faqat funksiya va u o'zgarmaydi. Shuning uchun yangi xabar kelganda uni ishlatgan komponentlar qayta chizilmaydi. useCallback 8-darsda."
    }
  ],
  homework: {
    task: "Kitob do'koniga uch context qo'sh: til, tema va savat. Har biri o'z faylida, o'z hooki bilan.",
    checklist: [
      "Har context alohida faylda, Provider va hook bilan",
      "Provider siz ishlatilsa, tushunarli xato chiqadi",
      "Til va tema saqlanadi",
      "Oraliq komponentlar til haqida props olmaydi",
      "Tez o'zgaradigan holat context ga solinmagan"
    ]
  },
  quiz: [
    {
      q: "Context qaysi muammoni yechadi?",
      options: [
        ["Props ni keraksiz qavatlardan o'tkazishni", "Props drilling."],
        ["Sekin internetni", "Aloqasi yo'q."],
        ["CSS to'qnashuvini", "Buni CSS Modules yechadi."]
      ],
      answer: 0
    },
    {
      q: "useContext qaysi qiymatni oladi?",
      options: [
        ["Yuqoridagi eng yaqin Provider nikini", "Bo'lmasa, standart qiymat."],
        ["Eng tashqaridagisini", "Yaqini ustun."],
        ["Oxirgi yaratilganini", "Daraxtdagi joyi muhim."]
      ],
      answer: 0
    },
    {
      q: "Context qiymati o'zgarsa, kim qayta chiziladi?",
      options: [
        ["Uni ishlatgan hamma komponent", "Shuning uchun mavzu bo'yicha bo'linadi."],
        ["Faqat Provider", "Oluvchilar ham."],
        ["Hech kim", "Unda foydasi bo'lmasdi."]
      ],
      answer: 0
    },
    {
      q: "Qaysi biri context uchun mos?",
      options: [
        ["Tanlangan til", "Kam o'zgaradi, hammaga kerak."],
        ["Input dagi har harf", "Tez-tez o'zgaradi, joyi o'z komponenti."],
        ["Bitta karta ochiqligi", "Bu lokal state."]
      ],
      answer: 0
    },
    {
      q: "O'z hooki ([[useTil]]) nima beradi?",
      options: [
        ["Qisqa ishlatish va tushunarli xato", "Provider unutilganini darhol aytadi."],
        ["Tezlik", "Tezlik o'zgarmaydi."],
        ["Provider kerak bo'lmaydi", "Provider baribir kerak."]
      ],
      answer: 0
    }
  ],
  recap: "createContext, Provider, useContext. Til, tema, foydalanuvchi — context ga; tez o'zgaradigan va lokal narsa — yo'q. Har context ni o'z hooki bilan o'ra.",
  links: [
    ["React: Context", "https://react.dev/learn/passing-data-deeply-with-context"],
    ["React: useContext", "https://react.dev/reference/react/useContext"],
    ["React: Reducer va Context", "https://react.dev/learn/scaling-up-with-reducer-and-context"]
  ],
  terms: [
    ["Context", "Ma'lumotni qavatlardan o'tkazmasdan berish usuli."],
    ["Provider", "Context qiymatini beradigan komponent."],
    ["props drilling", "Props ni keraksiz qavatlardan o'tkazish."],
    ["useContext", "Context qiymatini oladigan hook."],
    ["Zustand", "Umumiy holat uchun kichik kutubxona."]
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
  summary: "Ko'p sahifali React ilova qurasan, sahifalarni himoyalaysan va harakat qo'shasan.",
  goals: [
    "Ikki xil tema yasaysan",
    "Tayyor animatsiya va slayder kutubxonasini ulaysan",
    "React Router bilan sahifalar qilasan",
    "Manzildagi parametrni o'qiysan",
    "Rolga qarab sahifani yopasan"
  ],
  sections: [
    {
      title: "Ikki xil tema",
      body: "Tema uchun hamma rang CSS o'zgaruvchilarida, React esa faqat [[data-theme]] atributini almashtiradi. Komponentlar tema haqida bilmaydi.",
      analogy: "Teatr yorug'ligi: aktyorlar o'sha, chiroqchi faqat rang filtrini almashtiradi.",
      why: `"Kun / tun" dan tashqari har brendga o'z temasini berish ham shu usulda. Komponent ichida [[tema === "dark" ? ... : ...]] yozish esa har yangi temada hamma faylni o'zgartirishga olib keladi.`,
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
        why: "Ranglar komponentlarga sochilib ketsa, bitta rangni almashtirish uchun yuzlab qatorni qidirasan."
      }
    },
    {
      title: "Framer Motion va Swiper.js",
      body: `**Framer Motion** — React uchun animatsiya kutubxonasi. Hozirgi nomi **Motion**: paket [[motion]], import [[motion/react]]. [[initial]] → [[animate]], komponent yo'qolishi uchun [[AnimatePresence]] va [[exit]].

**Swiper.js** — tayyor slayder: barmoq bilan surish, nuqtalar, cheksiz aylanish.`,
      analogy: "Tayyor sahna effektlari agentligi: tutun va yorug'likni o'zing yasamaysan, faqat qachon chiqishini aytasan.",
      why: "CSS transition yetadigan joyga kutubxona o'rnatma. Element DOM dan **chiqib ketayotganda** harakat kerak bo'lsa, Motion juda qulay: CSS buni o'zi qila olmaydi.",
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
      result: `Menyu bosilganda: yuqoridan 12px siljib, silliq paydo bo'ladi.
Yana bosilganda: orqaga silliq yo'qoladi, keyin DOM dan o'chadi.

Swiper: strelkalar, nuqtalar, barmoq bilan surish tayyor.

Eski darslarda import { motion } from "framer-motion" uchraydi.`,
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
        why: "AnimatePresence doim ekranda tursin. U ham birga o'chib ketsa, exit animatsiyasini ko'rsatadigan hech kim qolmaydi.",
        part: true
      }
    },
    {
      title: "React Router",
      body: `**React Router** — manzilga qarab komponent tanlaydi. [[BrowserRouter]] ilovani o'raydi, [[Routes]] ichida [[Route path element]], o'tish uchun [[Link]] yoki faol holatni biladigan [[NavLink]].

[[:id]] — o'zgaruvchi qism, [[useParams()]] bilan o'qiladi. [[*]] — topilmagan sahifa. Kod bilan o'tish: [[useNavigate()]].`,
      analogy: `Mehmonxona qabulxonasi: xona raqamini aytasan, seni o'sha eshikka yo'naltiradi. Bunday raqam bo'lmasa, "yo'q" deydi.`,
      why: "Sahifalar [[pages/]] da, umumiy bo'laklar [[components/]] da turadi. Manzil — ulashiladigan holat: filtr, bet, tanlangan mahsulot manzilda bo'lsa, havolani yuborish mumkin.",
      code: `import { BrowserRouter, NavLink, Route, Routes, useNavigate, useParams } from "react-router";

const kitoblar = { 1: "Shum bola", 2: "Alpomish" };

function Bosh() { return <h3>Bosh sahifa</h3>; }
function Royxat() {
  return <ul>{Object.entries(kitoblar).map(([id, nomi]) => <li key={id}><NavLink to={\`/kitob/\${id}\`}>{nomi}</NavLink></li>)}</ul>;
}
function Kitob() {
  const { id } = useParams();                 // matn bo'lib keladi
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
        why: "Oddiy a butun sahifani qayta yuklaydi: state yo'qoladi, SPA ning ma'nosi qolmaydi. Tashqi saytlarga esa a to'g'ri.",
        part: true
      }
    },
    {
      title: "Nested routes",
      body: "Umumiy qobiqli sahifalar (kabinet, admin panel) uchun ichma-ich yo'l. Ota Route qobiqni chizadi, [[<Outlet />]] o'rniga ichki sahifa tushadi. [[index]] — ota manzilning o'zidagi sahifa.",
      analogy: "Fotoramka: ramka devorda qoladi, ichidagi suratni almashtirasan.",
      why: "Kabinet menyusi har sahifada takrorlanmaydi va o'tishda qayta chizilmaydi. Ichki yo'llar [[/]] siz yoziladi: ular otaga qo'shiladi.",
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
        why: "[[/]] bilan boshlangan yo'l mutlaq hisoblanadi va otasiga mos kelmaydi: router xato beradi. Yana bir xato — Kabinet da Outlet ni unutish: manzil o'zgaradi, sahifa esa bo'sh.",
        part: true
      }
    },
    {
      title: "Autentifikatsiya va avtorizatsiya: RBAC",
      body: `**RBAC** (role-based access control) — huquqni rol orqali berish: admin, muharrir, o'quvchi. Himoyalangan yo'l — tekshiradigan komponent: kirmagan bo'lsa [[<Navigate to="/kirish">]], roli mos kelmasa "ruxsat yo'q", hammasi joyida bo'lsa Outlet.`,
      analogy: "Ofis binosi: kirishda ruxsatnoma ko'rasiz (autentifikatsiya), server xonasi eshigida esa kartangning darajasi tekshiriladi (avtorizatsiya).",
      why: "Kirish sahifasiga qayerdan kelganini ham berib yubor ([[state={{ qayerdan: joy }}]]), kirgandan keyin o'sha yerga qaytarasan. Bu faqat qulaylik: ma'lumotni server har so'rovda o'zi tekshirishi shart.",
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
// server esa rolni tekshirmaydi`,
        good: `{user.rol === "admin" && <button type="button">O'chirish</button>}
// server: rol admin bo'lmasa, 403 qaytaradi`,
        why: "Tugmani yashirish — qulaylik, himoya emas. So'rovni Postman dan ham yuborish mumkin.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "Uch sahifali ilova yo'llarini yoz: bosh, haqida, topilmadi. Menyuda faol havola qalin bo'lsin.",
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
      note: `[[end]] bo'lmasa, "/" hamma manzilga mos kelib, doim faol ko'rinadi.`
    },
    {
      level: "O'rta",
      lang: "jsx",
      task: "Qidiruv matni va betni manzilda saqla ([[?q=...&bet=2]]). Qidiruv o'zgarsa, bet 1 ga qaytsin.",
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
      note: "Alohida useState yo'q: manzilning o'zi state. Sahifani yangilasang ham filtr joyida qoladi."
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "Sahifa almashganda scroll tepaga qaytsin, sarlavha o'zgarsin va klaviatura foydalanuvchisi uchun focus asosiy sarlavhaga o'tsin.",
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
      note: "Oddiy saytda brauzer buni o'zi qiladi. SPA da sahifa qayta yuklanmagani uchun ekran o'quvchi o'zgarishni sezmaydi, focus shuni bildiradi."
    }
  ],
  homework: {
    task: "Kitob do'konini ko'p sahifali qil: bosh, katalog (manzildagi filtr bilan), kitob, kirish, kabinet (ichki sahifalar bilan), admin.",
    checklist: [
      "Link va NavLink ishlatilgan, ichki o'tishda a yo'q",
      "404 sahifasi bor",
      "Kirgandan keyin foydalanuvchi kelgan joyiga qaytadi",
      "Admin sahifasi rolga qarab yopiq",
      "Hostingda /kitoblar ni yangilaganda ham ochiladi"
    ]
  },
  quiz: [
    {
      q: "[[/kitob/:id]] dagi id ni qanday olasan?",
      options: [
        ["[[useParams()]]", "Matn turida keladi."],
        ["[[useState()]]", "Manzil bilan bog'lanmagan."],
        ["[[props.id]]", "Router uni props qilib bermaydi."]
      ],
      answer: 0
    },
    {
      q: "Ichki sahifa o'rni qaysi komponent bilan belgilanadi?",
      options: [
        ["[[<Outlet />]]", "Qobiq ichida turadi."],
        ["[[<Link />]]", "Bu havola."],
        ["[[<Routes />]]", "Bu yo'llar ro'yxati."]
      ],
      answer: 0
    },
    {
      q: "Nega ichki havolada a emas, Link?",
      options: [
        ["Sahifa qayta yuklanmaydi, state saqlanadi", "SPA shunday ishlaydi."],
        ["a React da taqiqlangan", "Tashqi havolalar uchun kerak."],
        ["Link chiroyliroq", "Ko'rinishi bir xil."]
      ],
      answer: 0
    },
    {
      q: "RBAC da huquq nimaga bog'lanadi?",
      options: [
        ["Rolga", "Foydalanuvchiga rol beriladi."],
        ["Parol uzunligiga", "Aloqasi yo'q."],
        ["Qurilmaga", "Aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "exit animatsiyasi ishlashi uchun?",
      options: [
        ["AnimatePresence doim ekranda bo'lishi kerak", "Shart uning ichida yoziladi."],
        ["setTimeout kerak", "Kutubxona o'zi kutadi."],
        ["key bo'lmasligi kerak", "Bir nechta element bo'lsa, key shart."]
      ],
      answer: 0
    }
  ],
  recap: "Router manzilni komponentga bog'laydi. Outlet — qobiq ichidagi joy, useParams — o'zgaruvchi qism. Himoya komponenti qulaylik uchun, haqiqiy tekshiruv serverda.",
  links: [
    ["React Router", "https://reactrouter.com/home"],
    ["Motion", "https://motion.dev/docs/react"],
    ["Swiper React", "https://swiperjs.com/react"]
  ],
  terms: [
    ["React Router", "Manzilga qarab komponent tanlaydigan kutubxona."],
    ["route", "Manzil va komponent bog'lanishi."],
    ["Outlet", "Ichki sahifa tushadigan joy."],
    ["useParams", "Manzildagi o'zgaruvchi qismni o'qiydigan hook."],
    ["nested routes", "Ichma-ich yo'llar."],
    ["RBAC", "Huquqni rol orqali boshqarish."],
    ["Motion (Framer Motion)", "React animatsiya kutubxonasi."],
    ["Swiper", "Tayyor slayder kutubxonasi."]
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
  title: "Auth va custom hooklar",
  summary: "Ortiqcha chizishni kamaytirasan va takrorlangan mantiqni o'z hookingga chiqarasan.",
  goals: [
    "memo, useMemo, useCallback farqini aytasan",
    "Tezlikni o'lchab, keyin yaxshilaysan",
    "Kirish tizimini hook qilib yozasan",
    "O'z custom hookingni yaratasan",
    "UI kutubxona tanlashni bilasan"
  ],
  sections: [
    {
      title: "Optimallashtirish: memo, useMemo, useCallback",
      body: `Ota qayta chizilsa, hamma bolasi ham chiziladi. Odatda bu tez va zararsiz. Sekinlik sezilsagina:

- [[memo(Komponent)]] — props o'zgarmasa, chizmaslik
- [[useMemo(() => hisob, [d])]] — og'ir hisob **natijasini** saqlash
- [[useCallback(f, [d])]] — **funksiya manzilini** saqlash (memo li bolaga berish uchun)`,
      analogy: "Uy vazifasini ko'chirib olish: shart o'zgarmagan bo'lsa, kechagi javobni berasan. Lekin javoblar daftarini yuritish ham vaqt oladi.",
      why: "Avval React DevTools dagi **Profiler** bilan o'lcha. **React Compiler** bu ishlarning ko'pini avtomatik bajaradi: u yoqilgan loyihada qo'lda memo kam kerak bo'ladi.",
      code: `import { memo, useCallback, useMemo, useRef, useState } from "react";

const Bola = memo(function Bola({ nomi, onBos }) {
  const n = useRef(0);
  n.current++;
  return <p>{nomi}: {n.current} marta chizildi <button type="button" onClick={onBos}>Bos</button></p>;
});

export default function App() {
  const [soni, setSoni] = useState(0);
  const [q, setQ] = useState(3000);

  const barqaror = useCallback(() => setSoni((s) => s + 1), []);     // manzili o'zgarmaydi
  const yangi = () => setSoni(soni + 1);                             // har safar yangi

  const tublar = useMemo(() => {                                     // faqat q o'zgarganda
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
        bad: `<Bola sozlama={{ rang: "red" }} onBos={() => bos()} />   // memo foydasiz`,
        good: `const sozlama = useMemo(() => ({ rang: "red" }), []);
const onBos = useCallback(() => bos(), []);
<Bola sozlama={sozlama} onBos={onBos} />;`,
        why: `Har renderda yangi obyekt va funksiya yaratiladi, manzili boshqa. memo ularni "o'zgardi" deb hisoblaydi.`,
        part: true
      }
    },
    {
      title: "Custom hook",
      body: "**Custom hook** — nomi [[use]] bilan boshlanadigan va ichida boshqa hooklarni ishlatadigan o'z funksiyang. U **mantiqni** qayta ishlatadi, ko'rinishni emas. Har chaqirgan komponentning o'z state i bo'ladi.",
      analogy: "Retsept kartochkasi: ikki oshxona bitta retseptdan foydalanadi, lekin har birining qozoni alohida.",
      why: "Bir xil useState + useEffect juftligi ikkinchi marta takrorlansa, hookka chiqar. Tayyorlari ham bor: usehooks-ts kabi to'plamlar.",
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
        why: "use bilan boshlanmasa, ESLint hook qoidalarini tekshira olmaydi va uni if ichida chaqirib qo'yishing mumkin.",
        part: true
      }
    },
    {
      title: "API bilan ishlash",
      body: `So'rov mantiqini [[useSorov]] hookiga chiqaramiz: holat, bekor qilish, qayta urinish bir joyda.

Haqiqiy loyihada odatda **TanStack Query** ishlatiladi: kesh, takroriy so'rovlarni birlashtirish, orqa fonda yangilash tayyor.`,
      analogy: "Kuryer xizmati: har bo'lim o'zi pochtaga yugurmaydi, bitta xizmat hammasini olib keladi, kechikkanini kuzatadi.",
      why: `So'rov faqat bitta joyda ishlatilsa ham, hookka chiqarish komponentni toza qiladi: unda faqat "nima ko'rinadi" qoladi.`,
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
        bad: "const { data } = useSorov(() => fetch(`/api/${id}`));   // cheksiz so'rov",
        good: `const sorov = useCallback(() => fetch(\`/api/\${id}\`), [id]);
const { data } = useSorov(sorov);`,
        why: `Strelka har renderda yangi, effekt uni "o'zgardi" deb qayta so'raydi, javob render qiladi va aylana boshlanadi.`,
        part: true
      }
    },
    {
      title: "Avtorizatsiya hooki",
      body: `Kirish holatini [[useAuth()]] ga yig'amiz: foydalanuvchi, kirish, chiqish va [[ruxsat(amal)]]. Ruxsatlar jadvali rolni amallar ro'yxatiga bog'laydi.

Komponent rol nomini bilmaydi, faqat "shu amalga ruxsat bormi?" deb so'raydi.`,
      analogy: "Eshikdagi qo'riqchi lavozimingni eslab yurmaydi, ruxsatnomangda shu xona bor-yo'qligiga qaraydi.",
      why: `Ertaga "moderator" roli qo'shilsa, faqat jadvalga bitta qator yozasan, komponentlarga tegmaysan. Token yangilash va saqlashni ham shu hook ichida yashirasan.`,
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
        why: "Rol nomlari yuzlab faylga sochilsa, yangi rol qo'shish yoki huquqni o'zgartirish juda qiyin bo'ladi.",
        part: true
      }
    },
    {
      title: "UI kutubxonalar",
      body: `Tayyor React komponentlar to'plami: tugma, jadval, taqvim, modal.

- **MUI** — Google Material uslubi, juda keng
- **Ant Design** — admin panel va jadvallar uchun kuchli
- **Reactstrap** — Bootstrap komponentlari React da
- **MDB** — Material uslubidagi Bootstrap
- **react-slick** — faqat slayder

Yangi loyihalarda **shadcn/ui** ham mashhur: komponent kodi loyihangga nusxalanadi.`,
      analogy: "Tayyor mebel: tez va ishonchli, lekin hammaning uyida o'xshash. Moslashtirish chegarasini oldindan bilib ol.",
      why: "Admin panel — kutubxona bilan. O'ziga xos dizaynli sayt — o'z komponentlaring bilan. Bir loyihada ikki UI kutubxona ishlatma. Tanlashda yangilanib turishi, hujjati va klaviatura bilan ishlashini tekshir.",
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
      result: `[Yangi kitob]           ← ko'k tugma

Nomi         Narxi ⇅    ← bosilsa, saralaydi
Shum bola    30000
Alpomish     52000

Tugma bosilsa, parda, animatsiya va Esc bilan
yopiladigan tayyor modal ochiladi.`,
      mistake: {
        lang: "text",
        bad: "MUI + Ant Design + Bootstrap bitta loyihada",
        good: "Bitta UI kutubxona + yetishmaganini o'zing yozasan",
        why: "Uch xil uslub, uch baravar yuk va bir-birini buzadigan CSS."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "[[useToggle(boshlangich)]] hookini yoz va menyu ochish uchun ishlat.",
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
      task: "[[useTashqariBosish(ref, f)]]: element tashqarisi bosilsa yoki Escape bosilsa, funksiya chaqirilsin.",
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
      note: "Dropdown va modal uchun kerak bo'ladi. Chaqirgan joyda f ni useCallback ga o'rasang, tinglovchi har renderda qayta ulanmaydi."
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: "[[useSevimlilar()]]: sevimli id lar to'plami, localStorage da saqlansin, bir oynada o'zgarsa, ikkinchi oynada ham yangilansin.",
      solution: `import { useCallback, useEffect, useState } from "react";

const KALIT = "sevimli";
const oqi = () => {
  try { return new Set(JSON.parse(localStorage.getItem(KALIT)) ?? []); }
  catch { return new Set(); }
};
export function useSevimlilar() {
  const [idlar, setIdlar] = useState(oqi);

  useEffect(() => {                      // boshqa oynadagi o'zgarish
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
      note: "[[storage]] hodisasi faqat **boshqa** oynalarda ishlaydi. [[delete]] true qaytarsa, element bor edi va o'chirildi."
    }
  ],
  homework: {
    task: "Do'kon ilovasida takrorlangan mantiqni kamida to'rtta hookka chiqar: so'rov, saqlash, debounce, auth. Admin jadvalini Ant Design yoki MUI bilan yasa.",
    checklist: [
      "Hooklar hooks/ papkasida, har biri alohida faylda",
      "Komponentlarda to'g'ridan-to'g'ri fetch yo'q",
      "Profiler bilan bitta sekin joy topilgan va o'lchov yozilgan",
      "memo faqat foydasi ko'ringan joyda",
      "Bitta UI kutubxona ishlatilgan"
    ]
  },
  quiz: [
    {
      q: "useMemo va useCallback farqi?",
      options: [
        ["useMemo natijani, useCallback funksiyani saqlaydi", "useCallback(f) = useMemo(() => f)."],
        ["Farqi yo'q", "Saqlaydigan narsasi boshqa."],
        ["useCallback server uchun", "Aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "Custom hook ikki komponentda ishlatilsa, state umumiymi?",
      options: [
        ["Yo'q, har birining o'ziniki", "Mantiq umumiy, holat alohida."],
        ["Ha, umumiy", "Buning uchun Context kerak."],
        ["Faqat birinchisida ishlaydi", "Ikkalasida ishlaydi."]
      ],
      answer: 0
    },
    {
      q: "Optimallashtirishni nimadan boshlaysan?",
      options: [
        ["Profiler bilan o'lchashdan", "Taxmin ko'pincha xato bo'ladi."],
        ["Hamma komponentga memo qo'yishdan", "Ortiqcha kod va foydasiz."],
        ["Boshqa kutubxonaga o'tishdan", "Sabab hali noma'lum."]
      ],
      answer: 0
    },
    {
      q: "memo li bola baribir chizilyapti. Sababi?",
      options: [
        ["Props da har safar yangi obyekt yoki funksiya", "Manzil o'zgaryapti."],
        ["memo faqat class uchun", "Funksiya uchun ham."],
        ["key bor", "key xalaqit bermaydi."]
      ],
      answer: 0
    },
    {
      q: "Hook nomi nega use bilan boshlanadi?",
      options: [
        ["React va ESLint uni hook deb tanishi uchun", "Qoidalar tekshiriladi."],
        ["Shunchaki odat", "Amaliy foydasi bor."],
        ["Tezroq ishlashi uchun", "Tezlikka ta'sir qilmaydi."]
      ],
      answer: 0
    }
  ],
  recap: "Avval o'lcha, keyin yaxshila. memo — komponent, useMemo — natija, useCallback — funksiya. Takrorlangan mantiqni use... hookiga chiqar.",
  links: [
    ["React: memo", "https://react.dev/reference/react/memo"],
    ["React: Custom hooklar", "https://react.dev/learn/reusing-logic-with-custom-hooks"],
    ["TanStack Query", "https://tanstack.com/query/latest"],
    ["Ant Design", "https://ant.design/"],
    ["MUI", "https://mui.com/"]
  ],
  terms: [
    ["memo", "Props o'zgarmasa, komponentni chizmaslik."],
    ["useMemo", "Hisob natijasini saqlaydigan hook."],
    ["useCallback", "Funksiya manzilini saqlaydigan hook."],
    ["Profiler", "Chizish vaqtini o'lchaydigan vosita."],
    ["React Compiler", "Optimallashtirishni avtomatik qiladigan vosita."],
    ["custom hook", "use bilan boshlanadigan o'z hooking."],
    ["TanStack Query", "Server ma'lumoti bilan ishlash kutubxonasi."],
    ["UI kutubxona", "Tayyor komponentlar to'plami."]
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
  summary: "Katta ilovaning umumiy holatini bitta joyda, qat'iy qoida bilan boshqarasan.",
  goals: [
    "Redux ning uch qoidasini aytasan",
    "store, action, reducer, dispatch ni bog'laysan",
    "useSelector va useDispatch ishlatasan",
    "Redux qachon kerak emasligini bilasan"
  ],
  sections: [
    {
      title: "Redux nima va qachon kerak",
      body: "**Redux** — butun ilova holatini bitta joyda (**store**) saqlaydigan kutubxona. Uch qoidasi: holat bitta, uni faqat **action** orqali o'zgartirasan, o'zgarishni sof **reducer** hisoblaydi.",
      analogy: "Bank: pul bitta omborda, o'zing kirib olmaysan. Ariza (action) yozasan, xodim (reducer) qoidaga qarab hisobni o'zgartiradi, har ariza arxivda qoladi.",
      why: "Ko'p sahifaga kerakli, tez-tez va ko'p joydan o'zgaradigan holat: savat, filtrlar, murakkab forma. Kichik ilovaga useState va Context yetadi. Server ma'lumoti uchun esa TanStack Query yoki RTK Query qulayroq.",
      code: `// Redux ning yuragi: 15 qatorda o'zimiz yozamiz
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
        bad: "store.getState().soni = 100;   // hech kim xabar topmaydi",
        good: `store.dispatch({ type: "oshir", payload: 100 });`,
        why: "Holatni to'g'ridan-to'g'ri o'zgartirsang, tinglovchilar chaqirilmaydi, ekran yangilanmaydi va kim o'zgartirgani ham noma'lum qoladi.",
        part: true
      }
    },
    {
      title: "Action va reducer",
      body: `**Action** — [[{ type, payload }]] ko'rinishidagi oddiy obyekt. type nima bo'lganini ([["savat/qoshildi"]]), payload — ma'lumotni aytadi. **Action creator** — action yasaydigan funksiya.

Reducer useReducer dagidek: eski state va action dan **yangi** state.`,
      analogy: `Kundalik: "14:05 — kitob qo'shildi, 45 000". Yozuvlarni boshidan o'qisang, bugungi holatga o'zing yetib kelasan.`,
      why: `Type ni voqea sifatida nomla ("qoshildi"), buyruq emas ("setSavat"): bir voqeaga bir nechta reducer javob berishi mumkin. Har o'zgarish yozilgani uchun Redux DevTools da orqaga qaytarib ko'rasan.`,
      code: `const qoshildi = (nomi, narx) => ({ type: "savat/qoshildi", payload: { nomi, narx } });
const ochirildi = (nomi) => ({ type: "savat/ochirildi", payload: nomi });

function savatReducer(state = [], action) {
  switch (action.type) {
    case "savat/qoshildi":
      return [...state, action.payload];
    case "savat/ochirildi":
      return state.filter((m) => m.nomi !== action.payload);
    default:
      return state;                 // begona action: o'zgarishsiz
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
        why: `push eski massivni o'zgartiradi, manzil o'sha qoladi. Redux "o'zgarish yo'q" deb o'ylab, ekranni yangilamaydi.`
      }
    },
    {
      title: "Store va dispatch",
      body: `**Store** — holatni saqlaydi. [[dispatch(action)]] — unga action yuborish. Bir nechta reducer [[combineReducers]] bilan birlashadi: har biri o'z bo'limiga javob beradi.

Avval store [[createStore]] bilan yaratilar edi, u eskirgan deb belgilangan. Hozir [[configureStore]] (Redux Toolkit, keyingi dars).`,
      analogy: "Katta do'kon: oziq-ovqat bo'limi, kiyim bo'limi. E'lon butun do'konga eshitiladi, faqat tegishli bo'lim javob beradi.",
      why: "Store — ilovada bitta. Uni [[store.js]] faylida yaratasan va main.jsx da ulaysan.",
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
        why: "createStore hali ishlaydi, lekin rasmiy hujjat yangi kodda configureStore ni talab qiladi: DevTools va tekshiruvlar tayyor keladi.",
        part: true
      }
    },
    {
      title: "react-redux",
      body: "[[react-redux]] React ni store ga ulaydi. [[<Provider store={store}>]] ilovani o'raydi, [[useSelector(f)]] — holatdan kerakli bo'lakni oladi va u o'zgarsa komponentni yangilaydi, [[useDispatch()]] — dispatch funksiyasini beradi.",
      analogy: "Provider — uyga ulangan elektr, useSelector — kerakli rozetka: faqat shu asbob tokni oladi.",
      why: "Selector iloji boricha **kichik** bo'lak qaytarsin. Butun state ni olsang, har o'zgarishda komponent chiziladi: Context dagi muammo qaytadi.",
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
        why: "Birinchisi har safar **yangi obyekt** qaytaradi, Redux uni o'zgarish deb biladi va komponent har actionda qayta chiziladi.",
        part: true
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Tema uchun reducer va action creator yoz: light va dark almashsin, noma'lum action ta'sir qilmasin.",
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
      task: "Kitoblar holatini id bo'yicha **normallashtir**: [[{ ids: [], byId: {} }]]. Qo'shish, o'zgartirish, o'chirish action larini yoz.",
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
      note: "id bo'yicha topish massivdagi find dan tez va bitta kitob o'zgarsa, qolganlarining manzili saqlanadi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: "Har action ni va undan keyingi holatni konsolga yozadigan **middleware** (dispatch va reducer orasidagi qatlam) yoz.",
      solution: `const jurnal = (store) => (keyingi) => (action) => {
  console.log("→", action.type);
  const natija = keyingi(action);          // reducerga o'tkazish
  console.log("  holat:", JSON.stringify(store.getState()));
  return natija;
};
// Ulash:
// configureStore({ reducer, middleware: (d) => d().concat(jurnal) });

// Sinov uchun qo'lda ulaymiz:
let state = 0;
const store = { getState: () => state };
const dispatch = jurnal(store)((a) => { if (a.type === "oshir") state++; return a; });
dispatch({ type: "oshir" });`,
      note: "Uch qavatli funksiya — currying. Thunk ham aynan shunday middleware."
    }
  ],
  homework: {
    task: "Do'kon savatini Redux ga o'tkaz (hozircha qo'lda yozilgan reducerlar bilan): qo'shish, sonini o'zgartirish, o'chirish, promokod.",
    checklist: [
      "Store bitta, alohida faylda",
      "Reducerlar sof, push yoki to'g'ridan-to'g'ri o'zgartirish yo'q",
      `Action nomlari "bo'lim/voqea" ko'rinishida`,
      "useSelector kichik bo'lak oladi",
      "Redux DevTools da action lar tarixi ko'rinadi"
    ]
  },
  quiz: [
    {
      q: "Redux da holat qanday o'zgaradi?",
      options: [
        ["Faqat action dispatch qilib", "Reducer yangi holatni hisoblaydi."],
        ["store.state = ... bilan", "Bu taqiqlangan."],
        ["useState bilan", "Bu lokal holat."]
      ],
      answer: 0
    },
    {
      q: "Reducer ichida nima mumkin emas?",
      options: [
        ["So'rov yuborish", "Reducer sof bo'lishi shart."],
        ["switch yozish", "Bu odatiy usul."],
        ["Yangi massiv qaytarish", "Aynan shunday kerak."]
      ],
      answer: 0
    },
    {
      q: "useSelector nima qiladi?",
      options: [
        ["Store dan bo'lak oladi va o'zgarsa yangilaydi", "Komponentni obuna qiladi."],
        ["Action yuboradi", "Bu useDispatch."],
        ["Element tanlaydi", "DOM ga aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "Redux qachon ortiqcha?",
      options: [
        ["Holat bitta-ikki komponentga kerak bo'lsa", "useState yetadi."],
        ["Hech qachon", "Kichik ilovaga murakkablik qo'shadi."],
        ["React bilan", "Aynan React bilan ko'p ishlatiladi."]
      ],
      answer: 0
    },
    {
      q: "payload nima?",
      options: [
        ["Action bilan keladigan ma'lumot", "type — nima bo'ldi, payload — nima bilan."],
        ["Reducer nomi", "Reducer alohida funksiya."],
        ["Server javobi", "Bo'lishi mumkin, lekin shart emas."]
      ],
      answer: 0
    }
  ],
  recap: "View → action → reducer → store → view: bir yo'nalishli aylana. Reducer sof, action voqeani aytadi, selector kichik bo'lak oladi.",
  links: [
    ["Redux: asosiy tushunchalar", "https://redux.js.org/tutorials/fundamentals/part-1-overview"],
    ["React Redux hooklari", "https://react-redux.js.org/api/hooks"]
  ],
  terms: [
    ["Redux", "Umumiy holatni bitta joyda boshqaradigan kutubxona."],
    ["store", "Butun holat saqlanadigan joy."],
    ["payload", "Action bilan keladigan ma'lumot."],
    ["action creator", "Action yasaydigan funksiya."],
    ["selector", "Holatdan kerakli bo'lakni oladigan funksiya."],
    ["middleware", "dispatch va reducer orasida ishlaydigan qatlam."],
    ["normallashtirish (state)", "Ma'lumotni id bo'yicha saqlash."]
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
  summary: "Redux ni zamonaviy, qisqa usulda yozasan va so'rovlarni holat bilan bog'laysan.",
  goals: [
    "createSlice bilan reducer va action larni birga yozasan",
    "configureStore bilan store yig'asan",
    "createAsyncThunk bilan so'rov yuborasan",
    "Thunk va saga farqini aytasan"
  ],
  sections: [
    {
      title: "Redux Toolkit va createSlice",
      body: `**Redux Toolkit** (RTK) — Redux ning rasmiy, qisqa yozuvi. [[createSlice]] bitta bo'limning (**slice**, tilim) nomi, boshlang'ich holati va reducerlarini oladi, action larni o'zi yasaydi.

Ichida **Immer** bor: [[state.push(...)]] deb yozish mumkin, u orqada yangi nusxa yaratadi.`,
      analogy: "Qo'lda xat yozish o'rniga blanka: manzil, sana, imzo joyi tayyor, faqat mazmunini yozasan.",
      why: `Yangi Redux kodi faqat shunday yoziladi. "O'zgartirish" ruxsati **faqat** createSlice ichida: oddiy reducer va useState da emas.`,
      code: `import { createSlice } from "@reduxjs/toolkit";

const savatSlice = createSlice({
  name: "savat",
  initialState: { mollar: [] },
  reducers: {
    qoshildi(state, action) {
      const bor = state.mollar.find((m) => m.id === action.payload.id);
      if (bor) bor.soni++;                               // Immer: xavfsiz
      else state.mollar.push({ ...action.payload, soni: 1 });
    },
    ochirildi(state, action) {
      state.mollar = state.mollar.filter((m) => m.id !== action.payload);
    },
  },
});
const { qoshildi, ochirildi } = savatSlice.actions;
const reducer = savatSlice.reducer;

console.log(qoshildi({ id: 1, nomi: "Kitob" }));          // tayyor action creator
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
    state = { mollar: [] };      // hech narsa o'zgarmaydi
  },
};`,
        good: `const reducers = {
  tozalandi() {
    return { mollar: [] };
  },
};`,
        why: "[[state = ...]] faqat lokal o'zgaruvchini almashtiradi. Yo ichini o'zgartir ([[state.mollar = []]]), yo yangisini return qil, ikkalasini birga emas."
      }
    },
    {
      title: "configureStore",
      body: "[[configureStore]] slice lardan store yig'adi. DevTools, thunk va xatolarni ushlaydigan tekshiruvlar tayyor ulanadi: masalan, state tasodifan o'zgartirilsa, ishlab chiqishda ogohlantiradi.",
      analogy: "Kompyuterni qismlardan yig'ish o'rniga tayyor yig'ilgani: protsessor, xotira, sovutgich mos keladi.",
      why: "Tuzilish: [[features/savat/savatSlice.js]] — har mavzu o'z papkasida, [[app/store.js]] — hammasi birlashadigan joy. Selector larni ham slice yoniga yoz.",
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
        why: "dispatch ga action kerak, uni yasaydigan funksiyaning o'zi emas. Chaqirishni unutsang, thunk deb o'ylab, noto'g'ri argument bilan ishga tushiradi.",
        part: true
      }
    },
    {
      title: "Asinxron Redux: thunk",
      body: `Reducer sof bo'lgani uchun so'rov yubora olmaydi. **Thunk** — obyekt o'rniga dispatch qilinadigan **funksiya**: u so'rov yuboradi va oxirida oddiy action chiqaradi.

[[createAsyncThunk]] uchta action ni o'zi yaratadi: [[pending]], [[fulfilled]], [[rejected]]. Ular [[extraReducers]] da ushlanadi.`,
      analogy: `Xaridni kuryerga topshirish: "ketdi" (pending), "olib keldi" (fulfilled), "do'kon yopiq ekan" (rejected) degan xabarlar kelib turadi.`,
      why: "Server ma'lumoti asosiy bo'lsa, RTK ichidagi **RTK Query** ni ko'r: kesh, qayta so'rash va holatlarni o'zi boshqaradi, thunk yozish ham kerak bo'lmaydi.",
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
    state.royxat = await server("roman");   // reducer async bo'lmaydi
  },
};`,
        good: `const yukla = createAsyncThunk("kitob/ol", () => server("roman"));
// holatni extraReducers yangilaydi`,
        why: "Reducer darhol yangi state qaytarishi kerak. async funksiya Promise qaytaradi va holat buziladi.",
        part: true
      }
    },
    {
      title: "Saga",
      body: "**Redux-Saga** — asinxron ishlar uchun boshqa middleware. U **generator** funksiyalarga ([[function*]], bajarilishini to'xtatib-davom ettirsa bo'ladigan funksiya) asoslangan: saga action larni kuzatib, javoban ish bajaradi.",
      analogy: `Thunk — o'zing borib olib kelasan. Saga — navbatchi dispetcher: radioda eshitib o'tiradi, "yong'in" desa mashina yuboradi, "bekor" desa qaytaradi.`,
      why: "Murakkab oqim (bekor qilish, poyga, uzoq kuzatish) uchun kuchli, lekin o'rganish qiyin. Yangi loyihalarda kam tanlanadi: rasmiy hujjat thunk, RTK Query va RTK ning [[listener middleware]] ini tavsiya qiladi. Eski katta loyihalarda uchrataverasan.",
      code: `// Generator qanday ishlashini ko'ramiz
function* yuklaSaga() {
  const data = yield { type: "CALL", qayerdan: "server" };   // to'xtab, javob kutadi
  yield { type: "PUT", action: { type: "kitob/keldi", payload: data } };
}
const saga = yuklaSaga();
console.log(saga.next().value);                    // 1-buyruq: so'rov yubor
console.log(saga.next(["Alpomish"]).value);        // javob berildi, 2-buyruq
console.log(saga.next().done);

/* Haqiqiy saga:
import { call, put, takeLatest } from "redux-saga/effects";
function* yukla({ payload }) {
  try { yield put(keldi(yield call(api.kitoblar, payload))); }
  catch (x) { yield put(xatoBoldi(x.message)); }
}
export function* kuzatuvchi() { yield takeLatest("kitob/soraldi", yukla); }  // oxirgisi qoladi */`,
      lang: "js",
      result: `{ type: 'CALL', qayerdan: 'server' }
{
  type: 'PUT',
  action: { type: 'kitob/keldi', payload: [ 'Alpomish' ] }
}
true`,
      mistake: {
        lang: "text",
        bad: `Oddiy "ro'yxatni yukla" uchun saga o'rnatish`,
        good: `Oddiy so'rov      → createAsyncThunk yoki RTK Query
Murakkab oqimlar  → saga yoki listener middleware`,
        why: "Bitta so'rov uchun generator, kuzatuvchi va alohida fayl yozish kodni uch baravar ko'paytiradi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "js",
      task: "Tema va shrift o'lchami uchun [[sozlamaSlice]] yoz: tema almashtirildi, shrift oshdi (24 dan oshmasin), tiklandi.",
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
      task: "Filtrlangan kitoblar uchun **memoizatsiyalangan** selector yoz: ro'yxat va filtr o'zgarmasa, qayta hisoblamasin.",
      solution: `import { createSelector } from "@reduxjs/toolkit";

const kitoblar = (s) => s.kitob.royxat;
const qidiruv = (s) => s.filtr.q;

export const korinadigan = createSelector([kitoblar, qidiruv], (r, q) => {
  console.log("hisoblandi");
  return r.filter((k) => k.toLowerCase().includes(q.toLowerCase()));
});
const st = { kitob: { royxat: ["Alpomish", "Shum bola"] }, filtr: { q: "alp" } };
console.log(korinadigan(st), korinadigan(st) === korinadigan(st));
// hisoblandi (bir marta), [ 'Alpomish' ] true`,
      note: "Oddiy useSelector ichida filter yozsang, har safar yangi massiv qaytadi va komponent har action da chiziladi."
    },
    {
      level: "Qiyin",
      lang: "js",
      task: `**Optimistik yangilanish**: "yoqdi" darhol ko'rinsin, server xato bersa, orqaga qaytsin.`,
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
    .addCase(yoqdi.pending, (s, a) => { s.xato = null; almashtir(s, a.meta.arg); })   // darhol
    .addCase(yoqdi.rejected, (s, a) => { almashtir(s, a.meta.arg); s.xato = a.payload; }),   // qaytarish
});
export default postSlice.reducer;`,
      note: "[[a.meta.arg]] — thunk ga berilgan argument. Foydalanuvchi kutmaydi, xato bo'lsa, xabar bilan qaytariladi."
    }
  ],
  homework: {
    task: "Oldingi darsdagi Redux kodini RTK ga o'tkaz: savat, filtr, kitoblar uchun slice lar, so'rov uchun createAsyncThunk.",
    checklist: [
      "createStore va qo'lda yozilgan type konstantalari yo'q",
      "features/ bo'yicha papkalar",
      "Uch holat (yuklanmoqda, tayyor, xato) ekranda ko'rinadi",
      "Filtrlangan ro'yxat createSelector bilan",
      "O'zgartirish faqat createSlice ichida"
    ]
  },
  quiz: [
    {
      q: "createSlice nimalarni yaratadi?",
      options: [
        ["Reducer va action larni birga", "Nomlari name/kalit ko'rinishida."],
        ["Faqat store", "Bu configureStore."],
        ["Komponent", "React ga bog'liq emas."]
      ],
      answer: 0
    },
    {
      q: "Slice ichida [[state.push()]] nega mumkin?",
      options: [
        ["Immer orqada yangi nusxa yaratadi", "Asl state o'zgarmaydi."],
        ["Redux qoidasi o'zgardi", "Qoida o'sha, yozuv osonlashdi."],
        ["Faqat massiv uchun ruxsat", "Obyektda ham ishlaydi."]
      ],
      answer: 0
    },
    {
      q: "createAsyncThunk qanday action lar chiqaradi?",
      options: [
        ["pending, fulfilled, rejected", "Promise holatlari kabi."],
        ["start va stop", "Bunday nomlar yo'q."],
        ["Faqat bitta", "Uch holat bor."]
      ],
      answer: 0
    },
    {
      q: "Thunk nima?",
      options: [
        ["dispatch qilinadigan funksiya", "Ichida so'rov yuborib, action chiqaradi."],
        ["Reducer turi", "Reducer so'rov yubormaydi."],
        ["Store nusxasi", "Aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "Saga qaysi JavaScript imkoniyatiga tayanadi?",
      options: [
        ["Generator funksiyalarga", "[[function*]] va [[yield]]."],
        ["Class larga", "Aloqasi yo'q."],
        ["Proxy ga", "Proxy ni Immer ishlatadi."]
      ],
      answer: 0
    }
  ],
  recap: "createSlice reducer va action larni birga beradi, configureStore hammasini ulaydi. So'rov uchun createAsyncThunk, murakkab oqim uchun saga.",
  links: [
    ["Redux Toolkit: Quick Start", "https://redux-toolkit.js.org/tutorials/quick-start"],
    ["createAsyncThunk", "https://redux-toolkit.js.org/api/createAsyncThunk"],
    ["Redux-Saga", "https://redux-saga.js.org/"]
  ],
  terms: [
    ["Redux Toolkit (RTK)", "Redux ning rasmiy qisqa yozuvi."],
    ["slice", "Holatning bitta bo'limi: reducer va action lar."],
    ["Immer", "O'zgartirish yozuvidan yangi nusxa yasaydigan kutubxona."],
    ["configureStore", "Store ni tayyor sozlamalar bilan yig'ish."],
    ["thunk", "dispatch qilinadigan asinxron funksiya."],
    ["extraReducers", "Boshqa joyda yaratilgan action larni ushlash joyi."],
    ["saga", "Generatorlarga asoslangan asinxron middleware."],
    ["generator", "To'xtatib, davom ettirsa bo'ladigan funksiya."],
    ["RTK Query", "RTK ichidagi so'rov va kesh vositasi."]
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
  summary: "Ilovani tez ochiladigan qilasan, server tomonda chizasan va tayyor bulutli baza bilan ishlaysan.",
  goals: [
    "lazy va Suspense bilan kodni bo'lasan",
    "SSR va CSR farqini chizib berasan",
    "Next.js da sahifa yaratasan",
    "React formalarini zamonaviy usulda yozasan",
    "Firestore da yozuv saqlaysan"
  ],
  sections: [
    {
      title: "lazy va Suspense",
      body: `**Code splitting** — kodni bo'laklab, keragini keragida yuklash. [[lazy(() => import("./Admin.jsx"))]] komponentni alohida faylga ajratadi, [[<Suspense fallback={...}>]] u kelguncha kutish ko'rinishini beradi.`,
      analogy: "Kitob do'konidan butun javonni emas, o'qiyotgan jildingni olib kelasan. Keyingisi kerak bo'lsa, o'shanda borasan.",
      why: "Sahifalar va og'ir qismlar (grafik, muharrir, xarita) uchun. Mayda tugmani ajratma: har bo'lak uchun alohida so'rov ketadi.",
      code: `import { lazy, Suspense, useState } from "react";

// Haqiqiy loyihada: const Grafik = lazy(() => import("./Grafik.jsx"));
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
  const Admin = lazy(() => import("./Admin.jsx"));   // har renderda yangi
  return <Admin />;
}`,
        good: `const Admin = lazy(() => import("./Admin.jsx"));
function App() {
  return <Suspense fallback={<p>Yuklanmoqda...</p>}><Admin /></Suspense>;
}`,
        why: "lazy ni komponentdan **tashqarida**, fayl boshida chaqir. Aks holda har chizishda komponent qaytadan yaratiladi va state yo'qoladi.",
        part: true
      }
    },
    {
      title: "SSR va CSR",
      body: `**CSR** (client-side rendering) — brauzer bo'sh HTML oladi va sahifani o'zi quradi. **SSR** (server-side rendering) — server tayyor HTML yuboradi, keyin JavaScript uni jonlantiradi (**hydration**).

**SSG** (static generation) — HTML oldindan, yig'ish paytida tayyorlab qo'yiladi: eng tezi.`,
      analogy: "CSR — uyga yig'iladigan mebel keldi, o'zing yig'asan. SSR — yig'ilgan holda keldi, faqat joyiga qo'yib, tortmalarini sozlaysan.",
      why: "Do'kon, blog, yangiliklar — SSR yoki SSG: qidiruv tizimi mazmunni darhol ko'radi va birinchi ochilish tez. Kirish ortidagi panel uchun CSR yetadi.",
      code: `CSR: serverdan kelgan HTML
<body>
  <div id="root"></div>
  <script src="/app.js"></script>
</body>

SSR: serverdan kelgan HTML
<body>
  <main>
    <h1>Alpomish</h1>
    <p>52 000 so'm</p>
  </main>
  <script src="/app.js"></script>
</body>`,
      lang: "text",
      result: `Sinash: sahifada Ctrl + U (View Source).
Mazmun ko'rinsa, SSR yoki SSG.
Bo'sh div ko'rinsa, CSR.`,
      illustration: "ssr-csr",
      mistake: {
        lang: "jsx",
        bad: `export default function Vaqt() {
  return <p>{new Date().toLocaleTimeString()}</p>;   // server va brauzerda har xil
}`,
        good: `export default function Vaqt() {
  const [vaqt, setVaqt] = useState("");
  useEffect(() => { setVaqt(new Date().toLocaleTimeString()); }, []);
  return <p>{vaqt}</p>;
}`,
        why: `Server va brauzer turlicha HTML chiqarsa, "Hydration failed" xatosi chiqadi. Vaqt, tasodifiy son va localStorage ni effektda ishlat.`,
        part: true
      }
    },
    {
      title: "Next.js",
      body: `**Next.js** — React ustiga qurilgan framework: router, SSR, rasm optimallashtirish, server kodi tayyor. Yo'llar papkalardan yasaladi: [[app/kitob/[id]/page.jsx]] → [[/kitob/7]].

Komponentlar standart holatda **server component**: ular faqat serverda ishlaydi va bazaga to'g'ridan-to'g'ri murojaat qila oladi. State yoki onClick kerak bo'lsa, fayl boshiga [["use client"]] yozasan.`,
      analogy: "React — motor va g'ildiraklar. Next.js — tayyor mashina: roli, o'rindig'i, chiroqlari joyida.",
      why: "Yangi loyiha: [[npx create-next-app@latest]]. Mashqni yaxshi bilgan React dan keyin boshla: aks holda qaysi qism React niki, qaysi biri Next niki ekani chalkashadi.",
      code: `// app/layout.jsx — hamma sahifaning qobig'i
export function Layout({ children }) {
  return <html lang="uz"><body><header>Kitobxon</header>{children}</body></html>;
}

// app/kitob/[id]/page.jsx — server component: async bo'la oladi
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
// "use client";              ← faylning birinchi qatori
import { useState } from "react";
export function SavatTugma({ id }) {
  const [bor, setBor] = useState(false);
  return <button type="button" onClick={() => setBor(true)}>{bor ? \`Savatda (\${id})\` : "Savatga"}</button>;
}`,
      lang: "jsx",
      result: `/kitob/7 ochilganda:
1. Server API dan kitobni oladi (1 soat keshda saqlaydi)
2. Tayyor HTML yuboradi: <h1>Alpomish</h1>...
3. Brauzerga faqat SavatTugma ning JavaScript i boradi

useEffect ham, "yuklanmoqda" state ham yozilmadi.`,
      mistake: {
        lang: "jsx",
        bad: `// page.jsx (server component)
import { useState } from "react";
export default function Page() {
  const [n, setN] = useState(0);   // xato
  return <p>{n}</p>;
}`,
        good: `"use client";
import { useState } from "react";
export default function Hisoblagich() {
  const [n, setN] = useState(0);
  return <button type="button" onClick={() => setN(n + 1)}>{n}</button>;
}`,
        why: `Hook va hodisalar faqat brauzerda ishlaydi. "use client" ni butun sahifaga emas, faqat interaktiv kichik komponentga qo'y.`
      }
    },
    {
      title: "React da formalar",
      body: `React 19 da forma [[action]] ga funksiya oladi: FormData o'zi keladi. [[useActionState]] natija va kutish holatini beradi.

Katta formalar uchun **React Hook Form** (kam render) va **Zod** (tekshirish sxemasi) juftligi keng ishlatiladi.`,
      analogy: "Oldin arizani o'zing to'ldirib, muhrlab, navbat kutar eding. Endi oynaga tashlaysan, holatini SMS qilib yuborishadi.",
      why: "Oddiy forma — useActionState. Ko'p maydonli, murakkab tekshiruvli — React Hook Form. Har harfda javob kerak bo'lsa — controlled maydon.",
      code: `import { useActionState } from "react";

async function yubor(oldingi, forma) {
  const email = forma.get("email").trim();
  const ism = forma.get("ism").trim();
  const xato = {};
  if (ism.length < 2) xato.ism = "Ism kamida 2 harf";
  if (!email.includes("@")) xato.email = "Email da @ bo'lsin";
  if (Object.keys(xato).length) return { xato, qiymat: { ism, email } };
  await new Promise((ha) => setTimeout(ha, 800));          // server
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
        why: "onSubmit ishlatsang, preventDefault ni unutma: sahifa yangilanib, state yo'qoladi. action ga funksiya bersang, React buni o'zi qiladi.",
        part: true
      }
    },
    {
      title: "Firebase va Firestore",
      body: `**Firebase** — Google ning tayyor back-end xizmati: kirish (Authentication), baza (**Firestore**), fayl saqlash. Firestore da ma'lumot **collection** (to'plam) ichidagi **document** (hujjat) larda turadi.

[[onSnapshot]] — jonli kuzatish: boshqa qurilmada o'zgarsa, senda ham darhol yangilanadi.`,
      analogy: "Umumiy onlayn daftar: serverni o'zing qurmaysan, varaq ochib yozaverasan, do'sting yozganini ham darhol ko'rasan.",
      why: "Portfolio, namuna, kichik ilova uchun tez yo'l. Eng muhimi — **Security Rules** (xavfsizlik qoidalari): kim nimani o'qib, yoza olishini aynan ular belgilaydi. Bepul chegaradan oshsa, pullik.",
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
    return onSnapshot(q, (s) =>                       // qaytargan funksiya — obunani bekor qilish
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
      result: `Firestore dagi ko'rinishi:
users / aziza123 / eslatmalar / Xk2p...  { matn: "Non olish", vaqt: ... }

Security Rules:
match /users/{uid}/eslatmalar/{id} {
  allow read, write: if request.auth.uid == uid;
}
→ har kim faqat o'zinikini ko'radi`,
      mistake: {
        lang: "text",
        bad: "allow read, write: if true;      // hamma hamma narsani o'chira oladi",
        good: `allow read, write: if request.auth != null
                   && request.auth.uid == uid;`,
        why: `apiKey brauzerda ochiq turadi va bu normal holat. Himoya kalitda emas, qoidalarda: "if true" qolib ketsa, baza hammaga ochiq.`
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "jsx",
      task: "React Router dagi uch sahifani lazy bilan ajrat, umumiy kutish ko'rinishi bitta bo'lsin.",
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
      task: "Next.js da kitoblar ro'yxati sahifasini yoz: ma'lumot serverda olinsin, sahifa sarlavhasi (metadata) bo'lsin.",
      solution: `// app/kitoblar/page.jsx
import Link from "next/link";

export const metadata = {
  title: "Kitoblar | Kitobxon",
  description: "O'zbek adabiyoti katalogi",
};

export default async function Kitoblar() {
  const r = await fetch("https://api.kitobxon.uz/kitoblar", { next: { revalidate: 600 } });
  if (!r.ok) throw new Error("Kitoblar yuklanmadi");      // error.jsx ushlaydi
  const kitoblar = await r.json();
  return (
    <ul>
      {kitoblar.map((k) => (
        <li key={k.id}><Link href={\`/kitob/\${k.id}\`}>{k.nomi}</Link></li>
      ))}
    </ul>
  );
}`,
      note: "metadata HTML ning head qismiga tushadi: qidiruv tizimi va ijtimoiy tarmoqdagi ko'rinish uchun muhim."
    },
    {
      level: "Qiyin",
      lang: "jsx",
      task: `**Error Boundary** yoz: ichidagi komponent xato bersa, butun ilova oqarib qolmasin, xabar va "Qayta urin" chiqsin.`,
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
      note: "Bu — class komponent hali ham kerak bo'ladigan yagona keng tarqalgan joy. Tayyor varianti: [[react-error-boundary]] paketi."
    }
  ],
  homework: {
    task: "Kitob do'konini Next.js ga ko'chir: katalog va kitob sahifasi serverda, savat brauzerda, izohlar Firestore da.",
    checklist: [
      `"use client" faqat interaktiv komponentlarda`,
      "View Source da kitob nomi ko'rinadi",
      "Har sahifada metadata bor",
      "Firestore qoidalari faqat egasiga ruxsat beradi",
      "Admin qismi lazy yoki alohida yo'lda"
    ]
  },
  quiz: [
    {
      q: "lazy qayerda chaqiriladi?",
      options: [
        ["Komponentdan tashqarida, fayl boshida", "Ichida bo'lsa, har renderda yangilanadi."],
        ["useEffect ichida", "Komponent yaratish joyi emas."],
        ["Tugma bosilganda", "import ni React o'zi kerak paytda chaqiradi."]
      ],
      answer: 0
    },
    {
      q: "SSR ning asosiy foydasi?",
      options: [
        ["Mazmun birinchi HTML da tayyor keladi", "Tez ko'rinadi, qidiruvga qulay."],
        ["Server kerak bo'lmaydi", "Aksincha, server kerak."],
        ["CSS yozilmaydi", "Aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "Next.js da useState ishlatish uchun?",
      options: [
        [`Fayl boshida [["use client"]]`, "Standart holatda komponent serverda ishlaydi."],
        ["Hech narsa", "Xato chiqadi."],
        ["async yozish", "Client komponent async bo'lmaydi."]
      ],
      answer: 0
    },
    {
      q: "Hydration nima?",
      options: [
        ["Tayyor HTML ga JavaScript ulanib, jonlanishi", "Tugmalar shundan keyin ishlaydi."],
        ["Rasm yuklanishi", "Aloqasi yo'q."],
        ["Baza to'ldirilishi", "Aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "Firestore ni nima himoya qiladi?",
      options: [
        ["Security Rules", "Kim nimani o'qiy olishini belgilaydi."],
        ["Yashirin apiKey", "Brauzerda baribir ko'rinadi."],
        ["HTTPS ning o'zi", "Bu yetarli emas."]
      ],
      answer: 0
    }
  ],
  recap: "Og'ir qismlarni lazy bilan ajrat. Ochiq sayt uchun SSR, Next.js da standart — server component. Firebase da xavfsizlik qoidalarini birinchi yoz.",
  links: [
    ["React: lazy", "https://react.dev/reference/react/lazy"],
    ["Next.js: Learn", "https://nextjs.org/learn"],
    ["Firebase: Firestore", "https://firebase.google.com/docs/firestore"],
    ["React Hook Form", "https://react-hook-form.com/"]
  ],
  terms: [
    ["code splitting", "Kodni bo'laklab yuklash."],
    ["Suspense", "Tayyor bo'lguncha kutish ko'rinishini beradigan komponent."],
    ["CSR", "Sahifani brauzerda qurish."],
    ["SSR", "Sahifani serverda tayyorlash."],
    ["SSG", "HTML ni oldindan yig'ib qo'yish."],
    ["hydration", "Tayyor HTML ga JavaScript ulanishi."],
    ["Next.js", "React uchun to'liq framework."],
    ["server component", "Faqat serverda ishlaydigan komponent."],
    ["Firebase", "Google ning tayyor back-end xizmati."],
    ["Firestore", "Firebase dagi hujjatli baza."],
    ["Error Boundary", "Ichki xatoni ushlab, zaxira ko'rsatadigan komponent."]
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
  title: "TypeScript va test",
  summary: "Kodingni xatolardan himoyalaysan va kursni professional loyiha bilan yakunlaysan.",
  goals: [
    "React loyihani GitHubda professional yuritasan",
    "TypeScript turlarini yozasan",
    "Props ga tur berasan",
    "Jest bilan test yozasan",
    "Keyingi qadamingni rejalashtirasan"
  ],
  sections: [
    {
      title: "GitHub bilan ishlash",
      body: "2-oyda branch va pull request ni o'rganding. React loyihada ustiga **CI** qo'shiladi: har push da test, tekshiruv va yig'ish avtomatik ishlaydi. GitHub da buni **GitHub Actions** bajaradi, sozlamasi [[.github/workflows/]] da.",
      analogy: `Zavoddagi nazorat bekati: har mahsulot chiqishdan oldin tekshiriladi, "bugun esimdan chiqibdi" degan gap bo'lmaydi.`,
      why: "Pull request da qizil belgi chiqsa, birlashtirmaysan. Commit nomlari uchun ko'p jamoada [[feat:]], [[fix:]], [[docs:]] old qo'shimchasi ishlatiladi. Portfolio loyihangda ham CI bo'lsa, yaxshi taassurot qoldiradi.",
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
      - run: npm ci            # aniq versiyalarni o'rnatadi
      - run: npm run lint
      - run: npm test
      - run: npm run build`,
      lang: "text",
      result: `Pull request sahifasida:

✓ Tekshiruv / test (push)     41s
✓ npm run lint
✓ npm test
✗ npm run build               ← qizil bo'lsa, sababini ochib o'qiysan`,
      mistake: {
        lang: "bash",
        bad: `git commit -m "hammasi tayyor"    # 3000 qator, 40 fayl`,
        good: `git commit -m "feat: savatga promokod qo'shildi"
git commit -m "fix: bo'sh savatda jami NaN chiqishi tuzatildi"`,
        why: "Kichik commitni tekshirish, tushunish va kerak bo'lsa, qaytarish oson."
      }
    },
    {
      title: "TypeScript asoslari",
      body: `**TypeScript** (TS) — turlari bor JavaScript. Brauzer uni bilmaydi: tekshirilgach, turlar olib tashlanib, oddiy JavaScript qoladi.

- Oddiy: [[let yosh: number]], [[string[]]]
- Obyekt: [[type User = { ism: string; yosh?: number }]] (? — ixtiyoriy)
- Tanlov (**union**): [[type Holat = "yangi" | "tayyor"]]
- Umumiy tur (**generic**): [[function birinchi<T>(a: T[]): T | undefined]]`,
      analogy: "Yig'iladigan mebel teshiklari: har murvat faqat o'z teshigiga mos. Noto'g'risini burayotganingda bilasan, stul sinib tushganda emas.",
      why: "Tur ko'pincha yozilmaydi, TS o'zi topadi (**inference**). Funksiya parametrlari, props va server ma'lumotiga yoz. Yangi ish e'lonlarining ko'pida TS so'raladi.",
      code: `type Kitob = {
  id: number;
  nomi: string;
  narx: number;
  muallif?: string;                       // bo'lmasligi ham mumkin
};
type Tartib = "arzon" | "qimmat";          // faqat shu ikki qiymat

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
  return savat.jamii;          // imlo xatosi, TS indamaydi
}`,
        good: `type Savat = { jami: number };
function hisobla(savat: Savat) {
  return savat.jami;
}`,
        why: `[[any]] — "tekshirma" degani. Turi noma'lum bo'lsa, [[unknown]] ishlat: undan foydalanishdan oldin tekshirishga majbur qiladi.`
      }
    },
    {
      title: "TypeScript va React",
      body: `Props ga tur yozasan: [[function Tugma({ matn, onBos }: TugmaProps)]]. State turini TS boshlang'ich qiymatdan topadi, bo'sh boshlansa, o'zing aytasan: [[useState<User | null>(null)]].

Yangi loyiha: [[npm create vite@latest nom -- --template react-ts]], fayllar [[.tsx]].`,
      analogy: "Dorixona retsepti: dori nomi, miqdori aniq yozilgan. Farmatsevt taxmin qilmaydi, noto'g'ri yozilgan bo'lsa, qaytaradi.",
      why: `Muharrir props nomlarini o'zi taklif qiladi, unutganingni aytadi. Holatni union bilan yozsang, "xato bor, lekin ma'lumot ham bor" kabi imkonsiz holat kompilyatsiyadan o'tmaydi.`,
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
  if (holat.tur === "xato") return <p>{holat.xabar}</p>;        // TS xabar borligini biladi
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
setUser({ ism: "Ali" });    // xato: null dan boshqasi mumkin emas`,
        good: `type User = { ism: string };
const [user, setUser] = useState<User | null>(null);
setUser({ ism: "Ali" });`,
        why: "null dan boshlasang, TS state faqat null bo'ladi deb tushunadi. Mumkin bo'lgan turlarni aytib qo'y.",
        part: true
      }
    },
    {
      title: "Jest bilan test",
      body: `**Test** — kodni tekshiradigan kod. **Jest** — mashhur test dasturi: [[test("nima", () => { expect(natija).toBe(kutilgan) })]].

Vite loyihada ko'pincha **Vitest** olinadi: yozuvi deyarli bir xil, sozlamasi kamroq. Komponentlar uchun [[@testing-library/react]].`,
      analogy: `Samolyot uchishdan oldingi ro'yxat: har safar bir xil bandlar tekshiriladi, "kecha ishlagan edi" degan ishonch yetmaydi.`,
      why: "Hammasini test qilma. Muhim hisob-kitob (narx, chegirma), avval xato chiqqan joy va asosiy yo'l (kirish, sotib olish) dan boshla. Test uch qismdan iborat: tayyorla, bajar, tekshir.",
      code: `// narx.js
function chegirma(narx, foiz) {
  if (foiz < 0 || foiz > 100) throw new RangeError("Foiz 0 dan 100 gacha");
  return Math.round(narx * (1 - foiz / 100));
}

// narx.test.js (Jest da describe, test, expect tayyor keladi)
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
  console.log(r);              // hech narsa tekshirilmadi
});`,
        good: `test("10% chegirma", () => {
  expect(chegirma(100, 10)).toBe(90);
});`,
        why: `expect bo'lmasa, test doim "o'tadi" va yolg'on ishonch beradi. Nomi ham nima tekshirilayotganini aytsin.`,
        part: true
      }
    },
    {
      title: "Keyingi qadamlar",
      body: `Kurs tugadi, o'rganish esa endi boshlanadi. Tavsiya tartibi:

- Bitta **katta** loyihani oxirigacha yetkaz: 10 ta yarimta loyihadan yaxshiroq
- TypeScript va Next.js ni shu loyihada qo'lla
- Test va CI qo'sh
- Rezyume, GitHub va LinkedIn ni tayyorla
- Ariza yubor va intervyulardan o'rgan`,
      analogy: "Haydovchilik guvohnomasini olding: endi yo'lga chiqib, haqiqiy vaziyatlarda tajriba to'playsan.",
      why: `"Hali tayyor emasman" degan his ko'pchilikda bo'ladi. E'londagi talablarning 60–70 foiziga mos kelsang, ariza yuborishga arziydi. Batafsil reja kurs oxiridagi "Keyingi qadam" sahifasida.`,
      code: `Yakuniy loyiha rejasi: "Kitobxon"

1-hafta  dizayn, sahifalar, komponentlar, router
2-hafta  API, filtr, qidiruv, savat (RTK)
3-hafta  kirish, kabinet, admin (RBAC), til va tema
4-hafta  TypeScript, 10 ta test, CI, tezlik, README, deploy`,
      lang: "text",
      result: `Tayyor loyihada:
✓ ishlab turgan havola
✓ README: nima, nega, qanday ishga tushadi, skrinshot
✓ 30+ mazmunli commit, pull requestlar
✓ telefonda, klaviaturada, sekin internetda tekshirilgan
✓ konsolda xato yo'q`,
      mistake: {
        lang: "text",
        bad: `"Yana bitta kurs ko'raman, keyin loyiha boshlayman"`,
        good: "Loyihani boshla → tiqilib qol → o'sha joyni o'rgan → davom et",
        why: `Ketma-ket kurs ko'rish bilim berganday tuyuladi, lekin muammoni o'zing yechmaguningcha ko'nikma hosil bo'lmaydi. Buni "tutorial hell" deyishadi.`
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "ts",
      task: "Mahsulot turi va jami narxni hisoblaydigan funksiyani TypeScript da yoz. [[soni]] ixtiyoriy bo'lsin.",
      solution: `type Mahsulot = { nomi: string; narx: number; soni?: number };

function jami(savat: Mahsulot[]): number {
  return savat.reduce((s, { narx, soni = 1 }) => s + narx * soni, 0);
}
console.log(jami([{ nomi: "Kitob", narx: 45, soni: 2 }, { nomi: "Ruchka", narx: 3 }]));   // 93`
    },
    {
      level: "O'rta",
      lang: "js",
      task: "3-oydagi palindrom funksiyasi uchun testlar yoz: oddiy, katta harfli, bo'sh, palindrom bo'lmagan holat.",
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
      note: "[[test.each]] bir xil testni jadval bo'yicha takrorlaydi. Bo'sh matn palindrommi, degan savolga javobni ham test hujjatlab qo'yadi."
    },
    {
      level: "Qiyin",
      lang: "ts",
      task: "Turli holatlarni to'liq qamraydigan switch yoz: yangi holat qo'shilsa-yu, unutilsa, TypeScript xato bersin.",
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
      const qolmadi: never = h;      // yangi tur qo'shilsa, shu qator qizaradi
      return qolmadi;
    }
  }
}
console.log(matn({ tur: "tayyor", soni: 5 }));   // 5 ta natija`,
      note: `[[never]] — "bu yerga hech qachon kelinmaydi" degan tur. Unutilgan holat shu yerga tushadi va kompilyatsiya to'xtaydi.`
    }
  ],
  homework: {
    task: `Yakuniy loyiha: "Kitobxon" ni to'rt haftalik reja bo'yicha tugat. TypeScript, kamida 10 ta test, GitHub Actions va jonli havola bo'lsin.`,
    checklist: [
      "any ishlatilmagan yoki sababi izohlangan",
      "Narx va savat hisobi testlangan",
      "CI yashil",
      "README da skrinshot, havola va ishga tushirish bor",
      "Lighthouse da Accessibility 90 dan yuqori",
      "Loyihani tushuntirib, 2 daqiqalik og'zaki taqdimot tayyorladim"
    ]
  },
  quiz: [
    {
      q: "TypeScript xatoni qachon ko'rsatadi?",
      options: [
        ["Yozayotganda va yig'ishda", "Foydalanuvchiga yetmasdan oldin."],
        ["Brauzerda ishlayotganda", "U paytda turlar olib tashlangan."],
        ["Faqat testda", "Test alohida vosita."]
      ],
      answer: 0
    },
    {
      q: "[[muallif?: string]] nimani bildiradi?",
      options: [
        ["Maydon bo'lmasligi ham mumkin", "string yoki undefined."],
        ["Savol berilsin", "? — ixtiyoriylik belgisi."],
        ["Maydon taqiqlangan", "Aksincha, ruxsat etilgan."]
      ],
      answer: 0
    },
    {
      q: "any ning zarari?",
      options: [
        ["Tekshiruvni o'chirib qo'yadi", "Imlo xatosi ham o'tib ketadi."],
        ["Kodni sekinlashtiradi", "Turlar ishlashda yo'q."],
        ["Xato beradi", "Aksincha, hamma narsaga indamaydi."]
      ],
      answer: 0
    },
    {
      q: "Nimani birinchi test qilasan?",
      options: [
        ["Muhim hisob-kitob va asosiy yo'lni", "Xatosi eng qimmatga tushadigan joy."],
        ["Hamma tugma rangini", "Tez o'zgaradi, foydasi kam."],
        ["React ning o'zini", "Uni React jamoasi testlaydi."]
      ],
      answer: 0
    },
    {
      q: "CI nima qiladi?",
      options: [
        ["Har push da tekshiruvlarni avtomatik ishlatadi", "Lint, test, build."],
        ["Kod yozib beradi", "Yozish sening ishing."],
        ["Dizayn chizadi", "Aloqasi yo'q."]
      ],
      answer: 0
    }
  ],
  recap: "TypeScript xatoni yozayotganda, test esa o'zgartirgandan keyin ko'rsatadi, CI ikkalasini ham unutishga yo'l qo'ymaydi. Endi bitta loyihani oxiriga yetkaz.",
  links: [
    ["TypeScript qo'llanmasi", "https://www.typescriptlang.org/docs/handbook/intro.html"],
    ["React va TypeScript", "https://react.dev/learn/typescript"],
    ["Jest", "https://jestjs.io/docs/getting-started"],
    ["Testing Library", "https://testing-library.com/docs/react-testing-library/intro/"],
    ["GitHub Actions", "https://docs.github.com/en/actions"]
  ],
  terms: [
    ["CI", "Har o'zgarishda avtomatik tekshirish."],
    ["GitHub Actions", "GitHub ning avtomatlashtirish xizmati."],
    ["TypeScript", "Turlari bor JavaScript."],
    ["union", "Bir necha turdan biri: A | B."],
    ["generic", "Tur parametri: funksiya istalgan tur bilan ishlaydi."],
    ["inference", "Turni TypeScript o'zi topishi."],
    ["any / unknown", "Tekshirilmaydigan va tekshirish talab qiladigan noma'lum tur."],
    ["Jest", "Mashhur test dasturi."],
    ["Vitest", "Vite bilan ishlaydigan test dasturi."],
    ["unit test", "Bitta funksiyani tekshiradigan test."],
    ["E2E test", "Ilovani boshidan oxirigacha foydalanuvchidek tekshirish."],
    ["lint", "Kod uslubi va xatolarini avtomatik tekshirish."]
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
