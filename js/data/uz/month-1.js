/* 1-OY: HTML va CSS asoslari.
   Matn ichida: [[kod]] — kod ko'rinishi, **matn** — qalin, bo'sh qator — yangi paragraf. */
window.COURSE.push(

/* ==================== 1-DARS ==================== */
{
  id: '1-1', month: 1, day: 1, duration: '90 daqiqa',
  title: "Kirish: birinchi HTML sahifa",
  summary: "Sayt nimadan tuzilganini bilib olasan, kod muharririni sozlaysan va birinchi sahifangni yozasan.",
  goals: ["Front-end dasturchi nima ish qilishini tushuntirasan", "HTML5 hujjatining majburiy qismlarini yozasan", "Sarlavha, paragraf va matn teglarini o'z o'rnida ishlatasan", "VS Code ni ishga tayyorlaysan"],
  sections: [
    {
      title: "Web dasturlash va front-end",
      body: `Web dasturlash — brauzerda (Chrome, Firefox kabi sayt ochadigan dasturda) ishlaydigan saytlarni yaratish. U ikki qismdan iborat.

**Front-end** (saytning old qismi) — foydalanuvchi ko'radigan va bosadigan hamma narsa: matn, rasm, tugma, menyu. **Back-end** (orqa qism) — serverda (doim yoqilgan uzoqdagi kompyuterda) ishlaydigan, ko'zga ko'rinmaydigan qism: parolni tekshirish, buyurtmani saqlash.`,
      analogy: "Restoranni tasavvur qil. Zal, menyu va ofitsiant front-end bo'lsa, oshxona back-end. Mijoz oshxonani ko'rmaydi, lekin ovqat o'sha yerda tayyor bo'ladi.",
      why: "Bu farqni bilsang, qaysi muammo sening ishing ekanini tez ajratasan. Tugma noto'g'ri joyda tursa, front-end xatosi. Tugma bosildi, lekin buyurtma bazaga yozilmadi — muammo back-endda bo'lishi mumkin.",
      code: `Foydalanuvchi "Sotib olish" ni bosdi
  1. front-end: bosilganini sezdi, serverga xabar yubordi
  2. back-end:  mahsulot borligini tekshirdi, buyurtmani saqladi
  3. front-end: "Buyurtma qabul qilindi" degan yozuvni ko'rsatdi`,
      lang: 'text',
      result: "Foydalanuvchi faqat 1- va 3-qadamni ko'radi.",
      mistake: { lang: 'text', bad: "Front-end — bu faqat dizayn chizish", good: "Front-end — tayyor dizaynni ishlaydigan kodga aylantirish", why: "Dizaynni dizayner Figma kabi dasturda chizadi. Front-end dasturchi uni kod bilan jonlantiradi: turli ekranlarga moslaydi, tugmalarni ishlatadi, serverdan ma'lumot oladi." }
    },
    {
      title: "Kursdagi texnologiyalar",
      body: `Front-endning uch asosiy tili bor. **HTML** sahifada nima borligini yozadi, **CSS** uning ko'rinishini belgilaydi, **JavaScript** esa harakat va mantiq qo'shadi.

Keyin ular ustiga vositalar qo'shiladi: Git (kod tarixini saqlash), Sass (CSS ni qulay yozish), Bootstrap (tayyor bloklar to'plami), React (katta ilovalarni bo'laklardan yig'ish).`,
      analogy: "Uy qurilishi: HTML — g'isht va devorlar, CSS — bo'yoq va mebel, JavaScript — elektr va suv. Devorsiz bo'yoq surib bo'lmaydi, shuning uchun HTML dan boshlaymiz.",
      why: "Tartibni buzma. HTML va CSS ni bilmasdan React ga o'tgan odam oddiy tugmani markazga qo'yolmay qiynaladi.",
      code: `<!-- HTML: tugma bor -->
<button id="btn">Sotib olish</button>

<style>
  /* CSS: tugma qanday ko'rinadi */
  button { background: #b8430a; color: white; padding: 12px 20px; border: 0; border-radius: 20px; }
</style>

<script>
  // JavaScript: bosilganda nima bo'ladi
  btn.onclick = () => { btn.textContent = "Savatda: 1"; };
</script>`,
      lang: 'html', demo: true,
      illustration: 'three-layers',
      mistake: { lang: 'html', bad: `<h1>Bu yozuv katta bo'lsin deb h1 qo'ydim</h1>`, good: `<p class="katta">Bu oddiy matn, kattaligini CSS beradi</p>`, why: "HTML ko'rinish uchun emas, ma'no uchun tanlanadi. Matn katta ko'rinishi kerak bo'lsa, buni CSS qiladi." }
    },
    {
      title: "HTML5 strukturasi",
      body: `HTML (HyperText Markup Language — matnni belgilab chiqish tili) hujjatining doimiy skeleti bor. HTML5 — uning hozirgi zamonaviy versiyasi.

- [[<!DOCTYPE html>]] — brauzerga "bu zamonaviy hujjat" deydi
- [[<html lang="uz">]] — butun hujjat, tili o'zbekcha
- [[<head>]] — sahifa haqidagi xizmat ma'lumoti
- [[<body>]] — ekranda ko'rinadigan qism`,
      analogy: "Kitob kabi: head — muqova ichidagi ma'lumot (nomi, nashriyot, tili), body — o'qiladigan sahifalar.",
      why: "Bu skelet har bir sahifada bo'ladi. [[charset]] bo'lmasa, o' va g' kabi harflar buzilib chiqishi mumkin. [[viewport]] bo'lmasa, sahifa telefonda juda mayda ko'rinadi.",
      code: `<!DOCTYPE html>
<html lang="uz">
<head>
  <!-- Harflar to'g'ri chiqishi uchun -->
  <meta charset="UTF-8">
  <!-- Telefonda to'g'ri o'lchamda ochilishi uchun -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Brauzer oynasining tepasidagi nom -->
  <title>Mening sahifam</title>
</head>
<body>
  <h1>Salom!</h1>
  <p>Men front-end o'rganyapman.</p>
</body>
</html>`,
      lang: 'html', demo: true,
      illustration: 'html-tree',
      mistake: { bad: `<head>
  <title>Sayt</title>
  <h1>Salom!</h1>
</head>`, good: `<head>
  <title>Sayt</title>
</head>
<body>
  <h1>Salom!</h1>
</body>`, why: "Ko'rinadigan matn head ichida turmaydi. Brauzer xatoni o'zi tuzatishga urinadi, lekin natija sen kutgandek chiqmasligi mumkin." }
    },
    {
      title: "Juft va toq teglar",
      body: `**Teg** (tag) — burchakli qavs ichidagi buyruq, masalan [[<p>]]. Ko'p teglar juft: ochiladi va yopiladi. Yopuvchi tegda qiya chiziq bor: [[</p>]].

Ba'zi teglar toq: ichiga matn yozilmaydi, shuning uchun yopilmaydi. Masalan [[<br>]], [[<img>]], [[<hr>]], [[<meta>]]. Teg ichidagi qo'shimcha ma'lumot **atribut** deyiladi: [[href="/aloqa"]].`,
      analogy: "Juft teg qopqoqli qutiga o'xshaydi: ochding, narsa solding, yopding. Toq teg esa shtampga o'xshaydi: bir marta bosding, tamom.",
      why: "Yopuvchi teg bo'lmasa, brauzer elementning qayerda tugashini taxmin qiladi. Natijada butun sahifa qalin yoki havolaga aylanib qolishi mumkin.",
      code: `<!-- Juft teglar -->
<p>Bu paragraf.</p>
<a href="/aloqa">Aloqa</a>

<!-- Toq teglar: yopilmaydi -->
<hr>
<img src="tog.jpg" alt="Tog' manzarasi" width="180">`,
      lang: 'html', demo: true,
      illustration: 'tag-anatomy',
      mistake: { bad: `<b>Muhim xabar
<p>Oddiy matn ham qalin bo'lib qoldi</p>`, good: `<b>Muhim xabar</b>
<p>Oddiy matn</p>`, why: "Yopilmagan [[<b>]] pastdagi matnga ham ta'sir qiladi. Teg ochganingda uni darhol yopib, keyin ichini to'ldir." }
    },
    {
      title: "Sarlavhalar h1–h6 va paragraf",
      body: `[[<h1>]] dan [[<h6>]] gacha — sarlavhalar (heading). h1 eng muhimi, h6 eng kichigi. [[<p>]] (paragraph) — oddiy matn bo'lagi. [[<br>]] (break) — paragraf ichida yangi qatorga o'tish.

HTML kodida nechta bo'sh joy yoki Enter bosma, brauzer ularni bitta bo'sh joyga aylantiradi. Shuning uchun yangi qator kerak bo'lsa, teg ishlatiladi.`,
      analogy: "Gazetani ol: bosh sarlavha bitta (h1), bo'lim nomlari bir nechta (h2), kichik mavzular ularning ichida (h3).",
      why: "Qidiruv tizimlari va ko'zi ojizlar uchun ekran o'quvchi dasturlar sahifa mazmunini sarlavhalardan tushunadi. [[<br>]] she'r yoki manzil kabi qatori muhim matnlarda kerak.",
      code: `<h1>Toshkent sayohati</h1>

<h2>Birinchi kun</h2>
<p>Ertalab Chorsu bozoriga bordik.
   Bu yerda Enter bosilgan, lekin
   brauzer buni sezmaydi.</p>

<h2>Manzil</h2>
<p>Navoiy ko'chasi, 10-uy<br>
   Toshkent<br>
   O'zbekiston</p>`,
      lang: 'html', demo: true,
      mistake: { bad: `<p>Birinchi fikr<br><br><br>Ikkinchi fikr</p>
<h1>Nom</h1>
<h4>Bo'lim</h4>`, good: `<p>Birinchi fikr</p>
<p>Ikkinchi fikr</p>
<h1>Nom</h1>
<h2>Bo'lim</h2>`, why: "Paragraflar orasidagi masofani [[<br>]] bilan emas, CSS dagi margin bilan berasan. Sarlavhada bosqich tashlab ketma: h1 dan keyin h2 keladi." }
    },
    {
      title: "b/strong, i/em, s/del farqi",
      body: `Bu juftliklar ekranda bir xil ko'rinadi, lekin ma'nosi boshqa.

- [[<b>]] shunchaki qalin, [[<strong>]] esa "bu muhim" degani
- [[<i>]] atama yoki chet so'z uchun qiya yozuv, [[<em>]] ovoz bilan urg'u berilgan so'z
- [[<s>]] endi to'g'ri bo'lmagan ma'lumot, [[<del>]] hujjatdan o'chirilgan matn`,
      analogy: "\"Diqqat, tok!\" yozuvi qizil bo'lgani uchun emas, xavfli bo'lgani uchun muhim. strong ma'noni, b esa faqat bo'yoqni bildiradi.",
      why: "Ma'noli teglar mazmunni kodning o'zida bildiradi, shuning uchun uni dasturlar ham tushunadi. Shubhalansang shunday so'ra: \"Bu so'z muhimmi yoki faqat qalin ko'rinishi kerakmi?\"",
      code: `<p><strong>Diqqat:</strong> paketni ochmang.</p>
<p>Mahsulot nomi: <b>Choynak</b></p>

<p>Men buni <em>bugun</em> qilaman, ertaga emas.</p>
<p>Atama: <i>deadline</i> (oxirgi muddat)</p>

<p>Narxi: <s>120 000</s> 90 000 so'm</p>
<p>Yig'ilish <del>dushanba</del> <ins>seshanba</ins> kuni.</p>`,
      lang: 'html', demo: true,
      mistake: { bad: `<strong>Butun uzun paragrafning hammasi juda muhim deb belgilandi...</strong>`, good: `<p>Oddiy matn, ichida <strong>bitta muhim so'z</strong>.</p>`, why: "Hamma narsa muhim bo'lsa, hech narsa ajralmaydi. strong ni qisqa bo'laklarga qo'y." }
    },
    {
      title: "code, mark, u, small, sup, sub",
      body: `Matn ichidagi kichik vazifalar uchun alohida teglar bor.

- [[<code>]] — kod bo'lagi, teng enli shriftda chiqadi
- [[<mark>]] — marker bilan belgilangandek
- [[<u>]] — tagiga chizilgan, masalan imlo xatosini ko'rsatish uchun
- [[<small>]] — mayda izoh, mualliflik huquqi
- [[<sup>]] — yuqori indeks (m²), [[<sub>]] — pastki indeks (H₂O)`,
      analogy: "Bular qalamdondagi turli qalamlar: marker, ingichka ruchka, kimyo formulasi uchun mayda uchli qalam.",
      why: "Kimyo va matematika formulalarida, maydon birligida, dasturlash maqolalarida va qidiruv natijasini ajratishda ishlatiladi.",
      code: `<p>Konsolda <code>npm install</code> deb yoz.</p>
<p>Qidiruv natijasi: qizil <mark>olma</mark> narxi</p>
<p>Xato yozilgan so'z: <u>kitop</u></p>
<p>Xona maydoni: 18 m<sup>2</sup></p>
<p>Suv formulasi: H<sub>2</sub>O</p>
<p><small>© 2026 Barcha huquqlar himoyalangan</small></p>`,
      lang: 'html', demo: true,
      mistake: { bad: `<p>Batafsil <u>bu yerda</u> o'qing</p>`, good: `<p>Batafsil <a href="/maqola">maqolada</a> o'qing</p>`, why: "Tagi chizilgan matnni odamlar havola deb bosadi. Havola bo'lmagan so'zda [[<u>]] ni juda kam ishlat." }
    },
    {
      title: "Comment (izoh)",
      body: `Comment — kod ichidagi izoh. Brauzer uni ekranda ko'rsatmaydi. HTML da [[<!-- izoh -->]] ko'rinishida yoziladi.

VS Code da qatorni tanlab [[Ctrl + /]] (Mac da [[Cmd + /]]) bossang, u avtomatik izohga aylanadi.`,
      analogy: "Kitob chetiga qalam bilan yozilgan eslatma: o'zing uchun foydali, kitob mazmunini o'zgartirmaydi.",
      why: "Katta faylda bo'limlarni belgilash, vaqtincha keraksiz kodni o'chirib turish va murakkab joyni tushuntirish uchun kerak.",
      code: `<!-- ===== Menyu ===== -->
<p>Bosh sahifa | Aloqa</p>

<!-- Aksiya tugadi, keyingi oy yana ochamiz:
<p>50% chegirma!</p>
-->

<p>Oddiy matn</p>`,
      lang: 'html', demo: true,
      mistake: { bad: `<!-- admin paroli: 12345 -->
<!-- <p>Salom</p> <!-- ichki izoh --> -->`, good: `<!-- Kirish formasi: login sahifasiga olib boradi -->`, why: "Izoh ekranda ko'rinmasa ham, sahifa kodini ochgan har kim uni o'qiydi. Parol yozma. Izoh ichiga izoh ham yozib bo'lmaydi: birinchi [[-->]] uni yopib qo'yadi." }
    },
    {
      title: "VS Code sozlamalari",
      body: `VS Code (Visual Studio Code) — bepul kod muharriri. Uni [[code.visualstudio.com]] saytidan yuklab olasan. Boshlash uchun to'rtta narsani sozla.

- **Auto Save**: File menyusidan yoqiladi, fayl o'zi saqlanadi
- **Tema**: [[Ctrl + K]], keyin [[Ctrl + T]] bosib rang tanla
- **Live Server** kengaytmasi: faylni saqlasang, brauzer o'zi yangilanadi
- **Prettier** kengaytmasi: kodni bir xil tartibda tekislaydi`,
      analogy: "Oshpaz ish boshlashdan oldin pichog'ini charxlab, stolini tartiblaydi. Sozlangan muharrir ham har kuni vaqtingni tejaydi.",
      why: "Kengaytma (extension) — muharrirga qo'shiladigan kichik dastur. Chap paneldagi to'rtta kvadrat belgisidan topiladi. Sozlamalarni bir marta qilasan, butun kurs davomida ishlatasan.",
      code: `{
  "files.autoSave": "afterDelay",
  "files.autoSaveDelay": 1000,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.tabSize": 2,
  "editor.wordWrap": "on"
}`,
      lang: 'json',
      result: "Bu settings.json fayli. Ctrl + Shift + P bos, \"Open User Settings (JSON)\" deb yoz va shu qatorlarni qo'sh. Prettier faylni Ctrl + S bilan saqlaganingda tekislaydi.",
      mistake: { lang: 'text', bad: "Faylni ish stoliga yangi.txt nomi bilan saqlash", good: "Papka och: File > Open Folder, ichida index.html yarat", why: "Kengaytma [[.html]] bo'lmasa, brauzer kodni oddiy matn deb ko'rsatadi. Live Server ham alohida fayl emas, ochilgan papka bilan yaxshi ishlaydi." }
    }
  ],
  playground: {
    task: "Ismingni, shahringni va uchta qiziqishingni yoz. Keyin yangi [[<h2>]] sarlavha qo'sh va bitta so'zni [[<mark>]] bilan belgila.",
    html: `<h1>Men haqimda</h1>
<p>Ismim <strong>Aziza</strong>, Samarqandda yashayman.</p>

<h2>Qiziqishlarim</h2>
<p>Kitob, <em>shaxmat</em>, velosiped</p>

<!-- Shu yerdan davom et -->`
  },
  practice: [
    { level: 'Oson', task: "Sevimli taoming haqida sahifa bo'lagini yoz: bitta h1, ikkita paragraf va taom nomi muhim deb belgilangan bo'lsin.", solution: `<h1>Osh</h1>
<p><strong>Osh</strong> guruch, sabzi va go'shtdan tayyorlanadi.</p>
<p>Uni ko'pincha payshanba va yakshanba kunlari pishirishadi.</p>` },
    { level: "O'rta", task: "Do'kon e'lonini yoz: eski narx o'chirilgan ko'rinishda, yangi narx muhim, xona maydoni m² bilan va pastda mayda izoh.", solution: `<h1>Ofis ijaraga beriladi</h1>
<p>Maydoni: 24 m<sup>2</sup></p>
<p>Narxi: <s>3 000 000</s> <strong>2 400 000 so'm</strong></p>
<p><small>Kommunal to'lovlar alohida.</small></p>` },
    { level: 'Qiyin', task: "Hech qayerga qaramasdan to'liq HTML5 hujjat yoz: doctype, til, charset, viewport, title, uch darajali sarlavhalar va bitta comment bilan.", solution: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kutubxonam</title>
</head>
<body>
  <!-- Kitoblar ro'yxati -->
  <h1>Kutubxonam</h1>
  <h2>O'zbek adabiyoti</h2>
  <h3>O'tkan kunlar</h3>
  <p>Muallifi: <strong>Abdulla Qodiriy</strong></p>
</body>
</html>`, note: "h1 dan h3 gacha bosqich tashlanmagan: kutubxona, uning bo'limi, bo'lim ichidagi kitob." }
  ],
  homework: {
    task: "[[men-haqimda]] degan papka yarat va ichida [[index.html]] fayl och. O'zing haqingda sahifa yoz: ism, o'qish yoki ish, qiziqishlar va maqsad. Bu sahifani oy davomida rivojlantirib borasan.",
    checklist: ["Hujjatda doctype, html, head va body bor", "[[lang=\"uz\"]] va [[charset]] yozilgan", "Bitta h1 va kamida ikkita h2 bor", "strong, em va mark o'z o'rnida ishlatilgan", "Sahifa Live Server orqali ochiladi"]
  },
  quiz: [
    { q: "Brauzer oynasining tepasida chiqadigan nom qaysi tegda yoziladi?", options: [["[[<title>]]", "title head ichida turadi va oyna tepasida, qidiruv natijasida ko'rinadi."], ["[[<h1>]]", "h1 sahifaning ichida ko'rinadigan bosh sarlavha."], ["[[<header>]]", "header sahifaning yuqori bloki, oyna nomiga aloqasi yo'q."]], answer: 0 },
    { q: "Qaysi teg yopilmaydi?", options: [["[[<br>]]", "br toq teg: ichiga hech narsa yozilmaydi."], ["[[<p>]]", "p juft teg, [[</p>]] bilan yopasan."], ["[[<strong>]]", "strong ham juft teg, matn uning ichida turadi."]], answer: 0 },
    { q: "[[<strong>]] va [[<b>]] farqi nima?", options: [["strong muhimlikni bildiradi, b faqat qalin qiladi", "Ko'rinishi bir xil, ma'nosi boshqa."], ["strong kattaroq shrift qo'yadi", "Shrift o'lchami ikkalasida ham o'zgarmaydi."], ["Farqi yo'q, b eskirgan", "b eskirmagan, u muhim bo'lmagan qalin matn uchun."]], answer: 0 },
    { q: "HTML kodda so'zlar orasiga 10 ta bo'sh joy qo'ysang, ekranda nima ko'rinadi?", options: [["Bitta bo'sh joy", "Brauzer ketma-ket bo'sh joylarni bittaga aylantiradi."], ["10 ta bo'sh joy", "Bunday bo'lishi uchun [[<pre>]] tegi yoki CSS kerak."], ["Yangi qator", "Yangi qator uchun br yoki yangi paragraf kerak."]], answer: 0 },
    { q: "Comment ga parol yozish xavflimi?", options: [["Ha, sahifa kodini har kim ocha oladi", "Izoh ekranda chiqmaydi, lekin sahifa kodida turadi."], ["Yo'q, brauzer uni o'chirib yuboradi", "Brauzer uni faqat ko'rsatmaydi, fayldan o'chirmaydi."], ["Yo'q, izohni faqat muallif ko'radi", "Kod har bir foydalanuvchining kompyuteriga to'liq boradi."]], answer: 0 }
  ],
  recap: "HTML sahifaning mazmuni va tuzilishini yozadi. Har bir hujjat doctype, html, head va body dan iborat. Tegni ko'rinishiga qarab emas, ma'nosiga qarab tanla.",
  links: [["MDN: HTML asoslari", "https://developer.mozilla.org/en-US/docs/Web/HTML"], ["VS Code rasmiy hujjatlari", "https://code.visualstudio.com/docs"]],
  terms: [["front-end", "Saytning foydalanuvchi ko'radigan va bosadigan qismi."], ["back-end", "Serverda ishlaydigan, ma'lumotni saqlaydigan va tekshiradigan qism."], ["HTML", "Sahifa mazmuni va tuzilishini yozish tili."], ["CSS", "Sahifa ko'rinishini belgilash tili."], ["JavaScript", "Sahifaga harakat va mantiq qo'shadigan dasturlash tili."], ["teg (tag)", "Burchakli qavs ichidagi HTML buyrug'i."], ["element", "Ochuvchi teg, mazmun va yopuvchi teg birgalikda."], ["atribut", "Teg ichidagi qo'shimcha ma'lumot: nomi va qiymati."], ["comment", "Brauzer ko'rsatmaydigan, dasturchi uchun yozilgan izoh."], ["extension (kengaytma)", "Muharrir yoki brauzerga qo'shiladigan kichik dastur."], ["server", "Sayt fayllarini saqlab, so'raganlarga yuboradigan kompyuter."]]
},

/* ==================== 2-DARS ==================== */
{
  id: '1-2', month: 1, day: 2, duration: '80 daqiqa',
  title: "Teglar va rasmlar",
  summary: "Havola, ro'yxat va rasm qo'shasan, kodingni tekshirishni va brauzer ichiga qarashni o'rganasan.",
  goals: ["Havola, ro'yxat va rasm teglarini ishlatasan", "Kodni validator bilan tekshirasan", "Qaysi tegni qaysi tegning ichiga qo'yish mumkinligini bilasan", "Rasmga mos format va hajm tanlaysan", "Developer Tools ni ochib, sahifani tekshirasan"],
  sections: [
    {
      title: "VS Code da loyiha papkasi",
      body: `Har bir sayt alohida papkada turadi. Bosh sahifa fayli doim [[index.html]] deb nomlanadi: server papka ochilganda aynan shu faylni qidiradi.

Fayl va papka nomini kichik lotin harflari bilan, bo'sh joysiz yoz. So'zlarni chiziqcha bilan ajrat: [[mening-rasm.jpg]].`,
      analogy: "Shkafdagi javonlar kabi: rasmlar bir javonda, bezaklar boshqasida. Hammasi bitta uyumda yotsa, kerakligini topish qiyin.",
      why: "Kompyuteringda [[Rasm.JPG]] va [[rasm.jpg]] bir xil ishlashi mumkin, lekin ko'p serverlar katta-kichik harfni farqlaydi. Internetga chiqqanda rasm yo'qolib qolmasligi uchun boshidan tartib bilan nomla.",
      code: `mening-saytim/
├── index.html        (bosh sahifa)
├── css/
│   └── style.css     (bezak)
└── img/
    ├── tog.jpg
    └── avatar.jpg`,
      lang: 'text',
      result: "Foydali tugmalar:\nCtrl + P          faylni nomi bilan ochish\nCtrl + D          keyingi bir xil so'zni ham tanlash\nAlt + yuqoriga    qatorni tepaga ko'chirish\nShift + Alt + F   kodni tekislash",
      mistake: { lang: 'text', bad: "Mening Rasmim (1).JPG", good: "mening-rasmim.jpg", why: "Bo'sh joy manzilda [[%20]] ga aylanadi, qavs va katta harflar xatoga sabab bo'ladi." }
    },
    {
      title: "Asosiy teglar: havola, ro'yxat, rasm, blok",
      body: `- [[<a href="...">]] (anchor) — havola, boshqa sahifaga olib boradi
- [[<ul>]] — tartibsiz ro'yxat, [[<ol>]] — raqamli ro'yxat, [[<li>]] — ro'yxat bandi
- [[<img src="..." alt="...">]] — rasm; src manzili, alt esa rasm o'rnidagi matn
- [[<div>]] — ma'nosiz quti, bloklarni guruhlash uchun
- [[<hr>]] — mavzuni ajratuvchi chiziq`,
      analogy: "Havola — eshik, ro'yxat — bozorlik qog'ozi, rasm — devordagi surat, alt esa surat tagidagi yozuv: surat tushib qolsa ham, u yerda nima borligi ma'lum.",
      why: "Saytlardagi menyu deyarli har doim ro'yxat ichidagi havolalardan yasaladi. alt matni rasm yuklanmaganda ko'rinadi, uni qidiruv tizimi va ekran o'quvchi ham o'qiydi.",
      code: `<ul>
  <li><a href="index.html">Bosh sahifa</a></li>
  <li><a href="https://developer.mozilla.org" target="_blank">MDN (yangi oynada)</a></li>
</ul>

<ol>
  <li>Suvni qaynat</li>
  <li>Choy sol</li>
</ol>
<hr>
<div>
  <img src="tog.jpg" alt="Quyoshli kunda tog' cho'qqilari" width="260" height="173">
</div>`,
      lang: 'html', demo: true,
      mistake: { bad: `<img src="tog.jpg" alt="rasm">
<a href="/narx">Bu yerga bosing</a>`, good: `<img src="tog.jpg" alt="Quyoshli kunda tog' cho'qqilari">
<a href="/narx">Narxlar ro'yxati</a>`, why: "alt da \"rasm\" deyish hech narsani anglatmaydi. Rasm faqat bezak bo'lsa, [[alt=\"\"]] deb bo'sh qoldir. Havola matni ham qayerga olib borishini aytsin." }
    },
    {
      title: "HTML validator",
      body: `Validator — kodingni HTML qoidalari bo'yicha tekshiradigan xizmat. Rasmiysi [[validator.w3.org]]. Unga kodni qo'yasan, u xatoni qator raqami bilan ko'rsatadi.`,
      analogy: "Imloni tekshiradigan dastur kabi. Xat o'qilsa ham, u xatolarni topib beradi.",
      why: "Brauzer kechirimli: xato kodni ham ko'rsatishga urinadi, shuning uchun xatoni sezmaysan. Uy vazifasini topshirishdan oldin yoki \"nega g'alati ko'rinyapti?\" degan paytda validatorga qara.",
      code: `<!-- Tekshiriladigan kod -->
<p>Salom
<div>Dunyo</div>
</p>
<img src="tog.jpg">`,
      lang: 'html',
      result: "Error: No \"p\" element in scope but a \"p\" end tag seen.\n  (p allaqachon yopilgan: ichiga div qo'yib bo'lmaydi)\nError: An \"img\" element must have an \"alt\" attribute...\n  (rasmda alt yo'q)",
      mistake: { lang: 'text', bad: "20 ta xatoni birdan tuzatishga urinish", good: "Birinchi xatoni tuzat, qayta tekshir", why: "Bitta yopilmagan teg pastda o'nlab soxta xato chiqaradi. Birinchisini tuzatsang, ko'pi o'zi yo'qoladi." }
    },
    {
      title: "Can I Include: teg ichiga teg qo'yish",
      body: `Har qanday tegni har qanday teg ichiga qo'yib bo'lmaydi. "Can I Include" (ichiga qo'ysam bo'ladimi?) degan savolga shu nomdagi yordamchi sayt yoki MDN javob beradi: MDN dagi har teg sahifasida "Permitted content" (ruxsat etilgan mazmun) qatori bor.

- [[<ul>]] va [[<ol>]] ichida to'g'ridan-to'g'ri faqat [[<li>]] turadi
- [[<p>]] ichiga [[<div>]], [[<h2>]], [[<ul>]] kabi bloklar qo'yilmaydi
- [[<a>]] ichiga boshqa [[<a>]] yoki [[<button>]] qo'yilmaydi`,
      analogy: "Matryoshka: kichigi kattasining ichiga kiradi, teskarisi bo'lmaydi. Yopish ham ichkisidan boshlanadi.",
      why: "Qoida buzilsa, brauzer tegni o'zicha yopib yuboradi va sahifa daraxti sen yozgandan farq qiladi. Keyin CSS \"ishlamay\" qoladi.",
      code: `<!-- To'g'ri: havola butun kartani o'rab turibdi -->
<a href="/kitob">
  <h3>O'tkan kunlar</h3>
  <p>Abdulla Qodiriy romani</p>
</a>

<!-- To'g'ri: ichki ro'yxat li ichida -->
<ul>
  <li>Mevalar
    <ul>
      <li>Olma</li>
      <li>Anor</li>
    </ul>
  </li>
</ul>`,
      lang: 'html', demo: true,
      illustration: 'nesting',
      mistake: { bad: `<ul>
  <a href="/">Bosh sahifa</a>
</ul>`, good: `<ul>
  <li><a href="/">Bosh sahifa</a></li>
</ul>`, why: "ul ning bolasi faqat li bo'ladi. Havolani li ichiga joylashtir." }
    },
    {
      title: "Rasm formatlari",
      body: `Rasm fayli turli usulda siqiladi, shuning uchun formatlar bir-biridan farq qiladi. **JPG** foto uchun, **PNG** shaffof fon va mayda yozuvli skrinshot uchun, **SVG** chizma va logo uchun.

**WebP** va **AVIF** — yangi formatlar. Ular odatda JPG va PNG dan yengilroq va zamonaviy brauzerlarda ishlaydi. **GIF** esa eski animatsiya formati, o'rniga video yaxshiroq.`,
      analogy: "Kiyim kabi: sport uchun krossovka, to'yga tufli. Hammasi oyoq kiyim, lekin har birining o'z joyi bor.",
      why: "Qisqa qoida: chizma yoki logo bo'lsa SVG, foto bo'lsa WebP (yoki JPG), shaffof fonli foto bo'lsa WebP yoki PNG.",
      code: `<!-- Logo: SVG kattalashtirilsa ham buzilmaydi -->
<svg width="70" height="70" viewBox="0 0 40 40" role="img" aria-label="Logo">
  <circle cx="20" cy="20" r="18" fill="#b8430a"/>
  <path d="M12 21l6 6 11-13" fill="none" stroke="white" stroke-width="4"/>
</svg>

<!-- Foto: jpg yoki webp -->
<img src="shahar.jpg" alt="Shahar ustida kun botishi" width="200">`,
      lang: 'html', demo: true,
      illustration: 'img-formats',
      mistake: { lang: 'text', bad: "logo.jpg (oq fonli kvadrat bo'lib ko'rinadi)", good: "logo.svg (shaffof va har o'lchamda tiniq)", why: "JPG da shaffoflik yo'q: logo rangli menyuda oq qutichada turib qoladi." }
    },
    {
      title: "Rasmni nega optimallashtirish kerak",
      body: `Optimallashtirish — rasm hajmini sifatini sezilarli yo'qotmasdan kamaytirish. Telefonda olingan foto 4000 piksel enli va 5 MB bo'lishi mumkin, saytda esa u 400 piksel joyni egallaydi.

Uch ish qilinadi: o'lchamini kichraytirish, mos format tanlash, siqish. Bepul [[squoosh.app]] sayti uchalasini brauzerning o'zida bajaradi.`,
      analogy: "Bir dona non olgani yuk mashinasida borish mumkin, lekin yoqilg'i va vaqt isrof bo'ladi. 5 MB rasmni kichik kartaga qo'yish ham shunday.",
      why: "Og'ir rasm uch narsaga zarar qiladi: sahifa sekin ochiladi, foydalanuvchining mobil trafigi ketadi va ko'p odam kutmasdan chiqib ketadi. Kerakli o'lchamni bilish uchun saytdagi enini 2 ga ko'paytir (tiniq ekranlar uchun).",
      code: `<!-- width va height: rasm kelguncha joyi band bo'lib turadi,
     sahifa sakramaydi.
     loading="lazy": rasm ekranga yaqinlashganda yuklanadi. -->
<img src="tog.jpg" alt="Tog' manzarasi"
     width="300" height="200" loading="lazy">
<p>Rasm tagidagi matn joyidan siljimaydi.</p>`,
      lang: 'html', demo: true,
      illustration: 'img-weight',
      mistake: { bad: `<!-- 5 MB lik foto, CSS bilan kichraytirilgan -->
<img src="IMG_4821.jpg" alt="Choynak" width="200">`, good: `<!-- 400px gacha kichraytirilgan, 30 KB -->
<img src="choynak-400.webp" alt="Choynak" width="200" height="200">`, why: "[[width]] faqat ko'rinishni kichraytiradi, fayl hajmini emas. 5 MB baribir to'liq yuklanadi." }
    },
    {
      title: "Developer Tools",
      body: `Developer Tools (DevTools, dasturchi asboblari) — brauzer ichidagi tekshirish paneli. [[F12]] yoki [[Ctrl + Shift + I]] bilan ochiladi.

- **Elements** — sahifaning HTML daraxti va har elementning CSS i
- **Console** — xatolar va xabarlar
- **Network** — qaysi fayl qancha yuklangani va hajmi
- Telefon belgisi — sahifani kichik ekranda ko'rish`,
      analogy: "Avtoustaning kapotni ochishi kabi: tashqaridan mashina bir butun, kapot ostida esa har bir qism ko'rinadi.",
      why: "Har kuni ishlatasan. Biror narsa noto'g'ri ko'rinsa, elementga o'ng tugmani bosib \"Inspect\" (tekshirish) ni tanla. U yerdagi o'zgarish vaqtincha: sahifani yangilasang yo'qoladi, shuning uchun qo'rqmay sinab ko'r.",
      code: `1. Istalgan saytda sarlavhaga o'ng tugma > Inspect
2. Elements panelida matnni ikki marta bosib o'zgartir
3. Network ni och, sahifani yangila, Img ni tanla
4. Size ustunidan eng og'ir rasmni top`,
      lang: 'text',
      result: "Sarlavha faqat sening ekraningda o'zgaradi.\nNetwork panelida har bir rasmning hajmi va yuklanish vaqti chiqadi.",
      mistake: { lang: 'text', bad: "DevTools da tuzatib, faylni o'zgartirmaslik", good: "DevTools da sinab ko'r, keyin yechimni faylga yoz", why: "Panel faqat ochiq sahifani o'zgartiradi. Asl fayling o'zgarmaydi." }
    }
  ],
  playground: {
    task: "Bu kitob kartasi. [[alt]] matnini aniqroq yoz, uchinchi [[<li>]] qo'sh va havolaga tushunarli nom ber. Rasm nomini [[shahar.jpg]] ga almashtirib ko'r (muharrirda [[tog.jpg]], [[shahar.jpg]] va [[avatar.jpg]] tayyor).",
    html: `<img src="tog.jpg" alt="rasm" width="240">
<h2>Tog' yo'llari</h2>
<ul>
  <li>Muallif: noma'lum sayyoh</li>
  <li>Sahifalar: 180</li>
</ul>
<a href="/kitob">Bu yerga bosing</a>`
  },
  practice: [
    { level: 'Oson', task: "Uch bandli menyu yoz: Bosh sahifa, Xizmatlar, Aloqa. Har biri ro'yxat ichidagi havola bo'lsin.", solution: `<ul>
  <li><a href="index.html">Bosh sahifa</a></li>
  <li><a href="xizmatlar.html">Xizmatlar</a></li>
  <li><a href="aloqa.html">Aloqa</a></li>
</ul>` },
    { level: "O'rta", task: "Osh retseptini yoz: rasm, masalliqlar (tartibsiz ro'yxat) va qadamlar (raqamli ro'yxat). Bo'limlar orasida ajratuvchi chiziq bo'lsin.", solution: `<h1>Osh retsepti</h1>
<img src="osh.webp" alt="Laganda sabzi va go'shtli osh" width="400" height="300">

<h2>Masalliqlar</h2>
<ul>
  <li>Guruch: 1 kg</li>
  <li>Sabzi: 1 kg</li>
  <li>Go'sht: 700 g</li>
</ul>
<hr>
<h2>Tayyorlash</h2>
<ol>
  <li>Yog'ni qizdir</li>
  <li>Go'sht va piyozni qovur</li>
  <li>Sabzi va suv qo'sh, keyin guruchni sol</li>
</ol>` },
    { level: 'Qiyin', task: "Quyidagi kodda to'rtta xato bor. Topib tuzat: [[<ul><p>Olma</p><li>Anor</ul>]] va [[<p><h2>Narx</h2></p>]] va [[<a href=\"/\"><button>Uy</button></a>]].", solution: `<!-- 1. ul ichida p turmaydi  2. li yopilmagan -->
<ul>
  <li>Olma</li>
  <li>Anor</li>
</ul>

<!-- 3. p ichiga h2 qo'yilmaydi -->
<h2>Narx</h2>

<!-- 4. a ichiga button qo'yilmaydi: boshqa sahifaga o'tish
     uchun havolaning o'zi yetarli -->
<a href="/">Uy</a>`, note: "Yopilmagan [[<li>]] texnik jihatdan ruxsat etilgan, lekin doim yopib yoz: kod tushunarli bo'ladi." }
  ],
  homework: {
    task: "[[men-haqimda]] sahifangga rasm, qiziqishlar ro'yxati va kamida uchta foydali havola qo'sh. Rasmni squoosh.app da kichraytirib, WebP ga o'tkaz.",
    checklist: ["Rasmlar [[img]] papkasida va nomlari kichik harfda", "Har bir rasmda alt, width va height bor", "Rasm hajmi 200 KB dan kichik", "Menyu ul, li va a dan yasalgan", "Validator xato ko'rsatmaydi"]
  },
  quiz: [
    { q: "alt atributi nima uchun kerak?", options: [["Rasm ko'rinmaganda va ekran o'quvchida uning o'rnini bosadi", "alt — alternative, ya'ni muqobil matn."], ["Rasm ustiga borganda chiqadigan yozuv uchun", "Buning uchun [[title]] atributi bor."], ["Rasm hajmini kamaytirish uchun", "alt oddiy matn, fayl hajmiga ta'sir qilmaydi."]], answer: 0 },
    { q: "Kompaniya logosi uchun qaysi format eng qulay?", options: [["SVG", "Chizma formula bilan saqlanadi, har qanday o'lchamda tiniq."], ["JPG", "JPG foto uchun, unda shaffoflik yo'q."], ["GIF", "GIF eski animatsiya formati, rangi 256 tadan oshmaydi."]], answer: 0 },
    { q: "Qaysi biri to'g'ri?", options: [["[[<ul><li><a>...</a></li></ul>]]", "ul ichida li, li ichida istalgan mazmun."], ["[[<ul><a><li>...</li></a></ul>]]", "ul ning bolasi a bo'la olmaydi."], ["[[<p><ul>...</ul></p>]]", "p ichiga ro'yxat qo'yilmaydi, brauzer p ni oldinroq yopadi."]], answer: 0 },
    { q: "5 MB fotoga [[width=\"200\"]] yozsang, yuklanadigan hajm qancha bo'ladi?", options: [["5 MB", "width faqat ko'rinishini kichraytiradi, fayl o'zgarmaydi."], ["Taxminan 250 KB", "Bunday bo'lishi uchun rasmning o'zini kichraytirish kerak."], ["0, keshdan olinadi", "Kesh faqat ilgari yuklangan rasm uchun ishlaydi."]], answer: 0 },
    { q: "DevTools da matnni o'zgartirib, sahifani yangilasang nima bo'ladi?", options: [["O'zgarish yo'qoladi", "Panel faqat ochiq turgan sahifani o'zgartiradi."], ["Fayl ham o'zgaradi", "Faylni faqat muharrirda o'zgartirasan."], ["Hamma foydalanuvchida o'zgaradi", "O'zgarish faqat sening brauzeringda edi."]], answer: 0 }
  ],
  recap: "Menyu — ro'yxat ichidagi havolalar. Rasmda alt, o'lcham va mos format bo'lishi shart. Kod g'alati ishlasa, avval DevTools ga, keyin validatorga qara.",
  links: [["MDN: img tegi", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img"], ["W3C HTML validator", "https://validator.w3.org/"], ["Chrome DevTools hujjatlari", "https://developer.chrome.com/docs/devtools"], ["Squoosh: rasm siqish", "https://squoosh.app/"]],
  terms: [["validator", "HTML kodini qoidalarga mosligi bo'yicha tekshiradigan xizmat."], ["DevTools", "Brauzer ichidagi tekshirish va sinash paneli."], ["alt", "Rasm o'rnini bosadigan muqobil matn."], ["optimallashtirish", "Fayl hajmini yoki ishlash tezligini yaxshilash."], ["WebP", "JPG va PNG dan odatda yengilroq zamonaviy rasm formati."], ["SVG", "Shakllarni formula bilan saqlaydigan, kattalashganda buzilmaydigan format."], ["lazy loading", "Faylni ekranga yaqinlashgandagina yuklash."]]
},

/* ==================== 3-DARS ==================== */
{
  id: '1-3', month: 1, day: 3, duration: '90 daqiqa',
  title: "CSS ga kirish",
  summary: "Sahifaga rang va shakl berasan, qaysi qoida kuchliroq ekanini bilib olasan va sayt qanday ochilishini tushunasan.",
  goals: ["CSS ni to'g'ri usulda ulaysan", "Selector, property, value va declaration ni ajratasan", "Teg, class va id bo'yicha element tanlaysan", "Ikki qoida to'qnashganda qaysi biri yutishini aytasan"],
  sections: [
    {
      title: "CSS ulash usullari",
      body: `CSS (Cascading Style Sheets — ustma-ust tushadigan bezak qoidalari) ni uch usulda ulash mumkin.

- **Tashqi fayl**: head ichida [[<link rel="stylesheet" href="css/style.css">]]
- **Ichki**: head ichida [[<style>]] tegi
- **Inline**: tegning o'zida [[style="..."]] atributi`,
      analogy: "Maktab formasi haqidagi qoida bitta devorda yozilsa (tashqi fayl), hamma o'qiydi. Har bir o'quvchining cho'ntagiga alohida qog'oz solish (inline) esa qiyin va chalkash.",
      why: "Deyarli har doim tashqi fayl ishlatiladi: bitta [[style.css]] o'nta sahifani bezaydi va brauzer uni bir marta yuklab, eslab qoladi. Inline usul faqat JavaScript qiymat hisoblab qo'yadigan kamdan-kam holatlar uchun.",
      code: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>CSS ulash</title>
  <!-- 1. Tashqi fayl: <link rel="stylesheet" href="css/style.css"> -->
  <!-- 2. Ichki usul: -->
  <style>
    h1 { color: teal; }
  </style>
</head>
<body>
  <h1>Ichki usul bilan bo'yaldi</h1>
  <!-- 3. Inline usul: -->
  <p style="color: crimson">Inline usul bilan bo'yaldi</p>
</body>
</html>`,
      lang: 'html', demo: true,
      mistake: { bad: `<link href="style.css">
<link rel="stylesheet" href="/Users/ali/sayt/style.css">`, good: `<link rel="stylesheet" href="css/style.css">`, why: "[[rel=\"stylesheet\"]] bo'lmasa, brauzer faylni bezak deb tushunmaydi. Kompyuteringdagi to'liq yo'l esa boshqa kompyuterda ishlamaydi, HTML faylga nisbatan yo'l yoz." }
    },
    {
      title: "Selector, property, value, declaration",
      body: `Bitta CSS qoida to'rt bo'lakdan iborat. **Selector** (tanlagich) — kimni bezash. **Property** (xususiyat) — nimasini o'zgartirish. **Value** (qiymat) — qanday bo'lsin.

Property va value birga **declaration** (e'lon) deyiladi. Har bir declaration nuqtali vergul bilan tugaydi.`,
      analogy: "Tikuvchiga buyurtma: \"Ko'ylakning (selector) yengi (property) uzun (value) bo'lsin\".",
      why: "Bu nomlarni bilsang, hujjat va xato xabarlarini tushunasan. DevTools \"Unknown property name\" desa, muammo property nomida ekanini darhol bilasan.",
      code: `/* selector */
h1 {
  color: navy;        /* property: value; */
  font-size: 32px;    /* yana bitta declaration */
}`,
      lang: 'css', demo: `<h1>To'q ko'k sarlavha</h1><p>Bu matnga qoida tegmadi.</p>`,
      illustration: 'selector-anatomy',
      mistake: { bad: `h1 {
  color = navy
  font-size: 32 px;
}`, good: `h1 {
  color: navy;
  font-size: 32px;
}`, why: "Tenglik belgisi emas, ikki nuqta. Raqam va birlik orasida bo'sh joy yo'q. Nuqtali vergul tushib qolsa, keyingi qator ham ishlamaydi." }
    },
    {
      title: "Selectorlar: teg, class, id",
      body: `- [[p]] — hamma p tegi
- [[.karta]] — [[class="karta"]] yozilgan hamma element
- [[#menyu]] — [[id="menyu"]] yozilgan yagona element
- [[*]] — hamma element
- [[h1, h2]] — ikkalasi ham (vergul "va" degani)
- [[a[href] ]] — href atributi bor havolalar`,
      analogy: "Teg — \"hamma o'quvchilar\", class — \"futbol to'garagidagilar\", id — \"pasport raqami bo'yicha bitta odam\".",
      why: "Bezash uchun asosan class ishlat: uni ko'p elementga qo'yish mumkin va bir elementda bir nechta class bo'la oladi. id ni sahifa ichidagi havola, label va JavaScript uchun saqla.",
      code: `p { color: gray; }              /* teg */
.muhim { color: crimson; }      /* class */
#boshi { background: gold; }    /* id */
h2, .muhim { font-style: italic; } /* ikkalasi */`,
      lang: 'css', demo: `<h2 id="boshi">Yangiliklar</h2>
<p>Oddiy xabar</p>
<p class="muhim">Muhim xabar</p>
<p class="muhim katta">Ikki class li xabar</p>`,
      mistake: { bad: `/* HTML: <p class=".muhim"> */
muhim { color: red; }`, good: `/* HTML: <p class="muhim"> */
.muhim { color: red; }`, why: "Nuqta faqat CSS da yoziladi. HTML dagi class qiymatida nuqta bo'lmaydi." }
    },
    {
      title: "Matn stillari",
      body: `Matn uchun eng ko'p ishlatiladigan xususiyatlar:

- [[color]] — matn rangi
- [[font-size]] — o'lchami, [[font-weight]] — qalinligi (400 oddiy, 700 qalin)
- [[line-height]] — qatorlar orasi
- [[text-align]] — tekislash: left, center, right
- [[text-decoration]] — tagiga chizish, [[text-transform]] — KATTA harfga aylantirish
- [[letter-spacing]] — harflar orasi`,
      analogy: "Xushxat yozish kabi: harf kattaligi, qalam qalinligi va qatorlar orasi to'g'ri bo'lsa, xat o'qishga yengil.",
      why: "Saytning katta qismi — matn. Asosiy matn uchun 16–18px va qator balandligi 1.5–1.7 qulay. Uzun matnni markazga tekislama: ko'z har qator boshini qidirib charchaydi.",
      code: `.maqola {
  font-size: 18px;
  line-height: 1.6;      /* birliksiz: shriftning 1.6 baravari */
  color: #333;
}
.sarlavha {
  font-size: 28px;
  font-weight: 700;
  text-align: center;
  letter-spacing: 1px;
}
.havola {
  color: teal;
  text-decoration: none; /* tagidagi chiziqni oladi */
  text-transform: uppercase;
}`,
      lang: 'css', demo: `<h2 class="sarlavha">Registon</h2>
<p class="maqola">Registon maydoni Samarqandning markazida joylashgan. Uni uch tomondan madrasalar o'rab turadi.</p>
<a class="havola" href="/batafsil">Batafsil</a>`,
      mistake: { bad: `p { line-height: 20px; font-size: 24px; }`, good: `p { line-height: 1.5; font-size: 24px; }`, why: "Qator balandligi shriftdan kichik bo'lsa, qatorlar bir-biriga minib qoladi. Birliksiz qiymat shrift bilan birga o'zgaradi." }
    },
    {
      title: "background-color",
      body: `[[background-color]] — element orqasidagi fon rangi. U elementning mazmuni va ichki bo'shlig'ini to'ldiradi, atrofidagi tashqi bo'shliqni emas.

Fon qo'yganingda matn rangini ham o'yla: ikkisi orasidagi farq (kontrast) yetarli bo'lsin.`,
      analogy: "Doskaga yozish: qora doskaga oq bo'r yaxshi ko'rinadi, kulrang doskaga och kulrang bo'r ko'rinmaydi.",
      why: "Tugma, ogohlantirish, karta va bo'limlarni ajratish uchun kerak. Oddiy matn uchun kontrast kamida 4.5:1 bo'lishi tavsiya qilinadi; DevTools rang tanlagichi buni ko'rsatadi.",
      code: `.tugma {
  background-color: #b8430a;
  color: white;          /* to'q fonda oq matn */
  padding: 10px 18px;
}
.eslatma {
  background-color: #fff3cd;
  color: #5c4400;        /* och fonda to'q matn */
  padding: 10px;
}`,
      lang: 'css', demo: `<p><span class="tugma">Sotib olish</span></p><p class="eslatma">Yetkazib berish 2 kun davom etadi.</p>`,
      mistake: { bad: `.tugma { background-color: yellow; color: white; }`, good: `.tugma { background-color: gold; color: #222; }`, why: "Sariq fondagi oq matn deyarli o'qilmaydi, ayniqsa quyoshda telefonda." }
    },
    {
      title: "Stillarning ustma-ust tushishi",
      body: `Bir elementga ikki qoida to'qnashsa, brauzer kuchlirog'ini tanlaydi. Bu **cascade** (kaskad, ustma-ust tushish) deyiladi. Tekshirish tartibi:

- [[!important]] bormi? U hammasidan kuchli
- Inline [[style]] mi? U fayldagi qoidadan kuchli
- **Specificity** (selector kuchi): id > class > teg
- Kuchi teng bo'lsa, **pastroqda yozilgani** yutadi

Rang va shrift kabi ba'zi xususiyatlar otadan bolaga o'zi o'tadi, bu **inheritance** (meros) deyiladi. Meros eng kuchsiz: har qanday to'g'ridan-to'g'ri qoida uni yengadi.`,
      analogy: "Buyruqlar: direktor (id) aytgani o'qituvchinikidan (class), o'qituvchiniki esa sinfdoshnikidan (teg) kuchli. Ikki teng odam gapirsa, oxirgi gap esda qoladi.",
      why: "\"CSS yozdim, lekin ishlamayapti\" degan holatlarning ko'pi shundan. DevTools dagi Styles panelida yutqazgan qoida ustidan chizilgan bo'ladi.",
      code: `p { color: gray; }          /* kuchi 0-0-1 */
.matn { color: green; }     /* kuchi 0-1-0: yutadi */
p { color: blue; }          /* pastroqda, lekin kuchsiz */

.a { background: gold; }
.b { background: pink; }    /* kuchi teng, pastdagi yutadi */`,
      lang: 'css', demo: `<p>Teg qoidasi: ko'k</p>
<p class="matn">class yutdi: yashil</p>
<p class="b a">Fon pushti: CSS dagi tartib muhim, class dagi tartib emas</p>`,
      illustration: 'specificity',
      mistake: { bad: `.tugma { color: red !important; }
.tugma-kichik { color: blue !important; }`, good: `.tugma { color: red; }
.tugma.tugma-kichik { color: blue; }`, why: "[[!important]] bittasidan keyin ikkinchisini talab qiladi va kodni boshqarib bo'lmay qoladi. Selectorni ozgina kuchaytir yoki tartibini to'g'rila." }
    },
    {
      title: "Best practices: yaxshi odatlar",
      body: `Best practices — ko'pchilik dasturchilar kelishgan yaxshi odatlar.

- class nomi ko'rinishni emas, vazifani aytsin: [[.xato]], [[.qizil]] emas
- Nomlar kichik harfda, chiziqcha bilan: [[.asosiy-menyu]]
- Har declaration yangi qatorda, 2 bo'sh joy bilan
- Bezashda id va inline ishlatma
- Fayl tartibi: umumiy qoidalar tepada, alohida bloklar pastda`,
      analogy: "Yo'l qoidalari kabi: yolg'iz haydovchi ularsiz ham yuradi, lekin yo'lda boshqalar paydo bo'lishi bilan hammaga kerak bo'ladi.",
      why: "Kodni bir marta yozasan, lekin ko'p marta o'qiysan. Ertaga [[.qizil]] tugma yashil bo'lsa, nom yolg'on gapiradi.",
      code: `/* Umumiy qoidalar */
body {
  font-family: Arial, sans-serif;
  color: #222;
}

/* Xabarlar */
.xabar {
  padding: 12px;
}
.xabar-xato {
  background-color: #fbe7e4;
}`,
      lang: 'css', demo: `<p class="xabar">Oddiy xabar</p><p class="xabar xabar-xato">Parol noto'g'ri</p>`,
      mistake: { bad: `.p1 .qizilKatta2{color:red;font-size:30px;margin:0}`, good: `.narx-chegirma {
  color: red;
  font-size: 30px;
  margin: 0;
}`, why: "Bir haftadan keyin [[.qizilKatta2]] nima ekanini o'zing ham eslay olmaysan." }
    },
    {
      title: "Web qanday ishlaydi",
      body: `Manzilni yozib Enter bosganingda, bir necha qadam o'tadi. Avval **DNS** (domen nomlari tizimi) sayt nomini **IP manzilga** (kompyuterning tarmoqdagi raqamiga) aylantiradi.

Keyin brauzer shu serverga **HTTP so'rov** yuboradi (HTTP — brauzer va server gaplashadigan qoidalar). Server HTML qaytaradi. Brauzer uni o'qib, ichidagi CSS, rasm va JavaScript fayllarini ham so'raydi va sahifani chizadi.`,
      analogy: "Do'stingning ismini bilasan, lekin raqamini bilmaysan. Telefon kitobidan (DNS) raqamni topasan, qo'ng'iroq qilasan (so'rov), u javob beradi (HTML).",
      why: "Xatoni topishda yordam beradi: 404 — server bor, lekin bunday sahifa yo'q; 500 — serverning o'zida xato; sayt umuman ochilmasa, internet yoki DNS da muammo.",
      code: `Brauzer so'radi:
GET /index.html HTTP/1.1
Host: sayt.uz

Server javob berdi:
HTTP/1.1 200 OK
Content-Type: text/html

<!DOCTYPE html> ...sahifa kodi`,
      lang: 'text',
      result: "200 = hammasi joyida\n301 = sahifa boshqa manzilga ko'chgan\n404 = bunday sahifa yo'q\n500 = serverda xato",
      illustration: 'web-request',
      mistake: { lang: 'text', bad: "index.html ni ochdim, demak sayt internetda", good: "Faylni hostingga joylasam, boshqalar ham ko'radi", why: "[[file://]] bilan ochilgan sahifa faqat sening kompyuteringda. Internetga joylashni 2-oyda o'rganasan." }
    }
  ],
  playground: {
    task: "CSS oynasiga o't. [[.karta]] fon rangini o'zgartir, sarlavhani markazga qo'y. Keyin [[p { color: red; }]] deb yozib ko'r: [[.izoh]] nega qizil bo'lmaydi?",
    html: `<div class="karta">
  <h2>Yozgi kurs</h2>
  <p>Dars dushanba kuni boshlanadi.</p>
  <p class="izoh">Joylar soni cheklangan.</p>
</div>`,
    css: `.karta {
  background-color: #e8f3f5;
  padding: 20px;
}
.izoh {
  color: #0b5563;
  font-size: 14px;
}`
  },
  practice: [
    { level: 'Oson', lang: 'css', task: "Hamma h2 ni to'q yashil, 24px va markazda qil.", solution: `h2 {
  color: darkgreen;
  font-size: 24px;
  text-align: center;
}` },
    { level: "O'rta", task: "Uchta xabar yasa: muvaffaqiyat, ogohlantirish, xato. Umumiy bo'shliq bitta class da, ranglar alohida class larda bo'lsin.", solution: `<style>
  .xabar { padding: 12px 16px; }
  .xabar-ok { background-color: #e2f3e8; color: #17693a; }
  .xabar-diqqat { background-color: #fff3cd; color: #5c4400; }
  .xabar-xato { background-color: #fbe7e4; color: #a8281e; }
</style>
<p class="xabar xabar-ok">Saqlandi</p>
<p class="xabar xabar-diqqat">Joy kam qoldi</p>
<p class="xabar xabar-xato">Internet yo'q</p>` },
    { level: 'Qiyin', lang: 'text', task: "[[<p id=\"a\" class=\"b\" style=\"color: green\">]] uchun CSS da [[#a { color: red }]], [[.b { color: blue !important }]] va [[p { color: gray }]] yozilgan. Matn qaysi rangda chiqadi? Sababini tartib bilan yoz.", solution: `Javob: ko'k.

1. !important bor qoida: .b (ko'k). U hammasidan ustun.
2. !important bo'lmaganda inline style yutardi (yashil).
3. Inline ham bo'lmaganda #a (qizil), chunki id kuchliroq.
4. p (kulrang) eng kuchsiz.` }
  ],
  homework: {
    task: "Sahifangga [[css/style.css]] faylini ula. Kamida 6 ta qoida yoz: umumiy matn, sarlavhalar, havolalar, menyu va bitta ajratilgan blok.",
    checklist: ["CSS alohida faylda va link bilan ulangan", "Inline style va !important ishlatilmagan", "class nomlari vazifani bildiradi", "Matn va fon orasida kontrast yetarli", "Matn qator balandligi 1.5 dan kam emas"]
  },
  quiz: [
    { q: "[[color: red;]] butunligicha nima deyiladi?", options: [["declaration", "Property va value birga declaration bo'ladi."], ["selector", "Selector jingalak qavsdan oldin turadi."], ["property", "Property faqat [[color]] qismi."]], answer: 0 },
    { q: "[[#a]] va [[.b.c.d]] to'qnashsa qaysi biri yutadi?", options: [["[[#a]]", "Bitta id har qancha class dan kuchli."], ["[[.b.c.d]]", "Uchta class ham id ga yetmaydi."], ["Pastroqda yozilgani", "Tartib faqat kuch teng bo'lganda hal qiladi."]], answer: 0 },
    { q: "10 sahifali saytda CSS ni qanday ulash to'g'ri?", options: [["Bitta tashqi fayl", "Bir joyda o'zgartirsang, hamma sahifada o'zgaradi."], ["Har sahifada style tegi", "Bitta rang uchun 10 ta faylni o'zgartirishga to'g'ri keladi."], ["Inline style", "Bu eng qiyin boshqariladigan usul."]], answer: 0 },
    { q: "404 xatosi nimani bildiradi?", options: [["Server ishlayapti, lekin bunday sahifa yo'q", "Ko'pincha manzil noto'g'ri yozilgan yoki sahifa o'chirilgan."], ["Internet uzilgan", "Internet bo'lmasa, serverdan raqamli javob ham kelmaydi."], ["Serverda dastur buzilgan", "Bu 500 xatosi."]], answer: 0 },
    { q: "Nega uzun matnni [[text-align: center]] qilish yomon?", options: [["Har qator boshqa joydan boshlanib, o'qish qiyinlashadi", "Ko'z keyingi qator boshini har safar qidiradi."], ["Brauzer uni qo'llamaydi", "Qo'llaydi, gap o'qish qulayligida."], ["Sahifa sekinlashadi", "Tekislash tezlikka ta'sir qilmaydi."]], answer: 0 }
  ],
  recap: "CSS qoida: selector { property: value; }. Tashqi fayl va class ishlat. Qoidalar to'qnashsa: id > class > teg, teng bo'lsa pastdagisi yutadi.",
  links: [["MDN: CSS", "https://developer.mozilla.org/en-US/docs/Web/CSS"], ["MDN: Specificity", "https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity"], ["web.dev: Learn CSS", "https://web.dev/learn/css"]],
  terms: [["selector", "CSS qoida qaysi elementlarga tegishli ekanini aytadigan qism."], ["property", "O'zgartiriladigan xususiyat nomi, masalan color."], ["value", "Xususiyatga beriladigan qiymat."], ["declaration", "Property va value juftligi."], ["class", "Bir nechta elementga qo'yiladigan nom, CSS da nuqta bilan yoziladi."], ["id", "Sahifada bir marta ishlatiladigan nom, CSS da # bilan yoziladi."], ["cascade", "To'qnashgan qoidalardan qaysi biri ishlashini tanlash tartibi."], ["specificity", "Selectorning kuchi: id, class va teglar soni."], ["inheritance", "Ba'zi xususiyatlarning otadan bolaga o'tishi."], ["DNS", "Sayt nomini IP manzilga aylantiradigan tizim."], ["IP manzil", "Kompyuterning tarmoqdagi raqamli manzili."], ["HTTP", "Brauzer va server gaplashadigan qoidalar to'plami."]]
},

/* ==================== 4-DARS ==================== */
{
  id: '1-4', month: 1, day: 4, duration: '80 daqiqa',
  title: "Display va selectorlar zanjiri",
  summary: "Nega ba'zi elementlar yonma-yon, ba'zilari ustma-ust turishini tushunasan va kodni tez yozishni o'rganasan.",
  goals: ["block, inline va inline-block farqini aytasan", "Brauzerning o'z stillarini tozalaysan", "Takrorlangan CSS ni umumiy class ga chiqarasan", "Zanjir selector yozasan", "Emmet bilan HTML ni tez terasan"],
  sections: [
    {
      title: "Brauzerning standart stillari",
      body: `Sen hech qanday CSS yozmasang ham, h1 katta, havola ko'k, ro'yxat nuqtali chiqadi. Chunki brauzerning o'z CSS i bor. Ular DevTools da "user agent stylesheet" (brauzer bezagi) deb ko'rinadi.

Masalan, [[body]] atrofida 8px bo'shliq, [[ul]] chapida 40px joy bor. Loyiha boshida keraksizlari tozalanadi. Bu **reset** (nolga qaytarish) deyiladi.`,
      analogy: "Yangi kvartiraga kirsang, quruvchilar qoldirgan arzon gulqog'oz bor. O'z ta'mingga moslashdan oldin uni olib tashlaysan.",
      why: "Reset bo'lmasa, dizayndagi masofalar bilan sahifadagi masofa mos kelmaydi va sababini topolmay qiynalasan.",
      code: `/* Kichik reset: loyiha boshida yoziladi */
body, h1, h2, p, ul {
  margin: 0;
}
ul {
  padding: 0;
  list-style: none;     /* nuqtalarni olib tashlaydi */
}
a {
  color: inherit;       /* rangni otasidan oladi */
  text-decoration: none;
}
img {
  max-width: 100%;      /* rasm qutisidan chiqib ketmaydi */
}`,
      lang: 'css', demo: `<h2>Menyu</h2><ul><li><a href="/">Bosh sahifa</a></li><li><a href="/aloqa">Aloqa</a></li></ul><p>Masofalar endi faqat senga bog'liq.</p>`,
      mistake: { bad: `* { outline: none; }`, good: `/* outline ga tegma yoki o'z ko'rinishingni ber */
a:focus-visible { outline: 3px solid teal; }`, why: "outline klaviatura bilan yurgan odamga qayerda turganini ko'rsatadi. Uni o'chirsang, u sayting ichida adashib qoladi." }
    },
    {
      title: "DRY tamoyili",
      body: `DRY — Don't Repeat Yourself, ya'ni "o'zingni takrorlama". Bir xil kodni ko'p joyda yozmasdan, bir marta yozib qayta ishlatasan.

CSS da bu umumiy qismni bitta class ga, farqini esa alohida class ga chiqarish degani.`,
      analogy: "Har bir xatga manzilingni qo'lda yozish o'rniga muhr yasatasan. Manzil o'zgarsa, faqat muhrni almashtirasan.",
      why: "Tugma burchagini o'zgartirish kerak bo'lsa, 12 joyda emas, bitta joyda o'zgartirasan. Lekin ikki marta uchraganini darhol umumlashtirma: uchinchi marta takrorlanganda ajratgan ma'qul.",
      code: `/* Umumiy qism bir marta yoziladi */
.btn {
  padding: 10px 18px;
  border: 0;
  border-radius: 6px;
  color: white;
  font-size: 16px;
}
/* Faqat farqi */
.btn-asosiy { background: #0b5563; }
.btn-xavfli { background: #a8281e; }`,
      lang: 'css', demo: `<button class="btn btn-asosiy">Saqlash</button> <button class="btn btn-xavfli">O'chirish</button>`,
      mistake: { bad: `.btn-saqlash { padding: 10px; color: white; background: teal; }
.btn-ochirish { padding: 10px; color: white; background: red; }`, good: `.btn { padding: 10px; color: white; }
.btn-saqlash { background: teal; }
.btn-ochirish { background: red; }`, why: "Birinchi variantda padding ni o'zgartirsang, ikkinchi tugmani unutib qo'yish oson." }
    },
    {
      title: "display xususiyati",
      body: `[[display]] element sahifada qanday joylashishini belgilaydi.

- [[block]] — butun qatorni egallaydi, yangi qatordan boshlanadi (div, p, h1, li)
- [[inline]] — matn ichida oqadi, width va height ishlamaydi (span, a, strong)
- [[inline-block]] — qatorda turadi, lekin o'lcham oladi
- [[none]] — element umuman yo'qdek
- [[flex]] va [[grid]] — bolalarini joylashtiradigan rejimlar (6-dars va 2-oy)`,
      analogy: "block — ko'rpacha, butun xonani egallaydi. inline — tespe donasi, ipda yonma-yon. inline-block — tokchadagi qutilar: yonma-yon, lekin har birining o'z o'lchami bor.",
      why: "\"Nega width ishlamayapti?\" degan savolning eng ko'p javobi: element inline. Havolani tugma qilish uchun [[inline-block]] yoki [[flex]] kerak.",
      code: `div, span, a { background: #ffe3cf; border: 1px solid #b8430a; }

.quti { width: 120px; height: 50px; }          /* span: ishlamaydi */
.tugma { display: inline-block; width: 120px; height: 50px; }`,
      lang: 'css', demo: `<div>div: butun qator</div>
<p>Matn ichida <span class="quti">span .quti</span> o'lcham olmadi.</p>
<a class="tugma" href="/">inline-block</a> <a class="tugma" href="/">inline-block</a>`,
      illustration: 'display-types',
      mistake: { bad: `a {
  width: 200px;
  height: 40px;
}`, good: `a {
  display: inline-block;
  width: 200px;
  height: 40px;
}`, why: "a standart holatda inline, unga width va height ta'sir qilmaydi. Tepa-pastdagi margin ham ishlamaydi." }
    },
    {
      title: "div va span",
      body: `[[<div>]] va [[<span>]] — ma'nosi yo'q ikki "quti". div block, bir nechta elementni guruhlaydi. span inline, matn ichidagi bir bo'lakni ajratadi.`,
      analogy: "div — katta karton quti, ichiga ko'p narsa solasan. span — bitta so'zni o'rab turgan rangli qog'oz.",
      why: "Avval ma'noli teg bormi, deb o'yla: menyu bo'lsa [[<nav>]], maqola bo'lsa [[<article>]]. Mos teg topilmasa va faqat bezash yoki guruhlash kerak bo'lsa, div yoki span ol.",
      code: `<style>
  .karta { border: 1px solid #ccc; padding: 16px; }
  .narx { color: #17693a; font-weight: 700; }
</style>

<div class="karta">
  <h3>Choynak</h3>
  <p>Narxi: <span class="narx">85 000</span> so'm</p>
</div>`,
      lang: 'html', demo: true,
      mistake: { bad: `<div>Bosh sarlavha</div>
<span><div>Karta</div></span>`, good: `<h1>Bosh sarlavha</h1>
<div><span>Karta</span></div>`, why: "Sarlavha uchun h1 bor. span ichiga div qo'yib bo'lmaydi: inline quti ichida block turmaydi." }
    },
    {
      title: "Figmaga kirish",
      body: `Figma — brauzerda ishlaydigan dizayn dasturi. Dizayner maketni (saytning chizilgan ko'rinishini) unda tayyorlaydi, sen undan o'lcham va ranglarni olasan.

- Elementni bossang, o'ng panelda eni, bo'yi, rangi, shrifti chiqadi
- Element tanlangan holda [[Alt]] ni bosib boshqasiga borsang, oradagi masofa ko'rinadi
- Rasmni o'ng paneldagi Export bo'limidan yuklab olasan`,
      analogy: "Quruvchining qo'lidagi chizma kabi: devor uzunligi, eshik joyi hammasi yozilgan, taxmin qilish kerak emas.",
      why: "Ishda topshiriq ko'pincha Figma havolasi bo'lib keladi. Kod yozishdan oldin maketni ko'zdan kechir: takrorlanadigan bloklar, ranglar va shriftlarni yozib ol.",
      code: `/* Figma panelidan o'qilgan qiymatlar */
.karta {
  width: 320px;            /* W: 320 */
  padding: 24px;           /* chetgacha masofa: 24 */
  border-radius: 12px;     /* Corner radius: 12 */
  background: #ffffff;     /* Fill: FFFFFF */
  font-size: 16px;         /* Size: 16 */
  line-height: 24px;       /* Line height: 24 */
  border: 1px solid #d0d7da;
}`,
      lang: 'css', demo: `<div class="karta"><strong>Karta</strong><br>O'lchamlari maketdan olingan.</div>`,
      mistake: { lang: 'css', bad: `/* Figma dan nusxalangan */
.karta {
  position: absolute;
  left: 412px;
  top: 1088px;
}`, good: `/* Faqat ko'rinish qiymatlarini ol */
.karta {
  padding: 24px;
  border-radius: 12px;
}`, why: "Figma absolute koordinatalarni ham beradi. Ularni ko'chirsang, sahifa boshqa ekranda buziladi. Joylashuvni o'zing flex yoki grid bilan qurasan." }
    },
    {
      title: "Selectorlarni zanjirlash",
      body: `Selectorlar orasidagi **bo'sh joy** "ichida" degani. [[ul li a .image]] — ul ichidagi li ichidagi a ichidagi image class li element.

Bo'sh joysiz yozilgani esa "bir vaqtning o'zida": [[p.muhim]] — ham p, ham muhim class li element.`,
      analogy: "Pochta manzili: Toshkent, Navoiy ko'chasi, 10-uy, 5-xonadon. Har qadam qidiruvni toraytiradi.",
      why: "HTML ga class qo'shmasdan ichki elementni tanlash uchun kerak. Lekin zanjirni 2–3 bo'g'indan oshirma: uzun zanjir kuchli bo'lib ketadi va HTML ozgina o'zgarsa ishlamay qoladi.",
      code: `/* .menyu ichidagi hamma havola */
.menyu a { color: teal; }

/* p va bir vaqtda .muhim */
p.muhim { font-weight: 700; }

/* ul > li > a ichidagi .image */
ul li a .image { border: 3px solid orange; }`,
      lang: 'css', demo: `<ul class="menyu"><li><a href="/">Rasmli havola <img class="image" src="tog.jpg" alt="Tog'" width="60"></a></li></ul>
<img class="image" src="tog.jpg" alt="Tog'" width="60"> bu rasm ro'yxatda emas
<p class="muhim">Muhim paragraf</p>`,
      illustration: 'selector-chain',
      mistake: { bad: `p .muhim { color: red; }`, good: `p.muhim { color: red; }`, why: "Bitta bo'sh joy ma'noni o'zgartiradi. Birinchisi p **ichidagi** muhim elementni, ikkinchisi muhim class li p **ning o'zini** tanlaydi." }
    },
    {
      title: "Emmet",
      body: `Emmet — VS Code ichida tayyor turgan qisqartma tili. Qisqa ifoda yozib [[Tab]] bosasan, u to'liq HTML ga aylanadi.

- [[!]] — to'liq HTML5 skelet
- [[.karta]] — class li div, [[p#izoh]] — id li p
- [[>]] — ichida, [[+]] — yonida, [[*3]] — uch marta
- [[{matn}]] — ichiga matn, [[$]] — tartib raqami`,
      analogy: "Telefonda \"slm\" yozsang \"salom\" chiqadigan avtomatik to'ldirish kabi.",
      why: "10 bandli menyuni qo'lda yozish bir necha daqiqa, Emmet bilan bir necha soniya. CSS da ham ishlaydi: [[w100]] yozib Tab bossang [[width: 100px;]] bo'ladi.",
      code: `ul.menyu>li*3>a[href="#"]{Band $}`,
      lang: 'text',
      result: `<ul class="menyu">
  <li><a href="#">Band 1</a></li>
  <li><a href="#">Band 2</a></li>
  <li><a href="#">Band 3</a></li>
</ul>`,
      mistake: { lang: 'text', bad: "ul > li * 3", good: "ul>li*3", why: "Emmet ifodasida bo'sh joy bo'lmaydi: bo'sh joy uni to'xtatadi." }
    }
  ],
  playground: {
    task: "Havolalar hozir oddiy matn. [[.menyu a]] ga [[display: inline-block]] va [[padding: 10px 16px]] qo'sh. Keyin display ni [[block]] ga almashtirib, farqini ko'r.",
    html: `<ul class="menyu">
  <li><a href="/">Bosh sahifa</a></li>
  <li><a href="/kurs">Kurslar</a></li>
  <li><a href="/aloqa">Aloqa</a></li>
</ul>`,
    css: `.menyu {
  list-style: none;
  padding: 0;
}
.menyu a {
  background: #0b5563;
  color: white;
  text-decoration: none;
}`
  },
  practice: [
    { level: 'Oson', lang: 'css', task: "Havolani 160px enli, 44px bo'yli tugmaga aylantir. Matn o'rtada tursin.", solution: `.tugma {
  display: inline-block;
  width: 160px;
  height: 44px;
  line-height: 44px;    /* bir qatorli matnni bo'yiga o'rtalaydi */
  text-align: center;
  background: teal;
  color: white;
}` },
    { level: "O'rta", lang: 'text', task: "Shu HTML ni beradigan Emmet ifodasini yoz: section ichida h2 va uchta .karta, har kartada h3 va p.", solution: `section>h2+.karta*3>h3+p`, note: "Avval h2, uning yonida ([[+]]) uchta karta ([[*3]]), har birining ichida ([[>]]) h3 va p." },
    { level: 'Qiyin', task: "Uchta xizmat kartasini yonma-yon qo'y (inline-block bilan). Umumiy ko'rinish bitta class da, faqat \"mashhur\" kartaning chegarasi boshqa rangda bo'lsin. Brauzer stillarini tozala.", solution: `<style>
  body, h3, p { margin: 0; }
  .karta {
    display: inline-block;
    width: 150px;
    padding: 16px;
    border: 2px solid #ccc;
    vertical-align: top;   /* tepasi tekis tursin */
  }
  .karta-mashhur { border-color: #b8430a; }
  .karta h3 { font-size: 18px; }
</style>

<div class="karta"><h3>Oddiy</h3><p>1 oy</p></div>
<div class="karta karta-mashhur"><h3>Mashhur</h3><p>3 oy</p></div>
<div class="karta"><h3>To'liq</h3><p>5 oy</p></div>`, note: "Kartalar orasidagi kichik bo'shliq HTML dagi Enter dan paydo bo'ladi. 6-darsda flex va gap bilan buni aniq boshqarasan." }
  ],
  homework: {
    task: "Shaxsiy sahifangning menyusini tugmasimon qil, reset qo'sh va uchta \"mening ishlarim\" kartasini yarat.",
    checklist: ["style.css boshida kichik reset bor", "Menyu havolalari inline-block va padding bilan", "Kartalarda umumiy .karta class i bor, kod takrorlanmagan", "Zanjir selectorlar 3 bo'g'indan oshmagan", "Kamida bitta blokni Emmet bilan yozding"]
  },
  quiz: [
    { q: "span ga [[width: 200px]] berding, o'zgarmadi. Nega?", options: [["span inline element", "inline elementda width va height hisobga olinmaydi."], ["span ga CSS yozib bo'lmaydi", "Yozsa bo'ladi: rang, shrift kabi xususiyatlar ishlaydi."], ["200px juda katta", "Muammo qiymatda emas, display turida."]], answer: 0 },
    { q: "[[.menyu a]] va [[.menyu, a]] farqi nima?", options: [["Birinchisi menyu ichidagi havolalar, ikkinchisi menyu va hamma havolalar", "Bo'sh joy \"ichida\", vergul esa \"va\" degani."], ["Farqi yo'q", "Vergul ma'noni butunlay o'zgartiradi."], ["Birinchisi noto'g'ri yozilgan", "Ikkalasi ham to'g'ri selector."]], answer: 0 },
    { q: "DRY tamoyili nimani aytadi?", options: [["Bir xil kodni takrorlama", "Umumiy qismni bir joyga chiqar."], ["Kodni imkon qadar qisqa yoz", "Qisqa, lekin tushunarsiz kod maqsad emas."], ["Izoh yozma", "DRY izohlarga aloqador emas."]], answer: 0 },
    { q: "[[ul>li*4]] nima yaratadi?", options: [["Ichida 4 ta li bor bitta ul", "[[>]] ichiga kiradi, [[*4]] esa li ga tegishli."], ["Har birida li bor 4 ta ul", "Buning uchun [[ul*4>li]] yoziladi."], ["Yonma-yon ul va 4 ta li", "Yonma-yon uchun [[+]] ishlatiladi."]], answer: 0 },
    { q: "div ni qachon ishlatish kerak?", options: [["Mos ma'noli teg bo'lmaganda guruhlash uchun", "Avval header, nav, section kabi teglarni o'yla."], ["Har doim, u eng universal", "Hammasi div bo'lsa, sahifa tuzilishi tushunarsiz qoladi."], ["Matndagi bitta so'zni ajratish uchun", "Buning uchun span bor."]], answer: 0 }
  ],
  recap: "Element joylashuvini display belgilaydi: block qatorni egallaydi, inline o'lcham olmaydi, inline-block ikkalasining o'rtasida. Takrorlangan kodni umumiy class ga chiqar.",
  links: [["MDN: display", "https://developer.mozilla.org/en-US/docs/Web/CSS/display"], ["Emmet hujjatlari", "https://docs.emmet.io/cheat-sheet/"], ["Figma yordam markazi", "https://help.figma.com/"]],
  terms: [["display", "Element sahifada qanday joylashishini belgilaydigan CSS xususiyati."], ["block", "Butun qatorni egallaydigan element turi."], ["inline", "Matn ichida oqadigan, o'lcham olmaydigan element turi."], ["inline-block", "Qatorda turadigan, lekin o'lcham oladigan element turi."], ["reset", "Brauzerning standart stillarini tozalaydigan CSS."], ["DRY", "O'zingni takrorlama degan dasturlash tamoyili."], ["Emmet", "Qisqartmani to'liq HTML yoki CSS ga aylantiradigan vosita."], ["Figma", "Sayt va ilova dizayni chiziladigan dastur."], ["maket", "Saytning koddan oldin chizilgan ko'rinishi."]]
},

/* ==================== 5-DARS ==================== */
{
  id: '1-5', month: 1, day: 5, duration: '80 daqiqa',
  title: "Box Model va semantik teglar",
  summary: "Har bir element aslida quti ekanini ko'rasan, masofalarni aniq boshqarasan va sahifani ma'noli bo'laklarga ajratasan.",
  goals: ["Rangni to'rt xil usulda yozasan", "Sahifani semantik teglar bilan bo'lasan", "content, padding, border va margin ni farqlaysan", "Margin birlashishini tushunasan", "Uzun CSS ni qisqa yozuvlar bilan soddalashtirasan"],
  sections: [
    {
      title: "Ranglar",
      body: `Rangni CSS da bir necha usulda yozish mumkin.

- **Nomi bilan**: [[red]], [[teal]] — sinov uchun qulay
- **HEX**: [[#0b5563]] — qizil, yashil va ko'kning 16 lik sanoqdagi miqdori
- **RGB**: [[rgb(11 85 99)]] — har biri 0 dan 255 gacha
- **HSL**: [[hsl(190 80% 22%)]] — tus (0–360 daraja), to'yinganlik, yorqinlik

Shaffoflik qiyshiq chiziqdan keyin yoziladi: [[rgb(0 0 0 / 50%)]]. Eski kodda [[rgba(0, 0, 0, 0.5)]] ko'rinishini uchratasan, u ham ishlaydi.`,
      analogy: "HEX va RGB — bo'yoqni uch chelakdan aralashtirish. HSL esa rang doirasidan tusni tanlab, keyin uni och yoki to'q qilish.",
      why: "Figmadan odatda HEX olasan. Bir rangning och va to'q variantlarini yasash uchun HSL qulay: faqat oxirgi raqamni o'zgartirasan.",
      code: `.r { padding: 8px 12px; color: white; }

.bir   { background: teal; }
.ikki  { background: #b8430a; }
.uch   { background: rgb(28 85 184); }
.tort  { background: hsl(330 75% 40%); }
.besh  { background: hsl(330 75% 25%); }        /* o'sha tus, to'qroq */
.olti  { background: rgb(0 0 0 / 50%); }        /* yarim shaffof qora */`,
      lang: 'css', demo: `<div class="r bir">nomi: teal</div><div class="r ikki">HEX</div><div class="r uch">RGB</div><div class="r tort">HSL 40%</div><div class="r besh">HSL 25%</div><div class="r olti">50% shaffof</div>`,
      mistake: { bad: `.fon {
  background: black;
  opacity: 0.5;      /* matn ham xira bo'ladi */
}`, good: `.fon {
  background: rgb(0 0 0 / 50%);
}`, why: "[[opacity]] elementni ichidagi hamma narsa bilan birga shaffof qiladi. Faqat fon shaffof bo'lsin desang, shaffoflikni rangning o'ziga yoz." }
    },
    {
      title: "Semantik teglar",
      body: `Semantik teg — nomi mazmunini aytadigan teg. [[<div>]] hech narsa demaydi, [[<nav>]] esa "bu yerda menyu" deydi.

- [[<header>]] — yuqori qism, [[<footer>]] — pastki qism
- [[<nav>]] — asosiy menyu
- [[<main>]] — asosiy mazmun, sahifada bitta
- [[<section>]] — sarlavhali bo'lim
- [[<article>]] — alohida ham ma'noli bo'lak: maqola, mahsulot kartasi
- [[<aside>]] — qo'shimcha: reklama, o'xshash maqolalar`,
      analogy: "Kasalxonadagi eshik yozuvlari: \"Qabulxona\", \"Rentgen\", \"Shifokor\". Yozuvsiz ham xonalar bor, lekin kerakligini topish qiyin.",
      why: "Ekran o'quvchi foydalanuvchisi to'g'ridan-to'g'ri main ga yoki menyuga o'ta oladi. Qidiruv tizimi sahifani yaxshiroq tushunadi, sen esa kodni tezroq o'qiysan.",
      code: `<header>
  <strong>Kitobxon</strong>
  <nav><a href="/">Bosh sahifa</a> <a href="/kitoblar">Kitoblar</a></nav>
</header>

<main>
  <h1>Yangi kitoblar</h1>
  <article>
    <h2>Mehrobdan chayon</h2>
    <p>Abdulla Qodiriy romani.</p>
  </article>
</main>

<footer><small>© 2026 Kitobxon</small></footer>`,
      lang: 'html', demo: true,
      illustration: 'semantic-page',
      mistake: { bad: `<section class="tugmalar-atrofi">
  <button>Ha</button>
</section>`, good: `<div class="tugmalar-atrofi">
  <button>Ha</button>
</div>`, why: "section mavzuli bo'lim uchun va odatda sarlavhasi bo'ladi. Faqat bezash uchun quti kerak bo'lsa, div to'g'ri." }
    },
    {
      title: "CSS Box Model",
      body: `Box model (quti modeli) — brauzer har elementni to'rt qatlamli quti deb hisoblashi.

- **content** — mazmun (matn, rasm)
- **padding** — ichki bo'shliq, fon rangi shu yergacha boradi
- **border** — chegara
- **margin** — tashqi bo'shliq, doim shaffof

Qiymatlar tartibi soat yo'nalishida: tepa, o'ng, past, chap. [[padding: 10px 20px]] — tepa-pastga 10, yonlarga 20.`,
      analogy: "Pochta qutisi: ichidagi sovg'a — content, atrofidagi paxta — padding, karton devor — border, qutilar orasidagi masofa — margin.",
      why: "Dizayndagi har bir masofa yo padding, yo margin. Qoida: masofa **fon ichida** bo'lsa padding, **elementlar orasida** bo'lsa margin (yoki flex dagi gap).",
      code: `.quti {
  width: 200px;
  padding: 20px;             /* ichki bo'shliq */
  border: 5px solid #b8430a; /* qalinlik, turi, rangi */
  margin: 30px auto;         /* tepa-past 30, yonlar teng: markazga */
  background: #ffe3cf;
}
/* Ekrandagi eni: 200 + 2*20 + 2*5 = 250px */`,
      lang: 'css', demo: `<div class="quti">Eni 250px bo'lib chiqdi</div>`,
      illustration: 'box-model',
      mistake: { bad: `.a { margin-bottom: 30px; }
.b { margin-top: 20px; }
/* orasi 50px bo'ladi deb kutish */`, good: `.a { margin-bottom: 30px; }
.b { margin-top: 0; }
/* orasi 30px, bir tomonlama margin */`, why: "Oddiy bloklarda tepa va pastki margin lar qo'shilmaydi, kattasi qoladi: 50 emas, 30px. Bu **margin collapsing** (marginlar birlashishi) deyiladi. Masofani doim bir tomondan bersang, chalkashmaysan." }
    },
    {
      title: "CSS ni optimallashtirish",
      body: `Bu yerda optimallashtirish — kodni qisqa va boshqarishga oson qilish.

- **Shorthand** (qisqa yozuv): to'rtta padding o'rniga bitta
- Bir xil qoidalarni vergul bilan birlashtirish
- Ishlatilmagan CSS ni o'chirish: DevTools da Coverage paneli ko'rsatadi
- **Minifikatsiya**: saytni joylashdan oldin bo'sh joy va izohlarni avtomatik olib tashlash`,
      analogy: "Safar chemodani: har narsani alohida sumkaga solmaysan, taxlab bittaga joylaysan, keraksizini uyda qoldirasan.",
      why: "Qisqa kodda xato kam bo'ladi va fayl tezroq yuklanadi. Lekin o'qilishini qurbon qilma: minifikatsiyani qo'lda emas, vosita qiladi, asl faylda tartib qoladi.",
      code: `/* Uzun */
.a {
  padding-top: 10px;
  padding-right: 20px;
  padding-bottom: 10px;
  padding-left: 20px;
  border-width: 1px;
  border-style: solid;
  border-color: teal;
}

/* Qisqa: natijasi bir xil */
.b {
  padding: 10px 20px;
  border: 1px solid teal;
}`,
      lang: 'css', demo: `<p><span class="a">Uzun yozuv</span></p><p><span class="b">Qisqa yozuv</span></p>`,
      mistake: { bad: `.karta {
  background-color: gold;
  background: url(naqsh.png);
}`, good: `.karta {
  background: gold url(naqsh.png);
}`, why: "Shorthand yozilmagan qismlarni standart holatga qaytaradi. [[background]] yuqoridagi [[background-color]] ni o'chirib yubordi." }
    }
  ],
  playground: {
    task: "[[padding]], [[border]] va [[margin]] ni alohida o'zgartirib, qaysi masofa o'zgarishini kuzat. Keyin ikki kartaning orasida necha piksel borligini DevTools siz hisobla.",
    html: `<article class="karta">
  <h2>Birinchi maqola</h2>
  <p>Qisqa matn.</p>
</article>
<article class="karta">
  <h2>Ikkinchi maqola</h2>
  <p>Qisqa matn.</p>
</article>`,
    css: `.karta {
  background: #e8f3f5;
  border: 2px solid #0b5563;
  padding: 16px;
  margin: 20px 0;
}
.karta h2 {
  margin: 0 0 8px;
  color: hsl(190 80% 22%);
}`
  },
  practice: [
    { level: 'Oson', lang: 'text', task: "[[width: 300px; padding: 25px; border: 4px solid; margin: 10px]] berilgan. Elementning ekrandagi eni necha piksel? Margin kiradimi?", solution: `300 + 25*2 + 4*2 = 358px

Margin elementning eniga kirmaydi, u atrofidagi bo'sh joy.` },
    { level: "O'rta", task: "Blog sahifasi skeletini faqat semantik teglar bilan yoz: yuqori qism menyu bilan, ikkita maqola, yon qism va pastki qism.", solution: `<header>
  <h1>Mening blogim</h1>
  <nav>
    <ul>
      <li><a href="/">Bosh sahifa</a></li>
      <li><a href="/arxiv">Arxiv</a></li>
    </ul>
  </nav>
</header>
<main>
  <article><h2>Birinchi maqola</h2><p>Matn</p></article>
  <article><h2>Ikkinchi maqola</h2><p>Matn</p></article>
</main>
<aside><h2>Muallif haqida</h2><p>Qisqa matn</p></aside>
<footer><small>© 2026</small></footer>` },
    { level: 'Qiyin', lang: 'css', task: "Shu CSS ni yarmigacha qisqartir: [[h1 {margin-top:0; margin-bottom:0; color:#222} h2 {margin-top:0; margin-bottom:0; color:#222} .karta {padding-top:12px; padding-bottom:12px; padding-left:24px; padding-right:24px; background-color:#fff}]]", solution: `h1, h2 {
  margin-block: 0;    /* tepa va past birga */
  color: #222;
}
.karta {
  padding: 12px 24px;
  background-color: #fff;
}`, note: "[[margin-block]] — tepa va pastni, [[margin-inline]] — chap va o'ngni birga beradi. [[margin: 0]] yozsang yonlar ham nolga tushadi, asl kodda ular yo'q edi." }
  ],
  homework: {
    task: "Shaxsiy sahifangdagi div larni ko'rib chiq va mos semantik teglarga almashtir. Hamma masofani padding va margin bilan tartibga sol.",
    checklist: ["Sahifada header, nav, main, footer bor", "main faqat bitta", "Har section yoki article da sarlavha bor", "Ranglar 3–4 tadan oshmaydi va HEX yoki HSL da", "Marginlar bir tomondan berilgan"]
  },
  quiz: [
    { q: "Fon rangi qaysi qatlamgacha bo'yaydi?", options: [["padding ni ham qamrab, border gacha", "margin doim shaffof qoladi."], ["Faqat content", "padding ham fon rangida bo'ladi."], ["margin ning oxirigacha", "margin fon olmaydi, u orqadagi elementni ko'rsatadi."]], answer: 0 },
    { q: "Ustma-ust ikki blok: birinchisida [[margin-bottom: 40px]], ikkinchisida [[margin-top: 30px]]. Orasi qancha?", options: [["40px", "Marginlar birlashadi va kattasi qoladi."], ["70px", "Oddiy bloklarda marginlar qo'shilmaydi. Flex ichida bo'lsa 70 bo'lardi."], ["35px", "O'rtachasi olinmaydi."]], answer: 0 },
    { q: "[[margin: 10px 20px 30px 40px]] da chap margin qancha?", options: [["40px", "Tartib: tepa, o'ng, past, chap."], ["20px", "Bu o'ng tomon."], ["10px", "Bu tepa."]], answer: 0 },
    { q: "Mahsulot kartasi uchun qaysi teg eng ma'noli?", options: [["[[<article>]]", "Karta alohida olib qo'yilsa ham ma'noli."], ["[[<main>]]", "main sahifaning asosiy mazmuni, u bitta bo'ladi."], ["[[<aside>]]", "aside qo'shimcha ma'lumot uchun."]], answer: 0 },
    { q: "Faqat fonni yarim shaffof qilish uchun nima yozasan?", options: [["[[background: rgb(0 0 0 / 50%)]]", "Shaffoflik rangning o'zida, matn tiniq qoladi."], ["[[opacity: 0.5]]", "Bunda matn ham xiralashadi."], ["[[visibility: 50%]]", "visibility bunday qiymat olmaydi."]], answer: 0 }
  ],
  recap: "Har element — content, padding, border va margin dan iborat quti. Ichki masofa padding, tashqisi margin. Teg tanlashda avval semantik variantni o'yla.",
  links: [["MDN: Box model", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model"], ["MDN: HTML elementlari", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element"], ["web.dev: Box Model", "https://web.dev/learn/css/box-model"]],
  terms: [["box model", "Elementni content, padding, border va margin li quti deb hisoblash."], ["padding", "Mazmun va chegara orasidagi ichki bo'shliq."], ["border", "Element chegarasi."], ["margin", "Element atrofidagi tashqi bo'shliq."], ["margin collapsing", "Ustma-ust turgan marginlarning birlashib, kattasi qolishi."], ["semantik teg", "Nomi mazmunini bildiradigan teg: nav, main, article."], ["HEX", "Rangni 16 lik sanoqda yozish usuli, masalan #0b5563."], ["HSL", "Rangni tus, to'yinganlik va yorqinlik bilan yozish."], ["shorthand", "Bir nechta xususiyatni bitta qatorda yozish."], ["minifikatsiya", "Fayldan bo'sh joy va izohlarni avtomatik olib tashlash."]]
},

/* ==================== 6-DARS ==================== */
{
  id: '1-6', month: 1, day: 6, duration: '90 daqiqa',
  title: "Flexbox",
  summary: "Bloklarni qatorga, ustunga va markazga joylashtirasan. Bu kursda eng ko'p ishlatadigan mavzulardan biri.",
  goals: ["Sahifa maketini bo'laklarga ajratasan", "display: flex bilan elementlarni qatorga qo'yasan", "Asosiy va ko'ndalang o'qni farqlaysan", "Elementni ikki o'q bo'yicha markazga qo'yasan", "Saytga shrift ulaysan"],
  sections: [
    {
      title: "Layoutlar",
      body: `Layout (joylashuv) — sahifadagi bloklarning bir-biriga nisbatan turishi. Kod yozishdan oldin maketni to'g'ri to'rtburchaklarga bo'lib chiq: katta qutilar, ularning ichida kichiklari.

Eng ko'p uchraydigan qolip: menyu qatori, keng kirish bloki, kartalar qatori, pastki qism.`,
      analogy: "Xona jihozlash: avval divan va shkaf qayerda turishini hal qilasan, keyin yostiq va gullarni qo'yasan.",
      why: "Har quti uchun bitta savol ber: \"Bolalari qatorda turibdimi yoki ustundami?\" Qatorda bo'lsa, flex. Qator ham, ustun ham muhim bo'lsa, grid (2-oyda o'tasan).",
      code: `<style>
  /* Mazmunni markazda ushlab turadigan quti: deyarli har saytda bor */
  .container {
    max-width: 320px;     /* bundan kengaymaydi */
    margin: 0 auto;       /* yonlardan teng joy: markaz */
    padding: 0 16px;      /* telefonda chetga yopishmaydi */
    background: #ffe3cf;
  }
  header, section { background: #e9eef0; margin-bottom: 8px; }
</style>

<header><div class="container">Menyu</div></header>
<section><div class="container">Kartalar</div></section>`,
      lang: 'html', demo: true,
      illustration: 'layouts',
      mistake: { lang: 'css', bad: `.container { width: 1200px; }`, good: `.container {
  max-width: 1200px;
  margin: 0 auto;
}`, why: "Qat'iy [[width]] kichik ekranda gorizontal scroll chiqaradi. [[max-width]] esa \"ko'pi bilan shuncha\" degani, joy kam bo'lsa torayadi." }
    },
    {
      title: "display: flex",
      body: `Flexbox — bolalarni bitta yo'nalish bo'yicha teradigan rejim. [[display: flex]] **otaga** yoziladi, bolalari shu zahoti yonma-yon turadi.

Ota **flex container** (idish), bolalar **flex item** (element) deyiladi. [[gap]] elementlar orasidagi masofani beradi, [[flex-wrap: wrap]] sig'maganlarini keyingi qatorga tushiradi.`,
      analogy: "Bolalar qo'l ushlashib safga turadi. \"Safga tur!\" degan buyruqni o'qituvchi (ota) butun guruhga beradi, har bolaga alohida emas.",
      why: "Menyu, tugmalar guruhi, ikonka va matn yonma-yon, kartalar qatori — hammasi flex. Ilgari buni [[float]] bilan qilishar edi, endi float faqat rasm atrofida matn oqishi uchun qoldi.",
      code: `.menyu {
  display: flex;
  flex-wrap: wrap;    /* sig'masa, pastga tushadi */
  gap: 12px;          /* faqat oralarida, chetida emas */
  background: #e9eef0;
  padding: 12px;
}
.menyu a {
  background: #0b5563;
  color: white;
  padding: 8px 14px;
}`,
      lang: 'css', demo: `<nav class="menyu"><a href="/">Bosh sahifa</a><a href="/a">Kurslar</a><a href="/b">Narxlar</a><a href="/c">Aloqa</a></nav>`,
      mistake: { bad: `.karta { display: flex; }  /* bolaga yozildi */`, good: `.kartalar { display: flex; }  /* otasiga yoziladi */`, why: "flex faqat to'g'ridan-to'g'ri bolalarga ta'sir qiladi. Kartalar yonma-yon turishi uchun ularning **otasi** flex bo'lishi kerak." }
    },
    {
      title: "O'qlar: justify-content va align-items",
      body: `Flexda ikki o'q bor. **Asosiy o'q** (main axis) — elementlar terilayotgan yo'nalish. **Ko'ndalang o'q** (cross axis) — unga perpendikulyar.

- [[flex-direction: row]] yoki [[column]] — asosiy o'qni tanlaydi
- [[justify-content]] — asosiy o'q bo'ylab taqsimlaydi
- [[align-items]] — ko'ndalang o'q bo'ylab tekislaydi

Yo'nalish column bo'lsa, ularning vazifasi ham buriladi: justify-content endi tepadan pastga ishlaydi.`,
      analogy: "Temiryo'l: vagonlar rels bo'ylab suriladi (justify-content), yo'lovchilar esa vagon ichida oldinga yoki orqaga turadi (align-items).",
      why: "Elementni to'liq markazga qo'yish uchun uch qator yetadi. align-items ishlamayotgandek tuyulsa, konteynerning bo'yini tekshir: bo'sh joy bo'lmasa, suriladigan joy ham yo'q.",
      code: `.sahna {
  display: flex;
  justify-content: center;   /* gorizontal markaz */
  align-items: center;       /* vertikal markaz */
  height: 140px;
  background: #ffe3cf;
}
.sayt-boshi {
  display: flex;
  justify-content: space-between; /* biri chapda, biri o'ngda */
  align-items: center;
  padding: 10px;
  background: #e9eef0;
}`,
      lang: 'css', demo: `<div class="sayt-boshi"><strong>Logo</strong><button>Kirish</button></div><div class="sahna"><button>Aniq markazda</button></div>`,
      illustration: ['flex-axes', 'justify-content'],
      mistake: { bad: `.menyu {
  display: flex;
  flex-direction: column;
  justify-content: center; /* chap-o'ng markaz deb o'ylash */
}`, good: `.menyu {
  display: flex;
  flex-direction: column;
  align-items: center;     /* column da chap-o'ng shu */
}`, why: "column da asosiy o'q pastga qaraydi. Chap-o'ng tekislash endi align-items ning ishi." }
    },
    {
      title: "Shriftlar",
      body: `[[font-family]] ga bir nechta shrift yoziladi. Brauzer chapdan boshlab topilgan birinchisini oladi, oxirida doim umumiy tur turadi: [[sans-serif]] (dumchasiz), [[serif]] (dumchali), [[monospace]] (teng enli).

Shriftni ikki usulda ulaysan: Google Fonts havolasi yoki o'z faylingni [[@font-face]] bilan. Fayl uchun eng yaxshi format — **WOFF2**, u eng yaxshi siqilgan.`,
      analogy: "Do'konga \"Shu non bo'lsa oling, bo'lmasa patir, u ham bo'lmasa istalgan non\" deb yuborishdek.",
      why: "Har bir qalinlik alohida yuklanadigan fayl, shuning uchun faqat ishlatadiganingni ol: odatda 400 va 700. O'zbekcha matnda oʻ va gʻ harflari to'g'ri chiqishini tekshir, ba'zi shriftlarda bu belgi yo'q.",
      code: `/* 1-usul: head ichida
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;700&display=swap"> */

/* 2-usul: o'z faylingdan */
@font-face {
  font-family: "Mening shriftim";
  src: url("../fonts/shrift.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;   /* shrift kelguncha zaxirasi ko'rinadi */
}

body { font-family: "Mening shriftim", Arial, sans-serif; }
h2   { font-family: Georgia, "Times New Roman", serif; }
code { font-family: Consolas, Menlo, monospace; }`,
      lang: 'css', demo: { html: `<h2>Serif: Oʻzbekiston</h2><p>Sans-serif: gʻoza, oʻrik</p><code>monospace: gʻ oʻ</code>`, css: `body { font-family: Arial, sans-serif; } h2 { font-family: Georgia, "Times New Roman", serif; } code { font-family: Consolas, Menlo, monospace; }` },
      mistake: { bad: `body { font-family: Open Sans; }`, good: `body { font-family: "Open Sans", Arial, sans-serif; }`, why: "Nomida bo'sh joy bo'lsa, qo'shtirnoqqa ol. Zaxira shrift bo'lmasa, brauzer o'z standartini qo'yadi va dizayn sezilarli o'zgaradi." }
    }
  ],
  playground: {
    task: "[[justify-content]] ga [[flex-start]], [[center]], [[space-between]], [[space-evenly]] ni navbat bilan qo'y. Keyin [[flex-direction: column]] qo'shib, nima o'zgarganini kuzat.",
    html: `<div class="qator">
  <div class="quti">1</div>
  <div class="quti baland">2</div>
  <div class="quti">3</div>
</div>`,
    css: `.qator {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
  height: 200px;
  background: #e9eef0;
}
.quti {
  background: #b8430a;
  color: white;
  padding: 16px 24px;
}
.baland {
  padding-block: 40px;
}`, h: 240
  },
  practice: [
    { level: 'Oson', lang: 'css', task: "[[.oyna]] ichidagi bitta elementni ham gorizontal, ham vertikal markazga qo'y. Oyna bo'yi 300px.", solution: `.oyna {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
}` },
    { level: "O'rta", task: "Sayt boshini yasa: chapda logo, o'ngda uchta havolali menyu. Vertikal o'rtada tekislangan bo'lsin.", solution: `<style>
  .bosh { display: flex; justify-content: space-between; align-items: center; padding: 16px; }
  .bosh ul { display: flex; gap: 20px; list-style: none; margin: 0; padding: 0; }
</style>
<header class="bosh">
  <a href="/"><strong>Kitobxon</strong></a>
  <nav>
    <ul>
      <li><a href="/">Bosh sahifa</a></li>
      <li><a href="/kitob">Kitoblar</a></li>
      <li><a href="/aloqa">Aloqa</a></li>
    </ul>
  </nav>
</header>`, note: "Flex ikki marta ishlatildi: header da va ul da. Bu odatiy hol, flex ichida flex bo'laveradi." },
    { level: 'Qiyin', task: "Uchta kartani qatorga qo'y. Matn uzunligi har xil bo'lsa ham, tugmalar hamma kartada eng pastda bir chiziqda tursin.", solution: `<style>
  .kartalar { display: flex; gap: 16px; }
  .karta { display: flex; flex-direction: column; flex: 1; border: 1px solid #ccc; padding: 16px; }
  .karta button { margin-top: auto; }   /* qolgan bo'sh joyni tepasiga oladi */
</style>
<div class="kartalar">
  <div class="karta"><h3>A</h3><p>Qisqa.</p><button>Olish</button></div>
  <div class="karta"><h3>B</h3><p>Bu yerda ancha uzun matn bor va u bir necha qatorga tushadi.</p><button>Olish</button></div>
  <div class="karta"><h3>C</h3><p>O'rtacha matn shu yerda.</p><button>Olish</button></div>
</div>`, note: "Kartalar bo'yi teng, chunki align-items ning standart qiymati [[stretch]] (cho'zish). [[margin-top: auto]] flex ichida bo'sh joyni yutib, tugmani pastga itaradi." }
  ],
  homework: {
    task: "Shaxsiy saytingning header va \"ishlarim\" bo'limini flex bilan qayta qur. inline-block ishlatgan joylaringni almashtir.",
    checklist: ["Header da logo chapda, menyu o'ngda", "Kartalar flex va gap bilan terilgan", "Tor oynada kartalar keyingi qatorga tushadi", ".container max-width bilan markazda", "Ko'pi bilan ikki shrift, zaxirasi bilan ulangan"]
  },
  quiz: [
    { q: "Uchta kartani yonma-yon qo'yish uchun [[display: flex]] kimga yoziladi?", options: [["Kartalarning otasiga", "flex to'g'ridan-to'g'ri bolalarni teradi."], ["Har bir kartaga", "Bunda karta ichidagi mazmun teriladi, kartalar emas."], ["body ga, har doim", "Faqat kartalar body ning bolasi bo'lsa ishlaydi."]], answer: 0 },
    { q: "[[flex-direction: column]] da justify-content qaysi tomonga ishlaydi?", options: [["Tepadan pastga", "U doim asosiy o'q bo'ylab ishlaydi, o'q esa pastga qaragan."], ["Chapdan o'ngga", "Bu row holatida."], ["Ishlamaydi", "Ishlaydi, faqat konteynerda bo'sh joy bo'lishi kerak."]], answer: 0 },
    { q: "Birinchi element chapda, oxirgisi o'ngda tursin. Nima yozasan?", options: [["[[justify-content: space-between]]", "Bo'sh joy faqat elementlar orasiga bo'linadi."], ["[[justify-content: space-evenly]]", "Bunda chetlarda ham joy qoladi."], ["[[align-items: stretch]]", "Bu ko'ndalang o'qqa tegishli."]], answer: 0 },
    { q: "gap va margin farqi nima?", options: [["gap faqat elementlar orasida bo'ladi", "Chetdagi elementlarga ortiqcha joy qo'shilmaydi."], ["gap faqat gridda ishlaydi", "Flexda ham ishlaydi."], ["Farqi yo'q", "margin chetdagi elementda ham joy qoldiradi."]], answer: 0 },
    { q: "font-family oxirida [[sans-serif]] nima uchun?", options: [["Boshqa shriftlar topilmasa, umumiy tur ishlasin", "Bu doim mavjud bo'lgan zaxira."], ["Shriftni qalin qiladi", "Qalinlikni font-weight beradi."], ["Shriftni tez yuklaydi", "U hech narsa yuklamaydi, kompyuterdagisini oladi."]], answer: 0 }
  ],
  recap: "flex otaga yoziladi. justify-content asosiy o'q bo'ylab, align-items ko'ndalang o'q bo'ylab ishlaydi. Oraliq uchun gap ishlat.",
  links: [["MDN: Flexbox", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox"], ["web.dev: Flexbox", "https://web.dev/learn/css/flexbox"], ["Google Fonts", "https://fonts.google.com/"], ["Flexbox Froggy o'yini", "https://flexboxfroggy.com/"]],
  terms: [["layout", "Bloklarning sahifadagi joylashuvi."], ["flexbox", "Bolalarni bitta yo'nalishda teradigan CSS rejimi."], ["flex container", "display: flex yozilgan ota element."], ["flex item", "Flex containerning to'g'ridan-to'g'ri bolasi."], ["asosiy o'q (main axis)", "Flex elementlari teriladigan yo'nalish."], ["ko'ndalang o'q (cross axis)", "Asosiy o'qqa perpendikulyar yo'nalish."], ["gap", "Flex yoki grid elementlari orasidagi masofa."], ["WOFF2", "Web uchun yaxshi siqilgan shrift formati."]]
},

/* ==================== 7-DARS ==================== */
{
  id: '1-7', month: 1, day: 7, duration: '90 daqiqa',
  title: "O'lchov birliklari",
  summary: "px, foiz, em, rem, vw va vh ni qachon ishlatishni bilasan, flex elementlarining o'zini boshqarasan.",
  goals: ["Vazifaga mos o'lchov birligini tanlaysan", "flex-grow, shrink va basis ni tushuntirasan", "Sig'magan mazmunni overflow bilan boshqarasan", "Ro'yxatdan kerakli n-elementni tanlaysan", "Tugmaga hover va active holat berasan"],
  sections: [
    {
      title: "px va %",
      body: `**px** (piksel) — qat'iy o'lchov. 20px har doim 20px. **%** (foiz) — ota elementga nisbatan o'lchov: ota kengaysa, bola ham kengayadi.

[[width: 50%]] — otaning mazmun enining yarmi. [[height: 50%]] esa faqat otaning bo'yi aniq berilgan bo'lsa ishlaydi.`,
      analogy: "px — metr: 2 metr hamma joyda 2 metr. Foiz — tortning yarmi: tort qancha katta bo'lsa, yarmi ham shuncha katta.",
      why: "Chegara, soya va mayda ikonka uchun px. Ustun va rasm eni uchun %. Ikkalasini birga ishlatish ham mumkin: [[width: 100%; max-width: 600px]].",
      code: `.ota { width: 300px; background: #e9eef0; }
.px  { width: 150px; background: #f28a3c; }
.foiz { width: 80%; background: #5b93ea; }  /* 300 ning 80% = 240px */`,
      lang: 'css', demo: `<div class="ota"><div class="px">150px</div><div class="foiz">80% = 240px</div></div>`,
      mistake: { bad: `.oyna { height: 100%; }  /* ishlamadi */`, good: `.oyna { min-height: 100vh; }`, why: "Otaning bo'yi mazmunga qarab o'zgaradi, shuning uchun brauzer \"nimaning 100 foizi?\" ekanini bilmaydi. Ekran bo'yi kerak bo'lsa vh ishlat." }
    },
    {
      title: "em, rem, vw, vh",
      body: `- **rem** — [[html]] shriftiga nisbatan. Odatda 1rem = 16px
- **em** — elementning o'z shriftiga nisbatan ([[font-size]] da esa otasinikiga)
- **vw** — ekran (viewport, ya'ni sahifa ko'rinadigan oyna) enining 1 foizi
- **vh** — ekran bo'yining 1 foizi

Telefonda manzil qatori yashirinib-chiqib turadi va [[100vh]] biroz uzunlik qiladi. Buning uchun yangi [[dvh]] birligi bor: u hozirgi haqiqiy bo'yni oladi.`,
      analogy: "rem — davlat standarti, hamma undan o'lchaydi. em — uydagi piyola: kimning piyolasi kattaroq bo'lsa, o'lchovi ham boshqa.",
      why: "Shrift o'lchamini rem da yoz: foydalanuvchi brauzerda shriftni kattalashtirsa, sayting ham moslashadi. em tugma ichidagi padding uchun qulay: shrift kattalashsa, tugma ham mutanosib kattalashadi.",
      code: `.katta { font-size: 2rem; }          /* 32px */

.tugma { font-size: 1rem; padding: .5em 1em; background: #ffe3cf; }
.tugma-yirik { font-size: 1.6rem; }  /* padding ham o'zi kattaradi */

.ekran { width: 50vw; background: #dcebee; } /* oynaning yarmi */`,
      lang: 'css', demo: `<p class="katta">2rem matn</p><p><span class="tugma">1rem</span> <span class="tugma tugma-yirik">1.6rem</span></p><div class="ekran">50vw</div>`,
      illustration: 'units',
      mistake: { bad: `li { font-size: 1.2em; }
/* ichma-ich ro'yxat har qavatda kattalashib ketadi */`, good: `li { font-size: 1.2rem; }`, why: "em otadan ko'payib boradi: 16 → 19 → 23px. rem doim bitta nuqtadan hisoblaydi." }
    },
    {
      title: "Flex item xususiyatlari",
      body: `Oldingi darsda otaga yozgan edik. Endi bolaning o'ziga yoziladiganlari:

- [[flex-basis]] — boshlang'ich o'lcham
- [[flex-grow]] — bo'sh joydan qancha ulush olishi (standart 0)
- [[flex-shrink]] — joy yetmasa qanchalik qisqarishi (standart 1)
- [[align-self]] — faqat shu elementni tekislash
- [[order]] — tartibini o'zgartirish

Qisqa yozuvi: [[flex: 1 1 200px]] (grow, shrink, basis). [[flex: 1]] — hammasi teng bo'lsin.`,
      analogy: "Aka-ukalar ortib qolgan pulni bo'lishyapti: grow 2 bo'lgan aka grow 1 bo'lgan ukadan ikki baravar ko'p oladi. grow 0 bo'lgani esa hech narsa olmaydi.",
      why: "Qidiruv maydoni qolgan joyni egallasin, tugma o'z o'lchamida qolsin degan holat har qadamda uchraydi. Ikonka siqilib qolmasin desang, unga [[flex-shrink: 0]] ber.",
      code: `.qidiruv { display: flex; gap: 8px; }
.qidiruv input  { flex: 1; min-width: 0; }  /* qolgan hamma joy */
.qidiruv button { flex-shrink: 0; }         /* siqilmaydi */

.ulush { display: flex; margin-top: 12px; text-align: center; }
.bir  { flex: 1; background: #ffe3cf; }
.ikki { flex: 2; background: #f28a3c; }`,
      lang: 'css', demo: `<div class="qidiruv"><input aria-label="Qidiruv" placeholder="Kitob nomi"><button>Topish</button></div><div class="ulush"><div class="bir">flex: 1</div><div class="ikki">flex: 2</div></div>`,
      illustration: 'flex-grow',
      mistake: { bad: `<!-- order bilan ko'rinishni almashtirish -->
<button style="order: 2">Yuborish</button>
<input style="order: 1">`, good: `<input>
<button>Yuborish</button>`, why: "order faqat ko'rinishni o'zgartiradi. Tab tugmasi va ekran o'quvchi HTML dagi tartib bo'yicha yuradi, foydalanuvchi adashadi.", lang: 'html' }
    },
    {
      title: "overflow",
      body: `[[overflow]] — mazmun qutiga sig'maganda nima bo'lishini belgilaydi.

- [[visible]] — chiqib turadi (standart)
- [[hidden]] — kesib tashlanadi
- [[auto]] — kerak bo'lsa scroll chiqadi
- [[scroll]] — scroll joyi doim turadi

[[overflow-x]] gorizontal, [[overflow-y]] vertikal yo'nalish uchun.`,
      analogy: "Choynakdan piyolaga choy quyish: visible — toshib ketadi, hidden — toshgani ko'rinmaydi, auto — piyola o'rniga quvur ulanadi va hammasini ko'rish mumkin.",
      why: "Chat oynasi, uzun ro'yxat, keng jadval uchun auto. Burchagi yumaloq kartada rasm chiqib turmasligi uchun hidden.",
      code: `.xabarlar {
  height: 90px;
  overflow-y: auto;
  border: 1px solid #999;
  padding: 8px;
}
/* Bir qatorli uzun matnni "…" bilan kesish */
.nom {
  width: 160px;
  white-space: nowrap;       /* yangi qatorga tushmasin */
  overflow: hidden;
  text-overflow: ellipsis;   /* oxiriga uch nuqta */
}`,
      lang: 'css', demo: `<div class="xabarlar" tabindex="0">Salom!<br>Qalaysan?<br>Bugun dars bormi?<br>Ha, soat oltida.<br>Rahmat!<br>Ko'rishguncha.</div><p class="nom">Juda uzun mahsulot nomi shu yerda</p>`,
      mistake: { bad: `body { overflow-x: hidden; }  /* gorizontal scroll chiqdi, yashirdim */`, good: `img { max-width: 100%; }  /* aybdor elementni tuzatdim */`, why: "Gorizontal scroll biror element ekrandan keng ekanini aytadi. Yashirsang, xato qoladi va mazmun kesiladi. DevTools dan aybdorini top." }
    },
    {
      title: "n-elementni tanlash: nth-child",
      body: `[[:nth-child()]] — otasining nechanchi bolasi ekaniga qarab tanlaydi.

- [[:first-child]], [[:last-child]] — birinchi va oxirgi
- [[:nth-child(3)]] — uchinchi
- [[:nth-child(odd)]] — toq, [[even]] — juft
- [[:nth-child(3n)]] — har uchinchi
- [[:not(:last-child)]] — oxirgisidan boshqa hammasi`,
      analogy: "O'qituvchi: \"Har uchinchi o'quvchi doskaga chiqsin\". Hech kimning ismini aytmadi, tartib raqami yetarli bo'ldi.",
      why: "Jadval qatorlarini navbat bilan bo'yash, oxirgi elementdan chiziqni olib tashlash uchun qulay. HTML ga ortiqcha class qo'shmaysan.",
      code: `li { padding: 6px 10px; list-style: none; }
li:nth-child(odd) { background: #ffe3cf; }
li:not(:last-child) { border-bottom: 1px solid #b8430a; }
li:first-child { font-weight: 700; }`,
      lang: 'css', demo: `<ul style="padding:0"><li>Dushanba</li><li>Seshanba</li><li>Chorshanba</li><li>Payshanba</li><li>Juma</li></ul>`,
      illustration: 'nth-child',
      mistake: { bad: `/* h2 dan keyingi birinchi p kerak edi */
.maqola p:nth-child(1) { font-size: 20px; }`, good: `.maqola p:first-of-type { font-size: 20px; }`, why: "nth-child hamma bolani sanaydi. Birinchi bola h2 bo'lsa, \"birinchi bola va p\" degan element yo'q. [[of-type]] faqat bir xil teglarni sanaydi." }
    },
    {
      title: "Vendor prefixlar",
      body: `Vendor prefix — brauzer nomini bildiradigan old qo'shimcha: [[-webkit-]] (Chrome, Safari), [[-moz-]] (Firefox). Ilgari yangi xususiyatlar avval shu ko'rinishda chiqar edi.

Hozir deyarli kerak emas. Istisno sifatida [[-webkit-line-clamp]] kabi bir nechta xususiyat qolgan. Qolganini **Autoprefixer** nomli vosita o'zi qo'shadi.`,
      analogy: "Yangi dori avval bitta shifoxonada sinovdan o'tadi, keyin hamma dorixonada sotiladi. Prefix — sinov paytidagi yorliq.",
      why: "Eski kodda ko'rsang, qo'rqma. Yangi xususiyat qaysi brauzerda ishlashini [[caniuse.com]] saytidan tekshir.",
      code: `/* Matnni 2 qatordan keyin kesish: hozir ham prefix kerak */
.tavsif {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  width: 220px;
}`,
      lang: 'css', demo: `<p class="tavsif">Bu juda uzun tavsif. U ikki qatordan oshib ketadi, shuning uchun qolgan qismi kesiladi va uch nuqta qo'yiladi.</p>`,
      mistake: { bad: `.karta {
  border-radius: 8px;
  -webkit-border-radius: 4px;
  -moz-border-radius: 4px;
}`, good: `.karta {
  border-radius: 8px;
}`, why: "border-radius uchun prefix o'n yildan ortiq vaqtdan beri kerak emas. Prefix yozilsa ham, standart yozuv doim **oxirida** turadi." }
    },
    {
      title: "hover va active",
      body: `**Pseudo-class** (soxta class) — elementning holatini tanlaydi, HTML da yozilmaydi.

- [[:hover]] — sichqoncha ustida turibdi
- [[:active]] — ayni paytda bosib turilibdi`,
      analogy: "Eshik qo'ng'irog'i: barmog'ingni yaqinlashtirsang chirog'i yonadi (hover), bosganingda tugma ichkariga kiradi (active).",
      why: "Foydalanuvchi nima bosilishini ko'rib biladi. Telefonda hover yo'q: muhim ma'lumotni faqat hover da ko'rsatma.",
      code: `.tugma {
  background: #0b5563;
  color: white;
  border: 0;
  padding: 12px 20px;
  cursor: pointer;          /* qo'l belgisi */
}
.tugma:hover  { background: #0e6e80; }
.tugma:active { background: #083e48; }`,
      lang: 'css', demo: `<button class="tugma">Ustimga kel va bos</button>`,
      mistake: { bad: `.tugma:active { background: navy; }
.tugma:hover { background: teal; }`, good: `.tugma:hover { background: teal; }
.tugma:active { background: navy; }`, why: "Bosib turganda hover ham ishlayapti. Kuchi teng, pastdagisi yutadi, shuning uchun active pastda tursin." }
    }
  ],
  playground: {
    task: "[[.asosiy]] ga [[flex: 2]] ber. Shriftni rem da kattalashtir. [[li:nth-child(even)]] ga fon rangi qo'sh va havolaga hover yoz.",
    html: `<div class="qator">
  <div class="yon">Yon</div>
  <div class="asosiy">Asosiy</div>
</div>
<ul>
  <li>Olma</li><li>Anor</li><li>Uzum</li><li>Behi</li>
</ul>
<a href="/">Batafsil</a>`,
    css: `.qator { display: flex; gap: 8px; }
.yon { flex: 1; background: #e9eef0; padding: 1rem; }
.asosiy { flex: 1; background: #ffe3cf; padding: 1rem; }
li:first-child { font-weight: 700; }
a { color: #0b5563; }`
  },
  practice: [
    { level: 'Oson', lang: 'text', task: "html shrifti 16px. Hisobla: 1.5rem; 24px shriftli tugmada 0.5em padding; 1200px li otada 25%; 390px ekranda 10vw.", solution: `1.5rem   = 24px
0.5em    = 12px   (24 ning yarmi)
25%      = 300px
10vw     = 39px` },
    { level: "O'rta", lang: 'css', task: "Yon panel 200px da qotib tursin, mazmun qolgan joyni egallasin va ichidagi uzun so'z uni kengaytirib yubormasin.", solution: `.sahifa { display: flex; gap: 20px; }
.yon    { flex: 0 0 200px; }        /* o'smaydi, qisqarmaydi */
.mazmun {
  flex: 1;
  min-width: 0;                     /* mazmundan torroq bo'lishga ruxsat */
  overflow-wrap: anywhere;          /* uzun so'zni bo'ladi */
}`, note: "Flex element standart holatda mazmunidan torayolmaydi. [[min-width: 0]] shu cheklovni oladi." },
    { level: 'Qiyin', lang: 'css', task: "9 ta kartali to'rda: har uchinchisining o'ng chegarasi, oxirgi uchtasining pastki chegarasi bo'lmasin.", solution: `.karta {
  border-right: 1px solid #ccc;
  border-bottom: 1px solid #ccc;
}
.karta:nth-child(3n) { border-right: 0; }          /* 3, 6, 9 */
.karta:nth-last-child(-n + 3) { border-bottom: 0; } /* oxiridan 3 ta */`, note: "[[nth-last-child]] oxiridan sanaydi. [[-n + 3]]: n = 0, 1, 2 da 3, 2, 1 chiqadi." }
  ],
  homework: {
    task: "Saytingdagi shrift va masofalarni rem ga o'tkaz. Ishlarim jadvalini yoki ro'yxatini navbatma-navbat bo'ya, hamma tugma va havolaga hover ber.",
    checklist: ["font-size qiymatlari rem da", "Kamida bitta joyda flex: 1 ishlatilgan", "360px enli ekranda gorizontal scroll yo'q", "nth-child bilan bitta bezak qilingan", "hover pastida active yozilgan"]
  },
  quiz: [
    { q: "Foydalanuvchi brauzer shriftini kattalashtirsa, qaysi birlik moslashadi?", options: [["rem", "rem html shriftiga bog'langan, u esa brauzer sozlamasidan boshlanadi."], ["px", "px bu sozlamaga e'tibor bermaydi."], ["vw", "vw faqat oyna eniga bog'liq."]], answer: 0 },
    { q: "A da [[flex-grow: 1]], B da [[flex-grow: 3]]. Bo'sh joy 200px. B qancha qo'shimcha oladi?", options: [["150px", "Jami 4 ulush, B 3 tasini oladi: 200 / 4 * 3."], ["200px", "A ham o'z ulushini oladi."], ["66px", "Bu 200 ning uchdan biri, ulushlar soni 4 ta."]], answer: 0 },
    { q: "[[overflow: auto]] va [[scroll]] farqi?", options: [["auto da scroll faqat kerak bo'lganda chiqadi", "Mazmun sig'sa, hech narsa ko'rinmaydi."], ["scroll mazmunni kesadi", "Kesadigani hidden."], ["Farqi yo'q", "scroll joyni doim band qiladi."]], answer: 0 },
    { q: "[[:nth-child(2n+1)]] qaysi elementlarni tanlaydi?", options: [["1, 3, 5, ...", "n = 0 da 1, n = 1 da 3. Bu odd bilan bir xil."], ["2, 4, 6, ...", "Bu 2n."], ["Faqat uchinchisini", "Bu nth-child(3)."]], answer: 0 },
    { q: "Nega muhim narxni faqat hover da ko'rsatish xato?", options: [["Telefonda sichqoncha yo'q", "Foydalanuvchi narxni ko'rmay qolishi mumkin."], ["hover sekin ishlaydi", "Tezlik muammo emas."], ["hover faqat havolada ishlaydi", "U istalgan elementda ishlaydi."]], answer: 0 }
  ],
  recap: "Shrift uchun rem, ustun uchun % yoki flex, ekran bo'yi uchun vh. Flex elementiga flex: 1 bersang, qolgan joyni egallaydi. Holatlarni hover va active bilan ko'rsat.",
  links: [["MDN: CSS qiymat va birliklar", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units"], ["MDN: nth-child", "https://developer.mozilla.org/en-US/docs/Web/CSS/:nth-child"], ["Can I use", "https://caniuse.com/"]],
  terms: [["px", "Qat'iy o'lchov birligi, piksel."], ["em", "Element shriftiga nisbatan birlik."], ["rem", "html shriftiga nisbatan birlik, odatda 16px."], ["viewport", "Sahifa ko'rinadigan oyna maydoni."], ["vw / vh", "Viewport eni va bo'yining 1 foizi."], ["flex-grow", "Bo'sh joydan olinadigan ulush."], ["overflow", "Sig'magan mazmun bilan nima qilishni belgilaydigan xususiyat."], ["pseudo-class", "Element holatini yoki tartibini tanlaydigan qo'shimcha, masalan :hover."], ["vendor prefix", "Brauzerga xos old qo'shimcha, masalan -webkit-."]]
},

/* ==================== 8-DARS ==================== */
{
  id: '1-8', month: 1, day: 8, duration: '80 daqiqa',
  title: "Fon va soyalar",
  summary: "Fonga rasm va gradient qo'yasan, element shaklini kesasan, soya berasan va o'lcham hisobidagi eng mashhur xatoni yo'qotasan.",
  goals: ["Fon rasmini to'g'ri o'lcham va joyda qo'yasan", "Rasm ustidagi matnni o'qiladigan qilasan", "clip-path bilan shakl kesasan", "box-shadow va text-shadow qiymatlarini tushunasan", "border-box nima uchun kerakligini bilasan"],
  sections: [
    {
      title: "Fonga rasm",
      body: `[[background-image: url("...")]] elementning orqasiga rasm qo'yadi.

- [[background-size: cover]] — qutini to'liq yopadi, chetini kesadi
- [[background-size: contain]] — butun sig'diradi, joy qolishi mumkin
- [[background-position: center]] — qaysi qismi ko'rinsin
- [[background-repeat: no-repeat]] — takrorlanmasin

Qisqa yozuvda o'lcham qiyshiq chiziqdan keyin keladi: [[background: url(tog.jpg) center / cover no-repeat]].`,
      analogy: "Devorga gulqog'oz yopishtirish: cover — devor to'liq yopiladi, ortiqchasi kesiladi. contain — butun surat sig'adi, chetlarda devor ko'rinib qoladi.",
      why: "Fon rasmi bezak uchun. Rasm mazmunning bir qismi bo'lsa (mahsulot, muallif surati), [[<img>]] ishlat: unda alt bor va qidiruv tizimi topadi.",
      code: `.kirish {
  background-image: url("tog.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 160px;
}`,
      lang: 'css', demo: `<div class="kirish"></div>`,
      illustration: 'bg-size',
      mistake: { bad: `.kirish { background-image: url(tog.jpg); }
/* sahifada hech narsa ko'rinmadi */`, good: `.kirish {
  background-image: url(tog.jpg);
  min-height: 300px;
}`, why: "Fon rasmi elementga o'lcham bermaydi. Bo'sh div ning bo'yi 0, shuning uchun rasm ham ko'rinmaydi." }
    },
    {
      title: "Gradient va rasm birga",
      body: `Gradient — bir rangdan ikkinchisiga silliq o'tish. CSS uni rasm deb hisoblaydi, shuning uchun [[background-image]] ga yoziladi: [[linear-gradient]] chiziqli, [[radial-gradient]] doiraviy.

Vergul bilan bir nechta fon qatlami beriladi, **birinchi yozilgani eng ustida** turadi.`,
      analogy: "Derazaga to'q parda tortishdek: manzara ko'rinadi, lekin yorug'ligi kamaygan va oldidagi oq yozuv yaxshi o'qiladi.",
      why: "Rasm ustiga matn yozilsa, rasmning och joyida u ko'rinmay qoladi. Yarim shaffof to'q gradient har qanday rasmda matnni o'qiladigan qiladi.",
      code: `.kirish {
  min-height: 170px;
  padding: 24px;
  color: white;
  background:
    linear-gradient(rgb(0 0 0 / 65%), rgb(0 0 0 / 35%)),  /* ustki qatlam */
    url("shahar.jpg") center / cover no-repeat;            /* ostki qatlam */
}
.chiziq {
  height: 30px;
  background: linear-gradient(to right, #f28a3c, #ec6aa4);
}`,
      lang: 'css', demo: `<div class="kirish"><h2>Kechki shahar</h2><p>Matn har qanday rasmda o'qiladi.</p></div><div class="chiziq"></div>`,
      mistake: { bad: `.kirish {
  background:
    url("shahar.jpg") center / cover,
    linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%));
}`, good: `.kirish {
  background:
    linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)),
    url("shahar.jpg") center / cover;
}`, why: "Birinchi variantda rasm ustki qatlam bo'lib, gradientni to'liq yopib qo'ydi." }
    },
    {
      title: "clip-path",
      body: `[[clip-path]] — elementning faqat belgilangan shakl ichidagi qismini ko'rsatadi, qolganini kesadi.

- [[circle(50%)]] — doira
- [[inset(10px)]] — chetlaridan kesish
- [[polygon(...)]] — nuqtalar bo'yicha ko'pburchak, har nuqta: chapdan va tepadan foiz`,
      analogy: "Qog'ozdan qaychi bilan shakl kesish. Lekin kesilgan qism yo'qolmaydi, faqat ko'rinmaydi va joyi saqlanadi.",
      why: "Qiya kesilgan bo'lim, uchburchak, doira shaklidagi surat uchun. Nuqtalarni qo'lda hisoblamaslik uchun \"clip-path generator\" yoki DevTools dagi shakl tahrirlagichidan foydalan.",
      code: `.shakllar { display: flex; gap: 16px; }
.s { width: 90px; height: 90px; background: #b8430a; }

.doira { clip-path: circle(50%); }
.uchburchak { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.qiya { clip-path: polygon(0 0, 100% 20%, 100% 100%, 0 80%); }`,
      lang: 'css', demo: `<div class="shakllar"><div class="s doira"></div><div class="s uchburchak"></div><div class="s qiya"></div></div>`,
      illustration: 'clip-path',
      mistake: { bad: `.karta {
  clip-path: circle(50%);
  box-shadow: 0 4px 10px gray;  /* ko'rinmaydi */
}`, good: `.karta-orqasi { filter: drop-shadow(0 4px 6px gray); }
.karta { clip-path: circle(50%); }`, why: "clip-path soyani ham kesadi. Soyani ota elementga [[filter: drop-shadow()]] bilan ber, u kesilgan shaklga ergashadi." }
    },
    {
      title: "box-shadow",
      body: `[[box-shadow]] — element ortidagi soya. Qiymatlar tartibi: x surilish, y surilish, blur (xiralik), spread (kengayish), rang.

[[inset]] so'zi soyani ichkariga oladi. Vergul bilan bir nechta soya berish mumkin.`,
      analogy: "Stoldan ko'tarilgan qog'oz: qancha baland ko'tarsang, soyasi shuncha pastga tushadi va xiralashadi.",
      why: "Soya elementning balandligini bildiradi: menyu va modal oyna sahifadan yuqorida turadi. Tabiiy ko'rinishi uchun rang shaffof va to'q bo'lsin, sof qora qalin soya og'ir ko'rinadi.",
      code: `.k { padding: 16px; margin: 18px; background: white; }

.yumshoq { box-shadow: 0 6px 18px rgb(0 0 0 / 18%); }
.qattiq  { box-shadow: 6px 6px 0 #b8430a; }          /* blur yo'q */
.ichki   { box-shadow: inset 0 2px 8px rgb(0 0 0 / 30%); }
.halqa   { box-shadow: 0 0 0 4px #f28a3c; }          /* faqat spread */`,
      lang: 'css', demo: `<div class="k yumshoq">Yumshoq</div><div class="k qattiq">Qattiq</div><div class="k ichki">Ichki</div><div class="k halqa">Halqa</div>`,
      illustration: 'box-shadow',
      mistake: { bad: `.karta { box-shadow: 0 0 30px 10px black; }`, good: `.karta { box-shadow: 0 8px 24px rgb(0 0 0 / 15%); }`, why: "Sof qora, hamma tomonga yoyilgan soya kir dog'ga o'xshaydi. Yorug'lik odatda tepadan tushadi: y musbat, rang shaffof." }
    },
    {
      title: "text-shadow",
      body: `[[text-shadow]] — harflarning soyasi. Qiymatlari: x, y, blur, rang. Spread va inset yo'q.`,
      analogy: "Karton harflarni devorga yopishtirsang, tagida o'sha harf shaklida soya tushadi.",
      why: "Rasm ustidagi sarlavhani ajratish yoki bezakli sarlavha uchun. Oddiy matnga soya qo'yma: mayda harflar iflos ko'rinadi va o'qish qiyinlashadi.",
      code: `.rasmda {
  color: white;
  background: url("tog.jpg") center / cover;
  padding: 24px;
  font-size: 1.8rem;
  text-shadow: 0 1px 4px rgb(0 0 0 / 80%);
}
.retro {
  font-size: 2rem;
  font-weight: 800;
  color: #b8430a;
  text-shadow: 3px 3px 0 #ffd2b0;
}`,
      lang: 'css', demo: `<div class="rasmda">Rasm ustidagi matn</div><p class="retro">Bayram</p>`,
      mistake: { bad: `p { text-shadow: 2px 2px 5px gray; }`, good: `h1 { text-shadow: 0 2px 6px rgb(0 0 0 / 40%); }`, why: "Soyani faqat yirik sarlavhaga ber. Paragrafda u harf chetini xiralashtiradi." }
    },
    {
      title: "box-sizing",
      body: `Standart holatda ([[content-box]]) width faqat mazmunning eni, padding va border ustiga qo'shiladi. [[box-sizing: border-box]] da esa width — chegaragacha bo'lgan to'liq en.

Shuning uchun deyarli har loyiha CSS i shu qoida bilan boshlanadi.`,
      analogy: "\"30 sm li quti kerak\" deding. content-box: ichi 30, devori bilan 34 bo'lib, tokchaga sig'madi. border-box: tashqi o'lchami aynan 30.",
      why: "Ikkita 50% li ustunga padding qo'shsang, content-box da ular bir qatorga sig'maydi. border-box da hisob-kitob kerak emas.",
      code: `*, *::before, *::after {
  box-sizing: border-box;   /* loyiha boshida, bir marta */
}
.quti {
  width: 200px;
  padding: 15px;
  border: 5px solid #b8430a;
  background: #ffe3cf;
}
.eski { box-sizing: content-box; margin-top: 10px; }`,
      lang: 'css', demo: `<div class="quti">border-box: 200px</div><div class="quti eski">content-box: 240px</div>`,
      illustration: 'box-sizing',
      mistake: { bad: `input { width: 100%; padding: 12px; }
/* maydon formadan chiqib ketdi */`, good: `* { box-sizing: border-box; }
input { width: 100%; padding: 12px; }`, why: "100% ustiga 24px padding va chegara qo'shilgan edi. border-box hammasini 100% ichiga sig'diradi." }
    }
  ],
  playground: {
    task: "Gradient shaffofligini o'zgartirib, matn qachon o'qilmay qolishini top. [[tog.jpg]] ni qo'y va kartaning pastini [[clip-path]] bilan qiya qil.",
    html: `<section class="kirish">
  <h1>Tog'ga sayohat</h1>
  <p>Shanba kuni, ertalab 7:00 da</p>
  <button>Yozilish</button>
</section>`,
    css: `* { box-sizing: border-box; }
.kirish {
  background:
    linear-gradient(rgb(0 0 0 / 55%), rgb(0 0 0 / 55%)),
    url("shahar.jpg") center / cover;
  color: white;
  padding: 30px;
  min-height: 230px;
}
button {
  border: 0;
  padding: 12px 20px;
  box-shadow: 0 6px 16px rgb(0 0 0 / 30%);
}`
  },
  practice: [
    { level: 'Oson', lang: 'css', task: "Kartaga pastga tushgan yumshoq soya ber, hover da soya kattalashsin.", solution: `.karta {
  box-shadow: 0 2px 8px rgb(0 0 0 / 15%);
}
.karta:hover {
  box-shadow: 0 10px 28px rgb(0 0 0 / 22%);
}` },
    { level: "O'rta", lang: 'css', task: "Profil surati uchun 120px li doira yasa: fonida rasm, atrofida 4px oq, undan tashqarida 3px to'q sariq halqa.", solution: `.surat {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: url("avatar.jpg") center / cover;
  border: 4px solid white;
  box-shadow: 0 0 0 3px #f28a3c;   /* chegaradan tashqarida */
}`, note: "border bitta bo'ladi, ikkinchi halqani box-shadow ning spread qiymati beradi." },
    { level: 'Qiyin', task: "Ikki ustunli blok yasa: ustunlar 50% dan, ichida 20px padding va 2px chegara bilan bir qatorga sig'sin. border-box siz nima bo'lishini tushuntir.", solution: `<style>
  * { box-sizing: border-box; }
  .qator { display: flex; flex-wrap: wrap; }
  .ustun { width: 50%; padding: 20px; border: 2px solid #b8430a; }
</style>
<div class="qator">
  <div class="ustun">Chap</div>
  <div class="ustun">O'ng</div>
</div>`, note: "border-box siz har ustun 50% + 44px bo'lib, jami 100% dan oshadi va ikkinchisi pastga tushadi." }
  ],
  homework: {
    task: "Saytingga fon rasmli kirish bo'limi (hero) qo'sh: gradient qatlam, sarlavha va tugma bilan. Kartalarga yagona soya uslubi ber.",
    checklist: ["border-box qoidasi CSS boshida", "Kirish bo'limi matni rasm ustida yaxshi o'qiladi", "Fon rasmi 300 KB dan kichik", "Hamma karta bir xil soyada", "Kamida bitta clip-path shakl bor"]
  },
  quiz: [
    { q: "Rasm qutini to'liq yopsin, proporsiyasi buzilmasin. Qaysi biri?", options: [["[[background-size: cover]]", "Ortiqcha chetlari kesiladi, lekin cho'zilmaydi."], ["[[background-size: contain]]", "Butun ko'rinadi, ammo bo'sh joy qolishi mumkin."], ["[[background-size: 100% 100%]]", "Yopadi, lekin rasm cho'zilib buziladi."]], answer: 0 },
    { q: "Fon rasmi yozdim, ko'rinmayapti. Element ichi bo'sh. Sababi?", options: [["Elementning bo'yi 0", "Fon element o'lchamiga bog'liq, unga bo'y ber."], ["Rasm juda katta", "Katta rasm ham ko'rinadi, faqat sekin yuklanadi."], ["div ga fon qo'yib bo'lmaydi", "Har qanday elementga qo'yish mumkin."]], answer: 0 },
    { q: "[[box-shadow: 0 0 0 5px red]] nimaga o'xshaydi?", options: [["5px li qizil halqaga", "Surilish va blur 0, faqat kengayish bor."], ["Xira qizil dog'ga", "Buning uchun blur kerak."], ["Hech narsaga, ko'rinmaydi", "Spread 5px bo'lgani uchun ko'rinadi."]], answer: 0 },
    { q: "border-box da [[width: 300px; padding: 20px]]. Element eni?", options: [["300px", "Padding shu 300 ichiga kiradi."], ["340px", "Bu content-box natijasi."], ["260px", "260 — mazmunga qolgan joy, elementning eni emas."]], answer: 0 },
    { q: "Bir nechta fonda qaysi biri eng ustida turadi?", options: [["Birinchi yozilgani", "Qatlamlar yozilish tartibida ustdan pastga tushadi."], ["Oxirgi yozilgani", "Oxirgisi eng ostida."], ["Gradient har doim", "Turi emas, tartibi hal qiladi."]], answer: 0 }
  ],
  recap: "Fon rasmiga cover va center ber, matn uchun ustiga to'q gradient qo'y. Loyiha boshida box-sizing: border-box yoz. Soya yumshoq va shaffof bo'lsin.",
  links: [["MDN: background", "https://developer.mozilla.org/en-US/docs/Web/CSS/background"], ["MDN: clip-path", "https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path"], ["MDN: box-shadow", "https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow"], ["MDN: box-sizing", "https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing"]],
  terms: [["gradient", "Bir rangdan ikkinchisiga silliq o'tadigan fon."], ["cover", "Qutini to'liq yopib, ortiqchasini kesadigan fon o'lchami."], ["contain", "Rasmni butun sig'diradigan fon o'lchami."], ["clip-path", "Elementni shakl bo'yicha kesib ko'rsatadigan xususiyat."], ["blur", "Soya chetining xiraligi."], ["spread", "Soyaning kengayishi."], ["border-box", "width ga padding va border ham kiradigan hisoblash usuli."], ["hero", "Sahifa boshidagi keng kirish bloki."]]
},

/* ==================== 9-DARS ==================== */
{
  id: '1-9', month: 1, day: 9, duration: '90 daqiqa',
  title: "Formalar va jadval",
  summary: "Foydalanuvchidan ma'lumot oladigan forma yasaysan, jadval tuzasan va sahifaga xarita yoki video joylaysan.",
  goals: ["Rasmni quti ichida cho'zmasdan joylaysan", "label bilan bog'langan to'liq forma yozasan", "Vazifaga mos input turini tanlaysan", "Klaviatura foydalanuvchisi uchun focus holatini berasan", "Sarlavhali jadval tuzasan"],
  sections: [
    {
      title: "object-fit va object-position",
      body: `[[object-fit]] — [[<img>]] yoki [[<video>]] o'z qutisiga qanday joylashishini belgilaydi. Fon rasmidagi background-size ning img uchun akasi.

- [[fill]] — cho'zadi (standart)
- [[contain]] — butun sig'diradi
- [[cover]] — to'ldiradi, chetini kesadi

[[object-position]] kesilganda qaysi qismi qolishini aytadi, masalan [[top]] — odam yuzi kesilmasin.`,
      analogy: "Pasport surati: katta fotoni 3×4 ramkaga solish kerak. Siqib solsang yuz cho'ziladi (fill), qirqib solsang to'g'ri chiqadi (cover).",
      why: "Foydalanuvchilar har xil o'lchamdagi rasm yuklaydi, kartalar esa bir xil turishi kerak. [[object-fit: cover]] shu muammoni yechadi.",
      code: `.r { width: 110px; height: 130px; border: 2px solid #b8430a; }

.fill    { object-fit: fill; }
.contain { object-fit: contain; }
.cover   { object-fit: cover; object-position: right center; }`,
      lang: 'css', demo: `<img class="r fill" src="tog.jpg" alt="fill: cho'zilgan"> <img class="r contain" src="tog.jpg" alt="contain: butun"> <img class="r cover" src="tog.jpg" alt="cover: kesilgan">`,
      illustration: 'object-fit',
      mistake: { bad: `img { width: 300px; height: 300px; }
/* yuzlar cho'zilib ketdi */`, good: `img {
  width: 300px;
  height: 300px;
  object-fit: cover;
}`, why: "Ikki tomon ham berilsa, brauzer rasmni cho'zib to'ldiradi. cover proporsiyani saqlaydi." }
    },
    {
      title: "form va uning tuzilishi",
      body: `[[<form>]] — ma'lumot yig'adigan blok. [[action]] — qayerga yuborish, [[method]] — qanday: [[get]] ma'lumotni manzil qatoriga yozadi (qidiruv uchun), [[post]] so'rov ichida yuboradi (kirish, ro'yxatdan o'tish uchun).

[[<label>]] — maydon nomi. U [[for]] orqali [[id]] ga bog'lanadi. [[name]] esa serverga qaysi nom bilan ketishini belgilaydi.`,
      analogy: "Bankdagi anketa: maydon nomi (label), bo'sh katak (input), topshirish (button). Nomsiz katakka nima yozishni hech kim bilmaydi.",
      why: "label bosilsa, maydon tanlanadi, bu telefonda juda qulay. Ekran o'quvchi ham maydon nomini label dan oladi. name bo'lmasa, qiymat serverga umuman ketmaydi.",
      code: `<form action="/yuborish" method="post">
  <p>
    <label for="ism">Ismingiz</label><br>
    <input id="ism" name="ism" type="text" required>
  </p>
  <p>
    <label for="tel">Telefon</label><br>
    <input id="tel" name="tel" type="tel" placeholder="+998 90 123 45 67">
  </p>
  <button type="submit">Yuborish</button>
</form>`,
      lang: 'html', demo: true,
      illustration: 'label-input',
      mistake: { bad: `<input type="text" placeholder="Ismingiz">`, good: `<label for="ism">Ismingiz</label>
<input id="ism" name="ism" type="text">`, why: "placeholder yozish boshlanishi bilan yo'qoladi va odam nimani to'ldirayotganini unutadi. U namuna uchun, nom uchun emas." }
    },
    {
      title: "Form elementlari",
      body: `- [[type="text"]], [[email]], [[password]], [[number]], [[tel]], [[date]] — turli maydonlar
- [[<textarea>]] — ko'p qatorli matn
- [[<select>]] va [[<option>]] — ro'yxatdan tanlash
- [[type="checkbox"]] — bir nechta tanlash, [[type="radio"]] — bittasini tanlash
- [[<fieldset>]] va [[<legend>]] — maydonlar guruhi va nomi

[[required]] majburiy qiladi, [[minlength]], [[min]], [[max]], [[pattern]] esa qiymatni tekshiradi.`,
      analogy: "Asboblar qutisi: burama mixga otvyorka, oddiy mixga bolg'a. Sana uchun matn maydoni emas, taqvim ochadigan date qulay.",
      why: "To'g'ri type telefonda mos klaviaturani ochadi: tel da raqamlar, email da @ belgisi. Brauzer tekshiruvi foydalanuvchiga yordam, lekin uni chetlab o'tish mumkin: server ham albatta tekshirishi kerak.",
      code: `<form>
  <p><label>Email <input type="email" name="email" required></label></p>
  <p><label>Yosh <input type="number" name="yosh" min="7" max="99"></label></p>
  <p><label>Shahar
    <select name="shahar">
      <option value="">Tanla</option>
      <option value="tos">Toshkent</option>
      <option value="sam">Samarqand</option>
    </select></label></p>
  <fieldset>
    <legend>Dars vaqti</legend>
    <label><input type="radio" name="vaqt" value="ertalab"> Ertalab</label>
    <label><input type="radio" name="vaqt" value="kech"> Kechqurun</label>
  </fieldset>
  <p><label>Izoh<br><textarea name="izoh" rows="3"></textarea></label></p>
  <button type="submit">Yozilish</button>
</form>`,
      lang: 'html', demo: true,
      mistake: { bad: `<input type="radio" name="a"> Erkak
<input type="radio" name="b"> Ayol`, good: `<label><input type="radio" name="jins" value="e"> Erkak</label>
<label><input type="radio" name="jins" value="a"> Ayol</label>`, why: "Radio lar bitta guruh bo'lishi uchun name bir xil bo'lsin, aks holda ikkalasini ham tanlash mumkin." }
    },
    {
      title: "active, hover, focus",
      body: `hover va active ni bilasan. Uchinchisi — [[:focus]]: element tanlangan, klaviatura unga yozadi. [[:focus-visible]] esa faqat klaviatura bilan kelinganda (yoki yozish maydonida) ishlaydi.

Form uchun yana ikkitasi foydali: [[:disabled]] (o'chirilgan) va [[:user-invalid]] (foydalanuvchi to'ldirgan, lekin noto'g'ri).`,
      analogy: "Qorong'i zalda qo'lingdagi fonar qayerga qarasa, o'sha joy yoritiladi. focus — klaviatura foydalanuvchisining fonari.",
      why: "Ko'p odam sichqonchasiz, Tab bilan yuradi. Tartibini shunday yoz: hover, focus-visible, active.",
      code: `input, button { padding: 10px 14px; border: 2px solid #8a9aa1; font-size: 1rem; }

button:hover { background: #ffe3cf; }
input:focus-visible,
button:focus-visible {
  outline: 3px solid #f28a3c;
  outline-offset: 2px;
}
button:active { background: #f28a3c; }
button:disabled { opacity: .5; cursor: not-allowed; }
input:user-invalid { border-color: crimson; }`,
      lang: 'css', demo: `<p><input type="email" aria-label="Email" placeholder="Email"> <button>Tab bilan kel</button> <button disabled>O'chirilgan</button></p>`,
      mistake: { bad: `input:focus { outline: none; }`, good: `input:focus-visible {
  outline: 2px solid teal;
}`, why: "outline ni o'chirib, o'rniga hech narsa bermaslik klaviatura foydalanuvchisini yo'ldan adashtiradi." }
    },
    {
      title: "iframe",
      body: `[[<iframe>]] — sahifa ichiga boshqa sahifani joylash. Xarita, YouTube videosi va to'lov formalari shunday qo'yiladi.

Shu darsdagi jonli misollar ham iframe ichida ishlayapti.`,
      analogy: "Devordagi televizor: xonangda turibdi, lekin ichidagi dastur boshqa joydan keladi va uni sen boshqarmaysan.",
      why: "Kodni o'zing yozmaysan: YouTube da \"Share > Embed\", Google Maps da \"Share > Embed a map\" tayyor kod beradi. iframe og'ir, shuning uchun [[loading=\"lazy\"]] qo'y.",
      code: `<iframe
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="Flexbox darsi videosi"
  width="560" height="315"
  loading="lazy"
  allowfullscreen></iframe>`,
      lang: 'html',
      demo: { html: `<iframe title="Ichki sahifa" width="260" height="90" style="border:3px solid #b8430a" srcdoc="<body style='font:16px sans-serif;background:#ffe3cf'><b>Men boshqa sahifaman</b></body>"></iframe><p>Bu esa asosiy sahifa matni.</p>` },
      mistake: { bad: `<iframe src="https://www.google.com"></iframe>`, good: `<iframe src="https://www.youtube.com/embed/VIDEO_ID"
  title="Dars videosi"></iframe>`, why: "Ko'p saytlar xavfsizlik uchun o'zini iframe da ochishni taqiqlaydi. Faqat embed (joylash) uchun berilgan havolani ishlat, title ham yoz." }
    },
    {
      title: "table",
      body: `[[<table>]] — qator va ustunli ma'lumot uchun. [[<tr>]] — qator, [[<td>]] — katak, [[<th>]] — sarlavha katagi. [[<thead>]], [[<tbody>]], [[<tfoot>]] qismlarni guruhlaydi, [[<caption>]] jadval nomi.

[[colspan="2"]] katakni ikki ustunga, [[rowspan="2"]] ikki qatorga cho'zadi.`,
      analogy: "Sinf jurnali: tepada fanlar, chapda ismlar, kesishgan joyda baho. Aynan shunday ma'lumotga table kerak.",
      why: "Narxlar, dars jadvali, solishtirish uchun. Sahifa joylashuvi uchun emas: 2000-yillarda shunday qilishgan, endi flex va grid bor.",
      code: `<style>
  table { border-collapse: collapse; }        /* qo'sh chiziqni birlashtiradi */
  th, td { border: 1px solid #999; padding: 8px 14px; }
  td.son { text-align: right; }               /* raqamlar o'ngda */
</style>

<table>
  <caption>Bozorlik</caption>
  <thead>
    <tr><th scope="col">Mahsulot</th><th scope="col">Soni</th><th scope="col">Narxi</th></tr>
  </thead>
  <tbody>
    <tr><td>Non</td><td class="son">2</td><td class="son">8 000</td></tr>
    <tr><td>Sut</td><td class="son">1</td><td class="son">14 000</td></tr>
  </tbody>
  <tfoot>
    <tr><th colspan="2" scope="row">Jami</th><td class="son">22 000</td></tr>
  </tfoot>
</table>`,
      lang: 'html', demo: true,
      illustration: 'table-anatomy',
      mistake: { bad: `<tr><td colspan="2">Jami</td><td></td><td>22 000</td></tr>`, good: `<tr><td colspan="2">Jami</td><td>22 000</td></tr>`, why: "colspan=\"2\" ikki ustun joyini egallaydi. Uch ustunli jadvalda undan keyin faqat bitta katak qoladi." }
    }
  ],
  playground: {
    task: "Formaga \"Kurs\" tanlash ro'yxati ([[select]]) va rozilik checkbox ini qo'sh. Email ni noto'g'ri yozib, yuborib ko'r.",
    html: `<form>
  <label for="ism">Ism</label>
  <input id="ism" name="ism" required>

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <button type="submit">Yozilish</button>
</form>`,
    css: `* { box-sizing: border-box; }
form { max-width: 320px; }
label { display: block; margin-top: 12px; font-weight: 600; }
input {
  width: 100%;
  padding: 10px;
  border: 1px solid #8a9aa1;
  font-size: 1rem;
}
input:focus-visible { outline: 3px solid #f28a3c; }
button { margin-top: 16px; padding: 10px 18px; }`
  },
  practice: [
    { level: 'Oson', task: "Kirish formasini yoz: telefon va parol maydoni, \"Meni eslab qol\" belgisi va tugma.", solution: `<form action="/kirish" method="post">
  <p><label>Telefon <input type="tel" name="tel" autocomplete="tel" required></label></p>
  <p><label>Parol <input type="password" name="parol" autocomplete="current-password" minlength="8" required></label></p>
  <p><label><input type="checkbox" name="eslab" value="ha"> Meni eslab qol</label></p>
  <button type="submit">Kirish</button>
</form>`, note: "[[autocomplete]] brauzerga saqlangan parolni taklif qilishga yordam beradi." },
    { level: "O'rta", task: "Uch kunlik dars jadvalini tuz. Seshanba kuni bir fan ikki soat ketma-ket bo'lsin (rowspan).", solution: `<table>
  <caption>Dars jadvali</caption>
  <thead>
    <tr><th scope="col">Soat</th><th scope="col">Dushanba</th><th scope="col">Seshanba</th><th scope="col">Chorshanba</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">9:00</th><td>Matematika</td><td rowspan="2">Fizika</td><td>Tarix</td></tr>
    <tr><th scope="row">10:00</th><td>Ona tili</td><td>Ingliz tili</td></tr>
  </tbody>
</table>`, note: "Ikkinchi qatorda bitta katak kam: Fizika uning joyini egallab turibdi." },
    { level: 'Qiyin', lang: 'css', task: "Bir qatorda uchta mahsulot kartasi bor, rasmlari har xil o'lchamda. Hammasida rasm 4:3 nisbatda va cho'zilmagan bo'lsin, faqat CSS yoz.", solution: `.karta img {
  display: block;         /* tagidagi kichik bo'shliqni yo'qotadi */
  width: 100%;
  aspect-ratio: 4 / 3;    /* eni qancha bo'lsa ham nisbat saqlanadi */
  object-fit: cover;
}`, note: "[[aspect-ratio]] — en va bo'y nisbati. Bo'yni piksel bilan bermading, karta kengaysa rasm ham mutanosib o'sadi." }
  ],
  homework: {
    task: "[[aloqa.html]] sahifasini yarat: to'liq aloqa formasi, ish vaqti jadvali va joylashuv xaritasi (iframe).",
    checklist: ["Har maydonda label va name bor", "email va tel uchun mos type ishlatilgan", "Majburiy maydonlar required", "Tab bilan butun formani to'ldirib, yuborsa bo'ladi", "Jadvalda caption va th bor", "iframe da title va loading=\"lazy\" bor"]
  },
  quiz: [
    { q: "Formani yubording, serverga ism kelmadi. Eng ko'p sabab?", options: [["input da name yo'q", "Faqat name li maydonlar yuboriladi."], ["input da id yo'q", "id label uchun kerak, yuborishga ta'sir qilmaydi."], ["placeholder yo'q", "placeholder faqat namuna matni."]], answer: 0 },
    { q: "Parol formasi uchun qaysi method?", options: [["[[post]]", "Ma'lumot so'rov ichida ketadi, manzil qatorida ko'rinmaydi."], ["[[get]]", "Parol manzil qatorida va tarixda qoladi."], ["Farqi yo'q", "get da parol ochiq ko'rinadi, bu xavfli."]], answer: 0 },
    { q: "Faqat bitta variant tanlansin. Nima kerak?", options: [["Bir xil name li radio lar", "Bir guruhda faqat bittasi tanlanadi."], ["Bir xil name li checkbox lar", "Checkbox bir nechta tanlashga ruxsat beradi."], ["Har xil name li radio lar", "Bunda har biri alohida guruh bo'lib qoladi."]], answer: 0 },
    { q: "[[object-fit: cover]] nima qiladi?", options: [["Proporsiyani saqlab, qutini to'ldiradi va chetini kesadi", "Shuning uchun kartalarda ko'p ishlatiladi."], ["Rasmni cho'zadi", "Bu fill."], ["Rasm hajmini kamaytiradi", "CSS fayl hajmini o'zgartirmaydi."]], answer: 0 },
    { q: "Brauzerdagi [[required]] tekshiruvi yetarlimi?", options: [["Yo'q, server ham tekshirishi kerak", "Brauzer tekshiruvini DevTools da o'chirib qo'yish mumkin."], ["Ha, uni chetlab o'tib bo'lmaydi", "Oson chetlab o'tiladi."], ["Ha, agar pattern ham bo'lsa", "pattern ham brauzerda ishlaydi."]], answer: 0 }
  ],
  recap: "Har maydonga label va name ber, type ni vazifaga qarab tanla. Focus holatini yashirma. Jadval faqat jadval ko'rinishidagi ma'lumot uchun.",
  links: [["MDN: Web formalar", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms"], ["MDN: input turlari", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input"], ["web.dev: Learn Forms", "https://web.dev/learn/forms"], ["MDN: table", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table"]],
  terms: [["form", "Foydalanuvchidan ma'lumot yig'ib yuboradigan blok."], ["label", "Forma maydonining nomi."], ["placeholder", "Bo'sh maydondagi namuna matn."], ["get va post", "Forma ma'lumotini yuborish usullari: manzil qatorida yoki so'rov ichida."], ["focus", "Klaviatura ayni paytda ishlayotgan element holati."], ["iframe", "Sahifa ichida boshqa sahifani ko'rsatadigan oyna."], ["embed", "Tashqi video yoki xaritani sahifaga joylash."], ["object-fit", "Rasm yoki videoni o'z qutisiga joylash usuli."], ["aspect-ratio", "Element eni va bo'yining nisbati."]]
},

/* ==================== 10-DARS ==================== */
{
  id: '1-10', month: 1, day: 10, duration: '90 daqiqa',
  title: "Position va z-index",
  summary: "Elementni kerakli nuqtaga aniq qo'yasan, yopishqoq menyu qilasan va qatlamlar tartibini boshqarasan.",
  goals: ["Besh xil position turini farqlaysan", "absolute element nimaga nisbatan turishini aniqlaysan", "z-index ishlamaganda sababini topasan", "Fayl tanlash tugmasini bezaysan", "Yashirishning uch usulidan mosini tanlaysan"],
  sections: [
    {
      title: "Position turlari",
      body: `[[position]] elementni odatdagi joyidan chiqarib, [[top]], [[right]], [[bottom]], [[left]] bilan qo'yishga imkon beradi.

- [[static]] — odatdagi holat, top va left ishlamaydi
- [[relative]] — o'z joyiga nisbatan suriladi, joyi band qoladi
- [[absolute]] — eng yaqin position li otaga nisbatan turadi, joyi yo'qoladi
- [[fixed]] — ekranga yopishadi, scroll qilsang ham joyida
- [[sticky]] — oddiy turadi, chegaraga yetganda yopishadi`,
      analogy: "Avtobus: static — o'rindiqda o'tirgan yo'lovchi. relative — o'rnidan sal engashgan, joyi baribir uniki. absolute — tutqichga osilgan, avtobus (ota) ichida istalgan joyda. fixed — oynadagi yopishtirma, qayerga qarasang ham o'sha yerda.",
      why: "Rasm ustidagi \"Yangi\" yorlig'i — absolute. Pastdagi chat tugmasi — fixed. Tepada qoladigan menyu — sticky. Butun sahifani esa position bilan qurma, buning uchun flex va grid bor.",
      code: `.karta { position: relative; width: 220px; }  /* hisob nuqtasi */
.karta img { display: block; width: 100%; }
.yorliq {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #b8430a;
  color: white;
  padding: 2px 10px;
}
.oyna { height: 120px; overflow-y: auto; border: 1px solid #999; margin-top: 12px; }
.oyna h3 { position: sticky; top: 0; background: #ffe3cf; margin: 0; }`,
      lang: 'css', demo: `<div class="karta"><img src="tog.jpg" alt="Tog'"><span class="yorliq">Yangi</span></div><div class="oyna" tabindex="0"><h3>A harfi (scroll qil)</h3><p>Anvar</p><p>Aziza</p><p>Akmal</p><h3>B harfi</h3><p>Bobur</p><p>Barno</p><p>Botir</p></div>`,
      illustration: 'position-types',
      mistake: { bad: `.karta { }
.yorliq { position: absolute; top: 10px; }
/* yorliq sahifa tepasiga uchib ketdi */`, good: `.karta { position: relative; }
.yorliq { position: absolute; top: 10px; }`, why: "position li ota topilmasa, absolute sahifaning o'ziga nisbatan turadi. Otaga relative yozishni unutma." }
    },
    {
      title: "z-index",
      body: `Elementlar ustma-ust tushganda [[z-index]] qaysi biri yuqorida turishini aytadi. Katta raqam ustda. U faqat position li (static bo'lmagan) elementlarda va flex yoki grid bolalarida ishlaydi.

Muhim tushuncha — **stacking context** (qatlam guruhi). z-index li yoki [[opacity]] 1 dan kichik ota o'z guruhini yaratadi. Bola guruhdan tashqaridagi element bilan musobaqalasha olmaydi.`,
      analogy: "Ikki ko'p qavatli uy. 2-qavatda turgan odam qo'shni tepalikdagi uyning 1-qavatidan pastda bo'lishi mumkin. Avval uylar balandligi, keyin qavatlar solishtiriladi.",
      why: "Modal oyna menyu tagida qolib ketsa, sabab shu yerda. Tartibli raqam ishlat: menyu 10, dropdown 20, modal 100.",
      code: `.q { position: absolute; width: 110px; height: 70px; padding: 6px; color: white; }

.sahna { position: relative; height: 150px; }
.bir  { left: 0;    top: 0;    background: #1c55b8; z-index: 1; }
.ikki { left: 50px; top: 35px; background: #b8430a; z-index: 3; }  /* eng ustda */
.uch  { left: 100px; top: 70px; background: #1c6f36; z-index: 2; }`,
      lang: 'css', demo: `<div class="sahna"><div class="q bir">z-index: 1</div><div class="q ikki">z-index: 3</div><div class="q uch">z-index: 2</div></div>`,
      illustration: 'z-index',
      mistake: { bad: `.menyu { z-index: 99999; }  /* ishlamadi */`, good: `.menyu {
  position: relative;
  z-index: 10;
}`, why: "static elementga z-index ta'sir qilmaydi. Raqamni kattalashtirish yordam bermaydi, avval position ni tekshir, keyin otaning qatlam guruhini." }
    },
    {
      title: "type=\"file\" uchun maxsus dizayn",
      body: `Fayl tanlash maydonining ko'rinishi har brauzerda har xil. Uni ikki usulda bezaysan.

Oson usul: [[::file-selector-button]] bilan faqat tugmasini bezash. To'liq usul: input ni ko'zdan yashirib, unga bog'langan [[<label>]] ni tugma qilish. label bosilsa, fayl oynasi ochiladi.`,
      analogy: "Eski qo'ng'iroq mexanizmi devor ichida qoladi, tashqarida esa chiroyli tugma. Bosilganda baribir eski mexanizm ishlaydi.",
      why: "Avatar yuklash, rezyume biriktirish kabi joylarda dizaynga mos tugma kerak. Input ni [[display: none]] qilma: klaviatura bilan unga yetib bo'lmaydi.",
      code: `<style>
  .yashirin {
    position: absolute; width: 1px; height: 1px;
    overflow: hidden; clip-path: inset(50%);
  }
  .fayl { display: inline-block; padding: 12px 18px; border: 2px dashed #b8430a; cursor: pointer; }
  .fayl:hover { background: #ffe3cf; }
  .yashirin:focus-visible + .fayl { outline: 3px solid #f28a3c; }

  .oson::file-selector-button { background: #0b5563; color: white; border: 0; padding: 10px 14px; }
</style>

<input class="yashirin" type="file" id="rezyume" accept=".pdf">
<label class="fayl" for="rezyume">Rezyumeni tanla (PDF)</label>

<p><input class="oson" type="file" aria-label="Rasm" accept="image/*"></p>`,
      lang: 'html', demo: true,
      mistake: { bad: `input[type=file] { display: none; }`, good: `input[type=file] {
  position: absolute;
  width: 1px; height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}`, why: "display: none elementni Tab tartibidan ham chiqaradi. Ko'zga ko'rinmas, lekin mavjud qoldir.", lang: 'css' }
    },
    {
      title: "CSS xususiyatlarini yozish tartibi",
      body: `Xususiyatlar tartibi natijaga ta'sir qilmaydi, lekin bir xil tartib kodni tez o'qishga yordam beradi. Keng tarqalgan tartib tashqaridan ichkariga:

- 1. Joylashuv: [[position]], [[top]], [[z-index]]
- 2. Quti: [[display]], [[width]], [[padding]], [[margin]]
- 3. Matn: [[font-size]], [[color]], [[text-align]]
- 4. Bezak: [[background]], [[border]], [[box-shadow]]
- 5. Harakat: [[transition]], [[transform]]`,
      analogy: "Kiyinish tartibi: avval ko'ylak, keyin kostyum, oxirida galstuk. Hamma shunday kiyinsa, qayerda nima borligini qidirmaysan.",
      why: "Jamoada bir xil tartib kod tekshirishni osonlashtiradi. Stylelint degan vosita buni avtomatik nazorat qilishi mumkin.",
      code: `.modal {
  /* joylashuv */
  position: fixed;
  top: 20px;
  z-index: 100;
  /* quti */
  display: flex;
  width: 280px;
  padding: 20px;
  /* matn */
  font-size: 1rem;
  color: #222;
  /* bezak */
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgb(0 0 0 / 30%);
}`,
      lang: 'css', demo: `<div class="modal">Fayl saqlandi</div>`, demoH: 110,
      mistake: { bad: `.a { color: red; width: 10px; z-index: 2;
  background: gold; position: fixed; padding: 4px; }`, good: `.a {
  position: fixed;
  z-index: 2;
  width: 10px;
  padding: 4px;
  color: red;
  background: gold;
}`, why: "Ikkalasi ham bir xil ishlaydi, lekin birinchisida position bor-yo'qligini topish uchun hammasini o'qish kerak." }
    },
    {
      title: "Combinatorlar",
      body: `Combinator — ikki selector orasidagi munosabat belgisi.

- [[A B]] — A ichidagi hamma B (qavati muhim emas)
- [[A > B]] — A ning to'g'ridan-to'g'ri bolasi B
- [[A + B]] — A dan darhol keyin turgan qo'shni B
- [[A ~ B]] — A dan keyingi hamma qo'shni B`,
      analogy: "Oila: bo'sh joy — barcha avlodlar, [[>]] — faqat farzandlar, [[+]] — undan keyin tug'ilgan uka, [[~]] — undan keyin tug'ilgan hamma uka-singillar.",
      why: "[[+]] bilan [[p + p]] yozsang, birinchisidan boshqa har paragrafga masofa berasan. [[>]] ichma-ich menyuda faqat birinchi qavatni tanlaydi. [[~]] 2-oyda JavaScript siz akkordeon yasashda kerak bo'ladi.",
      code: `.menyu > li { font-weight: 700; }        /* faqat birinchi qavat */
.menyu li li { font-weight: 400; }

h3 + p { color: #b8430a; }               /* sarlavhadan keyingi birinchisi */
h3 ~ p { border-left: 3px solid #f28a3c; padding-left: 8px; } /* hammasi */`,
      lang: 'css', demo: `<ul class="menyu"><li>Kurslar<ul><li>HTML</li></ul></li></ul><h3>Sarlavha</h3><p>Birinchi paragraf</p><p>Ikkinchi paragraf</p>`,
      illustration: 'combinators',
      mistake: { bad: `label + input:checked { }  /* label ni bezamoqchi edim */`, good: `input:checked + label { font-weight: 700; }`, why: "Combinator faqat oldinga qaraydi va oxirgi yozilgan element bezaladi. HTML da ham input label dan oldin turishi kerak." }
    },
    {
      title: "visually-hidden, visibility: hidden, display: none",
      body: `Uchalasi ham elementni ko'zdan yashiradi, lekin oqibati boshqa.

- [[display: none]] — umuman yo'qdek: joyi ham, ovozi ham yo'q
- [[visibility: hidden]] — ko'rinmaydi, lekin joyi bo'sh turadi
- [[.visually-hidden]] — ko'zga ko'rinmaydi, ekran o'quvchi o'qiydi. Bu tayyor xususiyat emas, o'zing yozadigan class`,
      analogy: "Zaldagi o'rindiq: display none — o'rindiq olib tashlangan. visibility hidden — o'rindiq bor, odam ketgan. visually-hidden — sahna ortidagi suflyor: ko'rinmaydi, lekin ovozi eshitiladi.",
      why: "Yopiq menyu va modal — display none. Faqat ikonkali tugmaning nomi — visually-hidden. Animatsiya bilan yo'qoladigan element — visibility va opacity.",
      code: `<style>
  .quti { display: inline-block; padding: 10px; background: #ffe3cf; }
  .yoq { display: none; }
  .korinmas { visibility: hidden; }
  .visually-hidden {
    position: absolute; width: 1px; height: 1px;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap;
  }
</style>

<p><span class="quti">A</span> <span class="quti yoq">B</span> <span class="quti">C (B ning joyi yo'q)</span></p>
<p><span class="quti">A</span> <span class="quti korinmas">B</span> <span class="quti">C (B ning joyi bor)</span></p>
<button>✕<span class="visually-hidden">Oynani yopish</span></button>`,
      lang: 'html', demo: true,
      illustration: 'hidden-ways',
      mistake: { bad: `<button>✕ <span style="display:none">Yopish</span></button>`, good: `<button>✕ <span class="visually-hidden">Yopish</span></button>`, why: "display none ni ekran o'quvchi ham o'tkazib yuboradi. Foydalanuvchi tugma nima qilishini bilmay qoladi." }
    }
  ],
  playground: {
    task: "\"-20%\" yorlig'ini rasmning o'ng pastki burchagiga ko'chir. Keyin [[.karta]] dan [[position: relative]] ni o'chirib, yorliq qayerga ketishini ko'r.",
    html: `<div class="karta">
  <img src="shahar.jpg" alt="Kechki shahar">
  <span class="yorliq">-20%</span>
  <h3>Shahar bo'ylab sayr</h3>
</div>`,
    css: `.karta {
  position: relative;
  width: 240px;
  margin: 40px;
  border: 1px solid #ccc;
}
.karta img { display: block; width: 100%; }
.karta h3 { margin: 12px; }
.yorliq {
  position: absolute;
  top: 8px;
  left: 8px;
  background: #b8430a;
  color: white;
  padding: 4px 10px;
}`, h: 300
  },
  practice: [
    { level: 'Oson', lang: 'css', task: "O'ng pastki burchakda doim turadigan 56px li dumaloq chat tugmasini yasa.", solution: `.chat {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 10;
  width: 56px;
  height: 56px;
  border: 0;
  border-radius: 50%;
  background: #0b5563;
  color: white;
}` },
    { level: "O'rta", task: "Sayt menyusi scroll qilganda tepada qolsin va kontent ustida tursin.", solution: `<style>
  .menyu {
    position: sticky;
    top: 0;
    z-index: 10;
    background: white;       /* fon bo'lmasa, matn ostidan ko'rinadi */
    border-bottom: 1px solid #ccc;
    padding: 12px;
  }
</style>
<header class="menyu">Logo va menyu</header>
<main><p>Uzun mazmun shu yerda davom etadi.</p></main>`, note: "sticky ishlamasa, tekshir: [[top]] yozilganmi va otalardan birida [[overflow: hidden]] yo'qmi." },
    { level: 'Qiyin', task: "Modal oyna yasa: butun ekranni yarim shaffof qora qatlam yopsin, oq oyna aniq markazda tursin, o'ng tepasida yopish tugmasi bo'lsin.", solution: `<style>
  .qatlam {
    position: fixed;
    inset: 0;                /* top, right, bottom, left hammasi 0 */
    z-index: 100;
    display: flex;
    justify-content: center;
    align-items: center;
    background: rgb(0 0 0 / 60%);
  }
  .modal { position: relative; width: 300px; padding: 28px; background: white; }
  .yopish { position: absolute; top: 8px; right: 8px; }
</style>
<div class="qatlam">
  <div class="modal" role="dialog" aria-labelledby="nom">
    <button class="yopish" aria-label="Yopish">✕</button>
    <h2 id="nom">Obuna bo'lish</h2>
    <p>Yangi darslar haqida xabar beramiz.</p>
  </div>
</div>`, note: "Qatlam ekranni egallaydi (fixed), flex oynani markazga qo'yadi, tugma esa modalga nisbatan absolute." }
  ],
  homework: {
    task: "Saytingga yopishqoq menyu, kartalarga burchak yorlig'i va aloqa formasiga chiroyli fayl tanlash tugmasini qo'sh.",
    checklist: ["Menyu sticky va mazmun ustida turadi", "Yorliq otasida position: relative bor", "z-index qiymatlari 100 dan oshmagan", "Fayl tugmasiga Tab bilan borsa bo'ladi", ".visually-hidden class CSS da bor va ishlatilgan"]
  },
  quiz: [
    { q: "absolute element nimaga nisbatan joylashadi?", options: [["position i static bo'lmagan eng yaqin otaga", "Bunday ota bo'lmasa, sahifaga nisbatan."], ["Doim ekranga", "Ekranga fixed bog'lanadi."], ["Doim to'g'ridan-to'g'ri otasiga", "Ota static bo'lsa, undan yuqoriga qarab qidiradi."]], answer: 0 },
    { q: "relative bilan surilgan elementning asl joyi nima bo'ladi?", options: [["Band bo'lib qoladi", "Qo'shnilar u joyida turgandek joylashadi."], ["Qo'shnilar egallaydi", "Bu absolute va fixed da bo'ladi."], ["Ota kichrayadi", "Ota o'lchami o'zgarmaydi."]], answer: 0 },
    { q: "[[z-index: 9999]] yozding, ishlamadi. Birinchi nimani tekshirasan?", options: [["position berilganmi", "static elementda z-index ishlamaydi."], ["Raqam yetarli kattami", "Raqam odatda aybdor emas."], ["Brauzer versiyasini", "z-index hamma brauzerda bor."]], answer: 0 },
    { q: "[[h2 + p]] nimani tanlaydi?", options: [["h2 dan darhol keyin turgan bitta p ni", "Orada boshqa teg bo'lsa, tanlanmaydi."], ["h2 ichidagi p ni", "Bu [[h2 p]], lekin h2 ichida p bo'lmaydi."], ["h2 dan keyingi hamma p ni", "Bu [[h2 ~ p]]."]], answer: 0 },
    { q: "Ikonkali tugma nomini faqat ekran o'quvchi eshitsin. Nima ishlatasan?", options: [["[[.visually-hidden]]", "Ko'zga ko'rinmaydi, lekin o'qiladi."], ["[[display: none]]", "Ekran o'quvchi ham o'tkazib yuboradi."], ["[[visibility: hidden]]", "Bu ham o'qilmaydi."]], answer: 0 }
  ],
  recap: "absolute uchun otaga relative ber. Ekranga yopishtirish — fixed, chegarada to'xtatish — sticky. z-index faqat position bilan ishlaydi.",
  links: [["MDN: position", "https://developer.mozilla.org/en-US/docs/Web/CSS/position"], ["MDN: z-index", "https://developer.mozilla.org/en-US/docs/Web/CSS/z-index"], ["MDN: CSS selectorlar", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors"]],
  terms: [["position", "Elementni odatdagi oqimdan chiqarib joylash usuli."], ["relative", "O'z joyiga nisbatan surilish."], ["absolute", "Position li otaga nisbatan aniq joylashish."], ["fixed", "Ekranga yopishib turish."], ["sticky", "Chegaraga yetganda yopishib qolish."], ["z-index", "Ustma-ust elementlar tartibi."], ["stacking context", "O'z ichidagi qatlamlarni alohida hisoblaydigan guruh."], ["combinator", "Selectorlar orasidagi munosabat belgisi: >, +, ~."], ["visually-hidden", "Ko'zdan yashirib, ekran o'quvchiga qoldiradigan class."]]
},

/* ==================== 11-DARS ==================== */
{
  id: '1-11', month: 1, day: 11, duration: '80 daqiqa',
  title: "Psevdoelementlar va o'zgaruvchilar",
  summary: "HTML ga tegmasdan bezak qo'shasan, ochiladigan menyu yasaysan va ranglarni bitta joydan boshqarasan.",
  goals: ["::before va ::after bilan bezak qo'shasan", "Klaviaturada ham ishlaydigan dropdown yasaysan", "CSS o'zgaruvchilari bilan rang mavzusi tuzasan", "Sahifaga video va audio joylaysan"],
  sections: [
    {
      title: "::before va ::after",
      body: `Pseudo-element (soxta element) — HTML da yo'q, CSS yaratadigan bo'lak. [[::before]] mazmundan oldin, [[::after]] mazmundan keyin paydo bo'ladi.

[[content]] xususiyati majburiy: bezak uchun bo'sh bo'lsa ham [[content: ""]] yoziladi. U standart holatda inline.`,
      analogy: "Kitobdagi rasmli birinchi harf yoki bob oxiridagi naqsh: muallif matniga kirmaydi, bezakchi qo'shgan.",
      why: "Chiziq, nuqta, qo'shtirnoq, strelka kabi bezaklar uchun ortiqcha teg yozmaysan. Muhim matnni bu yerga yozma: uni nusxalab bo'lmaydi va ba'zi ekran o'quvchilar o'tkazib yuborishi mumkin.",
      code: `.sarlavha::after {
  content: "";
  display: block;          /* o'lcham olishi uchun */
  width: 50px;
  height: 4px;
  margin-top: 6px;
  background: #b8430a;
}
.iqtibos::before { content: "«"; color: #b8430a; }
.iqtibos::after  { content: "»"; color: #b8430a; }

.majburiy::after { content: " *"; color: crimson; }
a[href^="http"]::after { content: " ↗"; }   /* tashqi havolalar */`,
      lang: 'css', demo: `<h2 class="sarlavha">Bizning ishlar</h2><p class="iqtibos">Kitob — bilim manbai</p><p><label class="majburiy">Ism</label></p><a href="https://developer.mozilla.org">MDN</a>`,
      illustration: 'pseudo-elements',
      mistake: { bad: `.karta::before {
  width: 20px;
  height: 20px;
  background: red;
}`, good: `.karta::before {
  content: "";
  display: block;
  width: 20px;
  height: 20px;
  background: red;
}`, why: "content bo'lmasa, psevdoelement umuman yaratilmaydi. [[img]] va [[input]] kabi toq teglarda esa ::before odatda ishlamaydi." }
    },
    {
      title: "Dropdown menyu",
      body: `Dropdown — ustiga borganda yoki bosganda pastga ochiladigan menyu. U shu paytgacha o'rgangan uch narsadan yig'iladi: ichma-ich ro'yxat, [[position: absolute]] va holat selectori.

[[:focus-within]] — "ichidagi biror element focus da" degani. U tufayli menyu Tab bilan ham ochiladi.`,
      analogy: "Shkaf tortmasi: yopiq turganda joy egallamaydi, tortsang ichidagisi ko'rinadi, boshqa narsalar esa joyidan qimirlamaydi.",
      why: "Menyuda band ko'p bo'lsa kerak. Ro'yxatni otaga taqab qo'y: orada bo'sh joy qolsa, sichqoncha o'sha yerdan o'tayotganda menyu yopilib qoladi.",
      code: `<style>
  .menyu { display: flex; list-style: none; margin: 0; padding: 0; background: #0b5563; }
  .menyu a { display: block; padding: 10px 16px; color: white; text-decoration: none; }
  .menyu a:hover, .menyu a:focus-visible { background: #0e6e80; }

  .ota { position: relative; }           /* ichki ro'yxat uchun nuqta */
  .ota > a::after { content: " ▾"; }
  .ichki {
    display: none;
    position: absolute; top: 100%; left: 0; z-index: 10;
    width: 170px; margin: 0; padding: 0; list-style: none; background: #083e48;
  }
  .ota:hover > .ichki,
  .ota:focus-within > .ichki { display: block; }
</style>

<ul class="menyu">
  <li><a href="/">Bosh sahifa</a></li>
  <li class="ota">
    <a href="/kurslar">Kurslar</a>
    <ul class="ichki">
      <li><a href="/html">HTML</a></li>
      <li><a href="/css">CSS</a></li>
      <li><a href="/js">JavaScript</a></li>
    </ul>
  </li>
</ul>`,
      lang: 'html', demo: true, demoH: 210,
      illustration: 'dropdown',
      mistake: { lang: 'css', bad: `.ichki:hover { display: block; }`, good: `.ota:hover > .ichki { display: block; }`, why: "display none bo'lgan elementning ustiga borib bo'lmaydi. Hover ni ko'rinib turgan otaga yoz." }
    },
    {
      title: "CSS o'zgaruvchilari",
      body: `Custom property (CSS o'zgaruvchisi) — qiymatga nom berish. Ikki chiziqcha bilan e'lon qilinadi: [[--asosiy: #0b5563]], [[var(--asosiy)]] bilan ishlatiladi.

Odatda [[:root]] ga (html elementi) yoziladi, shunda butun sahifada ko'rinadi. Boshqa elementda qayta yozsang, faqat uning ichida o'zgaradi.`,
      analogy: "Retseptda \"1 stakan\" o'lchovi: stakanni kattasiga almashtirsang, butun retsept mos ravishda ko'payadi.",
      why: "Rang, masofa va shriftlarni bir joyda saqlash uchun. Och va to'q tema ham shu bilan yasaladi: faqat o'zgaruvchilarni almashtirasan. Shu saytning temasi ham aynan shunday ishlaydi.",
      code: `:root {
  --fon: #ffffff;
  --matn: #222222;
  --asosiy: #0b5563;
}
.toq {                    /* shu blok ichida qiymatlar boshqa */
  --fon: #18222a;
  --matn: #e6edf0;
  --asosiy: #7cc9d6;
}
.karta {
  background: var(--fon);
  color: var(--matn);
  border: 2px solid var(--asosiy);
  padding: 16px;
  margin-bottom: 10px;
}
.karta b { color: var(--asosiy, teal); }  /* teal: zaxira qiymat */`,
      lang: 'css', demo: `<div class="karta">Och tema, <b>urg'u</b></div><div class="toq"><div class="karta">To'q tema, <b>urg'u</b></div></div>`,
      illustration: 'css-vars',
      mistake: { bad: `:root { --boshliq: 20; }
.a { padding: var(--boshliq)px; }`, good: `:root { --boshliq: 20px; }
.a { padding: var(--boshliq); }`, why: "Birlikni o'zgaruvchidan keyin yopishtirib bo'lmaydi. Uni qiymat bilan birga saqla yoki [[calc(var(--son) * 1px)]] ishlat." }
    },
    {
      title: "::selection",
      body: `[[::selection]] — foydalanuvchi sichqoncha bilan belgilagan matnning ko'rinishi. Faqat bir nechta xususiyat ishlaydi: [[color]], [[background-color]], [[text-decoration]], [[text-shadow]].`,
      analogy: "Marker rangini o'zing tanlash: sariq o'rniga saytingning rangida.",
      why: "Kichik, lekin yoqimli tafsilot. Matn va fon kontrasti yetarli bo'lsin, aks holda belgilangan matn o'qilmay qoladi.",
      code: `::selection {
  background-color: #b8430a;
  color: white;
}`,
      lang: 'css', demo: `<p>Shu matnni sichqoncha bilan belgilab ko'r.</p>`,
      mistake: { bad: `::selection { font-size: 20px; padding: 4px; }`, good: `::selection { background-color: gold; color: #222; }`, why: "O'lcham va masofa ruxsat etilmagan: belgilash paytida matn sakrab ketgan bo'lardi." }
    },
    {
      title: "video va audio",
      body: `[[<video>]] va [[<audio>]] faylni brauzerning o'zida o'ynatadi.

- [[controls]] — boshqaruv tugmalari
- [[poster]] — video boshlanguncha ko'rinadigan rasm
- [[muted]], [[loop]], [[autoplay]] — ovozsiz, takroriy, o'zi boshlanadigan
- [[<source>]] — bir nechta format, brauzer mosini tanlaydi
- [[<track>]] — subtitr fayli`,
      analogy: "Eski magnitofon: kassetani (src) solasan, tugmalari (controls) bor. Tugmasiz magnitofonni o'chirib bo'lmaydi.",
      why: "Qisqa ko'rsatma video va orqa fon uchun qulay. Uzun videoni YouTube kabi xizmatga joylab, iframe bilan qo'y: ular internet tezligiga qarab sifatni moslaydi. Brauzerlar ovozli autoplay ni odatda to'sadi, shuning uchun muted kerak.",
      code: `<video controls width="300" poster="tog.jpg" preload="metadata">
  <source src="video/sayohat.webm" type="video/webm">
  <source src="video/sayohat.mp4" type="video/mp4">
  <track kind="captions" src="video/uz.vtt" srclang="uz" label="O'zbekcha">
  Brauzering videoni qo'llamaydi.
</video>

<p>Podkast:</p>
<audio controls src="audio/dars-1.mp3"></audio>`,
      lang: 'html', demo: { html: `<video controls width="300" poster="tog.jpg"></video><p>Podkast:</p><audio controls></audio><p><small>Bu yerda faqat pleyer ko'rinishi: fayl ulanmagan.</small></p>` }, demoH: 340,
      mistake: { bad: `<video src="fon.mp4" autoplay></video>`, good: `<video src="fon.mp4" autoplay muted loop playsinline></video>`, why: "muted bo'lmasa, brauzer videoni boshlamaydi. [[playsinline]] iPhone da videoni butun ekranga ochib yubormaslik uchun." }
    }
  ],
  playground: {
    task: "[[:root]] dagi [[--asosiy]] ni almashtir va necha joyda rang o'zgarganini sana. Keyin [[li::before]] dagi belgini boshqasiga almashtir.",
    html: `<h2>Kurs tarkibi</h2>
<ul>
  <li>60 ta dars</li>
  <li>Mashqlar</li>
  <li>Yakuniy loyiha</li>
</ul>
<button>Boshlash</button>`,
    css: `:root {
  --asosiy: #b8430a;
  --boshliq: 12px;
}
h2::after {
  content: "";
  display: block;
  width: 60px;
  height: 4px;
  background: var(--asosiy);
}
ul { list-style: none; padding: 0; }
li { padding: calc(var(--boshliq) / 2) 0; }
li::before {
  content: "✓ ";
  color: var(--asosiy);
}
button {
  background: var(--asosiy);
  color: white;
  border: 0;
  padding: var(--boshliq) 20px;
}`
  },
  practice: [
    { level: 'Oson', lang: 'css', task: "Havola tagidagi chiziq hover da chapdan paydo bo'lsin (eni 0 dan 100% ga). Chiziq ::after bo'lsin.", solution: `.havola {
  position: relative;
  text-decoration: none;
}
.havola::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 0;
  height: 2px;
  background: currentColor;   /* matn rangini oladi */
}
.havola:hover::after { width: 100%; }`, note: "Keyingi darsda [[transition: width .2s]] qo'shsang, chiziq silliq o'sadi." },
    { level: "O'rta", lang: 'css', task: "Saytni to'q temaga tayyorla: tizimda to'q rejim yoqilgan bo'lsa, ranglar o'zi almashsin.", solution: `:root {
  --fon: #ffffff;
  --matn: #1d2529;
}
@media (prefers-color-scheme: dark) {
  :root {
    --fon: #18222a;
    --matn: #e6edf0;
  }
}
body {
  background: var(--fon);
  color: var(--matn);
}`, note: "[[@media]] — shart bajarilganda ishlaydigan CSS. Uni 2-oyda to'liq o'rganasan." },
    { level: 'Qiyin', task: "Tugmaga hover va focus da tepasida chiqadigan izoh (tooltip) yasa. Matnni [[data-izoh]] atributidan ol.", solution: `<style>
  .izohli { position: relative; }
  .izohli::after {
    content: attr(data-izoh);      /* atribut qiymatini oladi */
    position: absolute;
    left: 50%;
    bottom: calc(100% + 8px);
    transform: translateX(-50%);   /* o'z enining yarmiga chapga */
    padding: 6px 10px;
    background: #222;
    color: white;
    white-space: nowrap;
    visibility: hidden;
  }
  .izohli:hover::after,
  .izohli:focus-visible::after { visibility: visible; }
</style>
<p style="margin-top: 60px">
  <button class="izohli" data-izoh="Ctrl + S" aria-label="Saqlash, Ctrl + S">Saqlash</button>
</p>`, note: "Muhim ma'lumot faqat tooltip da qolmasin: aria-label ham yozilgan." }
  ],
  homework: {
    task: "Saytingdagi hamma rangni :root o'zgaruvchilariga o'tkaz, menyuga dropdown qo'sh va sarlavhalarga ::after chiziq ber.",
    checklist: ["Ranglar faqat :root da yozilgan, pastda var() ishlatilgan", "Dropdown Tab bilan ham ochiladi", "::before yoki ::after da muhim matn yo'q", "::selection rangi sayt rangiga mos", "Sahifada controls li video yoki audio bor"]
  },
  quiz: [
    { q: "::before ko'rinmayapti. Eng ehtimoliy sabab?", options: [["content yozilmagan", "content siz psevdoelement yaratilmaydi."], ["HTML da before tegi yo'q", "Bunday teg yo'q va kerak emas."], ["::before faqat div da ishlaydi", "Ko'p juft teglarda ishlaydi."]], answer: 0 },
    { q: "Dropdown da [[:focus-within]] nima uchun?", options: [["Klaviatura bilan ham ochilishi uchun", "Ichidagi havola focus olsa, ota holati o'zgaradi."], ["Menyu tezroq ochilishi uchun", "Tezlikka aloqasi yo'q."], ["Telefonda hover ishlashi uchun", "Bu hover ni o'rnatmaydi, focus holatini kuzatadi."]], answer: 0 },
    { q: "O'zgaruvchi qanday ishlatiladi?", options: [["[[color: var(--rang)]]", "E'lon qilishda --rang, olishda var()."], ["[[color: --rang]]", "var() siz brauzer tushunmaydi."], ["[[color: $rang]]", "Bu Sass yozuvi, uni 2-oyda o'tasan."]], answer: 0 },
    { q: "Video autoplay bo'lishi uchun nima qo'shiladi?", options: [["[[muted]]", "Ovozsiz video avtomatik boshlanishiga ruxsat beriladi."], ["[[controls]]", "Bu tugmalarni ko'rsatadi."], ["[[poster]]", "Bu boshlang'ich rasm."]], answer: 0 },
    { q: "Muhim narxni ::after ichiga yozish to'g'rimi?", options: [["Yo'q, matn HTML da bo'lishi kerak", "CSS dagi matnni nusxalab, qidirib bo'lmaydi."], ["Ha, HTML toza qoladi", "Mazmun HTML ning ishi, bezak CSS niki."], ["Ha, faqat raqam bo'lsa", "Raqam ham mazmun."]], answer: 0 }
  ],
  recap: "::before va ::after bezak uchun, content majburiy. Dropdown: ota relative, ichki ro'yxat absolute. Ranglarni o'zgaruvchilarda saqla.",
  links: [["MDN: ::before", "https://developer.mozilla.org/en-US/docs/Web/CSS/::before"], ["MDN: Custom properties", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties"], ["MDN: video", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video"]],
  terms: [["pseudo-element", "HTML da yo'q, CSS yaratadigan bo'lak: ::before, ::after."], ["content", "Psevdoelement ichidagi matnni beradigan xususiyat."], ["dropdown", "Pastga ochiladigan ichki menyu."], ["custom property", "CSS o'zgaruvchisi, -- bilan boshlanadi."], [":root", "Hujjatning eng yuqori elementi, html."], ["currentColor", "Elementning joriy matn rangi."], ["tooltip", "Element ustiga borganda chiqadigan qisqa izoh."], ["poster", "Video boshlanguncha ko'rinadigan rasm."]]
},

/* ==================== 12-DARS ==================== */
{
  id: '1-12', month: 1, day: 12, duration: '100 daqiqa',
  title: "Transition va Transform",
  summary: "Oy mavzularini yakunlaysan: saytni sahifalarga bo'lasan, elementlarni silliq harakatlantirasan va shaxsiy checkbox yasaysan.",
  goals: ["Bir nechta sahifani bir-biriga bog'laysan", "Sahifa ichidagi bo'limga havola qilasan", "Checkbox va radio ga o'z dizayningni berasan", "transition va transform bilan silliq harakat qilasan", "O'zingning VS Code qisqartmangni yaratasan"],
  sections: [
    {
      title: "Sahifalarga bo'lish",
      body: `Katta sayt bir nechta HTML fayldan iborat. Ular bir-biriga nisbiy yo'l bilan bog'lanadi: [[aloqa.html]] — shu papkada, [[blog/maqola.html]] — ichki papkada, [[../index.html]] — bir papka yuqorida.

Hamma sahifa bitta [[style.css]] ga ulanadi. Ochiq turgan sahifa havolasi menyuda ajratiladi: [[aria-current="page"]].`,
      analogy: "Uy xonalari: har birining vazifasi boshqa, lekin hammasi bitta koridor (menyu) orqali bog'langan va bir xil uslubda bezatilgan.",
      why: "Bitta uzun sahifada kerakli narsani topish qiyin. Menyu kodini hozircha har sahifaga nusxalaysan; bu noqulaylikni 5-oyda React komponentlari yechadi.",
      code: `<style>
  nav a { margin-right: 14px; color: #0b5563; }
  nav a[aria-current="page"] { font-weight: 700; text-decoration: none; }
</style>

<!-- ishlar.html faylidagi menyu -->
<nav>
  <a href="index.html">Bosh sahifa</a>
  <a href="ishlar.html" aria-current="page">Ishlarim</a>
  <a href="aloqa.html">Aloqa</a>
</nav>`,
      lang: 'html', demo: true,
      illustration: 'site-map',
      mistake: { bad: `<a href="C:/sayt/aloqa.html">Aloqa</a>
<a href="Aloqa.HTML">Aloqa</a>`, good: `<a href="aloqa.html">Aloqa</a>`, why: "To'liq kompyuter yo'li serverda yo'q. Harf kattaligi ham fayl nomi bilan aynan bir xil bo'lsin." }
    },
    {
      title: "datalist",
      body: `[[<datalist>]] — oddiy matn maydoniga takliflar ro'yxati. select dan farqi: foydalanuvchi ro'yxatda yo'q qiymatni ham yoza oladi.

input dagi [[list]] atributi datalist ning [[id]] siga bog'lanadi.`,
      analogy: "Ofitsiant \"Bizda osh, lag'mon, manti bor\" deydi, lekin sen baribir \"Faqat choy\" deb javob bera olasan.",
      why: "Shahar, kasb, mamlakat kabi ko'p variantli maydonlarda yozishni tezlashtiradi. Faqat ro'yxatdan tanlash shart bo'lsa, select ishlat.",
      code: `<label for="shahar">Shahring</label>
<input id="shahar" name="shahar" list="shaharlar">

<datalist id="shaharlar">
  <option value="Toshkent">
  <option value="Samarqand">
  <option value="Buxoro">
  <option value="Farg'ona">
</datalist>`,
      lang: 'html', demo: true, demoH: 110,
      mistake: { bad: `<input list="shahar">
<datalist class="shahar"><option value="Buxoro"></datalist>`, good: `<input list="shahar">
<datalist id="shahar"><option value="Buxoro"></datalist>`, why: "list qiymati class emas, id bilan bog'lanadi." }
    },
    {
      title: "Form ichida type berilmagan button",
      body: `[[<button>]] ga type yozilmasa, form ichida u avtomatik [[submit]] bo'ladi: bosilsa forma yuboriladi va sahifa yangilanadi.

Uch turi bor: [[submit]] — yuboradi, [[button]] — o'zicha hech narsa qilmaydi (JavaScript uchun), [[reset]] — maydonlarni tozalaydi.`,
      analogy: "Yozuvsiz tugma: kimdir uni \"chiroq\" deb bosadi, u esa lift eshigini ochib yuboradi.",
      why: "\"Parolni ko'rsatish\" tugmasi formani yuborib yuborsa, sabab shu. Odat qil: har button ga type yoz.",
      code: `<form>
  <label>Parol <input type="password" name="parol" value="12345678"></label>
  <!-- type="button" bo'lmasa, bosilganda forma ketib qolardi -->
  <button type="button">Ko'rsatish</button>
  <button type="submit">Kirish</button>
</form>`,
      lang: 'html', demo: true,
      mistake: { bad: `<form>
  <button>Yana maydon qo'shish</button>
</form>`, good: `<form>
  <button type="button">Yana maydon qo'shish</button>
</form>`, why: "Birinchisi maydon qo'shish o'rniga formani yuboradi. Foydalanuvchi yozganlari yo'qolishi mumkin." }
    },
    {
      title: "Sahifa ichidagi bo'limga havola",
      body: `Havola [[#]] bilan boshlansa, shu sahifadagi mos [[id]] li elementga olib boradi. [[aloqa.html#xarita]] esa boshqa sahifaning ichki bo'limiga.

[[scroll-behavior: smooth]] siljishni silliq qiladi. Yopishqoq menyu sarlavhani yopib qo'ymasligi uchun bo'limga [[scroll-margin-top]] ber.`,
      analogy: "Kitob mundarijasi: \"3-bob, 45-bet\". Barmog'ingni qo'yasan va to'g'ri o'sha betga ochasan.",
      why: "Uzun maqola mundarijasi, \"Tepaga\" tugmasi, bir sahifali sayt menyusi shunday ishlaydi.",
      code: `<style>
  html { scroll-behavior: smooth; }
  section { height: 150px; background: #ffe3cf; margin: 10px 0; padding: 10px; scroll-margin-top: 10px; }
</style>

<nav id="tepa"><a href="#narx">Narxlar</a> <a href="#aloqa">Aloqa</a></nav>
<section id="haqida">Biz haqimizda</section>
<section id="narx">Narxlar</section>
<section id="aloqa">Aloqa <a href="#tepa">Tepaga</a></section>`,
      lang: 'html', demo: { html: `<style>.o{height:170px;overflow:auto;scroll-behavior:smooth;border:1px solid #999;padding:8px}section{height:150px;background:#ffe3cf;margin:10px 0;padding:10px}</style><div class="o" tabindex="0"><nav id="tepa"><a href="#narx">Narxlar</a> <a href="#aloqa">Aloqa</a></nav><section id="haqida">Biz haqimizda</section><section id="narx">Narxlar</section><section id="aloqa">Aloqa <a href="#tepa">Tepaga</a></section></div>` },
      mistake: { bad: `<a href="narx">Narxlar</a>
<section class="narx">Narxlar</section>`, good: `<a href="#narx">Narxlar</a>
<section id="narx">Narxlar</section>`, why: "# belgisi va id kerak. # siz brauzer [[narx]] nomli sahifani qidiradi va 404 beradi." }
    },
    {
      title: "Checkbox va radio dizayni",
      body: `Oson yo'li — [[accent-color]]: brauzerning o'z belgisini kerakli rangga bo'yaydi.

To'liq o'z dizayning uchun: [[appearance: none]] standart ko'rinishni oladi, keyin [[:checked]] holatini o'zing chizasan. Input joyida qoladi, shuning uchun klaviatura va ekran o'quvchi ishlayveradi.`,
      analogy: "Tayyor kursini bo'yash (accent-color) yoki qoplamasini butunlay yangilash (appearance: none). Ikkalasida ham kursining o'zi qoladi.",
      why: "Ko'p hollarda accent-color yetarli: bir qator, hamma brauzerda ishlaydi. Almashtirgich (switch) kabi maxsus shakl kerak bo'lsa, ikkinchi yo'lni tanla.",
      code: `<style>
  .oson { accent-color: #b8430a; width: 20px; height: 20px; }

  .switch {
    appearance: none;
    width: 48px; height: 26px; border-radius: 13px;
    background: #8a9aa1; position: relative; vertical-align: middle; cursor: pointer;
  }
  .switch::before {               /* appearance: none bo'lgani uchun ishlaydi */
    content: ""; position: absolute; top: 3px; left: 3px;
    width: 20px; height: 20px; border-radius: 50%; background: white;
    transition: left .2s;
  }
  .switch:checked { background: #17693a; }
  .switch:checked::before { left: 25px; }
  .switch:focus-visible { outline: 3px solid #f28a3c; outline-offset: 2px; }
</style>

<p><label><input class="oson" type="checkbox" checked> Roziman</label></p>
<p><label><input class="oson" type="radio" name="t" checked> Naqd</label>
   <label><input class="oson" type="radio" name="t"> Karta</label></p>
<p><label><input class="switch" type="checkbox"> Bildirishnomalar</label></p>`,
      lang: 'html', demo: true,
      mistake: { lang: 'html', bad: `<div class="checkbox" onclick="belgila()"></div>`, good: `<label><input type="checkbox" class="switch"> Rejim</label>`, why: "div ga Tab bilan borib, Space bilan bosib bo'lmaydi va forma bilan yuborilmaydi. Haqiqiy input ni beza." }
    },
    {
      title: "transition",
      body: `[[transition]] — bir holatdan ikkinchisiga silliq o'tish. Yozilishi: xususiyat, davomiyligi, o'tish egri chizig'i, kechikish.

[[transition: background-color 0.3s ease 0s]]. [[ease]] sekin boshlab, sekin tugatadi, [[linear]] bir tekis. transition ni **oddiy holatga** yoz, shunda qaytish ham silliq bo'ladi.`,
      analogy: "Chiroqni birdan yoqish o'rniga regulyator bilan asta yoritish. Boshi va oxiri bir xil, faqat yo'li yumshoq.",
      why: "150–300 millisekund qulay: sezasan, lekin kutmaysan. [[display]] kabi oraliq qiymati yo'q xususiyatlar silliq o'zgarmaydi, o'rniga [[opacity]] va [[visibility]] ishlat.",
      code: `.tugma {
  background-color: #0b5563;
  color: white;
  border: 0;
  padding: 12px 22px;
  transition: background-color .3s ease;   /* oddiy holatda */
}
.tugma:hover { background-color: #b8430a; }

/* Harakatni yoqtirmaydiganlar uchun */
@media (prefers-reduced-motion: reduce) {
  .tugma { transition: none; }
}`,
      lang: 'css', demo: `<button class="tugma">Ustimga kel</button>`,
      illustration: 'transition',
      mistake: { bad: `.karta:hover {
  background: gold;
  transition: all 2s;
}`, good: `.karta { transition: background-color .2s; }
.karta:hover { background-color: gold; }`, why: "hover ichida yozilsa, sichqoncha ketganda birdan sakraydi. [[all]] keraksiz xususiyatlarni ham harakatlantiradi, 2 soniya esa juda uzun." }
    },
    {
      title: "transform",
      body: `[[transform]] elementni boshqalarga tegmasdan suradi, buradi yoki kattalashtiradi.

- [[translate(x, y)]] — surish, foiz elementning o'z o'lchamidan
- [[rotate(45deg)]] — burish
- [[scale(1.1)]] — kattalashtirish
- [[skew(10deg)]] — qiyshaytirish

[[transform-origin]] qaysi nuqta atrofida burilishini belgilaydi, standart holatda markaz.`,
      analogy: "Stoldagi suratni qo'lda burish: surat buriladi, lekin stoldagi boshqa narsalar qimirlamaydi, joyi ham o'shanday qoladi.",
      why: "top yoki width ni o'zgartirgandan ko'ra transform silliqroq ishlaydi: brauzer sahifani qayta hisoblamaydi. Animatsiyada imkon qadar faqat transform va opacity ishlat.",
      code: `.k {
  display: inline-block;
  padding: 14px;
  margin: 10px;
  background: #ffe3cf;
  transition: transform .25s;
}
.kotar:hover { transform: translateY(-6px); }
.bur:hover   { transform: rotate(8deg); }
.kat:hover   { transform: scale(1.15); }
.ikki:hover  { transform: translateY(-4px) scale(1.05); }`,
      lang: 'css', demo: `<div class="k kotar">Ko'taril</div><div class="k bur">Buril</div><div class="k kat">Kattalash</div><div class="k ikki">Ikkalasi</div>`,
      illustration: 'transforms',
      mistake: { bad: `.a:hover {
  transform: scale(1.1);
  transform: rotate(5deg);
}`, good: `.a:hover {
  transform: scale(1.1) rotate(5deg);
}`, why: "Ikkinchi transform birinchisini o'chirib yuboradi. Bir nechtasini bitta qatorga yoz. [[inline]] element ham transform bo'lmaydi, unga inline-block ber." }
    },
    {
      title: "clip-path bilan harakat",
      body: `clip-path ni 8-darsda ko'rgansan. Endi unga transition qo'shamiz: shakl bir holatdan ikkinchisiga silliq o'tadi.

Shart: ikki holatda ham funksiya bir xil va [[polygon]] da nuqtalar soni teng bo'lsin.`,
      analogy: "Sahna pardasi: sahna o'zgarmaydi, parda asta ochilib, borgan sari ko'proq joyni ko'rsatadi.",
      why: "Rasm ochilishi, tugma to'lishi, sahifaga kirish effektlari uchun. Kesilgan qism bosilmaydi ham, shuning uchun tugmada ehtiyot bo'l.",
      code: `.rasm {
  display: block;
  width: 240px;
  clip-path: circle(30%);
  transition: clip-path .5s ease;
}
.rasm:hover { clip-path: circle(75%); }

.bayroq {
  width: 240px; padding: 12px; margin-top: 12px;
  background: #b8430a; color: white;
  clip-path: polygon(0 0, 100% 0, 90% 50%, 100% 100%, 0 100%);
  transition: clip-path .3s;
}
.bayroq:hover { clip-path: polygon(0 0, 100% 0, 100% 50%, 100% 100%, 0 100%); }`,
      lang: 'css', demo: `<img class="rasm" src="shahar.jpg" alt="Kechki shahar"><div class="bayroq">Aksiya: ustimga kel</div>`,
      mistake: { bad: `.a { clip-path: circle(50%); }
.a:hover { clip-path: polygon(0 0, 100% 0, 50% 100%); }`, good: `.a { clip-path: polygon(50% 0, 50% 0, 50% 100%); }
.a:hover { clip-path: polygon(0 0, 100% 0, 50% 100%); }`, why: "Doiradan ko'pburchakka oraliq shakl yo'q, brauzer birdan almashtiradi." }
    },
    {
      title: "VS Code snippetlari",
      body: `Snippet — qisqartma yozib Tab bossang chiqadigan o'z shabloning. [[Ctrl + Shift + P]] bos, "Configure Snippets" ni tanla, keyin [[html.json]] yoki [[css.json]] ni och.

[[$1]], [[$2]] — Tab bilan o'tiladigan joylar, [[$0]] — oxirgi joy, [[\${1:matn}]] — tayyor matnli joy.`,
      analogy: "Ish xatlari uchun tayyor blanka: faqat ism va sanani to'ldirasan.",
      why: "Emmet umumiy kodni beradi, snippet esa aynan sening loyihangdagi takrorlanadigan bo'laklarni: visually-hidden, reset, karta tuzilishi.",
      code: `{
  "Yashirin matn class i": {
    "prefix": "vh",
    "body": [
      ".visually-hidden {",
      "  position: absolute;",
      "  width: 1px;",
      "  height: 1px;",
      "  overflow: hidden;",
      "  clip-path: inset(50%);",
      "  white-space: nowrap;",
      "}",
      "$0"
    ],
    "description": "Ko'zdan yashirish, ekran o'quvchiga qoldirish"
  }
}`,
      lang: 'json',
      result: "css.json ga saqla. Endi CSS faylda vh yozib Tab bossang,\nbutun .visually-hidden qoidasi chiqadi.",
      mistake: { lang: 'json', bad: `"body": "<div class="karta">
</div>"`, good: `"body": [
  "<div class=\\"karta\\">",
  "  $1",
  "</div>"
]`, why: "JSON da matn bir qatorda turadi va ichki qo'shtirnoq oldiga [[\\]] qo'yiladi. Ko'p qatorni massivga bo'lib yoz." }
    }
  ],
  playground: {
    task: "Kartaga transition qo'sh, hover da u ko'tarilsin va soyasi kattalashsin. Rasmga alohida [[scale]] ber va [[overflow: hidden]] nega kerakligini tushun.",
    html: `<article class="karta">
  <div class="rasm"><img src="tog.jpg" alt="Tog' manzarasi"></div>
  <h3>Chimyon sayohati</h3>
  <label><input type="checkbox"> Saqlab qo'yish</label>
</article>`,
    css: `.karta {
  width: 240px;
  margin: 20px;
  padding-bottom: 14px;
  background: white;
  box-shadow: 0 2px 8px rgb(0 0 0 / 15%);
}
.karta:hover {
  transform: translateY(-6px);
}
.rasm { overflow: hidden; }
.rasm img {
  display: block;
  width: 100%;
  transition: transform .4s;
}
.karta:hover img { transform: scale(1.08); }
.karta h3, .karta label { margin: 12px; }
input { accent-color: #b8430a; }`, h: 310
  },
  practice: [
    { level: 'Oson', lang: 'css', task: "Tugma hover da 0,2 soniyada rangini almashtirsin, bosilganda biroz kichraysin.", solution: `.tugma {
  background-color: teal;
  transition: background-color .2s, transform .1s;
}
.tugma:hover { background-color: darkslategray; }
.tugma:active { transform: scale(.96); }` },
    { level: "O'rta", lang: 'css', task: "11-darsdagi dropdown ni silliq ochiladigan qil. display: none silliq bo'lmaydi, boshqa yo'lini top.", solution: `.ichki {
  display: block;
  opacity: 0;
  visibility: hidden;            /* bosilmaydi va Tab tushmaydi */
  transform: translateY(-8px);
  transition: opacity .2s, transform .2s, visibility .2s;
}
.ota:hover > .ichki,
.ota:focus-within > .ichki {
  opacity: 1;
  visibility: visible;
  transform: none;
}`, note: "Diqqat: yopiq holatda visibility hidden bo'lgani uchun Tab avval ota havolaga tushadi, focus-within ishlaydi va ichki havolalar ochiladi." },
    { level: 'Qiyin', task: "Buriladigan karta yasa: old tomonida so'z, hover da 180 daraja burilib, orqasida tarjimasi chiqsin.", solution: `<style>
  .sahna { width: 200px; height: 120px; perspective: 600px; }  /* 3D chuqurlik */
  .karta {
    position: relative; width: 100%; height: 100%;
    transform-style: preserve-3d;
    transition: transform .5s;
  }
  .sahna:hover .karta, .sahna:focus .karta { transform: rotateY(180deg); }
  .tomon {
    position: absolute; inset: 0;
    display: flex; justify-content: center; align-items: center;
    color: white; font-size: 1.4rem;
    backface-visibility: hidden;      /* orqasi ko'rinmasin */
  }
  .old { background: #0b5563; }
  .orqa { background: #b8430a; transform: rotateY(180deg); }
</style>
<div class="sahna" tabindex="0">
  <div class="karta">
    <div class="tomon old">apple</div>
    <div class="tomon orqa">olma</div>
  </div>
</div>`, note: "Orqa tomon oldindan 180 darajaga burib qo'yilgan. Karta burilganda u to'g'ri holatga keladi." }
  ],
  homework: {
    task: "Bu oyning yakuniy loyihasi: shaxsiy saytingni kamida uch sahifaga bo'l (bosh sahifa, ishlarim, aloqa). Bir oyda o'rgangan hamma narsani ishlat.",
    checklist: ["Uch sahifa bir-biriga bog'langan, joriy sahifa menyuda ajratilgan", "Umumiy style.css, ranglar :root da", "Sahifa ichidagi bo'limga havola va \"Tepaga\" havolasi bor", "Har button da type yozilgan", "Kartalarda transition va transform bor", "Checkbox yoki radio o'z rangingda", "Validator xato ko'rsatmaydi"]
  },
  quiz: [
    { q: "transition qayerga yoziladi?", options: [["Elementning oddiy holatiga", "Shunda borish ham, qaytish ham silliq bo'ladi."], [":hover ichiga", "Bunda sichqoncha ketganda birdan sakraydi."], ["Ota elementga", "transition otadan o'tmaydi."]], answer: 0 },
    { q: "Form ichidagi [[<button>Ko'rsatish</button>]] bosilsa nima bo'ladi?", options: [["Forma yuboriladi", "type yozilmasa, submit hisoblanadi."], ["Hech narsa", "Buning uchun type=\"button\" kerak."], ["Maydonlar tozalanadi", "Buni type=\"reset\" qiladi."]], answer: 0 },
    { q: "Nega surish uchun left emas, translate yaxshiroq?", options: [["Sahifa qayta hisoblanmaydi, silliqroq ishlaydi", "transform qo'shni elementlarga ta'sir qilmaydi."], ["left eskirgan", "left eskirmagan, joylash uchun kerak."], ["translate kamroq harf", "Gap ishlash tezligida."]], answer: 0 },
    { q: "[[<a href=\"#narx\">]] qayerga olib boradi?", options: [["Shu sahifadagi id=\"narx\" elementga", "# sahifa ichidagi manzilni bildiradi."], ["class=\"narx\" elementga", "class bilan bog'lanmaydi."], ["narx.html sahifasiga", "Buning uchun fayl nomini yozish kerak."]], answer: 0 },
    { q: "datalist va select farqi?", options: [["datalist da ro'yxatda yo'q qiymatni ham yozish mumkin", "U faqat taklif beradi."], ["datalist bir nechta tanlashga imkon beradi", "Buning uchun select multiple yoki checkbox kerak."], ["Farqi yo'q", "select da faqat berilgan variantlar tanlanadi."]], answer: 0 }
  ],
  recap: "Birinchi oy tugadi. Endi bir necha sahifali, bezatilgan va harakatli sayt yasay olasan. Animatsiyada transform va opacity ni afzal ko'r, transition ni oddiy holatga yoz.",
  links: [["MDN: transition", "https://developer.mozilla.org/en-US/docs/Web/CSS/transition"], ["MDN: transform", "https://developer.mozilla.org/en-US/docs/Web/CSS/transform"], ["MDN: datalist", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist"], ["VS Code: snippetlar", "https://code.visualstudio.com/docs/editing/userdefinedsnippets"]],
  terms: [["transition", "Ikki holat orasida silliq o'tish."], ["transform", "Elementni surish, burish, kattalashtirish."], ["translate", "Surish funksiyasi."], ["scale", "Kattalashtirish yoki kichraytirish funksiyasi."], ["datalist", "Matn maydoniga takliflar ro'yxati."], ["accent-color", "Checkbox va radio rangini beradigan xususiyat."], ["snippet", "Qisqartmadan chiqadigan tayyor kod shabloni."], ["nisbiy yo'l", "Joriy faylga nisbatan yozilgan manzil."], ["prefers-reduced-motion", "Foydalanuvchi harakatni kamaytirishni so'raganini bildiradigan sozlama."]]
}
);
