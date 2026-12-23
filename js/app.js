/* Sayt dvigateli: router, qidiruv, progress, tema, test, muharrir.
   Hech qanday kutubxona ishlatilmagan. */
(function () {
  'use strict';

  /* ---------- 1. Til va kurs haqida umumiy ma'lumot ---------- */
  var KEY = 'fe-kurs', LANG = window.TIL === 'ru' ? 'ru' : 'uz', DICT = (window.TARJIMA || {})[LANG] || {};
  // Interfeys matnlari o'zbekcha yoziladi, ruschasi js/i18n.js dan olinadi. {0}, {1} — o'zgaruvchi joyi
  function _(t) {
    var a = arguments, v = DICT[t.replace(/\u02BB/g, "'")] || t;
    return v.replace(/\{(\d)\}/g, function (m, i) { return a[+i + 1]; });
  }
  var ILLUS = window.ILLUS = {}, MONTHS = [], COURSE = [], NEXT = null, HERO = null, FULL = {};
  var LANGS = { html: 'HTML', css: 'CSS', js: 'JavaScript', scss: 'SCSS', bash: 'Terminal', json: 'JSON', jsx: 'JSX', tsx: 'TSX', ts: 'TypeScript', text: _('Matn') };

  /* ---------- 2. Kichik yordamchilar ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function where(l) { return _('{0}-oy, {1}-dars', l.month, l.day); }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }

  // Matn ichidagi belgilar: [[kod]] va **qalin**
  function inline(s) {
    return String(s).split(/(\[\[[\s\S]*?\]\](?!\]))/).map(function (p) {
      if (p.slice(0, 2) === '[[' && p.slice(-2) === ']]') return '<code class="inl">' + esc(p.slice(2, -2).trim()) + '</code>';
      return esc(p).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    }).join('');
  }
  // Bo'sh qator — yangi paragraf, "- " — ro'yxat
  function rich(s) {
    return String(s).trim().split(/\n\s*\n/).map(function (b) {
      var out = '', para = [], list = [];
      function flushP() { if (para.length) { out += '<p>' + inline(para.join(' ')) + '</p>'; para = []; } }
      function flushL() { if (list.length) { out += '<ul>' + list.map(function (l) { return '<li>' + inline(l) + '</li>'; }).join('') + '</ul>'; list = []; } }
      b.split('\n').forEach(function (l) {
        l = l.trim();
        if (/^- /.test(l)) { flushP(); list.push(l.slice(2)); } else { flushL(); para.push(l); }
      });
      flushP(); flushL();
      return out;
    }).join('');
  }
  function plain(s) { return String(s || '').replace(/\[\[([\s\S]*?)\]\](?!\])/g, '$1').replace(/\*\*/g, '').replace(/\s+/g, ' '); }

  // o' va g' ni to'g'ri belgi bilan (oʻ, gʻ) ko'rsatish; kodga tegilmaydi
  function typo(root) {
    if (LANG !== 'uz') return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return n.parentElement.closest('code,pre,textarea,.mono,.console') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    }), n;
    while ((n = w.nextNode())) {
      if (n.nodeValue.indexOf("'") < 0) continue;
      n.nodeValue = n.nodeValue.replace(/([oOgG])'/g, '$1\u02BB').replace(/([A-Za-z0-9])'(?=[A-Za-z])/g, '$1\u02BC');
    }
  }

  /* ---------- 3. Saqlash (localStorage) ---------- */
  var store = { done: {}, checks: {}, last: null, theme: null };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    Object.keys(saved || {}).forEach(function (k) { if (saved[k] !== null && saved[k] !== undefined) store[k] = saved[k]; });
  } catch (e) { /* saqlangan ma'lumot o'qilmasa, noldan boshlaymiz */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* maxfiy oynada yozib bo'lmasligi mumkin */ } }
  function doneIn(m) { return COURSE.filter(function (l) { return l.month === m && store.done[l.id]; }).length; }
  function lessonsOf(m) { return COURSE.filter(function (l) { return l.month === m; }); }

  /* ---------- 3a. Fayllarni kerak bo'lganda yuklash ----------
     Bosh sahifa uchun faqat mundarija kerak. Oy fayli shu oy darsi ochilganda yuklanadi. */
  var waits = {};
  function script(src) {
    return waits[src] || (waits[src] = new Promise(function (ok, no) {
      var t = document.createElement('script');
      t.src = src; t.onload = ok;
      t.onerror = function () { delete waits[src]; no(new Error(src)); };
      document.head.appendChild(t);
    }));
  }
  var DIR = 'js/data/' + LANG + '/';
  function loadMonth(n) {
    return Promise.all([script(DIR + 'month-' + n + '.js'), script(DIR + 'rasm-' + n + '.js')]).then(function () {
      (window.COURSE || []).forEach(function (l) { FULL[l.id] = l; });
    });
  }
  function loadNext() { return script(DIR + 'next.js').then(function () { NEXT = window.NEXT; NEXT.sections.forEach(function (s) { s.next = true; }); }); }
  function loadAll() { return Promise.all([1, 2, 3, 4, 5].map(loadMonth).concat(loadNext())); }

  /* ---------- 4. Sintaksis ranglash ---------- */
  function paint(code, rules) {
    var re = new RegExp(rules.map(function (r) { return '(' + r[1].source + ')'; }).join('|'), 'gm');
    var out = '', last = 0, m;
    while ((m = re.exec(code))) {
      if (!m[0]) { re.lastIndex++; continue; }
      out += esc(code.slice(last, m.index));
      for (var i = 1; i < m.length; i++) if (m[i] !== undefined) { out += '<span class="t-' + rules[i - 1][0] + '">' + esc(m[0]) + '</span>'; break; }
      last = m.index + m[0].length;
    }
    return out + esc(code.slice(last));
  }
  var STR = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/;
  var R_CSS = [
    ['com', /\/\*[\s\S]*?\*\//], ['str', STR], ['kw', /[@%][\w-]+|!important|&/], ['attr', /--[\w-]+|\$[\w-]+/],
    ['tag', /[\w-]+(?=\s*:[^{};]*;)/], ['num', /#[0-9a-fA-F]{3,8}\b|-?\b\d*\.?\d+(?:px|r?em|vw|vh|dvh|fr|deg|ms|s|%)?/],
    ['fn', /::?[a-z-]+(?=[^;{}]*\{)|[\w-]+(?=\()|[.#][A-Za-z_][\w-]*/]
  ];
  var R_JS = [
    ['com', /\/\/[^\n]*|\/\*[\s\S]*?\*\//], ['str', /`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/],
    ['kw', /\b(?:const|let|var|function|return|if|else|for|while|do|of|in|new|class|extends|super|this|import|export|from|default|async|await|try|catch|finally|throw|switch|case|break|continue|typeof|instanceof|null|undefined|true|false|delete|void|yield|interface|type|enum|implements)\b/],
    ['num', /\b\d[\d_]*\.?\d*\b/], ['fn', /[A-Za-z_$][\w$]*(?=\()/]
  ];
  var R_JSX = [['com', /\{\/\*[\s\S]*?\*\/\}/], ['tag', /<\/?[A-Za-z][\w.]*|\/>|<>|<\/>/], ['attr', /\b[\w-]+(?==["{])/]].concat(R_JS);
  var R_BASH = [['com', /#[^\n]*/], ['str', STR], ['fn', /^\$? ?(?:git|npm|npx|node|cd|mkdir|ls|code|sass|touch)\b/], ['attr', /\s--?[\w-]+/]];
  var R_JSON = [['tag', /"(?:\\.|[^"\\])*"(?=\s*:)/], ['str', STR], ['num', /-?\b\d+(?:\.\d+)?\b/], ['kw', /\b(?:true|false|null)\b/]];
  var R_TAG = [['str', /"[^"]*"|'[^']*'/], ['tag', /^<\/?[\w-]+|\/?>$/], ['attr', /[\w:-]+/]];
  function hlHtml(code) {
    var re = /(<!--[\s\S]*?-->)|(<style[^>]*>)([\s\S]*?)(<\/style>)|(<script[^>]*>)([\s\S]*?)(<\/script>)|(<!doctype[^>]*>)|(<\/?[a-zA-Z][^>]*>)/gi, out = '', last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      if (m[1]) out += '<span class="t-com">' + esc(m[1]) + '</span>';
      else if (m[2]) out += paint(m[2], R_TAG) + paint(m[3], R_CSS) + paint(m[4], R_TAG);
      else if (m[5]) out += paint(m[5], R_TAG) + paint(m[6], R_JS) + paint(m[7], R_TAG);
      else if (m[8]) out += '<span class="t-kw">' + esc(m[8]) + '</span>';
      else out += paint(m[9], R_TAG);
      last = m.index + m[0].length;
    }
    return out + esc(code.slice(last));
  }
  function hl(code, lang) {
    switch (lang) {
      case 'html': return hlHtml(code);
      case 'css': case 'scss': return paint(code, lang === 'scss' ? [['com', /\/\/[^\n]*/]].concat(R_CSS) : R_CSS);
      case 'js': case 'ts': return paint(code, R_JS);
      case 'jsx': case 'tsx': return paint(code, R_JSX);
      case 'bash': return paint(code, R_BASH);
      case 'json': return paint(code, R_JSON);
      default: return esc(code);
    }
  }

  /* ---------- 5. Jonli natija (iframe) ---------- */
  function picture(sky, land, sun) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="' + sky + '"/><circle cx="450" cy="100" r="46" fill="' + sun + '"/><path d="M0 320L150 140l110 130 90-90 250 220H0z" fill="' + land + '"/><path d="M0 340q150-60 300 0t300 0v60H0z" fill="#23423a"/></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29');
  }
  // Misollardagi rasm nomlari shu chizmalarga almashtiriladi, shuning uchun internet kerak emas
  var PICS = { 'tog.jpg': picture('#bfe0ea', '#5b7f8c', '#fff3c4'), 'shahar.jpg': picture('#f6c9a0', '#8a5a6b', '#fff'), 'avatar.jpg': picture('#d9d3f0', '#6d6a9c', '#ffe08a') };
  var frameNo = 0, frames = {};
  function bridge(id) {
    return '<script>(function(){var id=' + id + ';function s(d){d.fid=id;parent.postMessage(d,"*")}' +
      'function f(v){if(typeof v==="string")return v;if(v instanceof Error)return String(v);if(typeof v==="function")return String(v);if(v===undefined)return"undefined";if(v&&v.nodeType)return"<"+String(v.nodeName).toLowerCase()+">";try{var j=JSON.stringify(v);return j===undefined?String(v):j}catch(e){return String(v)}}' +
      '["log","info","warn","error","table"].forEach(function(k){console[k]=function(){s({t:"log",k:k,m:[].map.call(arguments,f).join(" ")})}});' +
      '["localStorage","sessionStorage"].forEach(function(n){try{window[n].getItem("x")}catch(e){var m={};Object.defineProperty(window,n,{configurable:true,value:{getItem:function(k){return Object.prototype.hasOwnProperty.call(m,k)?m[k]:null},setItem:function(k,v){m[k]=String(v)},removeItem:function(k){delete m[k]},clear:function(){m={}},key:function(i){return Object.keys(m)[i]||null},get length(){return Object.keys(m).length}}})}});' +
      'window.alert=function(m){s({t:"toast",m:String(m)})};window.confirm=function(m){s({t:"toast",m:String(m)});return true};window.prompt=function(m,d){s({t:"toast",m:'+ JSON.stringify(_('Bu oynada prompt yopiq: ')) +'+m});return d===undefined?null:d};' +
      'addEventListener("error",function(e){s({t:"log",k:"error",m:e.message})});' +
      'addEventListener("unhandledrejection",function(e){s({t:"log",k:"error",m:String(e.reason)})});' +
      'addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||e.defaultPrevented)return;e.preventDefault();var h=a.getAttribute("href");if(h[0]==="#"){var x=h.length>1&&document.getElementById(h.slice(1));if(x)x.scrollIntoView({behavior:getComputedStyle(document.documentElement).scrollBehavior})}else s({t:"toast",m:'+ JSON.stringify(_('Havola: ')) +'+h})});' +
      'addEventListener("submit",function(e){if(e.defaultPrevented)return;e.preventDefault();s({t:"toast",m:'+ JSON.stringify(_('Forma yuborildi')) +'})});' +
      'function h(){var b=document.body;if(b)s({t:"h",h:Math.ceil(b.getBoundingClientRect().height+parseFloat(getComputedStyle(b).marginTop)+parseFloat(getComputedStyle(b).marginBottom))})}' +
      'addEventListener("load",h);addEventListener("DOMContentLoaded",function(){h();if(window.ResizeObserver)new ResizeObserver(h).observe(document.body);var w=0;new MutationObserver(function(){if(!w)w=setTimeout(function(){w=0;h()},30)}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true})})})()<\/script>';
  }
  function buildDoc(p, id) {
    var html = p.html || '', js = (p.js || '').replace(/<\/script/gi, '<\\/script');
    var base = '<style>:where(body){margin:16px;font:16px/1.5 system-ui,"Segoe UI",sans-serif;color:#16242a;display:flow-root}</style>';
    var css = p.css ? '<style>' + p.css + '</style>' : '';
    var out;
    if (/<!doctype|<html/i.test(html)) {
      out = html.replace(/<head[^>]*>/i, function (h) { return h + bridge(id) + base; });
      if (out === html) out = bridge(id) + base + html;
      out = css ? out.replace(/<\/head>/i, function (h) { return css + h; }) : out;
      if (js) out += '<script>' + js + '<\/script>';
    } else {
      out = '<!DOCTYPE html><html lang="' + LANG + '"><head><meta charset="utf-8">' + bridge(id) + base + css + '</head><body>' + html + (js ? '<script>' + js + '<\/script>' : '') + '</body></html>';
    }
    // Kutubxona matni alohida faylda, u faqat kerak bo'lganda yuklanadi (start ga qara)
    if (/bootstrap/.test(html)) out = out.replace(/<link[^>]*bootstrap[^>]*>|<!-- *bootstrap *-->/, function () { return '<style>' + window.BOOTSTRAP_CSS + '</style>'; });
    if (p.react) out = out.replace('<body>', function () { return '<body><script>' + window.REACT_LIB + '<\/script>'; });
    Object.keys(PICS).forEach(function (k) { out = out.split(k).join(PICS[k]); });
    return out;
  }
  function frame(p, title, minH) {
    var id = ++frameNo;
    frames[id] = { min: minH || 60, p: p };
    return '<iframe sandbox="allow-scripts" data-fid="' + id + '" title="' + esc(title) + '" style="height:' + (minH || 60) + 'px"></iframe>';
  }
  // Jonli oyna ekranga yaqinlashganda ishga tushadi, shuning uchun dars tez ochiladi
  function start(f) {
    var id = f.dataset.fid, x = frames[id];
    if (!x || x.live) return;
    var lib = x.p.react ? 'js/lib/react-lib.js' : /bootstrap/.test(x.p.html || '') ? 'js/lib/bootstrap-css.js' : '';
    function show() { x.live = true; f.srcdoc = buildDoc(x.p, id); }
    if (lib) script(lib).then(show); else show();
  }
  var eye = window.IntersectionObserver ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { eye.unobserve(e.target); start(e.target); } });
  }, { rootMargin: '400px 0px' }) : null;
  function watch(root) { $$('iframe[data-fid]', root).forEach(function (f) { if (eye) eye.observe(f); else start(f); }); }
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || !d.fid) return;
    var el = $('iframe[data-fid="' + d.fid + '"]');
    if (!el || e.source !== el.contentWindow) return;
    if (d.t === 'h') el.style.height = Math.min(Math.max(d.h, (frames[d.fid] || {}).min || 60), 640) + 'px';
    if (d.t === 'toast') toast(d.m);
    if (d.t === 'log') {
      var c = el.closest('.editor') && $('.console', el.closest('.editor'));
      if (!c || c.childElementCount > 200) return;
      var row = document.createElement('div');
      if (d.k === 'error') row.className = 'err';
      row.textContent = (d.k === 'error' ? _('Xato') + ': ' : '') + d.m;
      c.appendChild(row);
      c.scrollTop = c.scrollHeight;
    }
  });

  /* ---------- 6. Bo'laklar: kod, natija, rasm ---------- */
  function codeBox(code, lang, cls, label) {
    return '<div class="code ' + (cls || '') + (lang === 'text' ? ' plain' : '') + '"><div class="bar"><span>' + esc(label || LANGS[lang] || lang || '') + '</span>' +
      (cls === 'bad' ? '' : '<button type="button" class="copy">' + _('Nusxalash') + '</button>') +
      '</div><pre tabindex="0"><code>' + hl(code.replace(/^\n|\s+$/g, ''), lang) + '</code></pre></div>';
  }
  // Media query bor misollarda ekran enini almashtirish tugmalari chiqadi
  function widths(p) {
    if (!/@media|@container|bootstrap|auto-fit|clamp\(/.test((p.html || '') + (p.css || ''))) return '';
    return '<span class="widths" role="group" aria-label="' + _('Ekran eni') + '"><button type="button" class="copy" data-w="360">360px</button><button type="button" class="copy" data-w="520">520px</button><button type="button" class="copy" data-w="">' + _('To\'liq') + '</button></span>';
  }
  // Misolni o'z kompyuteringda ochish uchun to'liq fayl: yordamchi HTML va CSS ham ko'rinadi
  function pad(t, n) { var sp = new Array(n + 1).join(' '); return t.replace(/^\n+|\s+$/g, '').split('\n').map(function (x) { return x ? sp + x : x; }).join('\n'); }
  function fullDoc(p, title) {
    var html = (p.html || '').replace(/<!-- *bootstrap *-->\n?/, ''), boot = html !== (p.html || '');
    return '<!DOCTYPE html>\n<html lang="' + LANG + '">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>' + plain(title).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</title>\n' +
      (boot ? '  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">\n' : '') +
      (p.css ? '  <style>\n' + pad(p.css, 4) + '\n  </style>\n' : '') + '</head>\n<body>\n' + (/<pre|<textarea/.test(html) ? html : pad(html, 2)) + '\n' +
      (p.js ? '\n  <script>\n' + p.js.replace(/^\n+|\s+$/g, '') + '\n  <\/script>\n' : '') + '</body>\n</html>';
  }
  function fullBox(s, p) {
    if (p.react) {
      var need = {}; s.code.replace(/from "([^".][^"]*)"/g, function (m, n) { if (!/^react(-dom)?(\/|$)/.test(n)) need[n] = 1; });
      var ks = Object.keys(need);
      return '<div class="prose note"><p>' + inline(_("O'zingda ishlatish: Vite loyihangdagi [[src/App.jsx]] ichini shu kod bilan almashtir.") + (ks.length ? ' ' + _("Avval o'rnat:") + ' [[npm install ' + ks.join(' ') + ']].' : '')) + '</p></div>' +
        (p.css ? '<details class="full"><summary>' + _('Bu misolning CSS fayli') + '</summary><p>' + inline(_("[[src/index.css]] ga qo'y.")) + '</p>' + codeBox(p.css, 'css') + '</details>' : '');
    }
    if (/<!doctype|<html/i.test(p.html || '')) return '';
    var doc = fullDoc(p, s.title);
    var pic = (doc.match(/(tog|shahar|avatar)\.jpg/) || [])[0];
    return '<details class="full"><summary>' + _('To\'liq fayl: o\'z kompyuteringda ochish uchun') + '</summary><p>' + inline(_('Hammasini nusxala, [[index.html]] nomi bilan saqla va brauzerda och.') + (pic ? ' ' + _("[[{0}]] o'rniga o'z rasming nomini yoz.", pic) : '')) + '</p>' + codeBox(doc, 'html') + '</details>';
  }
  function demoBox(s) {
    if (!s.demo) return '';
    var p = s.demo === true ? { html: s.lang === 'html' ? s.code : '', css: s.lang === 'css' ? s.code : '', js: s.lang === 'js' ? s.code : '' }
      : typeof s.demo === 'string' ? { html: s.demo, css: s.lang === 'css' ? s.code : '', js: s.lang === 'js' ? s.code : '' } : s.demo;
    return '<div class="out"><div class="bar"><span>' + _('Brauzerda ko\'rinishi') + '</span>' + widths(p) + '</div>' + frame(p, s.title + ': ' + _('natija'), s.demoH) + '</div>' + fullBox(s, p);
  }
  function figure(id) {
    var i = ILLUS[id];
    if (!i) { console.error('Rasm topilmadi: ' + id); return ''; }
    return '<figure><div class="fig">' + i.svg.replace('<svg', '<svg class="il" role="img" aria-label="' + esc(i.alt || plain(i.caption)) + '"') + '</div><figcaption>' + inline(i.caption) + '</figcaption></figure>';
  }
  function section(s, i) {
    var h = '<section class="sec" id="s' + i + '"><span class="ln" aria-hidden="true">' + (i + 1) + '</span><h2 tabindex="-1">' + inline(s.title) + '</h2><div class="prose">' + rich(s.body) + '</div>';
    if (s.analogy) h += '<div class="analogy"><h3>' + _('Hayotdan misol') + '</h3><p>' + inline(s.analogy) + '</p></div>';
    if (s.why) h += '<div class="prose"><h3>' + _(s.next ? 'Maslahat' : 'Nega va qachon kerak') + '</h3>' + rich(s.why) + '</div>';
    if (s.code) h += '<h3>' + _(s.next || s.lang === 'text' ? 'Namuna' : 'Kod misoli') + '</h3>' + codeBox(s.code, s.lang);
    if (s.result) h += '<div class="out text"><div class="bar"><span>' + _('Natija') + '</span></div><pre>' + esc(s.result) + '</pre></div>';
    h += demoBox(s);
    [].concat(s.illustration || []).forEach(function (id) { h += figure(id); });
    if (s.mistake) h += '<div class="mistake"><h3>' + _('Ko\'p uchraydigan xato') + '</h3>' + (s.mistake.part ? '<p class="part">' + _('Bu kodning bir bo\'lagi, yolg\'iz o\'zi ishlamaydi. Undagi nomlar loyihangdagi qolgan kodda yaratilgan bo\'ladi.') + '</p>' : '') + '<div class="pair">' + codeBox(s.mistake.bad, s.mistake.lang || s.lang || 'text', 'bad', _('Xato')) + codeBox(s.mistake.good, s.mistake.lang || s.lang || 'text', 'good', _("To'g'ri")) + '</div><div class="prose">' + rich(s.mistake.why) + '</div></div>';
    if (s.checks) h += '<h3>' + _('Tekshirish ro\'yxati') + '</h3>' + checks(s.checks, 'n' + i);
    if (s.links) h += '<div class="prose"><h3>' + _('Havolalar') + '</h3>' + linkList(s.links) + '</div>';
    return h + '</section>';
  }
  function checks(list, key) {
    return '<ul class="checks">' + list.map(function (c, i) {
      var k = key + ':' + i;
      return '<li><label><input type="checkbox" data-ck="' + k + '"' + (store.checks[k] ? ' checked' : '') + '><span>' + inline(c) + '</span></label></li>';
    }).join('') + '</ul>';
  }
  function linkList(ls) { return '<ul>' + ls.map(function (a) { return '<li><a href="' + esc(a[1]) + '" target="_blank" rel="noopener">' + esc(a[0]) + '</a></li>'; }).join('') + '</ul>'; }

  /* ---------- 7. Mini muharrir ---------- */
  function editorHtml(p, id) {
    var tabs = ['html', 'css', 'js'].filter(function (k) { return p[k] !== undefined && (p[k] !== '' || k === 'html'); });
    return '<div class="editor" data-editor="' + id + '"><div class="tabs" role="tablist" aria-label="' + _('Fayllar') + '">' +
      tabs.map(function (k, i) { return '<button type="button" role="tab" id="' + id + k + '" data-k="' + k + '" aria-selected="' + (i === 0) + '" tabindex="' + (i ? -1 : 0) + '">' + LANGS[k] + '</button>'; }).join('') +
      '<button type="button" class="copy reset">' + _('Boshiga qaytarish') + '</button></div>' +
      '<div class="pane" role="tabpanel"><pre aria-hidden="true"><code></code></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="' + _('Kod muharriri') + '"></textarea></div>' +
      '<div class="out"><div class="bar"><span>' + _('Natija') + '</span>' + widths(p) + '</div>' + frame({}, _('Muharrir natijasi'), p.h || 150) + '</div><div class="console" aria-live="polite" aria-label="' + _('Konsol') + '"></div></div>';
  }
  function editorInit(root, p) {
    var state = { html: p.html || '', css: p.css || '', js: p.js || '' }, cur = 'html', timer;
    var ta = $('textarea', root), pre = $('pre', root), fr = $('iframe', root), con = $('.console', root), tabs = $$('[role=tab]', root);
    cur = tabs[0].dataset.k;
    function draw() { $('code', pre).innerHTML = hl(ta.value, cur) + '\n'; pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; }
    function run() { var x = frames[fr.dataset.fid]; con.textContent = ''; x.p = state; if (x.live) fr.srcdoc = buildDoc(state, fr.dataset.fid); }
    function show(k) {
      cur = k;
      tabs.forEach(function (t) { var on = t.dataset.k === k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
      ta.value = state[k]; ta.scrollTop = ta.scrollLeft = 0; draw();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t.dataset.k); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); show(n.dataset.k);
      });
    });
    ta.addEventListener('input', function () { state[cur] = ta.value; draw(); clearTimeout(timer); timer = setTimeout(run, 400); });
    ta.addEventListener('scroll', function () { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; });
    var free = false; // Esc bosilgach, Tab odatdagidek keyingi elementga o'tadi
    ta.addEventListener('blur', function () { free = false; });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { free = true; return; }
      if (e.key === 'Tab' && !e.shiftKey && !free) {
        e.preventDefault();
        ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end');
        ta.dispatchEvent(new Event('input'));
      } else if (e.key !== 'Tab') free = false;
    });
    $('.reset', root).addEventListener('click', function () { state = { html: p.html || '', css: p.css || '', js: p.js || '' }; show(cur); run(); });
    show(cur); run(); watch(root);
  }

  /* ---------- 8. Test ---------- */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function quizHtml(qs) {
    return '<div class="quiz">' + qs.map(function (q, i) {
      var opts = q.options.map(function (o, k) { return { t: o[0], w: o[1], ok: k === q.answer }; });
      return '<div class="q" role="group" aria-labelledby="q' + i + '"><p id="q' + i + '">' + (i + 1) + '. ' + inline(q.q) + '</p>' + shuffle(opts).map(function (o) {
        return '<button type="button" class="opt" data-ok="' + (o.ok ? 1 : 0) + '" data-why="' + esc(o.w) + '">' + inline(o.t) + '</button>';
      }).join('') + '</div>';
    }).join('') + '<p class="score" aria-live="polite"></p><button type="button" class="btn line small again" hidden>' + _('Testni qayta ishlash') + '</button></div>';
  }
  function quizInit(box, qs) {
    var right = 0, answered = 0;
    box.addEventListener('click', function (e) {
      if (e.target.closest('.again')) {
        var n = document.createElement('div'); n.innerHTML = quizHtml(qs); typo(n);
        var nb = n.firstChild; box.replaceWith(nb); quizInit(nb, qs); $('.opt', nb).focus(); return;
      }
      var b = e.target.closest('.opt');
      if (!b || b.hasAttribute('aria-disabled')) return;
      answered++;
      if (b.dataset.ok === '1') right++;
      $$('.opt', b.closest('.q')).forEach(function (o) {
        o.setAttribute('aria-disabled', 'true');
        var ok = o.dataset.ok === '1';
        if (ok) o.classList.add('right'); else if (o === b) o.classList.add('wrong');
        var sm = document.createElement('small');
        sm.innerHTML = (ok ? '<b>' + _("To'g'ri") + '.</b> ' : o === b ? '<b>' + _("Noto'g'ri") + '.</b> ' : '') + inline(o.dataset.why);
        typo(sm); o.appendChild(sm);
      });
      if (answered === qs.length) {
        $('.score', box).textContent = _('Natijang: {0} tadan {1} ta.', qs.length, right) + ' ' + (right === qs.length ? _('Mavzuni yaxshi tushunibsan.') : right >= 3 ? _('Xato qilgan savollaring izohini o\u02BBqib chiq.') : _('Darsni yana bir marta ko\u02BBrib chiq, keyin testni takrorla.'));
        $('.again', box).hidden = false;
      }
    });
  }

  /* ---------- 9. Sahifalar ---------- */
  var main = $('#main'), side = $('#side'), toc = $('#toc'), shell = $('#shell'), spy = null;

  function meter(done, total, label) { return '<div class="meter" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct(done, total) + '"><i style="width:' + pct(done, total) + '%"></i></div>'; }

  function home() {
    var next = COURSE.filter(function (l) { return l.id === store.last; })[0];
    var total = MONTHS.length * 12, done = COURSE.filter(function (l) { return store.done[l.id]; }).length;
    var h = '<div class="home"><section class="hero"><div><h1 tabindex="-1">' + _('Front-end 5\u00A0oyda, noldan') + '</h1>' +
      "<p>" + _("60 ta dars. Har birida tushuntirish, rasm va shu yerning o'zida ishlaydigan kod bor. Shu sahifadagi kodni o'zgartir va natijasini ko'r: birinchi qadaming shu.") + "</p>" +
      (COURSE.length ? '<a class="btn" href="#/dars/' + (next || COURSE[0]).id + '">' + (next ? _('Davom etish') + ': ' + where(next) : _('Boshlash')) + '</a>' : '') +
      '</div><div data-month="1">' + editorHtml(HERO, 'hero') + '</div></section>' +
      '<div class="total"><span>' + _('{0} darsdan {1} tasi tugadi, {2}%', total, done, pct(done, total)) + '</span><div class="meter" role="progressbar" aria-label="' + _('Umumiy progress') + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct(done, total) + '">' +
      MONTHS.map(function (m) { return '<i data-month="' + m.n + '" style="width:' + (doneIn(m.n) / total * 100) + '%"></i>'; }).join('') + '</div></div>' +
      '<section class="road"><h2>' + _('Yo\'l xaritasi') + '</h2>' + MONTHS.map(function (m) {
        var n = lessonsOf(m.n).length, d = doneIn(m.n);
        return '<article class="month" data-month="' + m.n + '"><div class="mn">' + _('{0}-oy', m.n) + '</div><div><h3>' + esc(m.title) + '</h3><p>' + esc(m.learn) + '</p><p><strong>' + _('Oy oxirida:') + '</strong> ' + esc(m.project) + '</p></div><div class="side-info"><span>' + d + ' / 12 ' + _('dars') + ', ' + pct(d, 12) + '%</span>' + meter(d, 12, _('{0}-oy progressi', m.n)) +
          (n ? '<a class="btn line small" href="#/oy/' + m.n + '">' + _('Darslarni ko\'rish') + '</a>' : '') + '</div></article>';
      }).join('') + (NEXT ? '<article class="month"><div class="mn">+</div><div><h3>' + _('Keyingi qadam') + '</h3><p>' + inline(NEXT.summary) + '</p></div><div class="side-info"><a class="btn line small" href="#/keyingi">' + _('Rejani ko\'rish') + '</a></div></article>' : '') + '</section></div>';
    render(h, 'wide', _('Front-end 5 oyda'));
    editorInit($('[data-editor=hero]'), HERO);
  }

  function month(n) {
    var m = MONTHS[n - 1], ls = lessonsOf(n);
    if (!m || !ls.length) return notFound();
    var d = doneIn(n);
    render('<div class="page" data-month="' + n + '"><div class="where"><a href="#/">' + _('Bosh sahifa') + '</a><span>' + _('{0}-oy', n) + '</span></div><h1 tabindex="-1">' + esc(m.title) + '</h1><p class="lead">' + esc(m.learn) + '</p><p><strong>' + _('Oy oxirida:') + '</strong> ' + esc(m.project) + '</p><p>' + _('{0} / 12 dars tugadi', d) + '</p>' + meter(d, 12, _('Oy progressi')) +
      '<ol class="lessons">' + ls.map(function (l) { return '<li><a href="#/dars/' + l.id + '"><span class="num">' + l.day + '</span><span><strong>' + inline(l.title) + '</strong>' + inline(l.summary) + '</span><span>' + (store.done[l.id] ? _('Tugadi') : _('{0} daqiqa', parseInt(l.duration))) + '</span></a></li>'; }).join('') + '</ol></div>', 'two', _('{0}-oy', n) + ': ' + m.title);
  }

  function lesson(id, sec) {
    var idx = COURSE.findIndex(function (l) { return l.id === id; }), l = FULL[id];
    if (!l) return notFound();
    store.last = id; save();
    var items = l.sections.map(function (s) { return s.title; }), n = l.sections.length;
    var h = '<article class="lesson" data-month="' + l.month + '"><header class="lesson-head"><div class="where"><a href="#/oy/' + l.month + '">' + _('{0}-oy', l.month) + '</a><span>' + _('{0}-dars', l.day) + '</span><span>' + _('{0} daqiqa', parseInt(l.duration)) + '</span></div><h1 tabindex="-1">' + inline(l.title) + '</h1><p class="lead">' + inline(l.summary) + '</p>' +
      '<div class="goals"><h2>' + _('Bu darsda nimani o\'rganasan') + '</h2><ul>' + l.goals.map(function (g) { return '<li>' + inline(g) + '</li>'; }).join('') + '</ul></div></header>' + l.sections.map(section).join('');
    function add(title, body) { h += '<section class="sec" id="s' + n + '"><span class="ln" aria-hidden="true">' + (n + 1) + '</span><h2 tabindex="-1">' + title + '</h2>' + body + '</section>'; items.push(title); n++; }

    if (l.playground) add(_("O'zing sinab ko'r"), '<div class="prose">' + rich(l.playground.task) + '</div>' + editorHtml(l.playground, 'pg') + '<p class="hint">' + _('Tab tugmasi bo\'sh joy qo\'shadi. Muharrirdan klaviatura bilan chiqish uchun Esc, keyin Tab bos.') + '</p>');
    add(_('Mashqlar'), l.practice.map(function (p) {
      return '<div class="task"><h3>' + _(p.level) + '</h3><div class="prose">' + rich(p.task) + '</div><details><summary>' + _('Yechimni ko\'rsatish') + '</summary>' + codeBox(p.solution, p.lang || 'html') + (p.note ? '<div class="prose">' + rich(p.note) + '</div>' : '') + '</details></div>';
    }).join(''));
    add(_('Uyga vazifa'), '<div class="prose">' + rich(l.homework.task) + '</div><h3>' + _('Tekshirish ro\'yxati') + '</h3>' + checks(l.homework.checklist, l.id));
    add(_('Test'), quizHtml(l.quiz));
    add(_('Xulosa va havolalar'), '<div class="prose">' + rich(l.recap) + '<h3>' + _('Rasmiy manbalar') + '</h3>' + linkList(l.links) + '</div>');

    var prev = COURSE[idx - 1], next = COURSE[idx + 1];
    h += '<div class="finish"><button type="button" class="btn" id="doneBtn"></button><nav class="pager" aria-label="' + _('Qo\'shni darslar') + '">' +
      (prev ? '<a href="#/dars/' + prev.id + '"><small>' + _('Oldingi dars') + '</small>' + inline(prev.title) + '</a>' : '') +
      (next ? '<a class="next" href="#/dars/' + next.id + '"><small>' + _('Keyingi dars') + '</small>' + inline(next.title) + '</a>' : (NEXT ? '<a class="next" href="#/keyingi"><small>' + _('Kurs tugadi') + '</small>' + _('Keyingi qadam') + '</a>' : '')) + '</nav></div></article>';
    render(h, '', l.title);

    if (l.playground) editorInit($('[data-editor=pg]'), l.playground);
    quizInit($('.quiz'), l.quiz);
    var db = $('#doneBtn');
    function paintBtn() { var on = !!store.done[id]; db.textContent = on ? _('Dars tugatilgan. Bekor qilish') : _('Darsni tugatdim'); db.classList.toggle('line', on); db.setAttribute('aria-pressed', on); }
    db.addEventListener('click', function () { if (store.done[id]) delete store.done[id]; else { store.done[id] = 1; toast(_('Dars tugatildi')); } save(); paintBtn(); sidebar(); });
    paintBtn();

    toc.innerHTML = '<h2>' + _('Bu darsda') + '</h2>' + items.map(function (t, i) { return '<button type="button" data-go="' + i + '">' + inline(t).replace(/<\/?code[^>]*>/g, '') + '</button>'; }).join('');
    typo(toc);
    if (window.IntersectionObserver) {
      spy = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) $$('button', toc).forEach(function (b) { b.classList.toggle('on', 's' + b.dataset.go === e.target.id); }); });
      }, { rootMargin: '-80px 0px -75% 0px' });
      $$('.sec').forEach(function (s) { spy.observe(s); });
    }
    if (sec) go(sec);
  }
  function go(i) { var s = $('#s' + i); if (!s) return; s.scrollIntoView(); $('h2', s).focus({ preventScroll: true }); }

  function terms() {
    var seen = {}, all = [];
    COURSE.forEach(function (m) { var l = FULL[m.id]; (l.terms || []).forEach(function (t) { var k = t[0].toLowerCase(); if (!seen[k]) { seen[k] = 1; all.push({ t: t[0], d: t[1], l: l }); } }); });
    return all.sort(function (a, b) { return a.t.localeCompare(b.t); });
  }
  function glossary() {
    var all = terms();
    render('<div class="page"><h1 tabindex="-1">' + _('Atamalar lug\'ati') + '</h1><p>' + _('Darslarda uchragan {0} ta atama. Izoh yonidagi havola atama tushuntirilgan darsga olib boradi.', all.length) + '</p><label for="gf">' + _('Atamani topish') + '</label><input class="field" id="gf" type="search" autocomplete="off"><dl class="gloss">' +
      all.map(function (x) { return '<div data-t="' + esc(norm(x.t + ' ' + x.d)) + '"><dt>' + inline(x.t) + '</dt><dd>' + inline(x.d) + ' <a href="#/dars/' + x.l.id + '">' + where(x.l) + '</a></dd></div>'; }).join('') + '</dl><p id="gnone" hidden>' + _('Bunday atama yo\'q. Boshqa so\'z bilan qidirib ko\'r.') + '</p></div>', 'two', _("Atamalar lug'ati"));
    $('#gf').addEventListener('input', function () {
      var q = norm(this.value), n = 0;
      $$('.gloss > div').forEach(function (d) { d.hidden = d.dataset.t.indexOf(q) < 0; d.style.display = d.hidden ? 'none' : ''; if (!d.hidden) n++; });
      $('#gnone').hidden = n > 0;
    });
  }
  function nextStep(sec) {
    if (!NEXT) return notFound();
    var N = NEXT;
    render('<article class="lesson" data-month="5"><header class="lesson-head"><h1 tabindex="-1">' + inline(N.title) + '</h1><p class="lead">' + inline(N.summary) + '</p></header>' + N.sections.map(section).join('') + '</article>', 'two', N.title);
    if (sec) go(sec);
  }
  function notFound() { render('<div class="page"><h1 tabindex="-1">' + _('Bunday sahifa yo\'q') + '</h1><p>' + _('Havola noto\'g\'ri yozilgan yoki bu dars fayli ulanmagan. Chapdagi ro\'yxatdan dars tanla yoki boshidan boshla.') + '</p><a class="btn" href="#/">' + _('Bosh sahifaga o\'tish') + '</a></div>', 'two', _('Topilmadi')); }

  function render(h, cls, title) {
    if (spy) { spy.disconnect(); spy = null; }
    if (eye) eye.disconnect();
    $$('iframe[data-fid]', main).forEach(function (f) { delete frames[f.dataset.fid]; });
    toc.innerHTML = '';
    shell.className = 'shell ' + cls;
    main.innerHTML = h;
    typo(main); watch(main);
    document.title = (LANG === 'uz' ? plain(title).replace(/([oOgG])'/g, '$1\u02BB') : plain(title)) + (cls === 'wide' ? '' : ' | ' + _('Front-end 5 oyda'));
  }
  function sidebar() {
    var cur = (location.hash.match(/^#\/dars\/([\d-]+)/) || [])[1], cm = +(cur || '').split('-')[0] || +(location.hash.match(/^#\/oy\/(\d)/) || [])[1] || 1;
    side.innerHTML = MONTHS.map(function (m) {
      var ls = lessonsOf(m.n);
      if (!ls.length) return '';
      return '<details data-month="' + m.n + '"' + (m.n === cm ? ' open' : '') + '><summary><span>' + _('{0}-oy', m.n) + '. ' + esc(m.title) + '</span><span>' + doneIn(m.n) + '/12</span></summary><ol>' + ls.map(function (l) {
        return '<li><a href="#/dars/' + l.id + '"' + (l.id === cur ? ' aria-current="page"' : '') + '><span class="num">' + l.day + '</span><span>' + inline(l.title) + '</span><span class="tick">' + (store.done[l.id] ? '✓<span class="vh"> ' + _('tugatilgan') + '</span>' : '') + '</span></a></li>';
      }).join('') + '</ol></details>';
    }).join('') + (NEXT ? '<a href="#/keyingi">' + _('Keyingi qadam') + '</a>' : '') + '<a href="#/lugat">' + _('Atamalar lug\'ati') + '</a>';
    typo(side);
    var a = $('[aria-current]', side);
    if (a && a.offsetTop > side.clientHeight - 80) side.scrollTop = a.offsetTop - 200;
  }

  /* ---------- 10. Router ---------- */
  var first = true, turn = 0;
  function route() {
    var h = location.hash.replace(/^#\/?/, '').split('/');
    closeMenu(); closeSearch();
    var no = ++turn, n = +(h[1] || '').split('-')[0], wait =
      h[0] === 'dars' && n >= 1 && n <= 5 ? loadMonth(n) : h[0] === 'keyingi' ? loadNext() : h[0] === 'lugat' ? loadAll() : null;
    if (!wait) return draw(h);
    wait.then(function () { if (no === turn) draw(h); }, function () { if (no === turn) broken(); });
  }
  function broken() { render('<div class="page"><h1 tabindex="-1">' + _('Dars fayli yuklanmadi') + '</h1><p>' + _("Internetni tekshir yoki sahifani yangila. Kompyuteringdan ochgan bo'lsang, papkadagi hamma fayl joyida ekaniga qara.") + '</p></div>', 'two', _('Dars fayli yuklanmadi')); sidebar(); }
  function draw(h) {
    if (!h[0]) home();
    else if (h[0] === 'oy') month(+h[1]);
    else if (h[0] === 'dars') lesson(h[1], h[2]);
    else if (h[0] === 'keyingi') nextStep(h[1]);
    else if (h[0] === 'lugat') glossary();
    else notFound();
    sidebar();
    if (!(h[2] || (h[0] === 'keyingi' && h[1]))) { window.scrollTo(0, 0); if (!first) { var t = $('h1', main); if (t) t.focus({ preventScroll: true }); } }
    first = false;
  }

  /* ---------- 11. Qidiruv ---------- */
  function norm(s) { return String(s).toLowerCase().replace(/['‘’`ʻʼ]/g, ''); }
  var INDEX = null;
  function buildIndex() {
  INDEX = [];
  COURSE.forEach(function (m) {
    var l = FULL[m.id];
    INDEX.push({ l: l, t: plain(l.title), b: plain(l.summary + ' ' + l.goals.join('. ')), url: '#/dars/' + l.id, w: 3 });
    l.sections.forEach(function (s, i) { INDEX.push({ l: l, t: plain(s.title), b: plain([s.body, s.why, s.analogy, s.mistake && s.mistake.why].join(' ')), c: s.code || '', url: '#/dars/' + l.id + '/' + i, w: 2 }); });
    (l.terms || []).forEach(function (t) { INDEX.push({ l: l, t: plain(t[0]), b: plain(t[1]), url: '#/dars/' + l.id, w: 1 }); });
  });
  if (NEXT) NEXT.sections.forEach(function (s, i) { INDEX.push({ l: { month: 5, day: 0 }, t: plain(s.title), b: plain(s.body), url: '#/keyingi/' + i, w: 2 }); });
  INDEX.forEach(function (x) { x.T = norm(x.t); x.B = norm(x.b); x.C = norm(x.c || ''); });
  }
  function mark(s, q) {
    // qidiruvda apostrof hisobga olinmaydi, shuning uchun har belgidan keyin apostrof bo'lishi mumkin
    var re = new RegExp('(' + q.split('').map(function (c) { return c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join("['ʻʼ’]?") + ')', 'i');
    return esc(s).replace(re, '<mark>$1</mark>');
  }
  function find(v) {
    var q = norm(v).trim(), box = $('#results');
    if (q.length < 2) { box.innerHTML = '<p>' + _('Kamida 2 ta harf yoz. Sarlavha, tushuntirish va koddan qidiriladi.') + '</p>'; return; }
    if (!INDEX) { box.innerHTML = '<p>' + _('Yuklanmoqda...') + '</p>'; return; }
    var words = q.split(/\s+/);
    var hits = INDEX.map(function (x) {
      var T = x.T, B = x.B, C = x.C, sc = 0;
      for (var i = 0; i < words.length; i++) {
        var w = words[i], s = T.indexOf(w) === 0 ? 14 : T.indexOf(w) >= 0 ? 10 : B.indexOf(w) >= 0 ? 3 : C.indexOf(w) >= 0 ? 1 : 0;
        if (!s) return null; sc += s;
      }
      return { x: x, s: sc * 10 + x.w };
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 25);
    box.innerHTML = hits.length ? hits.map(function (r) {
      var x = r.x, i = norm(x.b).indexOf(words[0]), from = Math.max(0, i - 40), sn = (from > 0 ? '…' : '') + x.b.slice(from, from + 130) + (x.b.length > from + 130 ? '…' : '');
      return '<a data-month="' + x.l.month + '" href="' + x.url + '"><strong>' + mark(x.t, words[0]) + '</strong><small>' + (x.l.day ? where(x.l) : _('Keyingi qadam')) + '. ' + mark(sn, words[0]) + '</small></a>';
    }).join('') : "<p>" + _("Hech narsa topilmadi. Qisqaroq so'z yoki inglizcha atama bilan qidirib ko'r.") + "</p>";
    typo(box);
  }
  var dlg = $('#search'), q = $('#q');
  function openSearch() { closeMenu(); if (dlg.open) return; dlg.showModal(); find(q.value); q.focus(); q.select(); if (!INDEX) loadAll().then(function () { if (!INDEX) buildIndex(); find(q.value); }, function () { $('#results').innerHTML = '<p>' + _('Dars fayli yuklanmadi') + '</p>'; }); }
  function closeSearch() { if (dlg.open) dlg.close(); }
  q.addEventListener('input', function () { find(q.value); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeSearch(); if (e.target.closest('a')) closeSearch(); });
  dlg.addEventListener('keydown', function (e) {
    var a = $$('#results a'), i = a.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && a.length) { e.preventDefault(); a[Math.min(i + 1, a.length - 1)].focus(); }
    if (e.key === 'ArrowUp' && a.length) { e.preventDefault(); if (i > 0) a[i - 1].focus(); else q.focus(); }
    if (e.key === 'Enter' && document.activeElement === q && a[0]) { e.preventDefault(); a[0].click(); }
  });
  $('#searchBtn').addEventListener('click', openSearch);
  $('#searchClose').addEventListener('click', closeSearch);

  /* ---------- 12. Umumiy tugmalar ---------- */
  var menuBtn = $('#menuBtn'), back = $('#backdrop');
  function closeMenu() { side.classList.remove('open'); back.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var on = !side.classList.contains('open');
    side.classList.toggle('open', on); back.hidden = !on; menuBtn.setAttribute('aria-expanded', on);
  });
  back.addEventListener('click', closeMenu);
  $('#skip').addEventListener('click', function () { main.focus(); });
  $('#themeBtn').addEventListener('click', function () {
    var t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t); store.theme = t; save();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && side.classList.contains('open')) { closeMenu(); menuBtn.focus(); }
    if (e.key === '/' && !dlg.open && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });
  toc.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
  document.addEventListener('click', function (e) {
    var w = e.target.closest('[data-w]');
    if (!w) return;
    $('iframe', w.closest('.out')).style.width = w.dataset.w ? w.dataset.w + 'px' : '';
    $$('[data-w]', w.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', x === w); });
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.code .copy');
    if (!b) return;
    var text = $('code', b.closest('.code')).textContent;
    function ok() { b.textContent = _('Nusxalandi'); setTimeout(function () { b.textContent = _('Nusxalash'); }, 1500); }
    function old() { // file:// da clipboard API ishlamasa, eski usul
      var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = 0;
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (er) { toast(_("Nusxalab bo'lmadi. Kodni belgilab, Ctrl+C bos.")); }
      t.remove(); b.focus();
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, old); else old();
  });
  main.addEventListener('change', function (e) {
    var c = e.target.closest('[data-ck]');
    if (!c) return;
    if (c.checked) store.checks[c.dataset.ck] = 1; else delete store.checks[c.dataset.ck];
    save();
  });
  var tt;
  function toast(m) { var t = $('#toast'); t.textContent = m; typo(t); t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 2200); }

  // Til tugmasi: tanlov saqlanadi, sahifa shu bo'limning o'zida qayta ochiladi
  $$('[data-til]').forEach(function (b) {
    b.setAttribute('aria-pressed', b.dataset.til === LANG);
    b.addEventListener('click', function () {
      if (b.dataset.til === LANG) return;
      store.lang = b.dataset.til; save();
      var on = $('.toc .on'), m = location.hash.match(/^#\/(dars\/[\d-]+|keyingi)/);
      if (on && m) history.replaceState(null, '', '#/' + m[1] + '/' + on.dataset.go);
      location.reload();
    });
  });
  $$('[data-i18n]').forEach(function (e) { e.textContent = _(e.textContent); });
  $$('[data-i18n-label]').forEach(function (e) { e.setAttribute('aria-label', _(e.getAttribute('aria-label'))); });
  q.placeholder = _(q.placeholder);
  typo($('.top')); typo(dlg); typo($('#skip'));
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', route);
  script(DIR + 'index.js').then(function () {
    MONTHS = window.KURS.months; COURSE = window.KURS.lessons; HERO = window.KURS.hero; NEXT = window.KURS.next;
    window.COURSE = [];
    route();
  });
})();
