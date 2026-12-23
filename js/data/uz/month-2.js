/* 2-OY darslari. Matn ichida: [[kod]] kod ko'rinishi, **matn** qalin. */
window.COURSE.push(
{
  id: "2-1",
  month: 2,
  day: 1,
  duration: "80 daqiqa",
  title: "Git va GitHub",
  summary: "Kodingni yo'qolmaydigan qilib saqlaysan va birinchi loyihangni internetga chiqarasan.",
  goals: [
    "Git va GitHub farqini tushuntirasan",
    "Git ni o'rnatib, sozlaysan",
    "add, commit, push zanjirini bajarasan",
    "Loyihangni GitHubga joylaysan"
  ],
  sections: [
    {
      title: "Git nima",
      body: `Git — fayllar tarixini saqlaydigan dastur. Har bir saqlangan holat **commit** deyiladi: unda nima o'zgargani, kim va qachon o'zgartirgani yoziladi.

Git ning papkani kuzatib turadigan ombori **repository** (qisqacha repo) deyiladi. U loyiha ichidagi yashirin [[.git]] papkasida turadi.`,
      analogy: `Kompyuter o'yinidagi "saqlash nuqtasi" kabi: xato qilsang, oxirgi saqlangan joyga qaytasan.`,
      why: "[[loyiha-oxirgi.zip]], [[loyiha-eng-oxirgi-2.zip]] kabi nusxalar o'rniga bitta toza tarix bo'ladi. Kecha ishlagan kod bugun buzilsa, farqini darhol ko'rasan.",
      code: `# Versiyani tekshirish: o'rnatilganmi?
git --version

# Bir marta sozlanadi: commitlar shu ism bilan yoziladi
git config --global user.name "Aziza Karimova"
git config --global user.email "aziza@example.com"

# Yangi repo
cd mening-saytim
git init`,
      lang: "bash",
      result: `git version 2.47.0
Initialized empty Git repository in /mening-saytim/.git/`,
      mistake: {
        lang: "bash",
        bad: `# ish stolida turib
git init`,
        good: `cd mening-saytim
git init`,
        why: "git init qaysi papkada yozilsa, o'sha papka kuzatiladi. Ish stolida yozsang, hamma shaxsiy fayling repoga tushadi. Avval [[pwd]] bilan qayerda turganingni tekshir."
      }
    },
    {
      title: "GitHub nima va Gitdan farqi",
      body: `GitHub — Git repolarini internetda saqlaydigan sayt. Git kompyuteringda, internetsiz ham ishlaydi. GitHub esa nusxani saqlaydi, jamoaga ko'rsatadi va muhokama joyini beradi.

Internetdagi nusxa **remote** (uzoqdagi repo) deyiladi, odatdagi nomi — [[origin]].`,
      analogy: "Git — kundalik daftaring. GitHub — shu daftar nusxasi turadigan kutubxona: uyda daftaring yo'qolsa ham, kutubxonadan olasan, do'stlaring ham o'qiy oladi.",
      why: "Ish beruvchi ko'pincha GitHub profilingni ko'radi. Kompyutering buzilsa ham kod saqlanib qoladi, ikki kishi bir loyihada ishlay oladi.",
      code: `Git                          GitHub
dastur, kompyuterda          sayt, internetda
commit, branch, merge        repo sahifasi, Issues, Pull request
internetsiz ishlaydi         internet kerak
o'xshashi: Mercurial         o'xshashi: GitLab, Bitbucket`,
      lang: "text",
      illustration: "git-vs-github",
      mistake: {
        lang: "text",
        bad: `"GitHub ga commit qildim"`,
        good: `"Commit qildim va GitHub ga push qildim"`,
        why: "commit faqat kompyuteringda saqlanadi. GitHubda ko'rinishi uchun alohida [[git push]] kerak."
      }
    },
    {
      title: "Asosiy buyruqlar",
      body: `- [[git status]] — nima o'zgargan, nima tayyor
- [[git add fayl]] — faylni commitga tanlash, [[git add .]] — hammasini
- [[git commit -m "xabar"]] — saqlash
- [[git log --oneline]] — qisqa tarix

Tanlangan fayllar turadigan joy **staging area** (tayyorlov maydoni) deyiladi.`,
      analogy: "Pochtadan jo'natma: narsalarni qutiga solasan (add), qutini yopib yorliq yozasan (commit), kuryerga berasan (push).",
      why: `Har mantiqiy ishdan keyin commit qil: "menyu tayyor", "forma xatosi tuzatildi". Kuniga bitta ulkan commitdan ko'ra beshta kichigi foydaliroq.`,
      code: `git status
git add index.html css/style.css
git commit -m "Bosh sahifaga menyu qo'shildi"
git log --oneline`,
      lang: "bash",
      result: `On branch main
Changes not staged for commit:
        modified:   index.html
        modified:   css/style.css

[main 3f2a91c] Bosh sahifaga menyu qo'shildi
 2 files changed, 34 insertions(+), 5 deletions(-)

3f2a91c (HEAD -> main) Bosh sahifaga menyu qo'shildi
a81d0e4 Birinchi sahifa`,
      illustration: "git-flow",
      mistake: {
        lang: "bash",
        bad: `git commit -m "ozgartirdim"
git commit -m "yana"`,
        good: `git commit -m "Aloqa formasiga telefon maydoni qo'shildi"`,
        why: `Xabar "nima qilindi?" degan savolga javob bersin. Olti oydan keyin "yana" degan so'z senga hech narsa demaydi.`
      }
    },
    {
      title: "Loyihani GitHubga joylash",
      body: `GitHubda "New repository" bosib, bo'sh repo ochasan (README qo'shma). Keyin kompyuterdagi repo shu manzilga ulanadi va yuboriladi.

[[git push -u origin main]] dagi [[-u]] manzilni eslab qoladi, keyingi safar faqat [[git push]] yetadi.`,
      analogy: `Yangi uy manzilini telefoningga saqlaysan: birinchi marta to'liq yozasan, keyin faqat "uyga" deysan.`,
      why: "Bir marta ulaysan, keyin har ish kunining oxirida push qilasan. Kirishda parol emas, brauzer orqali ruxsat yoki **token** (maxsus kalit) so'raladi.",
      code: `git remote add origin https://github.com/FOYDALANUVCHI/mening-saytim.git
git branch -M main
git push -u origin main`,
      lang: "bash",
      result: `Enumerating objects: 8, done.
Writing objects: 100% (8/8), 4.21 KiB, done.
To https://github.com/FOYDALANUVCHI/mening-saytim.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.`,
      mistake: {
        lang: "bash",
        bad: `git add .
git commit -m "Hammasi"   # ichida parollar.txt ham bor edi
git push`,
        good: `echo "parollar.txt" >> .gitignore
git add .
git status                 # nima ketayotganini ko'r
git commit -m "Aloqa sahifasi qo'shildi"`,
        why: "GitHubga tushgan parolni keyin o'chirsang ham, u tarixda qoladi. Bunday parolni darhol almashtir. [[.gitignore]] ni 12-darsda to'liq o'rganasan."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "bash",
      task: "Yangi papkada repo och, bitta fayl qo'sh va commit qil. Keyin tarixni bir qatorda ko'r.",
      solution: `mkdir mashq && cd mashq
git init
echo "Salom" > a.txt
git add a.txt
git commit -m "a.txt qo'shildi"
git log --oneline`
    },
    {
      level: "O'rta",
      lang: "bash",
      task: "Ikki faylni o'zgartirding, lekin faqat bittasini commit qilmoqchisan. Adashib ikkalasini ham add qilding. Nima qilasan?",
      solution: `git add .
git restore --staged style.css     # style.css ni tayyorlovdan chiqaradi
git status                         # endi faqat index.html tayyor
git commit -m "Sarlavha tuzatildi"`,
      note: "[[restore --staged]] fayldagi o'zgarishni o'chirmaydi, faqat tanlovdan chiqaradi."
    },
    {
      level: "Qiyin",
      lang: "bash",
      task: "Oxirgi commit xabarida imlo xatosi bor va bitta faylni unutgansan. Hali push qilmagansan. Yangi commit ochmasdan tuzat.",
      solution: `git add unutilgan.css
git commit --amend -m "Menyu va uning stillari qo'shildi"`,
      note: "[[--amend]] oxirgi commitni qayta yozadi. Push qilingan commitda ishlatma: boshqalarning tarixi seniki bilan mos kelmay qoladi."
    }
  ],
  homework: {
    task: "1-oydagi shaxsiy saytingni GitHubga joyla va kamida 4 ta mazmunli commit qil.",
    checklist: [
      "Git ismi va emaili sozlangan",
      "Repo GitHubda ochiq (public)",
      "Kamida 4 ta commit, har birining xabari tushunarli",
      `[[git status]] "nothing to commit" deydi`,
      "Repoda parol yoki shaxsiy fayl yo'q"
    ]
  },
  quiz: [
    {
      q: "Git va GitHub farqi nima?",
      options: [
        ["Git tarixni saqlaydigan dastur, GitHub uning internetdagi joyi", "Git internetsiz ham ishlaydi."],
        ["Ikkalasi bitta narsa", "GitHubsiz ham Git ishlatish mumkin."],
        ["GitHub kod muharriri", "Muharrir VS Code, GitHub esa saqlash xizmati."]
      ],
      answer: 0
    },
    {
      q: "[[git add]] nima qiladi?",
      options: [
        ["O'zgarishni keyingi commitga tanlaydi", "Fayl staging area ga o'tadi."],
        ["Faylni GitHubga yuboradi", "Yuboradigan buyruq [[git push]]."],
        ["Yangi fayl yaratadi", "Fayl allaqachon bor bo'lishi kerak."]
      ],
      answer: 0
    },
    {
      q: "commit qilding, GitHubda ko'rinmayapti. Nega?",
      options: [
        ["push qilinmagan", "commit faqat kompyuterda saqlanadi."],
        ["Internet sekin", "Kutish yordam bermaydi, buyruq kerak."],
        ["Commit xabari qisqa", "Xabar uzunligi ta'sir qilmaydi."]
      ],
      answer: 0
    },
    {
      q: "Yaxshi commit xabari qaysi?",
      options: [
        ["Savat tugmasidagi xato tuzatildi", "Nima qilinganini aniq aytadi."],
        ["fix", "Nimani tuzatgani noma'lum."],
        ["23-dekabr", "Sana commitda o'zi yoziladi."]
      ],
      answer: 0
    },
    {
      q: "[[origin]] nima?",
      options: [
        ["Uzoqdagi reponing odatiy nomi", "[[git remote add origin ...]] bilan berasan."],
        ["Birinchi commit", "Birinchi commit root-commit deyiladi."],
        ["Asosiy branch", "Uning nomi odatda main."]
      ],
      answer: 0
    }
  ],
  recap: "Zanjirni yodla: add → commit → push. Commit kompyuterda, push GitHubga. Kichik va mazmunli commitlar qil.",
  links: [
    ["Git rasmiy kitobi", "https://git-scm.com/book/en/v2"],
    ["GitHub Docs: boshlash", "https://docs.github.com/en/get-started"],
    ["Git ni yuklab olish", "https://git-scm.com/downloads"]
  ],
  terms: [
    ["Git", "Fayllar tarixini saqlaydigan dastur."],
    ["GitHub", "Git repolarini internetda saqlaydigan xizmat."],
    ["repository (repo)", "Git kuzatadigan loyiha ombori."],
    ["commit", "Loyihaning saqlangan bitta holati."],
    ["staging area", "Keyingi commitga tanlangan o'zgarishlar turadigan joy."],
    ["push", "Commitlarni uzoqdagi repoga yuborish."],
    ["remote", "Internetdagi repo nusxasi."],
    ["token", "Parol o'rnida ishlatiladigan maxsus kalit."]
  ],
  sideBySide: {
    task: "Birinchi loyihani boshidan oxirigacha joylash. Buyruqlarni o'z terminalingda bajar va natijani solishtir.",
    code: `mkdir salom && cd salom
git init -b main
echo "<h1>Salom</h1>" > index.html
git add .
git commit -m "Birinchi sahifa"
git remote add origin https://github.com/SEN/salom.git
git push -u origin main`,
    lang: "bash",
    result: `Initialized empty Git repository
[main (root-commit) 9c1e2ab] Birinchi sahifa
 1 file changed, 1 insertion(+)
 create mode 100644 index.html
 * [new branch]      main -> main`
  }
},

{
  id: "2-2",
  month: 2,
  day: 2,
  duration: "80 daqiqa",
  title: "BEM va Netlify",
  summary: "Class nomlarini tartibga solasan, birovning loyihasini yuklab olasan va saytingni hammaga ochasan.",
  goals: [
    "Repo ni clone qilasan",
    "Class nomini BEM bo'yicha yozasan",
    "Element va modifier farqini aytasan",
    "Saytni Netlify ga joylaysan"
  ],
  sections: [
    {
      title: "git clone",
      body: "[[git clone]] — GitHubdagi repo ni to'liq tarixi bilan kompyuterga nusxalash. U papkani o'zi yaratadi va [[origin]] ni ham ulab qo'yadi.",
      analogy: "Kutubxonadan kitobning to'liq nusxasini olish: faqat oxirgi sahifani emas, hamma bobini.",
      why: "Jamoaga qo'shilganda, boshqa kompyuterga o'tganda yoki ochiq loyihani o'rganmoqchi bo'lganda kerak. Bir marta clone qilasan, keyingi yangiliklarni [[git pull]] bilan olasan.",
      code: `git clone https://github.com/SEN/mening-saytim.git
cd mening-saytim
code .          # VS Code da ochadi`,
      lang: "bash",
      result: `Cloning into 'mening-saytim'...
Receiving objects: 100% (42/42), done.`,
      mistake: {
        lang: "bash",
        bad: `cd mening-saytim
git init
git clone https://github.com/SEN/mening-saytim.git`,
        good: `git clone https://github.com/SEN/mening-saytim.git
cd mening-saytim`,
        why: "clone dan oldin git init kerak emas. Aks holda repo ichida repo paydo bo'ladi."
      }
    },
    {
      title: "BEM: Block, Element, Modifier",
      body: `BEM — class nomlash kelishuvi. **Block** — mustaqil bo'lak: [[card]]. **Element** — blokning qismi, ikki pastki chiziq bilan: [[card__title]]. **Modifier** — turi yoki holati, ikki chiziqcha bilan: [[card--big]].

Modifier yolg'iz yozilmaydi, asosiy class bilan birga turadi: [[class="card card--big"]].`,
      analogy: "Mashina: block — mashina, element — mashina__eshik, modifier — mashina--qizil. Eshikni ko'rganda qaysi buyumniki ekani nomidan ma'lum.",
      why: "Katta loyihada ikki kishi [[.title]] deb yozsa, stillar to'qnashadi. BEM nomi takrorlanmaydi va hamma selector bitta class bo'lgani uchun kuchlari teng bo'ladi.",
      code: `<style>
  .card { width: 220px; padding: 16px; border: 1px solid #ccc; }
  .card__title { margin: 0 0 8px; }
  .card__btn { border: 0; padding: 8px 14px; background: #e9eef0; }
  .card__btn--main { background: #b3195f; color: white; }   /* turi */
  .card--active { border-color: #b3195f; }                  /* holati */
</style>

<article class="card card--active">
  <h3 class="card__title">HTML kursi</h3>
  <p class="card__text">12 ta dars</p>
  <button type="button" class="card__btn card__btn--main">Yozilish</button>
  <button type="button" class="card__btn">Batafsil</button>
</article>`,
      lang: "html",
      demo: true,
      illustration: "bem",
      mistake: {
        lang: "html",
        bad: `<div class="card__header__title">HTML</div>
<button class="card__btn--main">Yozilish</button>`,
        good: `<div class="card__title">HTML</div>
<button class="card__btn card__btn--main">Yozilish</button>`,
        why: "Element ichida element nomi yozilmaydi: hammasi blokka bog'lanadi. Modifier esa asosiy class siz qolsa, umumiy stillar yo'qoladi."
      }
    },
    {
      title: "Netlify ga deploy",
      body: `**Deploy** — saytni internetga joylash. **Hosting** — sayt fayllari turadigan doimiy server. Netlify — bepul boshlash mumkin bo'lgan hosting, manzil ham beradi: [[nom.netlify.app]].

Eng qulayi — GitHub repo ni ulash: har push dan keyin sayt o'zi yangilanadi.`,
      analogy: "Kitob yozib bo'lding (kod), nashriyotga topshirding (GitHub), do'kon peshtaxtasiga chiqdi (Netlify). Yangi nashr chiqsa, do'kon o'zi almashtiradi.",
      why: "Portfolio va mashq loyihalari uchun ideal. Ishga ariza berganda koddan tashqari ishlab turgan havolani ham ko'rsatasan.",
      code: `1. netlify.com ga GitHub hisobing bilan kir
2. "Add new project" > "Import an existing project" > GitHub
3. Repo ni tanla
4. Build command: bo'sh qoldir (oddiy HTML sayt uchun)
   Publish directory: . (nuqta: repo ning o'zi)
5. Deploy ni bos`,
      lang: "text",
      result: `Sayt bir daqiqa ichida ochiladi:
https://mening-saytim.netlify.app

Keyingi har bir "git push" saytni avtomatik yangilaydi.
Tugmalarning aniq nomi vaqt o'tishi bilan o'zgarishi mumkin.`,
      illustration: "deploy",
      mistake: {
        lang: "text",
        bad: `mening-saytim/
└── Asosiy.html`,
        good: `mening-saytim/
└── index.html`,
        why: "Server bosh sahifa sifatida [[index.html]] ni qidiradi. Topmasa, 404 chiqadi. Katta-kichik harf ham muhim: [[Img/]] va [[img/]] serverda ikki xil papka."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "html",
      task: "Menyu uchun BEM nomlarini yoz: blok, ro'yxat, band, havola va joriy sahifa havolasi.",
      solution: `<nav class="menu">
  <ul class="menu__list">
    <li class="menu__item"><a class="menu__link menu__link--active" href="index.html">Bosh sahifa</a></li>
    <li class="menu__item"><a class="menu__link" href="aloqa.html">Aloqa</a></li>
  </ul>
</nav>`
    },
    {
      level: "O'rta",
      lang: "css",
      task: "Shu CSS ni BEM ga o'tkaz: [[.xabar h4 {}]], [[.xabar .matn {}]], [[.xabar.qizil {}]], [[.xabar button.yopish {}]].",
      solution: `.message {
  padding: 12px;
}
.message__title {
  margin: 0;
}
.message__text {
  color: #444;
}
.message--error {
  border-color: crimson;
}
.message__close {
  float: right;
}`,
      note: `Hamma selector endi bitta class. Modifier nomi rangni ("qizil") emas, ma'noni ("error") aytadi.`
    },
    {
      level: "Qiyin",
      lang: "bash",
      task: "Do'stingning ochiq reposini clone qil, bitta xatoni tuzat va o'z GitHubingga alohida repo qilib yubor.",
      solution: `git clone https://github.com/DOST/sayt.git
cd sayt
git remote -v                          # origin do'stingnikiga qaragan
git remote set-url origin https://github.com/SEN/sayt.git
git add .
git commit -m "Aloqa havolasi tuzatildi"
git push -u origin main`,
      note: `Odatda buning uchun GitHubdagi "Fork" tugmasi ishlatiladi: u nusxani hisobingga bir bosishda oladi. Boshqaning kodini ishlatganda litsenziyasini ham tekshir.`
    }
  ],
  homework: {
    task: "Shaxsiy saytingdagi class nomlarini BEM ga o'tkaz va saytni Netlify ga joyla.",
    checklist: [
      "Har blokning o'z nomi bor",
      "Element ichida element ([[a__b__c]]) yo'q",
      "Modifier doim asosiy class bilan birga",
      "Sayt netlify.app manzilida ochiladi",
      "Yangi push dan keyin sayt o'zi yangilandi"
    ]
  },
  quiz: [
    {
      q: "Qaysi biri to'g'ri BEM elementi?",
      options: [
        ["[[card__title]]", "Blok nomi, ikki pastki chiziq, element nomi."],
        ["[[card--title]]", "Ikki chiziqcha modifierni bildiradi."],
        ["[[card-title]]", "Bitta chiziqcha faqat so'zlarni ajratadi."]
      ],
      answer: 0
    },
    {
      q: "Modifier qanday yoziladi?",
      options: [
        [`[[class="btn btn--big"]]`, "Asosiy class umumiy stilni, modifier farqini beradi."],
        [`[[class="btn--big"]]`, "Umumiy stil yo'qoladi."],
        [`[[class="big"]]`, "Qaysi blokniki ekani noma'lum."]
      ],
      answer: 0
    },
    {
      q: "[[git clone]] dan keyin [[git init]] kerakmi?",
      options: [
        ["Yo'q, repo tayyor keladi", "[[.git]] papkasi ham nusxalanadi."],
        ["Ha, har doim", "Bu ichma-ich repo muammosini keltiradi."],
        ["Faqat Windows da", "Tizimga bog'liq emas."]
      ],
      answer: 0
    },
    {
      q: "Netlify saytni qaysi fayldan ochadi?",
      options: [
        ["[[index.html]]", "Bu barcha serverlarda kelishilgan nom."],
        ["Birinchi alifbo bo'yicha fayldan", "Bunday qoida yo'q."],
        ["[[main.html]] dan", "Uni manzilga yozib ochish mumkin, lekin o'zi ochilmaydi."]
      ],
      answer: 0
    },
    {
      q: "BEM ning asosiy foydasi?",
      options: [
        ["Nomlar to'qnashmaydi va kod o'qilishi oson", "Class nomi qaysi blokniki ekanini aytadi."],
        ["Sayt tezroq yuklanadi", "Tezlikka deyarli ta'sir qilmaydi."],
        ["CSS yozish shart bo'lmaydi", "BEM faqat nomlash usuli."]
      ],
      answer: 0
    }
  ],
  recap: "BEM: blok, blok__element, blok--modifier. clone repo ni tarixi bilan oladi. Netlify GitHubga ulansa, har push saytni yangilaydi.",
  links: [
    ["BEM rasmiy sayti", "https://en.bem.info/methodology/"],
    ["Netlify hujjatlari", "https://docs.netlify.com/"],
    ["Git: clone", "https://git-scm.com/docs/git-clone"]
  ],
  terms: [
    ["clone", "Repo ni to'liq tarixi bilan kompyuterga nusxalash."],
    ["BEM", "Block, Element, Modifier: class nomlash kelishuvi."],
    ["modifier", "Blok yoki elementning turi yoki holati."],
    ["deploy", "Saytni internetga joylash."],
    ["hosting", "Sayt fayllari turadigan server xizmati."],
    ["fork", "Boshqaning reposidan o'z hisobingga nusxa olish."]
  ],
  playground: {
    task: "[[.profile]] bloki BEM da yozilgan. [[profile--dark]] modifierini HTML ga qo'sh, keyin CSS da unga to'q fon va oq matn ber.",
    html: `<div class="profile">
  <img class="profile__photo" src="avatar.jpg" alt="Aziza surati">
  <div>
    <h3 class="profile__name">Aziza</h3>
    <p class="profile__role">Front-end o'quvchi</p>
  </div>
</div>`,
    css: `.profile {
  display: flex;
  gap: 14px;
  align-items: center;
  width: 280px;
  padding: 14px;
  border: 1px solid #ccc;
}
.profile__photo {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
}
.profile__name { margin: 0; }
.profile__role { margin: 0; color: #666; }
.profile--dark {
}`
  }
},

{
  id: "2-3",
  month: 2,
  day: 3,
  duration: "90 daqiqa",
  title: "Sass: 1-qism",
  summary: "CSS ni o'zgaruvchi, ichma-ich yozish va alohida fayllar bilan tartibli yozasan.",
  goals: [
    "Sass, SCSS va Less farqini aytasan",
    "SCSS ni CSS ga aylantirasan",
    "Ichma-ich yozish va & belgisini ishlatasan",
    "Stillarni @use bilan fayllarga bo'lasan",
    "CSS bilan uchburchak chizasan"
  ],
  sections: [
    {
      title: "Sass, SCSS va Less",
      body: `**Preprocessor** — qulayroq tilda yozib, oddiy CSS olish vositasi. Eng mashhuri — Sass. Uning ikki yozuvi bor: eski [[.sass]] (qavssiz) va hozir hamma ishlatadigan [[.scss]] (CSS ga o'xshash).

Less — xuddi shunday boshqa vosita, o'zgaruvchisi [[@]] bilan yoziladi. Yangi loyihalarda kam uchraydi.`,
      analogy: "Qo'lyozma va bosma kitob: sen o'zingga qulay qo'lyozmada yozasan, bosmaxona uni o'quvchi o'qiydigan shaklga keltiradi.",
      why: `Avval [[node-sass]] paketi ishlatilar edi, u endi qo'llab-quvvatlanmaydi. Hozir rasmiy paket — [[sass]]. Yoki VS Code dagi "Live Sass Compiler" kengaytmasini o'rnatsang ham bo'ladi.`,
      code: `# Node.js o'rnatilgan bo'lishi kerak
npm install -g sass

# scss papkasini kuzatib, css ga yozib turadi
sass --watch scss:css`,
      lang: "bash",
      result: `Sass is watching for changes. Press Ctrl-C to stop.
Compiled scss/style.scss to css/style.css.`,
      illustration: "sass-compile",
      mistake: {
        lang: "html",
        bad: `<link rel="stylesheet" href="scss/style.scss">`,
        good: `<link rel="stylesheet" href="css/style.css">`,
        why: "Brauzer SCSS ni o'qimaydi. Sahifaga doim tayyor CSS ulanadi. CSS faylni qo'lda o'zgartirma ham: keyingi aylantirishda u qayta yoziladi."
      }
    },
    {
      title: "Ichma-ich yozish",
      body: "SCSS da ichki element qoidasini ota ichiga yozasan. Sass ularni zanjir selectorga aylantiradi.",
      analogy: "Papka ichida papka: qaysi fayl kimniki ekani joylashuvidan ko'rinadi.",
      why: "Bir blokning hamma stili bir joyda turadi. Lekin 3 qavatdan chuqur kirma: selector uzayib, kuchayib ketadi.",
      code: `.menu {
  display: flex;

  ul {
    margin: 0;
  }
  a {
    color: teal;
  }
}`,
      lang: "scss",
      result: `.menu {
  display: flex;
}
.menu ul {
  margin: 0;
}
.menu a {
  color: teal;
}`,
      mistake: {
        lang: "scss",
        bad: ".page { .main { .card { .title { a { color: red; } } } } }",
        good: ".card__link { color: red; }",
        why: "Birinchisi [[.page .main .card .title a]] ga aylanadi: juda kuchli va HTML ozgina o'zgarsa buziladi. BEM bilan ichma-ichlik deyarli kerak bo'lmaydi."
      }
    },
    {
      title: "& belgisi: before, after, hover, active",
      body: `[[&]] — "ota selectorning o'zi". Bo'sh joysiz yozilsa, nomga yopishadi: [[&:hover]], [[&::before]], [[&__title]], [[&--big]].`,
      analogy: `Hujjatdagi "yuqoridagi shaxs" degan ibora: ismni qayta yozmaysan, kim haqida gap ketayotgani ma'lum.`,
      why: "hover, active, before, after va BEM nomlari uchun har doim ishlatiladi.",
      code: `.btn {
  background: teal;

  &:hover { background: darkslategray; }
  &:active { transform: scale(.97); }
  &::before { content: "→ "; }

  &__icon { width: 20px; }
  &--big { font-size: 20px; }

  .dark & { background: black; }   // ota .dark ichida bo'lsa
}`,
      lang: "scss",
      result: `@charset "UTF-8";
.btn {
  background: teal;
}
.btn:hover {
  background: darkslategray;
}
.btn:active {
  transform: scale(0.97);
}
.btn::before {
  content: "→ ";
}
.btn__icon {
  width: 20px;
}
.btn--big {
  font-size: 20px;
}
.dark .btn {
  background: black;
}`,
      mistake: {
        lang: "scss",
        bad: `.btn {
  :hover { color: red; }
}`,
        good: `.btn {
  &:hover { color: red; }
}`,
        why: "& bo'lmasa, natija [[.btn :hover]] bo'ladi, ya'ni tugma **ichidagi** elementga hover. Bitta belgi ma'noni o'zgartiradi."
      }
    },
    {
      title: "$ o'zgaruvchilar",
      body: `Sass o'zgaruvchisi [[$]] bilan boshlanadi. U CSS ga aylantirish paytida qiymatiga almashtiriladi, brauzer uni ko'rmaydi.

CSS o'zgaruvchisi ([[--rang]]) esa brauzerda yashaydi va ish paytida o'zgara oladi.`,
      analogy: "$ — qolipga quyish: buyum tayyor bo'lgach, qolip kerak emas. -- esa sozlanadigan lampa: yonib turganda ham rangini o'zgartirasan.",
      why: "Tema almashtirish uchun CSS o'zgaruvchisi, media query o'lchami va hisob-kitob uchun Sass o'zgaruvchisi qulay: [[@media]] shartida [[var()]] ishlamaydi.",
      code: `$asosiy: #b3195f;
$masofa: 16px;

.card {
  padding: $masofa;
  border: 1px solid $asosiy;
  margin-bottom: $masofa * 2;
}`,
      lang: "scss",
      result: `.card {
  padding: 16px;
  border: 1px solid #b3195f;
  margin-bottom: 32px;
}`,
      mistake: {
        lang: "scss",
        bad: `.card { $rang: red; }
.btn { color: $rang; }`,
        good: `$rang: red;
.card { border-color: $rang; }
.btn { color: $rang; }`,
        why: "Blok ichida yaratilgan o'zgaruvchi faqat o'sha blokda ko'rinadi. Umumiysini fayl boshida yoz."
      }
    },
    {
      title: "Fayllarga bo'lish: @use",
      body: `Katta stil faylini bo'laklarga ajratasan. Pastki chiziq bilan boshlangan fayl ([[_rang.scss]]) **partial** (bo'lak) deyiladi: u alohida CSS ga aylanmaydi.

Avval bo'laklar [[@import]] bilan ulanar edi, u eskirgan. Hozir [[@use]]: o'zgaruvchi qaysi fayldan ekani nomida ko'rinadi: [[rang.$asosiy]].`,
      analogy: "Katta retseptlar kitobini boblarga bo'lish: sho'rvalar alohida, shirinliklar alohida. Bosh sahifada faqat mundarija.",
      why: "Kichik loyihada ham foydali: ranglar bir faylda, har blok o'z faylida. @use bitta faylni necha marta ulasang ham CSS ga bir marta chiqaradi.",
      code: `scss/
├── _rang.scss       $asosiy: #b3195f;
├── _card.scss       @use "rang";
│                    .card { color: rang.$asosiy; }
├── _menu.scss       .menu { display: flex; }
└── style.scss       @use "card";
                     @use "menu";`,
      lang: "text",
      result: `css/style.css:

.card { color: #b3195f; }
.menu { display: flex; }`,
      mistake: {
        lang: "scss",
        bad: `@import "rang";
.card { color: $asosiy; }`,
        good: `@use "rang";
.card { color: rang.$asosiy; }`,
        why: "@import hamma nomni umumiy qilib qo'yadi: ikki faylda [[$asosiy]] bo'lsa, qaysi biri ishlagani noma'lum. Sass uni kelajakda olib tashlashini e'lon qilgan. @use qatorlari fayl **boshida** turadi."
      }
    },
    {
      title: "CSS uchburchak",
      body: "Element eni va bo'yi 0 bo'lsa, qalin chegaralar uchburchaklarga aylanadi. Uchtasini shaffof qilsang, bittasi qoladi.",
      analogy: "Konvert orqasi: to'rtta qanot markazda uchrashadi. Uchtasini oynadan yasasang, faqat bittasi ko'rinadi.",
      why: "Tooltip va dropdown strelkasi shunday chiziladi. Zamonaviy muqobili — 8-darsda o'rgangan [[clip-path: polygon()]]. Chegara usulini tayyor kodda ko'p uchratasan.",
      code: `.strelka {
  width: 0;
  height: 0;
  border: 20px solid transparent;
  border-top-color: #b3195f;     /* pastga qaragan */
}
.bulut {
  position: relative;
  padding: 12px;
  margin-top: 16px;
  width: 200px;
  background: #b3195f;
  color: white;
}
.bulut::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 20px;
  border: 10px solid transparent;
  border-top-color: #b3195f;
}`,
      lang: "css",
      demoH: 215,
      demo: `<div class="strelka"></div><div class="bulut">Yangi xabar bor</div>`,
      illustration: "css-triangle",
      mistake: {
        lang: "css",
        bad: `.strelka {
  width: 40px;
  border-top: 20px solid red;
}`,
        good: `.strelka {
  width: 0;
  border: 20px solid transparent;
  border-top-color: red;
}`,
        why: "Eni 0 bo'lmasa, trapetsiya chiqadi. Yon chegaralar shaffof bo'lib tursin, aynan ular qiya chet hosil qiladi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "scss",
      task: "CSS ni SCSS ga o'tkaz: [[.nav {}]], [[.nav__link {}]], [[.nav__link:hover {}]], [[.nav__link--active {}]].",
      solution: `.nav {
  display: flex;

  &__link {
    color: gray;

    &:hover { color: black; }
    &--active { color: teal; }
  }
}`
    },
    {
      level: "O'rta",
      lang: "scss",
      task: "Ranglar va masofani o'zgaruvchiga chiqar, kartada va tugmada ishlat. Tugma masofasi kartanikidan ikki baravar kichik bo'lsin.",
      solution: `$asosiy: #b3195f;
$masofa: 24px;

.card {
  padding: $masofa;
  border-top: 4px solid $asosiy;
}
.btn {
  padding: $masofa * .5;
  background: $asosiy;
}`
    },
    {
      level: "Qiyin",
      lang: "css",
      task: `Faqat CSS bilan o'ngga qaragan "keyingi" strelkasini yasa: ichi bo'sh, chiziqdan iborat (uchburchak emas).`,
      solution: `.keyingi {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-top: 3px solid currentColor;
  border-right: 3px solid currentColor;
  transform: rotate(45deg);
}`,
      note: "Kvadratning ikki tomoni chiziladi va 45 darajaga buriladi. Rang currentColor, ya'ni matn rangiga ergashadi."
    }
  ],
  homework: {
    task: "Shaxsiy saytingni SCSS ga o'tkaz: ranglar, umumiy, menyu, karta va forma alohida fayllarda.",
    checklist: [
      "[[sass]] paketi yoki Live Sass Compiler ishlayapti",
      "Kamida 4 ta partial fayl bor",
      "@use ishlatilgan, @import yo'q",
      "Ichma-ichlik 3 qavatdan oshmaydi",
      "HTML ga .css ulangan, .scss emas"
    ]
  },
  quiz: [
    {
      q: "Brauzerga qaysi fayl ulanadi?",
      options: [
        ["[[style.css]]", "Sass aylantirgan tayyor fayl."],
        ["[[style.scss]]", "Brauzer uni tushunmaydi."],
        ["Ikkalasi", "SCSS keraksiz yuk bo'ladi."]
      ],
      answer: 0
    },
    {
      q: "[[.btn { &:hover {} }]] nimaga aylanadi?",
      options: [
        ["[[.btn:hover]]", "& ota selector o'rnini bosadi."],
        ["[[.btn :hover]]", "Bu & siz yozilganda chiqadi."],
        ["[[&:hover]]", "Oddiy CSS da & boshqa ma'noda, Sass uni almashtiradi."]
      ],
      answer: 0
    },
    {
      q: "Hozir fayllar qaysi buyruq bilan ulanadi?",
      options: [
        ["[[@use]]", "Nomlar alohida guruhda qoladi."],
        ["[[@import]]", "Bu eskirgan usul."],
        ["[[@link]]", "Bunday buyruq yo'q."]
      ],
      answer: 0
    },
    {
      q: "Tema almashtirish uchun qaysi o'zgaruvchi mos?",
      options: [
        ["CSS o'zgaruvchisi [[--rang]]", "U brauzerda ish paytida o'zgaradi."],
        ["Sass o'zgaruvchisi [[$rang]]", "U aylantirish paytida yo'qoladi."],
        ["Farqi yo'q", "Farqi qachon ishlashida."]
      ],
      answer: 0
    },
    {
      q: "Fayl nomi nega [[_]] bilan boshlanadi?",
      options: [
        ["Alohida CSS faylga aylanmasligi uchun", "Bunday fayl partial deyiladi."],
        ["Yashirin bo'lishi uchun", "Yashirin fayl nuqta bilan boshlanadi."],
        ["Tezroq o'qilishi uchun", "Tezlikka aloqasi yo'q."]
      ],
      answer: 0
    }
  ],
  recap: "SCSS yozasan, brauzer CSS oladi. & ota selectorni, $ o'zgaruvchini bildiradi. Fayllarni @use bilan ula va chuqur ichma-ichlikdan qoch.",
  links: [
    ["Sass qo'llanmasi", "https://sass-lang.com/guide/"],
    ["Sass: @use", "https://sass-lang.com/documentation/at-rules/use/"],
    ["Sass o'rnatish", "https://sass-lang.com/install/"]
  ],
  terms: [
    ["preprocessor", "Qulay tilni oddiy CSS ga aylantiradigan vosita."],
    ["Sass / SCSS", "Eng mashhur CSS preprocessor va uning yozuvi."],
    ["Less", "Sass ga o'xshash boshqa preprocessor."],
    ["partial", "Pastki chiziq bilan boshlangan, alohida aylanmaydigan Sass fayl."],
    ["@use", "Sass faylni ulashning zamonaviy usuli."],
    ["nesting", "Qoidalarni ichma-ich yozish."]
  ],
  playground: {
    task: "Zamonaviy brauzerlar ichma-ich yozishni Sass siz ham tushunadi, shuning uchun bu yerda sinab ko'rish mumkin. [[&:hover]] rangini o'zgartir va [[&--kichik]] o'rniga alohida [[.btn--kichik]] nega yozilganini o'yla (brauzer [[&--]] ni bilmaydi, u faqat Sass da bor).",
    html: `<div class="panel">
  <p>Panel ichidagi matn</p>
  <button class="btn" type="button">Oddiy</button>
  <button class="btn btn--kichik" type="button">Kichik</button>
</div>`,
    h: 180,
    css: `.panel {
  padding: 16px;
  background: #fbe3ee;

  p { margin-top: 0; }
}
.btn {
  border: 0;
  padding: 12px 18px;
  background: #b3195f;
  color: white;

  &:hover { background: #7d0f41; }
  &::before { content: "★ "; }
}
.btn--kichik { padding: 6px 10px; }`
  }
},

{
  id: "2-4",
  month: 2,
  day: 4,
  duration: "80 daqiqa",
  title: "Sass: 2-qism va modal oyna",
  summary: "Takrorlanadigan stillarni qolipga aylantirasan va o'rganganlaring bilan modal oyna yasaysan.",
  goals: [
    "% placeholder va @extend ni ishlatasan",
    "Parametrli @mixin yozasan",
    "Sass da hisob-kitob qilasan",
    "Modal oynani noldan yig'asan"
  ],
  sections: [
    {
      title: "% placeholder va @extend",
      body: "Placeholder ([[%nom]]) — CSS ga o'zi chiqmaydigan tayyor qolip. [[@extend %nom]] yozilgan joyda ishlaydi: Sass shu selectorlarni bitta qoidaga birlashtiradi.",
      analogy: `Shartnoma namunasi: o'zi hech narsa emas, lekin har kim "namunaga muvofiq" deb unga qo'shiladi.`,
      why: "Bir necha element **aynan bir xil** asosga ega bo'lsa: hamma tugma, hamma karta. Natijada CSS qisqa chiqadi.",
      code: `%tugma {
  border: 0;
  padding: 10px 18px;
  border-radius: 6px;
}
.saqlash {
  @extend %tugma;
  background: teal;
}
.bekor {
  @extend %tugma;
  background: lightgray;
}`,
      lang: "scss",
      result: `.bekor, .saqlash {
  border: 0;
  padding: 10px 18px;
  border-radius: 6px;
}

.saqlash {
  background: teal;
}

.bekor {
  background: lightgray;
}`,
      mistake: {
        lang: "scss",
        bad: `.saqlash { padding: 10px; }
.bekor { @extend .saqlash; }`,
        good: `%tugma { padding: 10px; }
.saqlash { @extend %tugma; }
.bekor { @extend %tugma; }`,
        why: "Oddiy class ni extend qilsang, uning boshqa joydagi hamma qoidalari ham ergashib keladi. Placeholder faqat shu maqsad uchun yozilgani sababli xavfsiz."
      }
    },
    {
      title: "@mixin",
      body: `Mixin — nomlangan qoidalar to'plami, parametr ham oladi. [[@mixin]] bilan yaratasan, [[@include]] bilan qo'yasan.

[[@content]] esa mixin ichiga tashqaridan blok berishga imkon beradi, media query lar uchun qulay.`,
      analogy: `Kofe apparati: tugmani bosasan va "katta, shakarsiz" deysan. Amal bir xil, natija aytganingga qarab o'zgaradi.`,
      why: "Qiymati **har joyda boshqacha** bo'lgan takrorlar uchun: turli rangdagi tugma, turli o'lchamdagi doira. Parametr kerak bo'lmasa, placeholder yetadi.",
      code: `@mixin tugma($rang, $matn: white) {   // $matn ning standart qiymati bor
  background: $rang;
  color: $matn;
  &:hover { background: color-mix(in srgb, $rang, black 15%); }
}
@mixin telefon {
  @media (max-width: 600px) { @content; }
}

.sotib { @include tugma(teal); }
.eslatma { @include tugma(gold, black); }
.menu {
  display: flex;
  @include telefon { display: none; }
}`,
      lang: "scss",
      result: `.sotib {
  background: teal;
  color: white;
}
.sotib:hover {
  background: color-mix(in srgb, teal, black 15%);
}

.eslatma {
  background: gold;
  color: black;
}
.eslatma:hover {
  background: color-mix(in srgb, gold, black 15%);
}

.menu {
  display: flex;
}
@media (max-width: 600px) {
  .menu {
    display: none;
  }
}`,
      illustration: "extend-mixin",
      mistake: {
        lang: "scss",
        bad: `@mixin markaz { display: flex; justify-content: center; }
.a { markaz(); }`,
        good: `@mixin markaz { display: flex; justify-content: center; }
.a { @include markaz; }`,
        why: "Mixin faqat [[@include]] bilan chaqiriladi."
      }
    },
    {
      title: "Matematik amallar",
      body: `Sass [[+]], [[-]], [[*]] amallarini bajaradi. Bo'lish uchun [[math.div()]] ishlatiladi: [[/]] belgisi CSS da boshqa ma'noga ham ega ([[font: 16px/1.5]]).

[[math]] — Sass ning tayyor moduli, uni [[@use "sass:math"]] bilan ulaysan.`,
      analogy: `Kalkulyatorli chizg'ich: "640 dan uchtaga bo'l" desang, javobni o'zi yozib qo'yadi.`,
      why: "Foizli ustunlar, px dan rem ga o'tkazish uchun. Turli birliklar aralashsa ([[100% - 20px]]), Sass hisoblay olmaydi: buni brauzerda ishlaydigan [[calc()]] qiladi.",
      code: `@use "sass:math";

@function rem($px) {              // o'z funksiyang
  @return math.div($px, 16px) * 1rem;
}
.ustun {
  width: math.div(100%, 3);
  padding: 8px * 2;
  font-size: rem(24px);
  height: calc(100vh - 60px);     // birlik har xil: calc
}`,
      lang: "scss",
      result: `.ustun {
  width: 33.3333333333%;
  padding: 16px;
  font-size: 1.5rem;
  height: calc(100vh - 60px);
}`,
      mistake: {
        lang: "scss",
        bad: ".a { width: 100% / 3; }",
        good: `@use "sass:math";
.a { width: math.div(100%, 3); }`,
        why: "[[/]] bilan bo'lish eskirgan va yangi versiyalarda bo'lish sifatida ishlamaydi."
      }
    },
    {
      title: "Amaliyot: modal oyna",
      body: `Modal — sahifa ustida ochiladigan va e'tiborni talab qiladigan oyna. Uch qismi bor: parda, oyna, yopish tugmasi.

Bu yerda uni [[:target]] bilan ochamiz: manzildagi [[#]] bilan bir xil id li element shu holatga o'tadi. 3-oyda JavaScript bilan, HTML ning tayyor [[<dialog>]] tegi orqali yasaysan.`,
      analogy: "Sahna oldiga tushirilgan parda va uning oldida turgan boshlovchi: orqadagi dekoratsiya bor, lekin hozir hamma unga qaraydi.",
      why: "Tasdiqlash, kirish formasi, rasmni kattalashtirish uchun. Ko'p ishlatma: har qadamda chiqadigan oyna jahlni chiqaradi.",
      code: `%markaz { display: flex; justify-content: center; align-items: center; }

.modal {
  @extend %markaz;
  position: fixed;
  inset: 0;
  background: rgb(0 0 0 / 55%);
  opacity: 0;
  visibility: hidden;
  transition: opacity .2s, visibility .2s;

  &:target,
  &--ochiq { opacity: 1; visibility: visible; }

  &__box {
    position: relative;
    width: min(320px, 90%);
    padding: 24px;
    background: white;
  }
  &__close { position: absolute; top: 8px; right: 12px; }
}`,
      lang: "scss",
      demoH: 220,
      demo: {
        html: `<p>Orqadagi sahifa matni.</p>
<div class="modal modal--ochiq"><div class="modal__box" role="dialog" aria-label="Obuna"><a class="modal__close" href="#" aria-label="Yopish">✕</a><strong>Obuna bo'lish</strong><p>Yangi darslar haqida xabar beramiz.</p></div></div>`,
        css: `.modal {
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s, visibility 0.2s;
}
.modal:target, .modal--ochiq {
  opacity: 1;
  visibility: visible;
}
.modal__box {
  position: relative;
  width: min(320px, 90%);
  padding: 24px;
  background: white;
}
.modal__close {
  position: absolute;
  top: 8px;
  right: 12px;
}`
      },
      illustration: "modal-layers",
      mistake: {
        lang: "css",
        bad: `.modal { opacity: 0; }
/* ko'rinmaydi, lekin sahifani bosib bo'lmay qoldi */`,
        good: `.modal {
  opacity: 0;
  visibility: hidden;
}`,
        why: "Shaffof parda baribir butun ekranni qoplab, bosishni to'sadi. visibility hidden uni bosilmaydigan qiladi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "scss",
      task: "Istalgan o'lchamdagi doira yasaydigan mixin yoz va avatar (64px) hamda nuqta (10px) uchun ishlat.",
      solution: `@mixin doira($olcham) {
  width: $olcham;
  height: $olcham;
  border-radius: 50%;
}
.avatar { @include doira(64px); }
.nuqta { @include doira(10px); }`
    },
    {
      level: "O'rta",
      lang: "scss",
      task: "Uchta kartaning umumiy asosini placeholder ga, rangini mixin ga chiqar.",
      solution: `%karta {
  padding: 20px;
  border: 1px solid;
}
@mixin rang($r) {
  border-color: $r;
  h3 { color: $r; }
}
.karta-html { @extend %karta; @include rang(#b8430a); }
.karta-css { @extend %karta; @include rang(#1c55b8); }
.karta-js { @extend %karta; @include rang(#7c5b00); }`
    },
    {
      level: "Qiyin",
      lang: "scss",
      task: "Ranglar ro'yxatidan (map) aylanib, har biri uchun [[.btn--nom]] class ini avtomatik yarat.",
      solution: `$ranglar: (
  "saqlash": teal,
  "ochirish": crimson,
  "eslatma": goldenrod
);

@each $nom, $rang in $ranglar {
  .btn--#{$nom} {
    background: $rang;
  }
}`,
      note: "[[@each]] ro'yxat bo'ylab yuradi, [[#{$nom}]] o'zgaruvchini selector nomiga qo'yadi. Yangi tugma uchun ro'yxatga bitta qator qo'shasan."
    }
  ],
  homework: {
    task: `Saytingga "Loyiha haqida" modal oynasini qo'sh. Tugmalar uchun mixin, umumiy qismlar uchun placeholder yoz.`,
    checklist: [
      "Kamida bitta placeholder va ikkita mixin bor",
      "Bitta mixin parametr oladi",
      "math.div yoki o'z funksiyang ishlatilgan",
      "Modal yopiq paytda orqadagi sahifa bosiladi",
      "Yopish tugmasida aria-label bor"
    ]
  },
  quiz: [
    {
      q: "Placeholder CSS faylda ko'rinadimi?",
      options: [
        ["Yo'q, faqat uni extend qilganlar chiqadi", "U qolip, tayyor class emas."],
        ["Ha, [[%tugma]] nomi bilan", "CSS da bunday selector ishlamaydi."],
        ["Faqat izoh sifatida", "Hech qanday ko'rinishda chiqmaydi."]
      ],
      answer: 0
    },
    {
      q: "Har tugmaning rangi har xil. Nima qulay?",
      options: [
        ["Parametrli mixin", "Rangni argument qilib berasan."],
        ["Placeholder", "Placeholder parametr olmaydi."],
        ["Har birini qo'lda yozish", "Takror ko'payadi, DRY buziladi."]
      ],
      answer: 0
    },
    {
      q: "100% ni 3 ga bo'lish uchun nima yozasan?",
      options: [
        ["[[math.div(100%, 3)]]", "Hozirgi to'g'ri usul."],
        ["[[100% / 3]]", "Eskirgan."],
        ["[[100% : 3]]", "Bunday amal yo'q."]
      ],
      answer: 0
    },
    {
      q: "[[100% - 20px]] ni kim hisoblaydi?",
      options: [
        ["[[calc()]], brauzerda", "Ota eni faqat brauzerda ma'lum bo'ladi."],
        ["Sass", "U birliklari har xil qiymatni hisoblay olmaydi."],
        ["Hech kim, xato", "calc aynan shu uchun bor."]
      ],
      answer: 0
    },
    {
      q: "Yopiq modal sahifani bosishga xalaqit beryapti. Sababi?",
      options: [
        ["Faqat opacity 0 qilingan", "Element joyida turibdi, visibility ham kerak."],
        ["z-index kichik", "Kichik bo'lsa, xalaqit bermasdi."],
        ["Oyna juda katta", "Muammo o'lchamda emas."]
      ],
      answer: 0
    }
  ],
  recap: "Bir xil asos uchun placeholder, o'zgaruvchan qiymat uchun mixin. Bo'lish math.div bilan. Modal: parda fixed, oyna flex bilan markazda.",
  links: [
    ["Sass: @mixin", "https://sass-lang.com/documentation/at-rules/mixin/"],
    ["Sass: @extend", "https://sass-lang.com/documentation/at-rules/extend/"],
    ["Sass: math moduli", "https://sass-lang.com/documentation/modules/math/"]
  ],
  terms: [
    ["placeholder selector", "% bilan yoziladigan, faqat extend uchun qolip."],
    ["@extend", "Boshqa selector qoidalariga qo'shilish."],
    ["@mixin", "Parametr oladigan qoidalar to'plami."],
    ["@include", "Mixin ni chaqirish."],
    ["modal", "Sahifa ustida ochiladigan oyna."],
    [":target", "Manzildagi # ga mos element holati."]
  ],
  playground: {
    task: "Tugmani bosib oynani och. Oynaga pastdan ko'tarilib chiqadigan harakat qo'sh: [[.modal__box]] ga [[transform]] va [[transition]] ber.",
    html: `<label class="btn" for="m">Oynani ochish</label>
<input id="m" type="checkbox">
<div class="modal">
  <div class="modal__box">
    <h3>Savatni tozalaysanmi?</h3>
    <label class="btn" for="m">Yopish</label>
  </div>
</div>`,
    h: 260,
    css: `#m { position: absolute; opacity: 0; }
.btn {
  display: inline-block;
  padding: 10px 16px;
  background: #b3195f;
  color: white;
  cursor: pointer;
}
.modal {
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgb(0 0 0 / 50%);
  opacity: 0;
  visibility: hidden;
  transition: opacity .2s, visibility .2s;
}
#m:checked ~ .modal { opacity: 1; visibility: visible; }
.modal__box { background: white; padding: 24px; }`
  }
},

{
  id: "2-5",
  month: 2,
  day: 5,
  duration: "80 daqiqa",
  title: "Responsive: 1-qism",
  summary: "Bitta sayt telefonda ham, katta ekranda ham qulay ko'rinadigan bo'ladi.",
  goals: [
    "min va max o'lchamlarni to'g'ri ishlatasan",
    "Media query yozasan",
    "Mobile-first va desktop-first farqini aytasan",
    "Breakpoint ni dizaynga qarab tanlaysan"
  ],
  sections: [
    {
      title: "max-width, min-width, min-height, max-height",
      body: `Bu to'rttasi o'lchamga chegara qo'yadi. [[max-width: 600px]] — "600 dan kengayma", [[min-width: 200px]] — "200 dan torayma".

[[width]] bilan to'qnashsa, avval max, undan ham kuchli bo'lib min yutadi.`,
      analogy: `Liftdagi yozuv: "ko'pi bilan 6 kishi". Ikki kishi ham chiqaveradi, lekin yettinchisi sig'maydi.`,
      why: "[[max-width]] — konteyner va rasm uchun. [[min-height]] — matn ko'paysa ham o'sa oladigan bo'lim uchun. Balandlikni qat'iy [[height]] bilan berma: matn toshib chiqadi.",
      code: `.container {
  max-width: 420px;       /* katta ekranda ham kengaymaydi */
  margin: 0 auto;
  background: #fbe3ee;
}
.hero {
  min-height: 100px;      /* kamida shuncha, matn ko'p bo'lsa o'sadi */
  padding: 16px;
}
.xat {
  max-height: 60px;       /* ko'pi bilan shuncha */
  overflow-y: auto;
  border: 1px solid #b3195f;
}`,
      lang: "css",
      demo: `<div class="container"><div class="hero">Konteyner 420px dan kengaymaydi</div><div class="xat" tabindex="0">Birinchi qator<br>Ikkinchi qator<br>Uchinchi qator<br>To'rtinchi qator</div></div>`,
      mistake: {
        lang: "css",
        bad: ".hero { height: 300px; }",
        good: ".hero { min-height: 300px; }",
        why: "Telefonda matn ko'proq qatorga tushadi va 300px ga sig'may, pastdagi bo'lim ustiga chiqib ketadi."
      }
    },
    {
      title: "Responsive dizayn",
      body: `Responsive (moslashuvchan) dizayn — bitta HTML turli ekranlarga moslashishi. U uch narsadan iborat: nisbiy o'lchamlar (%, fr, rem), moslashuvchan rasm ([[max-width: 100%]]) va media query.

Hammasi [[<meta name="viewport">]] dan boshlanadi. U bo'lmasa, telefon sahifani 980px enli deb hisoblab, kichraytirib ko'rsatadi.`,
      analogy: "Suv: piyolaga quysang piyola shaklini, choynakka quysang choynak shaklini oladi.",
      why: "Ko'p saytlarda tashrif buyuruvchilarning yarmidan ko'pi telefondan kiradi. Google ham saytni avvalo mobil ko'rinishi bo'yicha baholaydi.",
      code: `<style>
  * { box-sizing: border-box; }
  img { max-width: 100%; height: auto; }     /* qutidan chiqmaydi */
  .kartalar { display: flex; flex-wrap: wrap; gap: 12px; }
  .karta { flex: 1 1 160px; background: #fbe3ee; padding: 12px; }
</style>

<img src="tog.jpg" alt="Tog' manzarasi" width="500" height="333">
<div class="kartalar">
  <div class="karta">Birinchi</div>
  <div class="karta">Ikkinchi</div>
  <div class="karta">Uchinchi</div>
</div>
<!-- auto-fit: media query siz ham moslashadi -->`,
      lang: "html",
      demo: true,
      illustration: "breakpoints",
      mistake: {
        lang: "html",
        bad: `<meta name="viewport" content="width=1200">`,
        good: `<meta name="viewport" content="width=device-width, initial-scale=1">`,
        why: "Qat'iy 1200 yozilsa, telefon sahifani mayda qilib ko'rsatadi va media querylar ishlamaydi."
      }
    },
    {
      title: "Media queries",
      body: `Media query — shart bajarilganda ishlaydigan CSS bloki: "ekran 600px dan keng bo'lsa". Joylashuv o'zgaradigan en **breakpoint** (burilish nuqtasi) deyiladi.

[[min-width: 600px]] — 600 va undan keng. [[max-width: 599px]] — 599 va undan tor. Yangi yozuv ham bor: [[@media (width >= 600px)]].`,
      analogy: `Ob-havo qoidasi: "Harorat 25 dan oshsa, yengil kiyin". Qoida doim yozilgan, lekin faqat sharti bajarilganda ishlaydi.`,
      why: "Menyu, ustunlar soni va shrift o'lchamini o'zgartirish uchun. Shartda faqat en emas, tema ([[prefers-color-scheme]]), harakat ([[prefers-reduced-motion]]) ham bo'lishi mumkin.",
      code: `.blok {
  padding: 16px;
  background: #fbe3ee;
}
.blok::before { content: "Tor ekran"; font-weight: 700; }

@media (min-width: 500px) {
  .blok { background: #b3195f; color: white; }
  .blok::before { content: "500px dan keng"; }
}`,
      lang: "css",
      demo: `<div class="blok"></div>
<p>Yuqoridagi tugmalar bilan ekran enini o'zgartir.</p>`,
      mistake: {
        lang: "css",
        bad: `@media (min-width: 600px) {
  .blok { color: red; }
}
.blok { color: blue; }`,
        good: `.blok { color: blue; }
@media (min-width: 600px) {
  .blok { color: red; }
}`,
        why: "Media query selector kuchini oshirmaydi. Pastdagi oddiy qoida uni bekor qiladi, shuning uchun media query doim asosiy qoidadan **keyin** yoziladi."
      }
    },
    {
      title: "Mobile-first va desktop-first",
      body: "**Mobile-first** — avval telefon uchun yozasan, keyin [[min-width]] bilan kattasiga qo'shasan. **Desktop-first** — avval kompyuter uchun, keyin [[max-width]] bilan kichigiga moslaysan.",
      analogy: "Kichik chamadon bilan boshlash: avval eng keragini solasan, joy ko'paysa, qolganini qo'shasan. Teskarisi — to'la chamadondan narsa chiqarib tashlash.",
      why: "Yangi loyihada mobile-first qulay: kod kamroq, chunki telefonda hammasi bitta ustun va bu standart holat. Desktop-first eski, faqat kompyuterga yozilgan saytni moslashda uchraydi.",
      code: `/* 1. Telefon: hammasi ustma-ust, hech narsa kerak emas */
.sahifa { display: grid; gap: 8px; }
.sahifa > * { background: #fbe3ee; padding: 12px; }

/* 2. Kengroq: yon panel paydo bo'ladi */
@media (min-width: 480px) {
  .sahifa { grid-template-columns: 140px 1fr; }
}
/* 3. Yana kengroq: shrift va masofa kattalashadi */
@media (min-width: 700px) {
  .sahifa { gap: 20px; font-size: 1.15rem; }
}`,
      lang: "css",
      demo: `<div class="sahifa"><div>Yon panel</div><div>Asosiy mazmun</div></div>`,
      illustration: "mobile-first",
      mistake: {
        lang: "css",
        bad: `@media (max-width: 1200px) { .a { width: 50%; } }
@media (max-width: 600px) { .a { width: 100%; } }
@media (min-width: 900px) { .a { width: 40%; } }`,
        good: `.a { width: 100%; }
@media (min-width: 600px) { .a { width: 50%; } }
@media (min-width: 900px) { .a { width: 40%; } }`,
        why: "min va max ni aralashtirsang, qaysi eni qaysi qoidaga tushishini hisoblash qiyin. Bitta yo'nalishni tanla va kichikdan kattaga tartib bilan yoz."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "css",
      task: "Sarlavha telefonda 24px, 768px dan boshlab 40px bo'lsin (mobile-first).",
      solution: `h1 { font-size: 24px; }

@media (min-width: 768px) {
  h1 { font-size: 40px; }
}`
    },
    {
      level: "O'rta",
      lang: "css",
      task: "Media query siz shunday sarlavha yoz: ekran kengaysa silliq kattalashsin, lekin 24px dan kichik va 48px dan katta bo'lmasin.",
      solution: `h1 {
  font-size: clamp(1.5rem, 1rem + 3vw, 3rem);
}`,
      note: "[[clamp(eng kami, istalgan, eng ko'pi)]] uch qiymat oladi. O'rtadagisiga rem qo'shilgani uchun foydalanuvchi shriftni kattalashtirsa ham ishlaydi."
    },
    {
      level: "Qiyin",
      lang: "css",
      task: "Kartalar: telefonda 1, 600px dan 2, 1000px dan 4 ustun. 1000px dan boshlab birinchi karta ikki ustunni egallasin.",
      solution: `.kartalar { display: grid; gap: 16px; }

@media (min-width: 600px) {
  .kartalar { grid-template-columns: 1fr 1fr; }
}
@media (min-width: 1000px) {
  .kartalar { grid-template-columns: repeat(4, 1fr); }
  .kartalar > :first-child { grid-column: span 2; }
}`,
      note: "Grid ni 9-darsda to'liq o'rganasan, bu yerda tayyor yozuv sifatida ishlat."
    }
  ],
  homework: {
    task: "Shaxsiy saytingning bosh sahifasini mobile-first qilib qayta yoz.",
    checklist: [
      "Viewport meta tegi bor",
      "Media querylar faqat min-width bilan",
      "Qat'iy height va katta width yo'q",
      "360px da gorizontal scroll chiqmaydi",
      "DevTools ning telefon rejimida uch xil enda ko'rding"
    ]
  },
  quiz: [
    {
      q: "[[max-width: 600px]] li blok 400px ekranda qancha bo'ladi?",
      options: [
        ["400px atrofida, ekranga sig'adi", "max faqat yuqori chegara."],
        ["600px", "Buni qat'iy width qilardi."],
        ["0", "Chegara o'lchamni yo'qotmaydi."]
      ],
      answer: 0
    },
    {
      q: "Mobile-first da qaysi shart ishlatiladi?",
      options: [
        ["[[min-width]]", "Kichikdan boshlab qo'shib borasan."],
        ["[[max-width]]", "Bu desktop-first."],
        ["Shart kerak emas", "Katta ekran uchun baribir kerak bo'ladi."]
      ],
      answer: 0
    },
    {
      q: "Media query ishlamayapti, pastda xuddi shu selector bor. Nega?",
      options: [
        ["Pastdagi qoida uni bekor qilyapti", "Kuchi teng, oxirgisi yutadi."],
        ["Media query kuchsizroq", "Kuchi o'zgarmaydi, gap tartibda."],
        ["Brauzer eski", "Media query hamma brauzerda bor."]
      ],
      answer: 0
    },
    {
      q: "Viewport meta tegi bo'lmasa nima bo'ladi?",
      options: [
        ["Telefon sahifani mayda qilib ko'rsatadi", "U sahifani keng ekranli deb hisoblaydi."],
        ["Sahifa ochilmaydi", "Ochiladi, lekin o'qish qiyin."],
        ["Rasmlar yuklanmaydi", "Rasmga aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "Breakpoint ni qanday tanlaysan?",
      options: [
        ["Dizayn buzila boshlagan joyga qarab", "Qurilmalar har yili o'zgaradi."],
        ["Eng yangi iPhone o'lchamiga qarab", "Ertaga boshqa model chiqadi."],
        ["Doim 1000px", "Har dizaynning o'z nuqtasi bor."]
      ],
      answer: 0
    }
  ],
  recap: "Kichik ekrandan boshla, min-width bilan kengaytir. Qat'iy o'lcham o'rniga max-width va min-height ishlat. Media query asosiy qoidadan keyin yozilsin.",
  links: [
    ["MDN: media querylar", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries"],
    ["web.dev: Responsive Design", "https://web.dev/learn/design"]
  ],
  terms: [
    ["responsive dizayn", "Bitta saytning turli ekranlarga moslashishi."],
    ["media query", "Shart bajarilganda ishlaydigan CSS bloki."],
    ["breakpoint", "Joylashuv o'zgaradigan ekran eni."],
    ["mobile-first", "Avval telefon uchun yozib, keyin kengaytirish."],
    ["desktop-first", "Avval kompyuter uchun yozib, keyin toraytirish."],
    ["clamp()", "Qiymatni eng kam va eng ko'p chegarada ushlaydigan funksiya."]
  ],
  playground: {
    task: "Natija tepasidagi tugmalar bilan ekran enini almashtir. Telefonda menyu ustun, kengroqda qator bo'lsin: [[@media (min-width: 500px)]] blokini yoz.",
    html: `<header class="bosh">
  <strong>Kitobxon</strong>
  <nav class="menyu">
    <a href="/">Bosh sahifa</a>
    <a href="/kitob">Kitoblar</a>
    <a href="/aloqa">Aloqa</a>
  </nav>
</header>`,
    h: 200,
    css: `.bosh {
  padding: 14px;
  background: #fbe3ee;
}
.menyu {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.menyu a { color: #7d0f41; }

/* Shu yerga media query yoz */`
  }
},

{
  id: "2-6",
  month: 2,
  day: 6,
  duration: "80 daqiqa",
  title: "Responsive: 2-qism",
  summary: "To'liq sahifani telefon va kompyuterga moslaysan, keng jadvalni tor ekranga sig'dirasan.",
  goals: [
    "Moslashuvchan sayt boshi va kartalarni yig'asan",
    "Bosiladigan joylarni barmoqqa mos qilasan",
    "Jadvalni ikki usulda moslashtirasan",
    "Saytni turli ekranlarda tekshirasan"
  ],
  sections: [
    {
      title: "Responsive amaliyot: sahifa yig'ish",
      body: "Tayyor maketni moslashtirish tartibi doim bir xil: avval HTML, keyin telefon ko'rinishi, keyin har breakpoint da faqat o'zgaradigan narsani yozish.",
      analogy: "Kiyim tikish: avval asosiy bichim, keyin har o'lcham uchun faqat yeng va bel to'g'rilanadi, boshidan tikilmaydi.",
      why: "Bosiladigan elementlar telefonda kamida 44px atrofida bo'lsin: barmoq sichqonchadan katta. Matn 16px dan kichik bo'lmasin, input dagi kichik shrift iPhone da sahifani kattalashtirib yuboradi.",
      code: `<style>
  * { box-sizing: border-box; margin: 0; }
  .bosh { padding: 12px; background: #7d0f41; color: white; }
  .bosh a { display: block; padding: 10px 0; color: white; }
  .hero { padding: 28px 16px; background: #fbe3ee; text-align: center; }
  .kartalar { display: grid; gap: 12px; padding: 16px; }
  .karta { padding: 16px; border: 1px solid #d9a7c0; }

  @media (min-width: 500px) {
    .bosh { display: flex; justify-content: space-between; align-items: center; }
    .bosh nav { display: flex; gap: 16px; }
    .hero { padding: 50px 16px; }
    .kartalar { grid-template-columns: repeat(3, 1fr); }
  }
</style>

<header class="bosh"><strong>Til markazi</strong>
  <nav><a href="/">Kurslar</a><a href="/narx">Narxlar</a></nav></header>
<section class="hero"><h1>Ingliz tili noldan</h1><p>Guruhda 8 kishi</p></section>
<div class="kartalar">
  <div class="karta">A1: 3 oy</div><div class="karta">A2: 3 oy</div><div class="karta">B1: 4 oy</div>
</div>`,
      lang: "html",
      demo: true,
      mistake: {
        lang: "css",
        bad: `@media (min-width: 900px) {
  .karta { padding: 16px; border: 1px solid; color: #222; width: 30%; }
}`,
        good: `.karta { padding: 16px; border: 1px solid; color: #222; }
@media (min-width: 900px) {
  .karta { width: 30%; }
}`,
        why: "Media query ichida faqat **farq** turadi. Umumiy qismni takrorlasang, keyin ikki joyda o'zgartirishga to'g'ri keladi."
      }
    },
    {
      title: "Yashirish va tartibni o'zgartirish",
      body: "Ba'zi bloklar faqat bitta o'lchamda kerak: telefonda hamburger tugmasi, kompyuterda to'liq menyu. [[display: none]] ni media query bilan boshqarasan.",
      analogy: "Do'kon peshtaxtasi: kichik do'konda faqat asosiy mol, kattasida hammasi. Lekin narx yorlig'i ikkalasida ham bo'lishi shart.",
      why: "Mazmunni telefonda yashirma: foydalanuvchi uni umuman topolmaydi. Yashirish faqat takror yoki bezak uchun. Yashirilgan rasm ham ko'pincha yuklanadi, trafik ketadi.",
      code: `.hamburger { display: inline-block; padding: 10px 14px; }
.toliq-menyu { display: none; }

@media (min-width: 500px) {
  .hamburger { display: none; }
  .toliq-menyu { display: flex; gap: 14px; }
}`,
      lang: "css",
      demo: `<button class="hamburger" type="button" aria-label="Menyu">☰</button>
<nav class="toliq-menyu"><a href="/">Bosh sahifa</a><a href="/a">Kurslar</a><a href="/b">Aloqa</a></nav>`,
      mistake: {
        lang: "css",
        bad: `@media (max-width: 600px) {
  .narx { display: none; }
}`,
        good: `@media (max-width: 600px) {
  .narx { font-size: 1.1rem; }
}`,
        why: "Telefondan kirgan odam ham narxni bilishi kerak. Joy yetmasa, joylashuvni o'zgartir, ma'lumotni o'chirma."
      }
    },
    {
      title: "Moslashuvchan jadval",
      body: `Jadval tor ekranga sig'masa, ikki yechim bor. **Birinchisi** — jadvalni scroll bo'ladigan qutiga solish. **Ikkinchisi** — har qatorni kartaga aylantirish.

Ikkinchi usulda ustun nomi [[data-nom]] atributida turadi va [[::before]] bilan chiqariladi.`,
      analogy: "Keng gazeta: yo suri-surib o'qiysan (scroll), yo har maqolani alohida varaqqa ko'chirasan (karta).",
      why: "Raqamlarni solishtirish muhim bo'lsa, scroll yaxshi: ustunlar saqlanadi. Har qator mustaqil bo'lsa (buyurtma, kontakt), karta qulay.",
      code: `<style>
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 8px 12px; border-bottom: 1px solid #d9a7c0; text-align: left; }

  @media (max-width: 499px) {
    thead { position: absolute; clip-path: inset(50%); }   /* ko'zdan yashirin */
    tr { display: block; margin-bottom: 12px; background: #fbe3ee; }
    td { display: flex; justify-content: space-between; }
    td::before { content: attr(data-nom); font-weight: 700; }
  }
</style>

<table>
  <thead><tr><th>Kurs</th><th>Vaqti</th><th>Narxi</th></tr></thead>
  <tbody>
    <tr><td data-nom="Kurs">HTML</td><td data-nom="Vaqti">9:00</td><td data-nom="Narxi">400 000</td></tr>
    <tr><td data-nom="Kurs">React</td><td data-nom="Vaqti">18:00</td><td data-nom="Narxi">700 000</td></tr>
  </tbody>
</table>`,
      lang: "html",
      demo: true,
      illustration: "responsive-table",
      mistake: {
        lang: "html",
        bad: `<table style="width: 900px">
  <tr><td>Keng jadval</td></tr>
</table>`,
        good: `<div style="overflow-x: auto" tabindex="0" role="region" aria-label="Narxlar jadvali">
  <table>
    <tr><td>Keng jadval</td></tr>
  </table>
</div>`,
        why: `Birinchisi butun sahifani yonga suradi. O'rovchi quti bo'lsa, faqat jadval suriladi. [[tabindex="0"]] klaviatura bilan ham surish uchun.`
      }
    },
    {
      title: "Turli ekranlarda tekshirish",
      body: "DevTools da [[Ctrl + Shift + M]] telefon rejimini ochadi. Tayyor qurilmalardan tashqari, enini qo'lda sekin toraytir: buzilish ko'pincha ikki breakpoint orasida chiqadi.",
      analogy: "Yangi stulga o'tirib ko'rish: rasmga qarab emas, og'irlik berib tekshirasan.",
      why: "Loyiha topshirishdan oldin kamida 360, 768 va 1280px da, imkon bo'lsa haqiqiy telefonda ko'r. Live Server manzilini bitta Wi-Fi dagi telefondan ham ochsa bo'ladi.",
      code: `/* Vaqtinchalik yordamchi: qaysi element ekrandan chiqqanini topadi */
* { outline: 1px solid rgb(179 25 95 / 60%); }

.aybdor { width: 120%; background: #fbe3ee; }`,
      lang: "css",
      demo: `<p>Oddiy matn</p><div class="aybdor">Men ekrandan chiqib ketdim</div>`,
      mistake: {
        lang: "text",
        bad: "Faqat o'z monitorida, to'liq oynada tekshirish",
        good: `360 → 768 → 1280 px, matnni 200% kattalashtirib,
uzun ism va bo'sh ro'yxat bilan ham tekshirish`,
        why: `Haqiqiy ma'lumot dizayndagidan uzunroq bo'ladi: "Ali" o'rniga "Abdurahmonjon Yo'ldoshxo'jayev" ni qo'yib ko'r.`
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "css",
      task: "Tugmalar telefonda butun qatorni egallasin, 600px dan boshlab yonma-yon tursin.",
      solution: `.tugmalar { display: flex; flex-direction: column; gap: 10px; }

@media (min-width: 600px) {
  .tugmalar { flex-direction: row; }
}`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Rasm va matnli blok yoz: telefonda rasm tepada, 600px dan rasm o'ngda, matn chapda, ikkalasi teng enli.",
      solution: `<style>
  .blok { display: flex; flex-direction: column; gap: 20px; }
  .blok img { width: 100%; height: auto; }
  @media (min-width: 600px) {
    .blok { flex-direction: row-reverse; align-items: center; }
    .blok > * { flex: 1; min-width: 0; }
  }
</style>
<section class="blok">
  <img src="tog.jpg" alt="Tog' manzarasi" width="600" height="400">
  <div><h2>Tog' sayohati</h2><p>Har shanba, ertalab.</p></div>
</section>`,
      note: "HTML da rasm birinchi, shuning uchun telefonda tepada. [[row-reverse]] katta ekranda o'ngga o'tkazadi."
    },
    {
      level: "Qiyin",
      lang: "css",
      task: "**Container query** bilan karta yoz: ekran emas, kartaning o'z joyi 400px dan keng bo'lsa, rasm va matn yonma-yon tursin.",
      solution: `.joy { container-type: inline-size; }

.karta { display: grid; gap: 12px; }

@container (min-width: 400px) {
  .karta { grid-template-columns: 140px 1fr; }
}`,
      note: "[[@container]] ota qutining eniga qaraydi. Shu karta yon panelda ustun, keng joyda qator bo'ladi, bitta CSS bilan."
    }
  ],
  homework: {
    task: "Saytingning hamma sahifasini moslashtir. Aloqa sahifasidagi jadvalni karta yoki scroll usulida moslashuvchan qil.",
    checklist: [
      "360, 768 va 1280px da tekshirilgan",
      "Bosiladigan elementlar kamida 44px baland",
      "Jadval sahifani yonga surmaydi",
      "Telefonda muhim ma'lumot yashirilmagan",
      "Matn 200% kattalashtirilganda ham o'qiladi"
    ]
  },
  quiz: [
    {
      q: "Media query ichida nima yoziladi?",
      options: [
        ["Faqat o'zgaradigan xususiyatlar", "Qolgani asosiy qoidadan keladi."],
        ["Butun blokning hamma stili", "Takror ko'payadi."],
        ["Faqat rang", "Har qanday xususiyat bo'lishi mumkin."]
      ],
      answer: 0
    },
    {
      q: "Raqamlarni ustunma-ustun solishtirish muhim. Jadvalni qanday moslaysan?",
      options: [
        ["overflow-x: auto li qutiga solib", "Ustunlar o'z joyida qoladi."],
        ["Kartalarga aylantirib", "Solishtirish qiyinlashadi."],
        ["Shriftni 8px qilib", "O'qib bo'lmaydi."]
      ],
      answer: 0
    },
    {
      q: "Tugma telefonda qancha bo'lgani qulay?",
      options: [
        ["Kamida 44px atrofida", "Barmoq bilan adashmay bosiladi."],
        ["20px", "Yonidagisini bosib yuborasan."],
        ["Farqi yo'q", "Kichik tugma jahlni chiqaradi."]
      ],
      answer: 0
    },
    {
      q: "[[content: attr(data-nom)]] nima qiladi?",
      options: [
        ["Atributdagi matnni ko'rsatadi", "Ustun nomi har katak yonida chiqadi."],
        ["Yangi atribut yaratadi", "attr faqat o'qiydi."],
        ["Jadval sarlavhasini o'chiradi", "Sarlavha alohida yashiriladi."]
      ],
      answer: 0
    },
    {
      q: "Buzilish ko'pincha qayerda chiqadi?",
      options: [
        ["Ikki breakpoint orasida", "Shuning uchun oynani sekin toraytir."],
        ["Faqat 360px da", "Oraliq enlar ham muhim."],
        ["Faqat eng katta ekranda", "Katta ekranda joy yetarli."]
      ],
      answer: 0
    }
  ],
  recap: "HTML, telefon ko'rinishi, keyin farqlar. Mazmunni yashirma, joylashuvni o'zgartir. Jadvalga scroll qutisi yoki karta usuli.",
  links: [
    ["MDN: Responsive design", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design"],
    ["MDN: Container querylar", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries"]
  ],
  terms: [
    ["hamburger", "Uch chiziqli menyu tugmasi."],
    ["container query", "Ekran emas, ota quti eniga qaraydigan shart."],
    ["data- atribut", "O'z ma'lumotingni saqlash uchun atribut: data-nom."],
    ["attr()", "Atribut qiymatini CSS da o'qiydigan funksiya."]
  ],
  playground: {
    task: `Jadval tor ekranda ham jadval bo'lib qolsin, lekin faqat o'zi surilsin: uni [[overflow-x: auto]] li [[div]] ga o'ra. "360px" tugmasi bilan tekshir.`,
    html: `<h3>Dars jadvali</h3>
<table>
  <tr><th>Soat</th><th>Dushanba</th><th>Seshanba</th><th>Chorshanba</th><th>Payshanba</th></tr>
  <tr><td>9:00</td><td>Matematika</td><td>Ona tili</td><td>Informatika</td><td>Tarix</td></tr>
  <tr><td>10:00</td><td>Fizika</td><td>Kimyo</td><td>Matematika</td><td>Biologiya</td></tr>
</table>`,
    h: 240,
    css: `table {
  border-collapse: collapse;
  min-width: 560px;
}
th, td {
  border: 1px solid #b3195f;
  padding: 8px 12px;
}`
  }
},

{
  id: "2-7",
  month: 2,
  day: 7,
  duration: "80 daqiqa",
  title: "Rasmlar va ikonkalar",
  summary: "Har ekranga mos rasm yuborasan, SVG bilan ishlaysan va saytga belgi qo'yasan.",
  goals: [
    "Retina ekran uchun rasm tayyorlaysan",
    "srcset va sizes yozasan",
    "picture bilan formatni almashtirasan",
    "SVG ni to'rt usulda ulaysan",
    "Favicon qo'yasan"
  ],
  sections: [
    {
      title: "Retina rasmlar",
      body: `Zamonaviy telefonda bitta CSS piksel o'rnida bir nechta haqiqiy nuqta bor. Bu **DPR** (device pixel ratio, piksel zichligi) deyiladi: 2x, 3x. "Retina" — Apple bergan nom.

200px joyga 200px rasm qo'ysang, 2x ekranda u xira ko'rinadi. 400px lik rasm kerak.`,
      analogy: "Kichik suratni katta devorga proyektor bilan tushirish: nuqtalar kattalashib, xiralashadi.",
      why: "Foto uchun 2x yetarli: 3x bilan farqini ko'z deyarli sezmaydi, hajmi esa katta. Logo va ikonkada SVG ishlatsang, bu muammo umuman yo'q.",
      code: `<img
  src="avatar-200.webp"
  srcset="avatar-200.webp 1x, avatar-400.webp 2x"
  alt="Aziza surati"
  width="200" height="200">`,
      lang: "html",
      result: `Oddiy ekran:  avatar-200.webp yuklanadi
2x telefon:   avatar-400.webp yuklanadi
Ikkalasida ham rasm 200 × 200 joy egallaydi.`,
      illustration: "retina",
      mistake: {
        lang: "html",
        bad: `<img src="avatar-1600.jpg" alt="Aziza" width="200">`,
        good: `<img src="avatar-200.webp" srcset="avatar-400.webp 2x" alt="Aziza" width="200" height="200">`,
        why: "Hammaga eng kattasini yuborish oddiy ekranli odamning trafigini bekorga sarflaydi."
      }
    },
    {
      title: "WebP",
      body: `WebP — Google yaratgan format: foto ham, shaffof rasm ham, animatsiya ham bo'ladi. Odatda JPG dan 25–35% yengil. Hozirgi hamma asosiy brauzer uni ochadi.

**AVIF** undan ham yengilroq bo'lishi mumkin, lekin tayyorlash sekinroq.`,
      analogy: "Bir xil kiyimni oddiy va vakuum paketga solish: kiyim o'sha, joyi kam.",
      why: "Yangi loyihada foto uchun standart tanlov qilib ol. Dizaynerdan kelgan PNG va JPG ni Squoosh yoki [[cwebp]] dasturi bilan o'tkazasan.",
      code: `# cwebp dasturi: sifat 80, eni 800px
cwebp -q 80 -resize 800 0 tog.jpg -o tog-800.webp`,
      lang: "bash",
      result: `Saving file 'tog-800.webp'
File:      tog.jpg
Dimension: 800 x 533
Output:    61240 bytes

Bu namuna: aniq hajm rasmga bog'liq.`,
      mistake: {
        lang: "text",
        bad: "tog.jpg faylini tog.webp deb qayta nomlash",
        good: "Squoosh yoki cwebp bilan qayta saqlash",
        why: "Kengaytmani o'zgartirish formatni o'zgartirmaydi: ichida o'sha JPG qoladi, hajmi ham kamaymaydi."
      }
    },
    {
      title: "picture tegi",
      body: "[[<picture>]] bir nechta manba beradi, brauzer tepadan boshlab mos kelgan birinchi [[<source>]] ni oladi. Oxirida [[<img>]] majburiy: u zaxira va rasmning o'zi.",
      analogy: `Restoran menyusi: "Avval qovurilgan baliq, bo'lmasa bug'langan, u ham bo'lmasa sho'rva". Birinchi mavjudini olib kelishadi.`,
      why: "Ikki holatda kerak: yangi formatga zaxira berish ([[type]] bilan) va **art direction** — telefonga boshqa kesilgan rasm berish ([[media]] bilan).",
      code: `<picture>
  <!-- Tor ekranda boshqa rasm -->
  <source media="(max-width: 499px)" srcset="shahar.jpg">
  <!-- Qolgan hollarda -->
  <img src="tog.jpg" alt="Sayohat manzarasi" width="300" height="200">
</picture>
<p>Ekran enini almashtirsang, rasm ham almashadi.</p>`,
      lang: "html",
      demoH: 260,
      demo: true,
      mistake: {
        lang: "html",
        bad: `<picture>
  <source srcset="tog.avif" type="image/avif">
</picture>`,
        good: `<picture>
  <source srcset="tog.avif" type="image/avif">
  <img src="tog.jpg" alt="Tog' manzarasi">
</picture>`,
        why: "img bo'lmasa, hech narsa ko'rinmaydi: aynan u chiziladi, source esa faqat manbasini almashtiradi. CSS class ni ham img ga ber."
      }
    },
    {
      title: "srcset va sizes",
      body: `Rasm eni ekranga qarab o'zgarsa, [[1x/2x]] yetmaydi. [[srcset]] da har faylning haqiqiy enini [[w]] bilan yozasan, [[sizes]] da esa rasm saytda qancha joy olishini.

Brauzer hisoblaydi: joy × zichlik, va eng yaqinini oladi.`,
      analogy: "Poyabzal do'koni: sen hamma o'lchamni terib qo'yasan (srcset) va mijoz oyog'ini aytasan (sizes). Sotuvchi mosini o'zi topadi.",
      why: "Hero va galereya kabi yirik fotolar uchun. [[sizes]] ni yozmasang, brauzer rasm butun ekranni egallaydi deb hisoblab, kattasini yuklaydi.",
      code: `<img
  src="tog-800.webp"
  srcset="tog-400.webp 400w, tog-800.webp 800w, tog-1600.webp 1600w"
  sizes="(min-width: 900px) 33vw, 100vw"
  alt="Tog' manzarasi" width="800" height="533">`,
      lang: "html",
      result: `390px telefon, 2x:   100vw = 390, × 2 = 780  → tog-800.webp
1440px kompyuter:    33vw  = 475, × 1 = 475  → tog-800.webp
1440px, 2x ekran:    33vw  = 475, × 2 = 950  → tog-1600.webp`,
      illustration: "srcset",
      mistake: {
        lang: "html",
        bad: `<img srcset="tog-400.webp 400px, tog-800.webp 800px" alt="Tog'">`,
        good: `<img src="tog-800.webp" srcset="tog-400.webp 400w, tog-800.webp 800w" sizes="100vw" alt="Tog'">`,
        why: "srcset da birlik [[px]] emas, [[w]]. src esa zaxira sifatida qolsin."
      }
    },
    {
      title: "SVG bilan ishlash",
      body: `SVG — shakllarni matn bilan yozadigan format. Uni to'rt usulda ulaysan: [[<img>]], CSS foni, HTML ichiga to'g'ridan-to'g'ri (inline) va [[<use>]] orqali.

Faqat inline SVG ning rangini CSS bilan o'zgartirish oson: [[fill]] — ichi, [[stroke]] — chizig'i, [[currentColor]] — matn rangi.`,
      analogy: "img ichidagi SVG — ramkadagi surat, faqat qaraysan. Inline SVG — qo'lingdagi chizma, istagan joyini bo'yaysan.",
      why: "Rangli logo uchun img yetadi. Hover da rangi o'zgaradigan ikonka uchun inline. Bir ikonka ko'p takrorlansa, uni bir marta [[<symbol>]] qilib yozib, [[<use>]] bilan chaqirasan.",
      code: `<style>
  .tugma { display: inline-flex; gap: 8px; align-items: center; padding: 10px 16px; border: 2px solid; color: #b3195f; background: none; font-size: 1rem; }
  .tugma:hover { color: #1c55b8; }
  .ikonka { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; }
</style>

<!-- Bir marta e'lon qilinadi -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="yurak" viewBox="0 0 24 24"><path d="M12 20S3 14 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12-9 12z"/></symbol>
</svg>

<button class="tugma" type="button">
  <svg class="ikonka" aria-hidden="true"><use href="#yurak"/></svg> Yoqdi
</button>`,
      lang: "html",
      demo: true,
      illustration: "svg-raster",
      mistake: {
        lang: "css",
        bad: `/* <img src="yurak.svg" class="ikonka"> */
.ikonka { fill: red; }`,
        good: `/* <svg class="ikonka">...</svg> inline yozilgan */
.ikonka { fill: red; }`,
        why: "img ichidagi SVG alohida hujjat: tashqi CSS uning ichiga kirmaydi."
      }
    },
    {
      title: "Favicon va ikonkalar",
      body: `**Favicon** — brauzer oynasi tepasidagi kichik belgi. Zamonaviy to'plam: SVG (har o'lcham uchun) va telefon ekraniga qo'shish uchun 180px PNG.

Tayyor ikonkalarni Lucide, Heroicons yoki Google Material Symbols kabi bepul to'plamlardan SVG qilib olasan.`,
      analogy: "Uy raqami taxtachasi: 20 ta ochiq oyna ichidan saytingni aynan shu belgidan topishadi.",
      why: "Bitta sahifada bitta uslubdagi ikonkalarni ishlat: chiziqli va to'ldirilganini aralashtirma. Butun ikonka shriftini yuklama: 5 ta belgi uchun yuzlab kilobayt ketadi.",
      code: `<head>
  <title>Kitobxon</title>
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
</head>`,
      lang: "html",
      result: `Brauzer oynasida:  [belgi] Kitobxon
Telefon ekraniga qo'shilganda: 180 × 180 px belgi`,
      mistake: {
        lang: "html",
        bad: `<button><svg class="ikonka"><use href="#savat"/></svg></button>`,
        good: `<button type="button" aria-label="Savatga qo'shish">
  <svg class="ikonka" aria-hidden="true"><use href="#savat"/></svg>
</button>`,
        why: `Faqat ikonkali tugmaning nomi bo'lmasa, ekran o'quvchi shunchaki "tugma" deydi.`
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "html",
      task: "Logo 120px joy egallaydi. Oddiy ekran uchun [[logo-120.png]], 2x uchun [[logo-240.png]] ber.",
      solution: `<img src="logo-120.png" srcset="logo-240.png 2x" alt="Kitobxon" width="120" height="40">`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Hero rasmi: AVIF, WebP va JPG variantlari bor. Brauzer eng yangisini olsin, rasm darhol (lazy emas) yuklansin.",
      solution: `<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" alt="Kutubxona zali" width="1200" height="600" fetchpriority="high">
</picture>`,
      note: `Ekranda darhol ko'rinadigan rasmga lazy qo'yilmaydi. [[fetchpriority="high"]] uni navbatda oldinga suradi.`
    },
    {
      level: "Qiyin",
      lang: "html",
      task: `Kod bilan SVG chiz: yashil doira ichida oq belgi (galochka). Ekran o'quvchi uni "Bajarildi" deb o'qisin.`,
      solution: `<svg viewBox="0 0 40 40" width="40" height="40" role="img" aria-label="Bajarildi">
  <circle cx="20" cy="20" r="18" fill="green"/>
  <path d="M12 21l6 6 11-13" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>
</svg>`,
      note: "M — boshlang'ich nuqta, l — oldingi nuqtadan siljib chiziq. Manfiy raqam chapga yoki tepaga."
    }
  ],
  homework: {
    task: "Saytingdagi hamma rasmni WebP ga o'tkaz, yirik fotolarga srcset yoz, favicon qo'y va ikonkalarni inline SVG qil.",
    checklist: [
      "Har fotoda width, height va alt bor",
      "Kamida bitta srcset va sizes yozilgan",
      "Hero rasmida lazy yo'q, pastdagilarda bor",
      "Favicon ko'rinadi",
      "Ikonkali tugmalarda aria-label bor"
    ]
  },
  quiz: [
    {
      q: "300px joyga 2x ekran uchun qanday rasm kerak?",
      options: [
        ["600px enli", "Har CSS pikselga ikki nuqta."],
        ["300px enli", "Xira ko'rinadi."],
        ["150px enli", "Yanada xira."]
      ],
      answer: 0
    },
    {
      q: "picture ichida nima majburiy?",
      options: [
        ["[[<img>]]", "Rasmni aynan u chizadi."],
        ["Kamida ikkita source", "source bo'lmasa ham ishlaydi."],
        ["[[type]] atributi", "Faqat format almashtirishda kerak."]
      ],
      answer: 0
    },
    {
      q: "srcset dagi [[800w]] nimani bildiradi?",
      options: [
        ["Fayl haqiqatda 800px enli", "Brauzer shu orqali hisob qiladi."],
        ["Rasm 800px ekranda ko'rinadi", "Qayerda ko'rinishini brauzer hal qiladi."],
        ["Fayl hajmi 800 KB", "w — width, en."]
      ],
      answer: 0
    },
    {
      q: "Ikonka rangi hover da o'zgarsin. Qanday ulaysan?",
      options: [
        ["Inline SVG, stroke yoki fill: currentColor", "CSS ichiga yetadi."],
        ["img bilan", "Tashqi CSS ichiga kirmaydi."],
        ["CSS fon rasmi bilan", "Uning ham rangini to'g'ridan-to'g'ri o'zgartirib bo'lmaydi."]
      ],
      answer: 0
    },
    {
      q: "tog.jpg ni tog.webp deb nomlasang nima bo'ladi?",
      options: [
        ["Ichi JPG ligicha qoladi", "Format fayl nomida emas, ichida."],
        ["WebP ga aylanadi", "Buning uchun maxsus dastur kerak."],
        ["Hajmi kamayadi", "Hech narsa o'zgarmaydi."]
      ],
      answer: 0
    }
  ],
  recap: "Fotoga WebP va srcset, ikonkaga SVG. sizes rasm egallaydigan joyni aytadi. Inline SVG ning rangi currentColor bilan boshqariladi.",
  links: [
    ["MDN: Responsive images", "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images"],
    ["MDN: picture", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture"],
    ["MDN: SVG", "https://developer.mozilla.org/en-US/docs/Web/SVG"],
    ["Lucide ikonkalari", "https://lucide.dev/"]
  ],
  terms: [
    ["retina / DPR", "Bitta CSS pikselga to'g'ri keladigan haqiqiy nuqtalar zichligi."],
    ["srcset", "Rasm variantlari ro'yxati."],
    ["sizes", "Rasm sahifada qancha joy egallashi."],
    ["art direction", "Turli ekranga turlicha kesilgan rasm berish."],
    ["inline SVG", "HTML ichiga yozilgan SVG kodi."],
    ["favicon", "Brauzer oynasidagi sayt belgisi."],
    ["AVIF", "WebP dan ham yengil bo'lishi mumkin bo'lgan rasm formati."]
  ],
  playground: {
    task: `Yulduzcha rangini hover da o'zgartir ([[color]] orqali), [[stroke]] ni olib tashla va ichini [[fill: currentColor]] bilan to'ldir. Doira qo'shib ko'r: [[<circle cx="50" cy="50" r="20"/>]].`,
    html: `<a class="belgi" href="/tanlangan" aria-label="Tanlanganlar">
  <svg viewBox="0 0 100 100" width="100" height="100" aria-hidden="true">
    <path d="M50 8l13 27 29 4-21 21 5 30-26-14-26 14 5-30L8 39l29-4z"/>
  </svg>
</a>`,
    h: 170,
    css: `.belgi { color: #b3195f; }
.belgi svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 5;
}`
  }
},

{
  id: "2-8",
  month: 2,
  day: 8,
  duration: "90 daqiqa",
  title: "CSS animatsiyalar",
  summary: "O'zi harakatlanadigan elementlar yasaysan, JavaScript siz menyu va akkordeon ochasan.",
  goals: [
    "@keyframes bilan animatsiya yozasan",
    "animation xususiyatlarini boshqarasan",
    "input:checked bilan mobil menyu yasaysan",
    "Akkordeon va scrollbar ni bezaysan"
  ],
  sections: [
    {
      title: "@keyframes va animation",
      body: `[[@keyframes]] — animatsiya ssenariysi: 0% da qanday, 100% da qanday. [[animation]] esa uni elementga ulaydi: nomi, davomiyligi, tezlik chizig'i, necha marta.

transition holat o'zgarganda ishlaydi, animation esa o'zi boshlanadi va ko'p bekatli bo'la oladi.`,
      analogy: "transition — eshikni itarsang ochilishi. animation — soat mayatnigi: o'zi, takror-takror, belgilangan yo'l bo'ylab.",
      why: "Yuklanish belgisi, e'tiborni tortish, kirish effekti uchun. Cheksiz animatsiyani kam ishlat: u o'qishga xalaqit beradi va batareyani yeydi.",
      code: `@keyframes aylan {
  to { transform: rotate(360deg); }
}
@keyframes sakra {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-24px); }
}

.yuklanish {
  width: 36px; height: 36px;
  border: 4px solid #fbe3ee;
  border-top-color: #b3195f;
  border-radius: 50%;
  animation: aylan 1s linear infinite;
}
.top {
  width: 36px; height: 36px; margin-top: 40px;
  border-radius: 50%; background: #b3195f;
  animation: sakra .8s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .top, .yuklanish { animation: none; }
}`,
      lang: "css",
      demoH: 160,
      demo: `<div class="yuklanish" role="img" aria-label="Yuklanmoqda"></div><div class="top"></div>`,
      illustration: "keyframes",
      mistake: {
        lang: "css",
        bad: `@keyframes chiq { from { left: 0; } to { left: 200px; } }
.a { animation: chiq infinite; }`,
        good: `@keyframes chiq { from { transform: translateX(0); } to { transform: translateX(200px); } }
.a { animation: chiq 1s infinite; }`,
        why: "Davomiyligi yozilmasa, u 0s bo'ladi va hech narsa ko'rinmaydi. left o'rniga transform silliqroq ishlaydi."
      }
    },
    {
      title: "animation xususiyatlari",
      body: `- [[animation-delay]] — kechikish
- [[animation-iteration-count]] — necha marta, [[infinite]] cheksiz
- [[animation-direction: alternate]] — borib-qaytish
- [[animation-fill-mode: both]] — boshidan oldin va oxiridan keyin holatini saqlash
- [[animation-play-state: paused]] — to'xtatib turish`,
      analogy: "Musiqa pleyeri: kechikib boshlash, takrorlash, orqaga o'ynatish, pauza.",
      why: "Kechikish yordamida elementlar birin-ketin chiqadi. fill-mode bo'lmasa, animatsiya tugagach element birdan eski holatiga sakraydi.",
      code: `@keyframes kir {
  from { opacity: 0; transform: translateY(16px); }
}
.band {
  padding: 10px;
  margin: 6px 0;
  background: #fbe3ee;
  animation: kir .5s ease both;
}
.band:nth-child(2) { animation-delay: .25s; }
.band:nth-child(3) { animation-delay: .5s; }

.nafas {
  display: inline-block; padding: 10px; background: #b3195f; color: white;
  animation: kattar 1s ease-in-out infinite alternate;
}
.nafas:hover { animation-play-state: paused; }
@keyframes kattar { to { transform: scale(1.12); } }`,
      lang: "css",
      demoH: 220,
      demo: `<div><div class="band">Birinchi</div><div class="band">Ikkinchi</div><div class="band">Uchinchi</div></div><p><span class="nafas">Ustimga kelsang, to'xtayman</span></p>`,
      mistake: {
        lang: "css",
        bad: `.a { opacity: 0; animation: korin 1s; }
@keyframes korin { to { opacity: 1; } }`,
        good: `.a { opacity: 0; animation: korin 1s forwards; }
@keyframes korin { to { opacity: 1; } }`,
        why: "forwards bo'lmasa, animatsiya tugagach opacity yana 0 ga qaytadi va element yo'qoladi."
      }
    },
    {
      title: "input:checked bilan mobil menyu",
      body: "Checkbox ikki holatni eslab qoladi: belgilangan yoki yo'q. [[<label>]] uni bosadi, [[input:checked ~ nav]] esa menyuni ochadi. JavaScript kerak emas.",
      analogy: "Chiroq tugmasi: bosib qo'ysang yoniq turadi, qo'lingni olsang ham. Tugma holatni eslab qoladi.",
      why: "Hiylani tushunish foydali, kichik saytda ishlaydi. Katta loyihada menyu JavaScript va [[<button aria-expanded>]] bilan yasaladi: ekran o'quvchi holatni aniq biladi.",
      code: `<style>
  .menyu-input { position: absolute; opacity: 0; }
  .hamburger { display: inline-block; padding: 10px 14px; background: #b3195f; color: white; cursor: pointer; }
  .menyu-input:focus-visible + .hamburger { outline: 3px solid #1c55b8; }

  .menyu { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s; }
  .menyu > div { overflow: hidden; visibility: hidden; transition: visibility .3s; }
  .menyu a { display: block; padding: 10px; background: #fbe3ee; }

  .menyu-input:checked ~ .menyu { grid-template-rows: 1fr; }
  .menyu-input:checked ~ .menyu > div { visibility: visible; }
</style>

<input class="menyu-input" type="checkbox" id="menyu" aria-label="Menyuni ochish">
<label class="hamburger" for="menyu">☰ Menyu</label>
<nav class="menyu"><div>
  <a href="/">Bosh sahifa</a><a href="/kurs">Kurslar</a><a href="/aloqa">Aloqa</a>
</div></nav>`,
      lang: "html",
      demoH: 180,
      demo: true,
      illustration: "checked-trick",
      mistake: {
        lang: "html",
        bad: `<label for="m">Menyu</label>
<nav class="menyu">...</nav>
<input type="checkbox" id="m">`,
        good: `<input type="checkbox" id="m">
<label for="m">Menyu</label>
<nav class="menyu"><a href="/">Bosh sahifa</a></nav>`,
        why: "[[~]] faqat keyingi qo'shnilarni topadi, shuning uchun input menyudan **oldin** turadi."
      }
    },
    {
      title: "Akkordeon",
      body: `Akkordeon — bosganda ochiladigan savol-javob bloki. Ilgari uni ham checkbox bilan yasashar edi. Hozir HTML ning tayyor tegi bor: [[<details>]] va [[<summary>]].

Bir nechta details ga bir xil [[name]] bersang, bittasi ochilganda boshqasi yopiladi.`,
      analogy: "Garmon asbobi: bitta bo'lakni cho'zsang, ichidagisi ko'rinadi, qolganlari yig'iq turadi.",
      why: "FAQ (ko'p beriladigan savollar), filtr, uzun tushuntirish uchun. Klaviatura va ekran o'quvchi qo'llab-quvvatlashi tayyor keladi.",
      code: `<style>
  details { border-bottom: 1px solid #d9a7c0; }
  summary { padding: 12px 0; font-weight: 700; cursor: pointer; list-style: none; display: flex; justify-content: space-between; }
  summary::after { content: "+"; color: #b3195f; transition: transform .2s; }
  details[open] summary::after { transform: rotate(45deg); }
</style>

<details name="faq" open>
  <summary>Kurs necha oy?</summary>
  <p>Besh oy, haftasiga uch dars.</p>
</details>
<details name="faq">
  <summary>Noutbuk kerakmi?</summary>
  <p>Ha, oddiysi ham yetadi.</p>
</details>`,
      lang: "html",
      demoH: 170,
      demo: true,
      mistake: {
        lang: "html",
        bad: `<div class="savol">Kurs necha oy?</div>
<div class="javob">Besh oy</div>`,
        good: `<details>
  <summary>Kurs necha oy?</summary>
  <p>Besh oy</p>
</details>`,
        why: "div ga Tab bilan borib bo'lmaydi. summary esa o'zi bosiladi, Enter va Space ga javob beradi."
      }
    },
    {
      title: "Scrollbar dizayni",
      body: `Scrollbar — sahifani suradigan yon chiziq. Standart yo'li: [[scrollbar-width]] (auto, thin, none) va [[scrollbar-color]] (tutqich rangi, yo'lak rangi).

Eski [[::-webkit-scrollbar]] usuli ham Chrome va Safari da ishlaydi va ko'proq imkon beradi.`,
      analogy: "Lift tugmasini o'zgartirish: chiroyli bo'lsin, lekin odam uni lift tugmasi ekanini tanisin.",
      why: "Chat oynasi, yon panel kabi ichki qutilar uchun. Butun sahifa scrollini yashirma: odam sahifa davomi borligini bilmay qoladi.",
      code: `.oyna {
  height: 110px;
  overflow-y: auto;
  padding: 10px;
  background: #fbe3ee;
  scrollbar-width: thin;
  scrollbar-color: #b3195f #f3c9dc;   /* tutqich, yo'lak */
}`,
      lang: "css",
      demo: `<div class="oyna" tabindex="0">1-qator<br>2-qator<br>3-qator<br>4-qator<br>5-qator<br>6-qator<br>7-qator<br>8-qator</div>`,
      mistake: {
        lang: "css",
        bad: "body { scrollbar-width: none; }",
        good: ".oyna { scrollbar-width: thin; }",
        why: "Scroll yashirilsa, sichqonchasida g'ildirak yo'q odam sahifani sura olmay qoladi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "css",
      task: "Tugma ichidagi bildirishnoma nuqtasi sekin yonib-o'chib tursin.",
      solution: `.nuqta {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: crimson;
  animation: miltilla 1.2s ease-in-out infinite alternate;
}
@keyframes miltilla {
  to { opacity: .2; }
}`
    },
    {
      level: "O'rta",
      lang: "css",
      task: "**Skeleton** (ma'lumot kelguncha ko'rinadigan kulrang qolip) yasa: ustidan yorug'lik chapdan o'ngga o'tib tursin.",
      solution: `.skelet {
  height: 20px;
  border-radius: 4px;
  background: linear-gradient(90deg, #e3e8ea 25%, #f5f7f8 50%, #e3e8ea 75%);
  background-size: 200% 100%;
  animation: yur 1.4s linear infinite;
}
@keyframes yur {
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
}`,
      note: "Fon qutidan ikki baravar keng, animatsiya faqat uning joyini suradi."
    },
    {
      level: "Qiyin",
      lang: "html",
      task: "Hamburger belgisini yasa: checkbox belgilanganda uch chiziq silliq ✕ ga aylansin.",
      solution: `<style>
  #h { position: absolute; opacity: 0; }
  .ham { display: grid; gap: 6px; width: 32px; cursor: pointer; }
  .ham span { height: 4px; background: #222; transition: transform .25s, opacity .25s; }
  #h:checked + .ham span:nth-child(1) { transform: translateY(10px) rotate(45deg); }
  #h:checked + .ham span:nth-child(2) { opacity: 0; }
  #h:checked + .ham span:nth-child(3) { transform: translateY(-10px) rotate(-45deg); }
</style>
<input type="checkbox" id="h" aria-label="Menyu">
<label class="ham" for="h"><span></span><span></span><span></span></label>`,
      note: "Chiziq 4px, oraliq 6px: chetdagilar markazga yetishi uchun 10px suriladi, keyin buriladi."
    }
  ],
  homework: {
    task: "Saytingga mobil menyu, FAQ akkordeoni va kirish animatsiyasini qo'sh.",
    checklist: [
      "Telefonda menyu hamburger bilan ochiladi",
      "FAQ details va summary dan yasalgan",
      "Kamida ikkita @keyframes bor",
      "prefers-reduced-motion hisobga olingan",
      "Animatsiyada transform va opacity ishlatilgan"
    ]
  },
  quiz: [
    {
      q: "transition va animation farqi?",
      options: [
        ["animation o'zi boshlanadi va ko'p bekatli bo'ladi", "transition holat o'zgarishini kutadi."],
        ["transition tezroq", "Tezlik davomiylikka bog'liq."],
        ["animation faqat rasmda ishlaydi", "Har qanday elementda ishlaydi."]
      ],
      answer: 0
    },
    {
      q: "Animatsiya tugagach element eski holatiga qaytdi. Yechim?",
      options: [
        ["[[animation-fill-mode: forwards]]", "Oxirgi holatni saqlaydi."],
        ["[[infinite]]", "Bu to'xtovsiz takrorlaydi."],
        ["[[animation-delay]]", "Bu faqat kechiktiradi."]
      ],
      answer: 0
    },
    {
      q: "[[input:checked ~ nav]] ishlashi uchun HTML da nima shart?",
      options: [
        ["input nav dan oldin, bitta ota ichida", "~ faqat keyingi qo'shnilarni tanlaydi."],
        ["nav input ichida", "input toq teg, ichi yo'q."],
        ["input oxirida", "CSS orqaga qaramaydi."]
      ],
      answer: 0
    },
    {
      q: "FAQ uchun eng yaxshi tanlov?",
      options: [
        ["[[<details>]] va [[<summary>]]", "Klaviatura bilan ham tayyor ishlaydi."],
        ["div va hover", "Telefonda va klaviaturada ishlamaydi."],
        ["iframe", "Bu boshqa sahifani joylash uchun."]
      ],
      answer: 0
    },
    {
      q: "Animatsiya ko'rinmayapti: [[animation: aylan infinite]]. Sababi?",
      options: [
        ["Davomiyligi yozilmagan", "Standart qiymati 0s."],
        ["infinite noto'g'ri so'z", "U to'g'ri."],
        ["Nomi qo'shtirnoqsiz", "Qo'shtirnoq kerak emas."]
      ],
      answer: 0
    }
  ],
  recap: "@keyframes ssenariy, animation ijro. fill-mode oxirgi holatni saqlaydi. Akkordeon uchun details, harakatni kamaytirish uchun prefers-reduced-motion.",
  links: [
    ["MDN: CSS animatsiyalar", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations"],
    ["MDN: details", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details"]
  ],
  terms: [
    ["@keyframes", "Animatsiya bekatlari yozilgan ssenariy."],
    ["animation", "Ssenariyni elementga ulaydigan xususiyat."],
    ["fill-mode", "Animatsiyadan oldingi va keyingi holatni saqlash."],
    ["akkordeon", "Bosganda ochiladigan savol-javob bloki."],
    ["skeleton", "Ma'lumot kelguncha ko'rinadigan qolip."],
    ["scrollbar", "Sahifa yoki qutini suradigan chiziq."]
  ],
  playground: {
    task: "Uch nuqtali yuklanish belgisini tugat: 2- va 3-nuqtaga [[animation-delay]] ber, shunda ular to'lqin bo'lib sakraydi. Tezligini ham o'zgartirib ko'r.",
    html: `<div class="yuk" role="img" aria-label="Yuklanmoqda">
  <span></span><span></span><span></span>
</div>`,
    h: 200,
    css: `.yuk { display: flex; gap: 8px; padding-top: 40px; }
.yuk span {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #b3195f;
  animation: sakra .9s ease-in-out infinite;
}
@keyframes sakra {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-18px); }
}`
  }
},

{
  id: "2-9",
  month: 2,
  day: 9,
  duration: "90 daqiqa",
  title: "CSS Grid",
  summary: "Qator va ustunni birga boshqarasan: butun sahifa maketini bir necha qatorda yozasan.",
  goals: [
    "Ustun, qator va gap berasan",
    "fr va minmax ni tushuntirasan",
    "Elementni bir necha katakka cho'zasan",
    "grid-template-areas bilan maket chizasan",
    "auto-fit bilan media query siz galereya qilasan"
  ],
  sections: [
    {
      title: "Ustun, qator va gap",
      body: "[[display: grid]] — ikki o'lchovli joylashuv. [[grid-template-columns]] ustunlarni, [[grid-template-rows]] qatorlarni beradi. Bolalar kataklarga o'zi joylashadi, sig'masa yangi qator ochiladi.",
      analogy: "Shaxmat taxtasi: avval kataklar chiziladi, keyin donalar qo'yiladi. Flex esa ipga tizilgan munchoq: faqat bitta yo'nalish.",
      why: "Flex — bitta qator yoki ustun uchun (menyu). Grid — qator ham, ustun ham muhim bo'lganda (galereya, sahifa maketi). Ikkalasini birga ishlatasan.",
      code: `.tor {
  display: grid;
  grid-template-columns: 120px 120px 120px;  /* 3 ta ustun */
  grid-template-rows: 60px 40px;             /* 2 ta qator */
  gap: 10px 20px;                            /* qator orasi, ustun orasi */
}
.tor div { background: #fbe3ee; border: 1px solid #b3195f; padding: 6px; }`,
      lang: "css",
      demo: `<div class="tor"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>`,
      mistake: {
        lang: "css",
        bad: ".karta { display: grid; grid-template-columns: 1fr 1fr; }",
        good: ".kartalar { display: grid; grid-template-columns: 1fr 1fr; }",
        why: "Flexdagi kabi, grid ham **otaga** yoziladi."
      }
    },
    {
      title: "fr, repeat va minmax",
      body: `[[fr]] (fraction, ulush) — bo'sh joyning ulushi. [[1fr 2fr]]: ikkinchisi ikki baravar keng. [[repeat(3, 1fr)]] — uch marta yozish o'rniga.

[[minmax(200px, 1fr)]] — kamida 200px, ko'pi bilan bitta ulush.`,
      analogy: "Pitsani bo'lish: 1fr — bir bo'lak. Do'sting ikki bo'lak olsa (2fr), umumiy uch bo'lakning ikkitasi uniki.",
      why: "fr da gap oldindan ayiriladi, shuning uchun % dagi kabi toshib ketmaydi.",
      code: `.tor { display: grid; gap: 10px; margin-bottom: 10px; }
.a { grid-template-columns: 1fr 2fr 1fr; }
.b { grid-template-columns: 100px 1fr; }           /* qat'iy + qolgani */
.c { grid-template-columns: repeat(4, 1fr); }
.d { grid-template-columns: minmax(120px, 200px) 1fr; }
.tor div { background: #fbe3ee; padding: 10px; }`,
      lang: "css",
      demo: `<div class="tor a"><div>1fr</div><div>2fr</div><div>1fr</div></div><div class="tor b"><div>100px</div><div>1fr</div></div><div class="tor c"><div>1</div><div>2</div><div>3</div><div>4</div></div><div class="tor d"><div>120-200</div><div>1fr</div></div>`,
      mistake: {
        lang: "css",
        bad: ".tor { grid-template-columns: 33.33% 33.33% 33.33%; gap: 20px; }",
        good: ".tor { grid-template-columns: repeat(3, 1fr); gap: 20px; }",
        why: "Uchta 33.33% ning ustiga 40px gap qo'shilib, 100% dan oshadi. fr gap dan qolgan joyni bo'ladi."
      }
    },
    {
      title: "Elementni cho'zish: grid-column va grid-row",
      body: `Grid chiziqlari 1 dan raqamlanadi: 3 ustunda 4 ta chiziq bor. [[grid-column: 1 / 3]] — birinchi chiziqdan uchinchisigacha, ya'ni 2 ustun.

Qulayroq yozuv: [[span 2]] — ikki katak joy ol. [[1 / -1]] — boshidan oxirigacha.`,
      analogy: `Teatr chiptasi: "3-qator, 5-o'rindan 7-o'ringacha". Ikki joyni egallasang, ikkalasini ham aytasan.`,
      why: "Galereyadagi katta surat, jadvaldagi keng blok, butun enli banner uchun.",
      code: `.tor {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 60px;          /* o'zi ochilgan qatorlar bo'yi */
  gap: 8px;
}
.tor div { background: #fbe3ee; padding: 8px; }
.keng   { grid-column: 1 / 3; }
.baland { grid-row: span 2; }
.toliq  { grid-column: 1 / -1; }
.tor .keng, .tor .baland, .tor .toliq { background: #b3195f; color: white; }`,
      lang: "css",
      demo: `<div class="tor"><div class="keng">1 / 3</div><div class="baland">span 2 qator</div><div>3</div><div>4</div><div class="toliq">1 / -1</div></div>`,
      illustration: "grid-cells",
      mistake: {
        lang: "css",
        bad: ".keng { grid-column: 1 / 2; }  /* ikki ustun deb o'ylash */",
        good: ".keng { grid-column: 1 / 3; }",
        why: "Raqamlar ustun emas, **chiziq** raqami. 1 va 2 chiziq orasida bitta ustun bor."
      }
    },
    {
      title: "grid-template-areas",
      body: "Kataklarga nom berib, maketni matn bilan chizasan. Har qo'shtirnoq — bitta qator, har so'z — bitta katak. Bola [[grid-area: nom]] bilan o'z joyini oladi. Nuqta — bo'sh katak.",
      analogy: `Bino rejasi: qog'ozga "oshxona, oshxona, hojatxona" deb yozib chiqasan va reja darhol ko'zga tashlanadi.`,
      why: "Butun sahifa maketi uchun ideal. Media query da faqat matnni qayta chizasan, HTML o'zgarmaydi.",
      code: `.sahifa {
  display: grid;
  gap: 8px;
  grid-template-areas:
    "bosh"
    "asos"
    "yon"
    "past";
}
.sahifa > * { background: #fbe3ee; padding: 12px; }
.bosh { grid-area: bosh; }
.yon  { grid-area: yon; }
.asos { grid-area: asos; }
.past { grid-area: past; }

@media (min-width: 500px) {
  .sahifa {
    grid-template-columns: 150px 1fr;
    grid-template-areas:
      "bosh bosh"
      "yon  asos"
      "past past";
  }
}`,
      lang: "css",
      demo: `<div class="sahifa"><header class="bosh">bosh</header><main class="asos">asos<br>mazmun</main><aside class="yon">yon</aside><footer class="past">past</footer></div>`,
      illustration: "grid-areas",
      mistake: {
        lang: "css",
        bad: `.sahifa {
  grid-template-areas:
    "bosh bosh"
    "yon";
}`,
        good: `.sahifa {
  grid-template-areas:
    "bosh bosh"
    "yon  asos";
}`,
        why: "Hamma qatorda kataklar soni teng bo'lsin va har nom to'g'ri to'rtburchak hosil qilsin. Aks holda brauzer butun qatorni e'tiborsiz qoldiradi."
      }
    },
    {
      title: "auto-fit va auto-fill",
      body: `[[repeat(auto-fit, minmax(160px, 1fr))]] — "kamida 160px li ustunlardan nechta sig'sa, shuncha qil". Bu bir qator bilan responsive galereya.

auto-fit bo'sh ustunlarni yig'ib, elementlarni kengaytiradi. auto-fill bo'sh joyni ustun sifatida saqlaydi.`,
      analogy: "Kitob javoni: javon kengaysa, qatorga ko'proq kitob sig'adi, hech kim sanab o'tirmaydi.",
      why: "Kartalar soni noma'lum bo'lganda: mahsulotlar, maqolalar, rasmlar. Media query yozishga hojat qolmaydi.",
      code: `.galereya {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr));
  gap: 10px;
}
.galereya div { background: #fbe3ee; border: 1px solid #b3195f; padding: 20px; }`,
      lang: "css",
      demo: `<div class="galereya"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div></div>`,
      illustration: "auto-fit",
      mistake: {
        lang: "css",
        bad: ".g { grid-template-columns: repeat(auto-fit, 1fr); }",
        good: ".g { grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }",
        why: "auto-fit ga eng kichik o'lcham kerak, aks holda nechta ustun sig'ishini hisoblab bo'lmaydi va qoida ishlamaydi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "css",
      task: "Chapda 200px yon panel, o'ngda qolgan joy, orasi 24px bo'lgan grid yoz.",
      solution: `.sahifa {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 24px;
}`
    },
    {
      level: "O'rta",
      lang: "css",
      task: "Element grid katagining aniq o'rtasida tursin. Keyin hamma kataklar uchun shuni qisqa yoz.",
      solution: `/* bitta element */
.element {
  justify-self: center;
  align-self: center;
}
/* hammasi uchun, otaga */
.tor {
  display: grid;
  place-items: center;    /* align-items va justify-items birga */
}`,
      note: "Bitta elementni ekran markaziga qo'yishning eng qisqa yo'li ham shu: [[display: grid; place-items: center]]."
    },
    {
      level: "Qiyin",
      lang: "css",
      task: "Maqola sahifasi: matn markazda ko'pi bilan 600px, chetlarda bo'sh joy, lekin [[.keng]] rasm butun ekran enini egallasin.",
      solution: `.maqola {
  display: grid;
  grid-template-columns:
    1fr
    min(600px, 100% - 32px)
    1fr;
}
.maqola > * { grid-column: 2; }
.maqola > .keng {
  grid-column: 1 / -1;
  width: 100%;
}`,
      note: "Hamma narsa o'rta ustunda, faqat .keng birinchi chiziqdan oxirgisigacha cho'ziladi."
    }
  ],
  homework: {
    task: `Shaxsiy saytingning "Ishlarim" sahifasini grid galereyaga, bosh sahifa maketini grid-template-areas ga o'tkaz.`,
    checklist: [
      "Galereya auto-fit va minmax bilan",
      "Kamida bitta karta ikki katakni egallaydi",
      "Maket areas bilan yozilgan va breakpoint da qayta chizilgan",
      "Ulushlar % emas, fr da",
      "Menyu kabi bir qatorli joylar flex da qolgan"
    ]
  },
  quiz: [
    {
      q: "Grid va flex ni qachon tanlaysan?",
      options: [
        ["Ikki yo'nalish muhim bo'lsa grid, bittasi bo'lsa flex", "Ular bir-birini to'ldiradi."],
        ["Doim grid, flex eskirgan", "Flex eskirmagan."],
        ["Grid faqat rasm uchun", "Har qanday maket uchun ishlaydi."]
      ],
      answer: 0
    },
    {
      q: "[[1fr 3fr]] da birinchi ustun qancha?",
      options: [
        ["Bo'sh joyning chorak qismi", "Jami 4 ulush, unga 1 tasi."],
        ["Uchdan bir qismi", "Jami ulush 4 ta, 3 emas."],
        ["1px", "fr piksel emas."]
      ],
      answer: 0
    },
    {
      q: "4 ustunli gridda chiziqlar nechta?",
      options: [
        ["5 ta", "Har ustunning ikki chetida chiziq bor."],
        ["4 ta", "Bu ustunlar soni."],
        ["3 ta", "Bu oraliqlar soni."]
      ],
      answer: 0
    },
    {
      q: "Butun qatorni egallash uchun?",
      options: [
        ["[[grid-column: 1 / -1]]", "-1 oxirgi chiziqni bildiradi."],
        ["[[grid-column: 100%]]", "Foiz qabul qilinmaydi."],
        ["[[width: 100vw]]", "Katakdan chiqib, scroll paydo bo'ladi."]
      ],
      answer: 0
    },
    {
      q: "auto-fit nima qiladi?",
      options: [
        ["Sig'adigan ustunlar sonini o'zi hisoblaydi", "minmax bilan birga ishlatiladi."],
        ["Shriftni moslaydi", "Shriftga aloqasi yo'q."],
        ["Qator bo'yini tenglaydi", "Buni grid-auto-rows beradi."]
      ],
      answer: 0
    }
  ],
  recap: "Grid ota elementga yoziladi. fr — bo'sh joy ulushi, areas — maketni chizish, auto-fit bilan minmax — media query siz galereya.",
  links: [
    ["MDN: CSS grid", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids"],
    ["web.dev: Grid", "https://web.dev/learn/css/grid"],
    ["Grid Garden o'yini", "https://cssgridgarden.com/"]
  ],
  terms: [
    ["grid", "Qator va ustunli ikki o'lchovli joylashuv."],
    ["fr", "Bo'sh joyning ulushi."],
    ["minmax()", "Eng kam va eng ko'p o'lcham."],
    ["grid-area", "Elementning nomlangan joyi."],
    ["auto-fit", "Sig'adigan ustunlar sonini avtomatik hisoblash."],
    ["span", "Nechta katakni egallash."]
  ],
  playground: {
    task: "Birinchi rasmni 2×2 katakka cho'z. Keyin oxirgisini butun qatorga yoy ([[1 / -1]]). [[grid-auto-flow: dense]] qo'shsang nima o'zgaradi?",
    html: `<div class="galereya">
  <img src="tog.jpg" alt="Tog'">
  <img src="shahar.jpg" alt="Shahar">
  <img src="avatar.jpg" alt="Manzara">
  <img src="shahar.jpg" alt="Shahar">
  <img src="tog.jpg" alt="Tog'">
</div>`,
    h: 250,
    css: `.galereya {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 90px;
  gap: 8px;
}
.galereya img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}`
  }
},

{
  id: "2-10",
  month: 2,
  day: 10,
  duration: "90 daqiqa",
  title: "Bootstrap: 1-qism",
  summary: "Tayyor class lar bilan CSS yozmasdan sahifa yig'asan.",
  goals: [
    "Bootstrap ni loyihaga ulaysan",
    "Container, row va col bilan ishlaysan",
    "Masofa class larini o'qib tushunasan",
    "Rang, tugma, matn va chegara class larini ishlatasan"
  ],
  sections: [
    {
      title: "Bootstrap nima",
      body: `Bootstrap — tayyor CSS class lar va JavaScript qismlar to'plami. **Framework** (karkas) deb ham ataladi. [[class="btn btn-primary"]] yozasan, tugma tayyor.`,
      analogy: "Tayyor oshxona mebeli: o'lchami standart, tez yig'iladi. O'zing yasagan mebel esa aynan xonangga mos, lekin vaqt ketadi.",
      why: "Admin panel, ichki tizim, tezkor namuna (prototip) uchun qulay. Kamchiligi: hamma sayt bir-biriga o'xshab qoladi va ishlatilmagan CSS ham yuklanadi. CSS ni yaxshi bilib olgandan keyin ishlat.",
      code: `<!-- bootstrap -->
<div class="card" style="width: 16rem">
  <div class="card-body">
    <h5 class="card-title">HTML kursi</h5>
    <p class="card-text">12 ta dars, bir oy.</p>
    <a href="/kurs" class="btn btn-primary">Yozilish</a>
  </div>
</div>`,
      lang: "html",
      demo: true,
      mistake: {
        lang: "html",
        bad: `<div class="btn btn-primary" onclick="yubor()">Yuborish</div>`,
        good: `<button type="button" class="btn btn-primary">Yuborish</button>`,
        why: "Bootstrap faqat ko'rinish beradi. To'g'ri HTML tegini tanlash baribir sening ishing."
      }
    },
    {
      title: "O'rnatish",
      body: `Eng oson usul — **CDN** (fayllarni dunyo bo'ylab tarqatadigan tez serverlar) havolasi. CSS head ga, JavaScript body oxiriga. Aniq havolani [[getbootstrap.com]] dan nusxala: u yerda versiya va tekshirish kodi ([[integrity]]) yangi bo'ladi.

Ikkinchi usul — npm: [[npm install bootstrap]].`,
      analogy: "CDN — kerak paytda taksi chaqirish. npm — o'z mashinang: garajda turadi, sozlash mumkin.",
      why: "Mashq uchun CDN yetadi. Ranglarini Sass orqali o'zgartirmoqchi bo'lsang yoki internetga bog'lanmaslik kerak bo'lsa, npm.",
      code: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bootstrap</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <h1 class="text-primary">Ulandi</h1>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,
      lang: "html",
      result: `Sarlavha ko'k rangda va Bootstrap shriftida chiqsa, ulangan.
bundle fayli dropdown va modal uchun kerak.`,
      mistake: {
        lang: "html",
        bad: `<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="bootstrap.min.css">`,
        good: `<link rel="stylesheet" href="bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">`,
        why: "O'z CSS ing keyin turishi kerak, aks holda Bootstrap sening qoidalaringni bosib ketadi."
      }
    },
    {
      title: "Breakpoint va containerlar",
      body: `Bootstrap ning tayyor nuqtalari: [[sm]] 576px, [[md]] 768px, [[lg]] 992px, [[xl]] 1200px, [[xxl]] 1400px. Harfsiz class eng kichik ekrandan boshlab ishlaydi (mobile-first).

[[.container]] — har nuqtada qat'iy enli markaz quti, [[.container-fluid]] — butun en. Ichida [[.row]] (qator), uning ichida [[.col]] (ustun). Qator 12 ulushga bo'linadi.`,
      analogy: "Non bo'laklash: non 12 bo'lak. Ikki kishi 6 tadan, uch kishi 4 tadan oladi.",
      why: `[[col-12 col-md-4]] ni shunday o'qi: "telefonda 12 tadan 12, planshetdan boshlab 12 tadan 4". Ya'ni telefonda ustma-ust, kengroqda uch ustun.`,
      code: `<!-- bootstrap -->
<div class="container">
  <div class="row">
    <div class="col-12 col-sm-4"><div class="bg-primary-subtle p-3">1-ustun</div></div>
    <div class="col-12 col-sm-4"><div class="bg-primary-subtle p-3">2-ustun</div></div>
    <div class="col-12 col-sm-4"><div class="bg-primary-subtle p-3">3-ustun</div></div>
  </div>
</div>`,
      lang: "html",
      demo: true,
      illustration: "bootstrap-grid",
      mistake: {
        lang: "html",
        bad: `<div class="row">
  <p>Matn</p>
</div>`,
        good: `<div class="container">
  <div class="row">
    <div class="col"><p>Matn</p></div>
  </div>
</div>`,
        why: "row ning ikki yonida manfiy margin bor, uni container va col muvozanatlaydi. Mazmun doim col ichida tursin."
      }
    },
    {
      title: "Margin, padding va width",
      body: `Nomi uch bo'lakdan: xususiyat ([[m]], [[p]]), tomon ([[t]] tepa, [[b]] past, [[s]] boshi, [[e]] oxiri, [[x]] yonlar, [[y]] tepa-past), o'lcham (0–5). [[mt-3]] — tepadan 1rem.

En uchun [[w-25]], [[w-50]], [[w-75]], [[w-100]].`,
      analogy: `Qisqartma til: "MT3" — "Margin, Tepa, 3-daraja". Bir marta o'rgansang, hammasini o'qiysan.`,
      why: "Mayda masofalar uchun alohida class o'ylab topmaysan. [[mx-auto]] blokni markazga qo'yadi, [[ms-auto]] flexda o'ngga itaradi.",
      code: `<!-- bootstrap -->
<div class="bg-warning-subtle p-3 mb-2">p-3 va mb-2</div>
<div class="bg-warning-subtle px-5 py-1 mb-4">px-5 py-1</div>
<div class="bg-info-subtle w-50 mx-auto text-center">w-50 mx-auto</div>`,
      lang: "html",
      demo: true,
      illustration: "bs-spacing",
      mistake: {
        lang: "html",
        bad: `<div class="ml-3 mr-3">Eski yozuv</div>`,
        good: `<div class="ms-3 me-3">Bootstrap 5 yozuvi</div>`,
        why: "5-versiyada left/right o'rniga start/end keldi. Eski darslardagi ml, mr endi ishlamaydi."
      }
    },
    {
      title: "Flex, align-items, justify-content va gutters",
      body: `Flex uchun: [[d-flex]], [[justify-content-between]], [[align-items-center]], [[flex-column]], [[gap-3]]. Breakpoint ham qo'shiladi: [[d-none d-md-flex]].

**Gutter** — row dagi ustunlar orasidagi masofa: [[g-3]] hammasi, [[gx-3]] yonma-yon, [[gy-3]] ustma-ust.`,
      analogy: "Sen CSS da o'rgangan so'zlarning o'zi, faqat ikki nuqta o'rniga chiziqcha.",
      why: "Menyu, kartaning pastki qismi, forma tugmalari uchun. Gutter kartalar qatorga tushganda ham masofani saqlaydi.",
      code: `<!-- bootstrap -->
<div class="d-flex justify-content-between align-items-center bg-light p-3 mb-3">
  <strong>Logo</strong>
  <div class="d-flex gap-2">
    <button type="button" class="btn btn-sm btn-outline-primary">Kirish</button>
    <button type="button" class="btn btn-sm btn-primary">Ro'yxat</button>
  </div>
</div>
<div class="container-fluid">
  <div class="row g-2">
    <div class="col-6"><div class="p-3 bg-success-subtle">g-2</div></div>
    <div class="col-6"><div class="p-3 bg-success-subtle">g-2</div></div>
    <div class="col-6"><div class="p-3 bg-success-subtle">g-2</div></div>
  </div>
</div>`,
      lang: "html",
      demo: true,
      mistake: {
        lang: "html",
        bad: `<div class="justify-content-center">
  <button class="btn btn-primary">Ok</button>
</div>`,
        good: `<div class="d-flex justify-content-center">
  <button type="button" class="btn btn-primary">Ok</button>
</div>`,
        why: "justify-content faqat flex (yoki grid) da ishlaydi, shuning uchun d-flex shart."
      }
    },
    {
      title: "Ranglar, tugma, typography va border",
      body: `Ranglar ma'no bilan nomlangan: [[primary]] asosiy, [[success]] muvaffaqiyat, [[danger]] xavf, [[warning]] ogohlantirish, [[secondary]] ikkinchi darajali. Ular hamma joyda takrorlanadi: [[text-danger]], [[bg-success]], [[btn-warning]].

Matn: [[fs-1]]…[[fs-6]] o'lcham, [[fw-bold]] qalin, [[text-center]]. Chegara: [[border]], [[border-top]], [[rounded]], [[rounded-circle]].`,
      analogy: "Yo'l belgilari ranglari: qizil — taqiq, sariq — ehtiyot. Rang nomi emas, ma'nosi muhim.",
      why: "Tayyor tugma turlari: to'liq [[btn-primary]], chiziqli [[btn-outline-primary]], o'lcham [[btn-lg]] va [[btn-sm]]. Bitta joyda faqat bitta asosiy (primary) tugma bo'lsin.",
      code: `<!-- bootstrap -->
<p class="fs-3 fw-bold text-danger mb-1">Joylar tugayapti</p>
<p class="text-secondary">Ikkinchi darajali matn</p>
<button type="button" class="btn btn-primary">Asosiy</button>
<button type="button" class="btn btn-outline-secondary">Chiziqli</button>
<button type="button" class="btn btn-danger btn-sm">O'chirish</button>
<div class="border border-2 border-success rounded p-3 mt-3">Chegarali blok</div>
<img src="avatar.jpg" alt="Avatar" width="64" height="64" class="rounded-circle border mt-3">`,
      lang: "html",
      demo: true,
      mistake: {
        lang: "html",
        bad: `<p class="text-warning">Diqqat, muhim matn!</p>`,
        good: `<p class="alert alert-warning">Diqqat, muhim matn!</p>`,
        why: "Sariq matn oq fonda deyarli o'qilmaydi. alert to'q matn va och fonni birga beradi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "html",
      task: "Markazda turgan, ichki masofasi katta, burchagi yumaloq och fonli blok yoz.",
      solution: `<div class="w-50 mx-auto p-5 bg-light rounded text-center">Salom</div>`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Ikki ustunli bo'lim: telefonda ustma-ust, md dan 8 va 4 ulush. O'ngdagisi telefonda ko'rinmasin.",
      solution: `<div class="container">
  <div class="row">
    <main class="col-12 col-md-8">Maqola</main>
    <aside class="d-none d-md-block col-md-4">Bezakli blok</aside>
  </div>
</div>`,
      note: "[[d-none]] hamma ekranda yashiradi, [[d-md-block]] 768px dan qaytadan ko'rsatadi."
    },
    {
      level: "Qiyin",
      lang: "html",
      task: "Faqat Bootstrap class lari bilan narx kartasini yig': sarlavha, katta narx, uch bandli ro'yxat, pastda butun enli tugma.",
      solution: `<div class="card text-center shadow-sm" style="max-width: 18rem">
  <div class="card-header fw-bold">Standart</div>
  <div class="card-body d-flex flex-column">
    <p class="fs-2 fw-bold mb-3">400 000 so'm</p>
    <ul class="list-unstyled mb-4">
      <li class="py-1">12 ta dars</li>
      <li class="py-1">Uy vazifasi tekshiruvi</li>
      <li class="py-1">Sertifikat</li>
    </ul>
    <button type="button" class="btn btn-primary w-100 mt-auto">Tanlash</button>
  </div>
</div>`
    }
  ],
  homework: {
    task: "Narxlar sahifasini faqat Bootstrap bilan yig': menyu, sarlavha, uchta narx kartasi, FAQ.",
    checklist: [
      "Bootstrap CSS o'z faylingdan oldin ulangan",
      "Kartalar telefonda ustma-ust, md dan 3 ustun",
      "Masofalar faqat m- va p- class lari bilan",
      "Bitta asosiy tugma ajralib turadi",
      "Alohida CSS 10 qatordan oshmaydi"
    ]
  },
  quiz: [
    {
      q: "[[col-md-6]] nima degani?",
      options: [
        ["768px dan boshlab qatorning yarmi", "12 ulushdan 6 tasi."],
        ["6 ta ustun", "Raqam ulushni bildiradi."],
        ["6px masofa", "Masofa m, p yoki g bilan beriladi."]
      ],
      answer: 0
    },
    {
      q: "Telefonda [[col-md-6]] qanday turadi?",
      options: [
        ["Butun qatorni egallaydi", "md gacha qoida ishlamaydi."],
        ["Yarmini egallaydi", "Buning uchun [[col-6]] kerak."],
        ["Yashirinadi", "Yashirish d-none bilan."]
      ],
      answer: 0
    },
    {
      q: "[[py-4]] nima?",
      options: [
        ["Tepa va pastdan ichki masofa", "p — padding, y — vertikal."],
        ["Ikki yondan tashqi masofa", "Bu [[mx-4]]."],
        ["4px chegara", "Chegara border bilan."]
      ],
      answer: 0
    },
    {
      q: "O'z CSS faylingni qayerga ulaysan?",
      options: [
        ["Bootstrapdan keyin", "Shunda qoidalaring ustun bo'ladi."],
        ["Bootstrapdan oldin", "Bootstrap ularni bosib ketadi."],
        ["Farqi yo'q", "Tartib cascade da muhim."]
      ],
      answer: 0
    },
    {
      q: "[[ms-auto]] flex ichida nima qiladi?",
      options: [
        ["Elementni o'ng chetga itaradi", "Chap margin butun bo'sh joyni oladi."],
        ["Shriftni kichraytiradi", "s — start, chap tomon."],
        ["Elementni markazga qo'yadi", "Bu [[mx-auto]]."]
      ],
      answer: 0
    }
  ],
  recap: "Bootstrap: container → row → col, 12 ulush. Masofa m-/p-, rang ma'nosi bilan. O'z CSS ing doim keyin ulanadi.",
  links: [
    ["Bootstrap: Grid", "https://getbootstrap.com/docs/5.3/layout/grid/"],
    ["Bootstrap: Spacing", "https://getbootstrap.com/docs/5.3/utilities/spacing/"],
    ["Bootstrap: Buttons", "https://getbootstrap.com/docs/5.3/components/buttons/"]
  ],
  terms: [
    ["framework", "Tayyor qismlardan iborat ish karkasi."],
    ["Bootstrap", "Eng mashhur CSS frameworklardan biri."],
    ["CDN", "Fayllarni tez yetkazadigan serverlar tarmog'i."],
    ["container", "Mazmunni markazda ushlaydigan quti."],
    ["row va col", "Bootstrap to'ridagi qator va ustun."],
    ["gutter", "Ustunlar orasidagi masofa."],
    ["utility class", "Bitta kichik ish qiladigan class: mt-3, d-flex."]
  ],
  playground: {
    task: "Kartalar telefonda ustma-ust, kengroqda yonma-yon tursin: [[col-12 col-sm-4]]. [[g-3]] qo'sh, tugmalarni har xil turga almashtir.",
    html: `<!-- bootstrap -->
<div class="container py-3">
  <h2 class="mb-3">Kurslar</h2>
  <div class="row">
    <div class="col">
      <div class="border rounded p-3">
        <h5>HTML</h5>
        <button type="button" class="btn btn-primary btn-sm">Ochish</button>
      </div>
    </div>
    <div class="col">
      <div class="border rounded p-3">
        <h5>CSS</h5>
        <button type="button" class="btn btn-primary btn-sm">Ochish</button>
      </div>
    </div>
  </div>
</div>`,
    h: 230
  }
},

{
  id: "2-11",
  month: 2,
  day: 11,
  duration: "80 daqiqa",
  title: "Bootstrap: 2-qism",
  summary: "Tayyor komponentlardan sahifa yig'asan va uni o'z uslubingga moslaysan.",
  goals: [
    "Navbar, karta va formani birlashtirasan",
    "Bootstrap ranglarini o'zgaruvchi orqali almashtirasan",
    "Kerakli qismini Sass bilan yig'asan",
    "Responsive class larni birga ishlatasan"
  ],
  sections: [
    {
      title: "Amaliyot: landing yig'ish",
      body: `Landing — bitta maqsadli sahifa (yozilish, sotib olish). Bootstrap da u tayyor bloklardan yig'iladi: [[navbar]], hero, [[card]], [[accordion]], forma.

Tartib: hujjatdan komponentni topasan, nusxalaysan, matnini almashtirasan, keraksizini o'chirasan.`,
      analogy: "Lego: g'ishtlar tayyor, sen qaysi tartibda terishni hal qilasan.",
      why: "Tezkor namunani mijozga bir kunda ko'rsatish mumkin. Nusxalagan har qatorni tushunib ol, aks holda xatoni topolmaysan.",
      code: `<!-- bootstrap -->
<nav class="navbar bg-dark px-3" data-bs-theme="dark">
  <span class="navbar-brand">Til markazi</span>
  <a class="btn btn-sm btn-light" href="/yozilish">Yozilish</a>
</nav>
<header class="bg-primary-subtle text-center p-4">
  <h1 class="h2">Ingliz tili noldan</h1>
  <p class="lead mb-3">Guruhda 8 kishi</p>
  <a class="btn btn-primary" href="/sinov">Sinov darsi</a>
</header>
<div class="container py-3">
  <div class="row g-3">
    <div class="col-sm-6"><div class="card h-100"><div class="card-body"><h2 class="h5">A1</h2><p class="mb-0">Boshlovchilar uchun.</p></div></div></div>
    <div class="col-sm-6"><div class="card h-100"><div class="card-body"><h2 class="h5">B1</h2><p class="mb-0">Suhbat, grammatika va imtihonga tayyorlov.</p></div></div></div>
  </div>
</div>`,
      lang: "html",
      demo: true,
      mistake: {
        lang: "html",
        bad: "<h5>Bosh sarlavha</h5>",
        good: `<h1 class="h5">Bosh sarlavha</h1>`,
        why: "Kichik ko'rinish uchun h5 tegini tanlama. [[.h5]] class i o'lchamni beradi, teg esa ma'noni saqlaydi. [[h-100]] kartalar bo'yini tenglaydi."
      }
    },
    {
      title: "O'zingga moslash (custom)",
      body: `Bootstrap 5.3 komponentlari CSS o'zgaruvchilari bilan yozilgan: [[--bs-btn-bg]], [[--bs-body-font-family]]. Ularni o'z faylingda qayta bersang, [[!important]] siz moslanadi.

Chuqurroq moslash uchun Sass: [[$primary]] ni o'zgartirib, Bootstrap ni qayta yig'asan.`,
      analogy: "Tayyor uyni ta'mirlash: devorga tegmay bo'yoqni almashtirasan (o'zgaruvchi) yoki qurilish paytida loyihani o'zgartirasan (Sass).",
      why: "Moslamasang, sayting minglab boshqa saytga o'xshab qoladi. Kamida asosiy rang, shrift va burchak radiusini almashtir.",
      code: `<!-- bootstrap -->
<style>
  :root { --bs-border-radius: 0; }
  .btn-brend {
    --bs-btn-bg: #b3195f;
    --bs-btn-color: #fff;
    --bs-btn-border-color: #b3195f;
    --bs-btn-hover-bg: #7d0f41;
    --bs-btn-hover-color: #fff;
  }
</style>
<button type="button" class="btn btn-primary">Oddiy</button>
<button type="button" class="btn btn-brend">Brend rangida</button>`,
      lang: "html",
      demo: true,
      illustration: "bs-custom",
      mistake: {
        lang: "css",
        bad: `/* bootstrap.min.css faylining ichida */
.btn-primary { background: #b3195f; }`,
        good: `/* o'z style.css faylimda */
.btn-primary { --bs-btn-bg: #b3195f; --bs-btn-border-color: #b3195f; }`,
        why: "Bootstrap faylini to'g'ridan-to'g'ri o'zgartirsang, yangilaganingda hamma ishing o'chib ketadi."
      }
    },
    {
      title: "Sass bilan yig'ish",
      body: `npm orqali o'rnatilgan Bootstrap ning SCSS manbasi [[node_modules/bootstrap/scss]] da turadi. O'zgaruvchini undan **oldin** bersang, butun to'plam yangi rangda yig'iladi.

Bootstrap 5.3 ning o'z ichki fayllari hali [[@import]] da yozilgan, shuning uchun bu yerda istisno sifatida @import ishlatiladi va Sass ogohlantirish chiqaradi.`,
      analogy: "Bo'yoqni zavodda aralashtirish: har mashinani keyin qayta bo'yagandan ko'ra, konveyerga boshqa rang berasan.",
      why: "Hamma [[text-primary]], [[bg-primary]], [[btn-primary]] birdan o'zgaradi, hover tuslari ham o'zi hisoblanadi.",
      code: `npm install bootstrap sass

scss/style.scss:
  $primary: #b3195f;            // Bootstrapdan oldin
  $font-family-base: "Rubik", sans-serif;
  @import "../node_modules/bootstrap/scss/bootstrap";

npx sass --load-path=. scss/style.scss css/style.css`,
      lang: "text",
      result: `css/style.css tayyor: bootstrap.min.css endi kerak emas.
btn-primary, text-primary, bg-primary hammasi #b3195f.`,
      mistake: {
        lang: "text",
        bad: `@import "bootstrap";
$primary: #b3195f;      // kech qoldi`,
        good: `$primary: #b3195f;
@import "bootstrap";`,
        why: `Bootstrap o'zgaruvchini [[!default]] bilan yozadi: "oldin berilmagan bo'lsa". Shuning uchun seniki oldin turishi kerak.`
      }
    },
    {
      title: "Responsive class lar",
      body: `Ko'p class ga breakpoint qo'shiladi: [[text-center text-md-start]], [[d-none d-lg-block]], [[flex-column flex-sm-row]], [[p-2 p-md-5]].

Qoida: harfsiz class telefondan boshlab ishlaydi, harflisi o'sha nuqtadan uni almashtiradi.`,
      analogy: `Avtobus jadvali: "ish kunlari har 10 daqiqada, shanbadan boshlab 20 daqiqada". Yangi qoida kelguncha eskisi amal qiladi.`,
      why: "Bitta media query yozmasdan ham butun sahifani moslashtirasan. Class ro'yxati juda uzayib ketsa, o'z class ingni yozgan ma'qul.",
      code: `<!-- bootstrap -->
<div class="d-flex flex-column flex-sm-row gap-2 p-3 bg-light">
  <button type="button" class="btn btn-primary">Telefonda ustun</button>
  <button type="button" class="btn btn-outline-primary">sm dan qator</button>
</div>
<p class="text-center text-sm-start mt-3">Telefonda markazda, keyin chapda</p>`,
      lang: "html",
      demo: true,
      mistake: {
        lang: "html",
        bad: `<div class="d-md-none d-block">Faqat kompyuterda</div>`,
        good: `<div class="d-none d-md-block">Faqat kompyuterda</div>`,
        why: `Birinchisi teskari ishlaydi: telefonda ko'rinadi, md dan yashirinadi. "Boshida yo'q, md dan bor" deb o'qi.`
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "css",
      task: "Bootstrap ning asosiy shriftini va fon rangini o'z faylingda almashtir.",
      solution: `body {
  --bs-body-font-family: "Rubik", sans-serif;
  --bs-body-bg: #fdf7fa;
}`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Kontakt formasini Bootstrap da yoz: ism va telefon md dan yonma-yon, xabar pastda, tugma telefonda butun enli.",
      solution: `<form class="container py-4">
  <div class="row g-3">
    <div class="col-12 col-md-6">
      <label class="form-label" for="ism">Ism</label>
      <input class="form-control" id="ism" name="ism" required>
    </div>
    <div class="col-12 col-md-6">
      <label class="form-label" for="tel">Telefon</label>
      <input class="form-control" id="tel" name="tel" type="tel">
    </div>
    <div class="col-12">
      <label class="form-label" for="xabar">Xabar</label>
      <textarea class="form-control" id="xabar" name="xabar" rows="4"></textarea>
    </div>
    <div class="col-12 d-grid d-md-block">
      <button type="submit" class="btn btn-primary">Yuborish</button>
    </div>
  </div>
</form>`,
      note: "[[d-grid]] tugmani butun enga cho'zadi, [[d-md-block]] md dan oddiy holatga qaytaradi."
    },
    {
      level: "Qiyin",
      lang: "html",
      task: "Telefonda yig'iladigan navbar yoz (Bootstrap JavaScript bilan ishlaydi). Qaysi atribut nimani ulayotganini izohla.",
      solution: `<nav class="navbar navbar-expand-md bg-light">
  <div class="container">
    <a class="navbar-brand" href="/">Kitobxon</a>
    <!-- target qiymati pastdagi id ga teng -->
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
            data-bs-target="#menyu" aria-controls="menyu"
            aria-expanded="false" aria-label="Menyu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="menyu">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link active" aria-current="page" href="/">Bosh sahifa</a></li>
        <li class="nav-item"><a class="nav-link" href="/kitob">Kitoblar</a></li>
      </ul>
    </div>
  </div>
</nav>`,
      note: "[[navbar-expand-md]]: 768px dan menyu ochiq turadi. Ishlashi uchun sahifa oxirida bootstrap.bundle.min.js ulangan bo'lsin."
    }
  ],
  homework: {
    task: "To'liq landing yasa: navbar, hero, kartalar, narxlar, FAQ va forma. Uni tayyor Bootstrap ga o'xshamaydigan qilib mosla.",
    checklist: [
      "Asosiy rang, shrift va radius almashtirilgan",
      "bootstrap.min.css fayliga tegilmagan",
      "!important ishlatilmagan",
      "360, 768 va 1200px da to'g'ri ko'rinadi",
      "Sarlavhalar tartibi (h1, h2, h3) buzilmagan"
    ]
  },
  quiz: [
    {
      q: "Tugma rangini to'g'ri almashtirish yo'li?",
      options: [
        ["O'z faylingda [[--bs-btn-bg]] ni berish", "Yangilanishda yo'qolmaydi."],
        ["bootstrap.min.css ni tahrirlash", "Yangi versiyada o'chib ketadi."],
        ["Har tugmaga style yozish", "Takror va boshqarib bo'lmaydi."]
      ],
      answer: 0
    },
    {
      q: "Sass da [[$primary]] qayerda yoziladi?",
      options: [
        ["Bootstrap import qilinishidan oldin", "U !default bilan ishlaydi."],
        ["Importdan keyin", "Kech, ranglar hisoblanib bo'lgan."],
        ["Farqi yo'q", "Tartib bu yerda hal qiladi."]
      ],
      answer: 0
    },
    {
      q: "[[text-center text-lg-start]] nima beradi?",
      options: [
        ["lg gacha markazda, undan boshlab chapda", "Harfsizi telefondan ishlaydi."],
        ["Faqat lg da markazda", "Teskari o'qilgan."],
        ["Hamma joyda chapda", "Kichik ekranda markaz ishlaydi."]
      ],
      answer: 0
    },
    {
      q: "h1 kichikroq ko'rinsin. Nima qilasan?",
      options: [
        [`[[<h1 class="h4">]]`, "Ma'no saqlanadi, ko'rinish o'zgaradi."],
        ["[[<h4>]] yozaman", "Sahifa bosh sarlavhasiz qoladi."],
        ["[[<p>]] yozaman", "Sarlavha ma'nosi yo'qoladi."]
      ],
      answer: 0
    },
    {
      q: "Navbar tugmasi menyuni ochmayapti. Birinchi nimani tekshirasan?",
      options: [
        ["Bootstrap JavaScript fayli ulanganmi", "collapse JS bilan ishlaydi."],
        ["Rangini", "Rang ochilishga ta'sir qilmaydi."],
        ["Shriftni", "Aloqasi yo'q."]
      ],
      answer: 0
    }
  ],
  recap: "Tayyor komponentni tushunib ishlat, rang va shriftni o'zgaruvchi bilan almashtir. Harfsiz class telefondan, md li class 768px dan ishlaydi.",
  links: [
    ["Bootstrap: CSS o'zgaruvchilari", "https://getbootstrap.com/docs/5.3/customize/css-variables/"],
    ["Bootstrap: Sass", "https://getbootstrap.com/docs/5.3/customize/sass/"],
    ["Bootstrap: Navbar", "https://getbootstrap.com/docs/5.3/components/navbar/"]
  ],
  terms: [
    ["landing", "Bitta maqsadli reklama sahifasi."],
    ["navbar", "Bootstrap ning tayyor menyu bloki."],
    ["!default", `Sass da "oldin berilmagan bo'lsa" degan belgi.`],
    ["prototip", "Tez yasalgan sinov namunasi."],
    ["data-bs-", "Bootstrap JavaScript ga buyruq beradigan atributlar."]
  ],
  playground: {
    task: `Tugmalarni [[btn-brend]] ga o'tkaz, radiusni o'zgartir ([[--bs-btn-border-radius]]) va [[data-bs-theme="dark"]] ni tashqi [[div]] ga qo'shib ko'r.`,
    html: `<!-- bootstrap -->
<div class="p-4 bg-body text-body">
  <h2>Yozilish</h2>
  <label class="form-label" for="e">Email</label>
  <input class="form-control mb-3" id="e" type="email" placeholder="ism@example.com">
  <button type="button" class="btn btn-primary">Yuborish</button>
</div>`,
    h: 260,
    css: `.btn-brend {
  --bs-btn-bg: #b3195f;
  --bs-btn-color: #fff;
  --bs-btn-border-radius: 20px;
  --bs-btn-hover-bg: #7d0f41;
  --bs-btn-hover-color: #fff;
}`
  }
},

{
  id: "2-12",
  month: 2,
  day: 12,
  duration: "100 daqiqa",
  title: "Git branchlar",
  summary: "Jamoadagi kabi ishlaysan: alohida branch, issue, birlashtirish va toza repo.",
  goals: [
    "Branch yaratib, birlashtirib, o'chirasan",
    "Conflict ni hal qilasan",
    "Issue ni to'g'ri yozasan",
    ".gitignore va README tayyorlaysan",
    "calc() ni to'g'ri ishlatasan"
  ],
  sections: [
    {
      title: "Branch yaratish va o'chirish",
      body: `**Branch** (shox) — tarixning alohida yo'li. Asosiysi [[main]]. Yangi ishni alohida branch da qilasan, main esa doim ishlab turadi.

[[git switch -c nom]] — yaratib, o'tish. Eski yozuvi [[git checkout -b nom]].`,
      analogy: "Kitobning qoralama nusxasi: istagancha chizasan, tayyor bo'lgach toza nusxaga ko'chirasan. Yoqmasa, tashlab yuborasan.",
      why: "Har vazifa — alohida branch. Jamoada ikki kishi bir vaqtda ishlaydi va bir-biriga xalaqit bermaydi. Nomlash: [[feature/menyu]], [[fix/forma-xatosi]].",
      code: `git switch -c feature/menyu     # yaratib o'tish
git branch                      # ro'yxat, * turgan joying
git switch main                 # qaytish
git branch -d feature/menyu     # o'chirish (birlashtirilgan bo'lsa)
git push origin --delete feature/menyu   # GitHubdan ham o'chirish`,
      lang: "bash",
      result: `Switched to a new branch 'feature/menyu'
* feature/menyu
  main
Switched to branch 'main'
Deleted branch feature/menyu (was 4d1c2aa).`,
      illustration: "git-branch",
      mistake: {
        lang: "bash",
        bad: `# main da turib to'g'ridan-to'g'ri ishlash
git commit -am "yarim tayyor menyu"
git push`,
        good: `git switch -c feature/menyu
git commit -am "Menyu: birinchi ko'rinish"
git push -u origin feature/menyu`,
        why: "main yarim tayyor kod bilan qolsa, Netlify uni darhol saytga chiqaradi."
      }
    },
    {
      title: "Git workflow: fetch, merge, pull, diff",
      body: `- [[git fetch]] — GitHubdagi yangiliklarni olib keladi, fayllaringga tegmaydi
- [[git merge nom]] — boshqa branch ni turgan joyingga qo'shadi
- [[git pull]] — fetch va merge birga
- [[git diff]] — hali add qilinmagan o'zgarishlarni qatorma-qator ko'rsatadi

Ikki branch bir qatorni har xil o'zgartirgan bo'lsa, **conflict** (to'qnashuv) chiqadi. Git belgilab beradi, sen kerakligini qoldirasan.`,
      analogy: `Ikki muharrir bir gapni turlicha tuzatdi. Kotib ikkalasini yonma-yon qo'yib so'raydi: "Qaysi biri qolsin?"`,
      why: "Har kuni ishni [[git pull]] bilan boshla: conflict kamroq bo'ladi. commit oldidan [[git diff]] bilan o'zgarishni o'qib chiq.",
      code: `git switch main
git pull
git merge feature/menyu`,
      lang: "bash",
      result: `Auto-merging index.html
CONFLICT (content): Merge conflict in index.html

index.html ichida:
<<<<<<< HEAD
<a href="/kurslar">Kurslar</a>
=======
<a href="/kurslar">Barcha kurslar</a>
>>>>>>> feature/menyu

Belgilarni o'chirib, kerakli qatorni qoldir, keyin:
git add index.html
git commit`,
      mistake: {
        lang: "text",
        bad: `<<<<<<< HEAD
<a href="/">Kurslar</a>
=======
(belgilar bilan birga commit qilindi)`,
        good: `<a href="/kurslar">Barcha kurslar</a>`,
        why: "Conflict belgilari kodda qolsa, ular sahifada ko'rinadi. add dan oldin fayldan [[<<<]] ni qidirib tekshir."
      }
    },
    {
      title: "git pull",
      body: "[[git pull]] uzoqdagi yangiliklarni olib, joriy branch ga qo'shadi. Kompyuteringda commit qilinmagan o'zgarish bo'lsa va u bir faylga tegishli bo'lsa, Git to'xtaydi.",
      analogy: "Umumiy daftarni oldingga olish: hamkasbing yozganini ko'rib, keyin davom ettirasan.",
      why: "Push rad etilsa ([[rejected]]), sababi odatda shu: kimdir sendan oldin push qilgan. Avval pull, keyin push.",
      code: `git push
# rad etildi, demak avval yangiligini olamiz
git stash          # tugallanmagan ishni vaqtincha chetga olish
git pull
git stash pop      # ishni qaytarish
git push`,
      lang: "bash",
      result: ` ! [rejected]        main -> main (fetch first)
Saved working directory and index state WIP on main
Updating 3f2a91c..8be01d7
Fast-forward
Dropped refs/stash@{0}`,
      mistake: {
        lang: "bash",
        bad: "git push --force",
        good: `git pull
git push`,
        why: "force hamkasbingning commitlarini o'chirib yuborishi mumkin. Umumiy branch da ishlatma."
      }
    },
    {
      title: "GitHub issues",
      body: `**Issue** — vazifa yoki xato haqidagi yozuv. Har birining raqami bor ([[#12]]). **Label** (yorliq) turini bildiradi: [[bug]] — xato, [[enhancement]] — yaxshilash, [[documentation]].

Pull request — "branch imni main ga qo'shing" degan so'rov. Unda [[Closes #12]] deb yozsang, birlashganda issue o'zi yopiladi.`,
      analogy: `Usta uchun ariza: "Kran oqyapti" emas, "2-qavat oshxona krani, issiq suv ochilganda oqadi".`,
      why: "Yaxshi issue ni o'qigan odam savol bermasdan ishga kirisha oladi. Yolg'iz ishlasang ham issue lar reja vazifasini bajaradi.",
      code: `Sarlavha: Aloqa formasi iPhone da yuborilmayapti
Label: bug

Qadamlar:
1. iPhone, Safari da /aloqa ni och
2. Hamma maydonni to'ldir, "Yuborish" ni bos

Kutilgan: "Xabar yuborildi" yozuvi
Haqiqatda: hech narsa bo'lmaydi
Rasm: (skrinshot)`,
      lang: "text",
      result: `Issue #12 ochildi.

Keyin:
git switch -c fix/forma-12
git commit -m "Forma yuborish tuzatildi, closes #12"`,
      illustration: "issue-flow",
      mistake: {
        lang: "text",
        bad: "Sarlavha: ishlamayapti!!!",
        good: `Sarlavha: Savatdagi "+" tugmasi sonni ikki marta oshiradi`,
        why: `Sarlavhada qayer va nima bo'layotgani tursin. "Ishlamayapti" 20 ta issue ichida hech narsa demaydi.`
      }
    },
    {
      title: ".gitignore va README",
      body: `[[.gitignore]] — Git kuzatmasligi kerak bo'lgan fayllar ro'yxati: [[node_modules/]] (minglab yuklangan fayl), [[.env]] (maxfiy kalitlar), tizim fayllari.

[[README.md]] — repo ochilganda ko'rinadigan tushuntirish. U **Markdown** da (oddiy belgilar bilan formatlangan matnda) yoziladi.`,
      analogy: `.gitignore — ko'chayotganda "bularni olmaymiz" ro'yxati. README — uy eshigidagi "Xush kelibsiz, bu yerda nima bor" taxtachasi.`,
      why: "Ish beruvchi repongni ochganda birinchi README ni ko'radi: nima, qanday ishga tushadi, ishlab turgan havola va skrinshot.",
      code: `.gitignore:
  node_modules/
  .env
  .DS_Store
  dist/

README.md:
  # Kitobxon
  Kitoblar katalogi. HTML, SCSS va Bootstrap bilan yozilgan.

  **Sayt:** https://kitobxon.netlify.app

  ## Ishga tushirish
  1. \`npm install\`
  2. \`npx sass --watch scss:css\``,
      lang: "text",
      result: `GitHub sahifasida:
  Kitobxon (katta sarlavha)
  Kitoblar katalogi...
  Sayt: havola
  Ishga tushirish: 1, 2`,
      mistake: {
        lang: "bash",
        bad: `echo ".env" >> .gitignore
# lekin .env oldin commit qilingan edi: baribir kuzatiladi`,
        good: `echo ".env" >> .gitignore
git rm --cached .env
git commit -m ".env kuzatuvdan chiqarildi"`,
        why: ".gitignore faqat hali kuzatilmagan fayllarga ta'sir qiladi. Kalit tarixda qolgan bo'lsa, uni almashtirish ham shart."
      }
    },
    {
      title: "CSS calc()",
      body: "[[calc()]] — brauzerda ishlaydigan hisob-kitob. Turli birliklarni aralashtira oladi: [[calc(100% - 240px)]]. Kerakli belgilar: [[+ - * /]].",
      analogy: "Chegirma hisoblagich: narx o'zgarsa, javob ham o'zi o'zgaradi.",
      why: "Menyu bo'yini ayirib qolgan ekranni olish, o'zgaruvchilar bilan hisoblash uchun. Grid yoki flex yechadigan joyda calc shart emas.",
      code: `:root { --menyu: 48px; }

.bosh { height: var(--menyu); background: #b3195f; color: white; }
.asos {
  height: calc(180px - var(--menyu));
  background: #fbe3ee;
}
.ustun { width: calc((100% - 20px) / 3); background: #d9a7c0; margin-top: 10px; }`,
      lang: "css",
      demo: `<div class="bosh">Menyu: 48px</div><div class="asos">Qolgan bo'y</div><div class="ustun">(100% - 20px) / 3</div>`,
      mistake: {
        lang: "css",
        bad: ".a { width: calc(100%-20px); }",
        good: ".a { width: calc(100% - 20px); }",
        why: "[[+]] va [[-]] atrofida bo'sh joy **majburiy**. Bo'lmasa, butun qoida ishlamaydi."
      }
    },
    {
      title: "GitLab va Bitbucket",
      body: "GitHub yagona emas. **GitLab** — avtomatik tekshirish va joylash (CI/CD) vositalari ichida, kompaniya o'z serveriga ham o'rnata oladi. **Bitbucket** — Atlassian niki, Jira (vazifalar dasturi) bilan yaxshi bog'lanadi.",
      analogy: "Turli banklar: karta va ilova boshqacha, lekin pul o'tkazish tamoyili bir xil.",
      why: "Git buyruqlari hammasida bir xil, faqat sayt ko'rinishi va ba'zi atamalar farq qiladi. Ishga kirganda kompaniya qaysi birini ishlatsa, bir kunda o'rganib olasan.",
      code: `              GitHub          GitLab           Bitbucket
Birlashtirish Pull request    Merge request    Pull request
Avtomatika    GitHub Actions  GitLab CI/CD     Pipelines
Kuchli tomoni ochiq loyihalar o'z serveriga    Jira bilan
                              o'rnatish        bog'lanish`,
      lang: "text",
      result: `Uchalasida ham bir xil:
git clone, git push, git pull`,
      mistake: {
        lang: "text",
        bad: `"Biz GitLab ishlatamiz" → "Men faqat GitHub bilaman"`,
        good: `"GitLab ishlatmaganman, lekin Git va pull request jarayonini bilaman"`,
        why: "Bilim Git ning o'zida. Xizmat almashsa, faqat [[remote]] manzili almashadi."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "bash",
      task: "[[fix/rang]] branch ini yarat, bitta o'zgarish commit qil, main ga birlashtir va branch ni o'chir.",
      solution: `git switch -c fix/rang
git commit -am "Tugma rangi tuzatildi"
git switch main
git merge fix/rang
git branch -d fix/rang`
    },
    {
      level: "O'rta",
      lang: "bash",
      task: "Adashib main da ishlay boshlading, hali commit qilmagansan. O'zgarishlarni yangi branch ga o'tkaz.",
      solution: `git switch -c feature/yangi-ish   # o'zgarishlar sen bilan birga o'tadi
git add .
git commit -m "Yangi ish boshlandi"`,
      note: "Commit qilinmagan o'zgarishlar branch almashganda o'zing bilan ketadi, main toza qoladi."
    },
    {
      level: "Qiyin",
      lang: "bash",
      task: "Ataylab conflict chiqar va hal qil: ikki branch da bitta sarlavhani turlicha o'zgartir.",
      solution: `git switch -c a
echo "<h1>Variant A</h1>" > index.html
git commit -am "Sarlavha A"
git switch main
echo "<h1>Variant B</h1>" > index.html
git commit -am "Sarlavha B"
git merge a                 # CONFLICT chiqadi
# index.html ni och, belgilarni o'chirib bittasini qoldir
git add index.html
git commit -m "Sarlavha: A varianti tanlandi"`,
      note: "Fikringni o'zgartirsang, birlashtirishni [[git merge --abort]] bilan bekor qilasan."
    }
  ],
  homework: {
    task: "Oy yakuni: landing loyihangni GitHubda jamoadagi kabi yurit. Kamida 3 ta issue, 3 ta branch va pull request bo'lsin.",
    checklist: [
      "Har issue da qadamlar yoki aniq tavsif va label bor",
      "main da to'g'ridan-to'g'ri commit yo'q",
      ".gitignore da node_modules va .env bor",
      "README da tavsif, havola va skrinshot bor",
      "Bitta conflict ni o'zing hal qilding",
      "Sayt Netlify da ishlayapti"
    ]
  },
  quiz: [
    {
      q: "[[git fetch]] va [[git pull]] farqi?",
      options: [
        ["pull olib kelib, birlashtiradi ham", "fetch faqat olib keladi."],
        ["fetch tezroq pull", "Ular boshqa ish qiladi."],
        ["pull faqat rasm oladi", "Hamma o'zgarishni oladi."]
      ],
      answer: 0
    },
    {
      q: "Conflict qachon chiqadi?",
      options: [
        ["Ikki branch bir joyni turlicha o'zgartirganda", "Git qaysi biri to'g'riligini bilmaydi."],
        ["Har merge da", "Turli joylar bo'lsa, o'zi birlashtiradi."],
        ["Internet uzilganda", "Bunga aloqasi yo'q."]
      ],
      answer: 0
    },
    {
      q: "Issue ni avtomatik yopadigan yozuv?",
      options: [
        ["[[Closes #12]]", "Pull request birlashganda ishlaydi."],
        ["[[Delete 12]]", "Bunday buyruq yo'q."],
        ["[[#12 bor]]", "Bu faqat havola bo'ladi."]
      ],
      answer: 0
    },
    {
      q: "[[calc(100%-20px)]] nega ishlamaydi?",
      options: [
        ["Minus atrofida bo'sh joy yo'q", "Brauzer uni ayirish deb tushunmaydi."],
        ["Foiz ishlatib bo'lmaydi", "Aynan shu uchun calc kerak."],
        ["20px juda kichik", "O'lcham muhim emas."]
      ],
      answer: 0
    },
    {
      q: ".gitignore ga yozilgan fayl baribir kuzatilyapti. Nega?",
      options: [
        ["U oldin commit qilingan", "[[git rm --cached]] bilan chiqarasan."],
        [".gitignore ishlamaydi", "Faqat yangi fayllarga ta'sir qiladi."],
        ["Fayl juda katta", "Hajmga bog'liq emas."]
      ],
      answer: 0
    }
  ],
  recap: "Har vazifa alohida branch da, main doim ishlaydi. Kunni pull bilan boshla, conflict belgilarini tozala, README ni to'ldir.",
  links: [
    ["Git: Branching", "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"],
    ["GitHub: Issues", "https://docs.github.com/en/issues"],
    ["GitHub: Pull requests", "https://docs.github.com/en/pull-requests"],
    ["MDN: calc()", "https://developer.mozilla.org/en-US/docs/Web/CSS/calc"]
  ],
  terms: [
    ["branch", "Tarixning alohida yo'li."],
    ["merge", "Bir branch ni boshqasiga qo'shish."],
    ["conflict", "Bir joy ikki xil o'zgartirilganda chiqadigan to'qnashuv."],
    ["pull request", "Branch ni birlashtirish so'rovi."],
    ["issue", "Vazifa yoki xato haqidagi yozuv."],
    ["label", "Issue turini bildiradigan yorliq."],
    [".gitignore", "Git kuzatmaydigan fayllar ro'yxati."],
    ["README", "Loyihani tanishtiradigan fayl."],
    ["Markdown", "Oddiy belgilar bilan formatlangan matn."],
    ["stash", "Tugallanmagan ishni vaqtincha chetga olish."],
    ["CI/CD", "Kodni avtomatik tekshirish va joylash."],
    ["calc()", "CSS da hisob-kitob funksiyasi."]
  ],
  sideBySide: {
    task: "To'liq ish jarayoni: issue #5 ni branch da bajarib, birlashtirish.",
    code: `git switch main
git pull
git switch -c feature/faq-5
# ... kod yozildi ...
git diff
git add .
git commit -m "FAQ bo'limi qo'shildi, closes #5"
git push -u origin feature/faq-5
# GitHubda Pull request ochildi va Merge bosildi
git switch main
git pull
git branch -d feature/faq-5`,
    lang: "bash",
    result: `Switched to a new branch 'feature/faq-5'
[feature/faq-5 77ab310] FAQ bo'limi qo'shildi, closes #5
 1 file changed, 18 insertions(+)
 * [new branch] feature/faq-5 -> feature/faq-5
Switched to branch 'main'
Fast-forward
Deleted branch feature/faq-5 (was 77ab310).

GitHubda issue #5 yopildi.`
  }
}
);
