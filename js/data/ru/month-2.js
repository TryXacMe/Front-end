/* Месяц 2. В тексте: [[код]] — вид кода, **текст** — жирный. */
window.COURSE.push(
{
  id: "2-1",
  month: 2,
  day: 1,
  duration: "80 daqiqa",
  title: "Git и GitHub",
  summary: "Сохранишь код так, чтобы он не потерялся, и выложишь первый проект в интернет.",
  goals: [
    "Объяснишь разницу между Git и GitHub",
    "Установишь и настроишь Git",
    "Пройдёшь цепочку add, commit, push",
    "Выложишь свой проект на GitHub"
  ],
  sections: [
    {
      title: "Что такое Git",
      body: `Git — программа, которая хранит историю файлов. Каждое сохранённое состояние называется **commit** (коммит): в нём записано, что изменилось, кто и когда это сделал.

Хранилище, где Git следит за папкой, называется **repository** (коротко репо). Оно лежит внутри проекта в скрытой папке [[.git]].`,
      analogy: "Как «точка сохранения» в игре: ошибся — возвращаешься к последней.",
      why: "Вместо копий вроде [[loyiha-oxirgi.zip]] и [[loyiha-eng-oxirgi-2.zip]] у тебя одна чистая история. Если вчерашний рабочий код сегодня сломался, сразу видно, что изменилось.",
      code: `# Проверка версии: установлен ли?
git --version

# Настраивается один раз: коммиты подписываются этим именем
git config --global user.name "Aziza Karimova"
git config --global user.email "aziza@example.com"

# Новый репозиторий
cd mening-saytim
git init`,
      lang: "bash",
      result: `git version 2.47.0
Initialized empty Git repository in /mening-saytim/.git/`,
      mistake: {
        lang: "bash",
        bad: `# стоя на рабочем столе
git init`,
        good: `cd mening-saytim
git init`,
        why: "В какой папке написан git init, та и отслеживается. Если на рабочем столе, в репозиторий попадут все личные файлы. Сначала проверь через [[pwd]], где ты находишься."
      }
    },
    {
      title: "Что такое GitHub и чем он отличается от Git",
      body: `GitHub — сайт, который хранит репозитории Git в интернете. Git работает на твоём компьютере и без интернета. А GitHub хранит копию, показывает её команде и даёт место для обсуждений.

Копия в интернете называется **remote** (удалённый репозиторий), обычное имя — [[origin]].`,
      analogy: "Git — твой дневник. GitHub — библиотека, где лежит его копия: потеряешь дома — возьмёшь в библиотеке, и друзья могут почитать.",
      why: "Работодатель часто смотрит профиль на GitHub. Код сохранится, даже если компьютер сломается, и над одним проектом могут работать двое.",
      code: `Git                          GitHub
программа, на компьютере     сайт, в интернете
commit, branch, merge        страница репо, Issues, Pull request
работает без интернета       нужен интернет
похожие: Mercurial           похожие: GitLab, Bitbucket`,
      lang: "text",
      illustration: "git-vs-github",
      mistake: {
        lang: "text",
        bad: "«Я сделал commit на GitHub»",
        good: "«Я сделал commit и отправил на GitHub через push»",
        why: "commit сохраняется только на твоём компьютере. Чтобы он появился на GitHub, нужен отдельный [[git push]]."
      }
    },
    {
      title: "Основные команды",
      body: `- [[git status]] — что изменилось, что готово
- [[git add fayl]] — выбрать файл для коммита, [[git add .]] — все
- [[git commit -m "xabar"]] — сохранить
- [[git log --oneline]] — короткая история

Место, где лежат выбранные файлы, называется **staging area** (область подготовки).`,
      analogy: "Посылка на почте: кладёшь вещи в коробку (add), закрываешь и подписываешь (commit), отдаёшь курьеру (push).",
      why: "Делай commit после каждой законченной мысли: «меню готово», «исправлена ошибка формы». Пять маленьких полезнее одного огромного в конце дня.",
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
        why: "Сообщение должно отвечать на вопрос «что сделано?». Через полгода слово «yana» («ещё») ничего тебе не скажет."
      }
    },
    {
      title: "Как выложить проект на GitHub",
      body: `На GitHub нажми "New repository" и создай пустое репо (README не добавляй). Потом локальное репо подключается к этому адресу и отправляется.

[[-u]] в [[git push -u origin main]] запоминает адрес, дальше хватит просто [[git push]].`,
      analogy: "Сохраняешь новый домашний адрес в телефоне: первый раз пишешь целиком, потом просто говоришь «домой».",
      why: "Подключаешь один раз, потом делаешь push в конце каждого рабочего дня. При входе спрашивают не пароль, а разрешение через браузер или **token** (специальный ключ).",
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
git commit -m "Hammasi"   # внутри был и parollar.txt (пароли)
git push`,
        good: `echo "parollar.txt" >> .gitignore
git add .
git status                 # посмотри, что уходит
git commit -m "Aloqa sahifasi qo'shildi"`,
        why: "Пароль, попавший на GitHub, остаётся в истории, даже если его потом удалить. Такой пароль сразу смени. [[.gitignore]] подробно изучишь в уроке 12."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "bash",
      task: "Создай репо в новой папке, добавь один файл и сделай commit. Потом посмотри историю одной строкой.",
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
      task: "Ты изменил два файла, а закоммитить хочешь только один. По ошибке сделал add обоим. Что делать?",
      solution: `git add .
git restore --staged style.css     # убирает style.css из подготовки
git status                         # теперь готов только index.html
git commit -m "Sarlavha tuzatildi"`,
      note: "[[restore --staged]] не удаляет изменения в файле, а только убирает его из выбранных."
    },
    {
      level: "Qiyin",
      lang: "bash",
      task: "В сообщении последнего коммита опечатка, и один файл забыт. Push ещё не было. Исправь без нового коммита.",
      solution: `git add unutilgan.css
git commit --amend -m "Menyu va uning stillari qo'shildi"`,
      note: "[[--amend]] переписывает последний коммит. Не используй для отправленного: история у других перестанет совпадать с твоей."
    }
  ],
  homework: {
    task: "Выложи на GitHub свой сайт из первого месяца и сделай минимум 4 осмысленных коммита.",
    checklist: [
      "Имя и email в Git настроены",
      "Репо на GitHub открыто (public)",
      "Минимум 4 коммита с понятными сообщениями",
      `[[git status]] говорит "nothing to commit"`,
      "В репо нет паролей и личных файлов"
    ]
  },
  quiz: [
    {
      q: "В чём разница между Git и GitHub?",
      options: [
        ["Git — программа, хранящая историю, GitHub — её место в интернете", "Git работает и без интернета."],
        ["Это одно и то же", "Git можно использовать и без GitHub."],
        ["GitHub — редактор кода", "Редактор — VS Code, а GitHub — сервис хранения."]
      ],
      answer: 0
    },
    {
      q: "Что делает [[git add]]?",
      options: [
        ["Выбирает изменение для следующего коммита", "Файл переходит в staging area."],
        ["Отправляет файл на GitHub", "Отправляет команда [[git push]]."],
        ["Создаёт новый файл", "Файл уже должен существовать."]
      ],
      answer: 0
    },
    {
      q: "Ты сделал commit, а на GitHub его не видно. Почему?",
      options: [
        ["Не сделан push", "commit хранится только на компьютере."],
        ["Медленный интернет", "Ждать бесполезно, нужна команда."],
        ["Короткое сообщение коммита", "Длина сообщения не влияет."]
      ],
      answer: 0
    },
    {
      q: "Какое сообщение коммита хорошее?",
      options: [
        ["Исправлена ошибка в кнопке корзины", "Точно говорит, что сделано."],
        ["fix", "Непонятно, что исправлено."],
        ["23 декабря", "Дата и так записывается в коммит."]
      ],
      answer: 0
    },
    {
      q: "Что такое [[origin]]?",
      options: [
        ["Обычное имя удалённого репозитория", "Его дают через [[git remote add origin ...]]."],
        ["Первый commit", "Первый коммит называется root-commit."],
        ["Главная ветка", "Она обычно называется main."]
      ],
      answer: 0
    }
  ],
  recap: "Запомни цепочку: add → commit → push. Commit на компьютер, push на GitHub. Делай маленькие осмысленные коммиты.",
  links: [
    ["Официальная книга Git", "https://git-scm.com/book/en/v2"],
    ["GitHub Docs: начало", "https://docs.github.com/en/get-started"],
    ["Скачать Git", "https://git-scm.com/downloads"]
  ],
  terms: [
    ["Git", "Программа, которая хранит историю файлов."],
    ["GitHub", "Сервис, который хранит репозитории Git в интернете."],
    ["repository (repo)", "Хранилище проекта, за которым следит Git."],
    ["commit", "Одно сохранённое состояние проекта."],
    ["staging area", "Место для изменений, выбранных в следующий коммит."],
    ["push", "Отправка коммитов в удалённый репозиторий."],
    ["remote", "Копия репозитория в интернете."],
    ["token", "Специальный ключ вместо пароля."]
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
  title: "BEM и Netlify",
  summary: "Наведёшь порядок в именах class, скачаешь чужой проект и откроешь свой сайт всем.",
  goals: [
    "Склонируешь репозиторий",
    "Напишешь имена class по BEM",
    "Объяснишь разницу между элементом и модификатором",
    "Выложишь сайт на Netlify"
  ],
  sections: [
    {
      title: "git clone",
      body: "[[git clone]] копирует репозиторий с GitHub на компьютер вместе со всей историей. Он сам создаёт папку и подключает [[origin]].",
      analogy: "Взять в библиотеке полную копию книги: не только последнюю страницу, а все главы.",
      why: "Нужен, когда приходишь в команду, меняешь компьютер или хочешь изучить открытый проект. Клонируешь один раз, а новое получаешь через [[git pull]].",
      code: `git clone https://github.com/SEN/mening-saytim.git
cd mening-saytim
code .          # откроет в VS Code`,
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
        why: "Перед clone не нужен git init. Иначе получится репозиторий внутри репозитория."
      }
    },
    {
      title: "BEM: Block, Element, Modifier",
      body: `BEM — договорённость об именах class. **Block** — самостоятельная часть: [[card]]. **Element** — часть блока, через два подчёркивания: [[card__title]]. **Modifier** — вид или состояние, через два дефиса: [[card--big]].

Модификатор не пишут отдельно, он стоит вместе с основным class: [[class="card card--big"]].`,
      analogy: "Машина: блок — mashina, элемент — mashina__eshik (дверь), модификатор — mashina--qizil (красная). По имени сразу видно, чья это дверь.",
      why: "В большом проекте двое напишут [[.title]], и стили столкнутся. Имена BEM не повторяются, а сила всех селекторов одинакова, ведь каждый — один class.",
      code: `<style>
  .card { width: 220px; padding: 16px; border: 1px solid #ccc; }
  .card__title { margin: 0 0 8px; }
  .card__btn { border: 0; padding: 8px 14px; background: #e9eef0; }
  .card__btn--main { background: #b3195f; color: white; }   /* вид */
  .card--active { border-color: #b3195f; }                  /* состояние */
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
        why: "Элемент внутри элемента в имени не пишут: всё привязано к блоку. А модификатор без основного class теряет общие стили."
      }
    },
    {
      title: "Deploy на Netlify",
      body: `**Deploy** — выкладка сайта в интернет. **Hosting** — постоянный сервер, где лежат файлы сайта. Netlify — хостинг, где можно начать бесплатно, он даёт и адрес: [[nom.netlify.app]].

Удобнее всего подключить репозиторий GitHub: после каждого push сайт обновляется сам.`,
      analogy: "Ты написал книгу (код), сдал в издательство (GitHub), и она появилась на прилавке (Netlify). Вышло новое издание — магазин сам его заменит.",
      why: "Идеально для портфолио и учебных проектов. Откликаясь на вакансию, покажешь не только код, но и работающую ссылку.",
      code: `1. Войди на netlify.com через аккаунт GitHub
2. "Add new project" > "Import an existing project" > GitHub
3. Выбери репозиторий
4. Build command: оставь пустым (для обычного HTML-сайта)
   Publish directory: . (точка: сам репозиторий)
5. Нажми Deploy`,
      lang: "text",
      result: `Сайт откроется в течение минуты:
https://mening-saytim.netlify.app

Каждый следующий "git push" обновляет сайт автоматически.
Точные названия кнопок со временем могут измениться.`,
      illustration: "deploy",
      mistake: {
        lang: "text",
        bad: `mening-saytim/
└── Asosiy.html`,
        good: `mening-saytim/
└── index.html`,
        why: "Сервер ищет главную страницу как [[index.html]]. Не найдёт — будет 404. Регистр букв тоже важен: [[Img/]] и [[img/]] на сервере — две разные папки."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "html",
      task: "Напиши имена BEM для меню: блок, список, пункт, ссылка и ссылка текущей страницы.",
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
      task: "Переведи этот CSS на BEM: [[.xabar h4 {}]], [[.xabar .matn {}]], [[.xabar.qizil {}]], [[.xabar button.yopish {}]].",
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
      note: `Теперь каждый селектор — один class. Имя модификатора говорит не о цвете («красный»), а о смысле ("error").`
    },
    {
      level: "Qiyin",
      lang: "bash",
      task: "Склонируй открытый репозиторий друга, исправь одну ошибку и отправь на свой GitHub отдельным репозиторием.",
      solution: `git clone https://github.com/DOST/sayt.git
cd sayt
git remote -v                          # origin смотрит на репозиторий друга
git remote set-url origin https://github.com/SEN/sayt.git
git add .
git commit -m "Aloqa havolasi tuzatildi"
git push -u origin main`,
      note: `Обычно для этого нажимают "Fork" на GitHub: он одним нажатием копирует репозиторий в твой аккаунт. Используя чужой код, проверь и его лицензию.`
    }
  ],
  homework: {
    task: "Переведи имена class своего сайта на BEM и выложи сайт на Netlify.",
    checklist: [
      "У каждого блока своё имя",
      "Нет элемента внутри элемента ([[a__b__c]])",
      "Модификатор всегда вместе с основным class",
      "Сайт открывается по адресу netlify.app",
      "После нового push сайт обновился сам"
    ]
  },
  quiz: [
    {
      q: "Какой из них правильный элемент BEM?",
      options: [
        ["[[card__title]]", "Имя блока, два подчёркивания, имя элемента."],
        ["[[card--title]]", "Два дефиса означают модификатор."],
        ["[[card-title]]", "Один дефис просто разделяет слова."]
      ],
      answer: 0
    },
    {
      q: "Как пишут модификатор?",
      options: [
        [`[[class="btn btn--big"]]`, "Основной class даёт общий стиль, модификатор — отличие."],
        [`[[class="btn--big"]]`, "Общий стиль потеряется."],
        [`[[class="big"]]`, "Непонятно, чей это блок."]
      ],
      answer: 0
    },
    {
      q: "Нужен ли [[git init]] после [[git clone]]?",
      options: [
        ["Нет, репозиторий приходит готовым", "Папка [[.git]] тоже копируется."],
        ["Да, всегда", "Это приведёт к вложенным репозиториям."],
        ["Только в Windows", "От системы не зависит."]
      ],
      answer: 0
    },
    {
      q: "Какой файл Netlify открывает первым?",
      options: [
        ["[[index.html]]", "Это имя, о котором договорились все серверы."],
        ["Первый по алфавиту", "Такого правила нет."],
        ["[[main.html]] dan", "Его можно открыть, написав в адресе, но сам он не откроется."]
      ],
      answer: 0
    },
    {
      q: "Главная польза BEM?",
      options: [
        ["Имена не сталкиваются, код легко читать", "Имя class говорит, к какому блоку он относится."],
        ["Сайт грузится быстрее", "На скорость почти не влияет."],
        ["Можно не писать CSS", "BEM — это только способ называть."]
      ],
      answer: 0
    }
  ],
  recap: "BEM: blok, blok__element, blok--modifier. clone берёт репозиторий с историей. Если Netlify подключён к GitHub, каждый push обновляет сайт.",
  links: [
    ["Официальный сайт BEM", "https://en.bem.info/methodology/"],
    ["Документация Netlify", "https://docs.netlify.com/"],
    ["Git: clone", "https://git-scm.com/docs/git-clone"]
  ],
  terms: [
    ["clone", "Копирование репозитория на компьютер со всей историей."],
    ["BEM", "Block, Element, Modifier: договорённость об именах class."],
    ["modifier", "Вид или состояние блока или элемента."],
    ["deploy", "Выкладка сайта в интернет."],
    ["hosting", "Сервис-сервер, где лежат файлы сайта."],
    ["fork", "Копия чужого репозитория в своём аккаунте."]
  ],
  playground: {
    task: "Блок [[.profile]] написан по BEM. Добавь в HTML модификатор [[profile--dark]], а в CSS дай ему тёмный фон и белый текст.",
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
  title: "Sass: часть 1",
  summary: "Напишешь аккуратный CSS с переменными, вложенностью и отдельными файлами.",
  goals: [
    "Объяснишь разницу Sass, SCSS и Less",
    "Превратишь SCSS в CSS",
    "Используешь вложенность и знак &",
    "Разделишь стили на файлы через @use",
    "Нарисуешь треугольник на CSS"
  ],
  sections: [
    {
      title: "Sass, SCSS и Less",
      body: `**Препроцессор** — инструмент: пишешь на более удобном языке, а получаешь обычный CSS. Самый известный — Sass. У него две записи: старая [[.sass]] (без скобок) и [[.scss]] (похожа на CSS), которой сейчас пользуются все.

Less — другой похожий инструмент, переменные в нём пишут через [[@]]. В новых проектах встречается редко.`,
      analogy: "Рукопись и печатная книга: ты пишешь так, как удобно тебе, а типография превращает это в то, что читают.",
      why: `Раньше использовали пакет [[node-sass]], теперь он не поддерживается. Официальный пакет сейчас — [[sass]]. Можно и поставить расширение VS Code "Live Sass Compiler".`,
      code: `# Должен быть установлен Node.js
npm install -g sass

# следит за папкой scss и пишет в css
sass --watch scss:css`,
      lang: "bash",
      result: `Sass is watching for changes. Press Ctrl-C to stop.
Compiled scss/style.scss to css/style.css.`,
      illustration: "sass-compile",
      mistake: {
        lang: "html",
        bad: `<link rel="stylesheet" href="scss/style.scss">`,
        good: `<link rel="stylesheet" href="css/style.css">`,
        why: "Браузер не читает SCSS. К странице всегда подключают готовый CSS. И не меняй CSS-файл вручную: при следующей сборке он перепишется."
      }
    },
    {
      title: "Вложенность",
      body: "В SCSS правило внутреннего элемента пишут внутри родителя. Sass превратит их в селектор-цепочку.",
      analogy: "Папка в папке: по расположению видно, что чьё.",
      why: "Все стили блока стоят в одном месте. Но не уходи глубже 3 уровней: селектор становится длинным и слишком сильным.",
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
        why: "Первый превращается в [[.page .main .card .title a]]: слишком сильный и ломается при малейшей правке HTML. С BEM вложенность почти не нужна."
      }
    },
    {
      title: "Знак &: before, after, hover, active",
      body: "[[&]] — «сам родительский селектор». Без пробела приклеивается к имени: [[&:hover]], [[&::before]], [[&__title]], [[&--big]].",
      analogy: "«Вышеуказанное лицо» в документе: имя заново не пишут, и так ясно, о ком речь.",
      why: "Всегда нужен для hover, active, before, after и имён BEM.",
      code: `.btn {
  background: teal;

  &:hover { background: darkslategray; }
  &:active { transform: scale(.97); }
  &::before { content: "→ "; }

  &__icon { width: 20px; }
  &--big { font-size: 20px; }

  .dark & { background: black; }   // если родитель внутри .dark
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
        why: "Без & получится [[.btn :hover]], то есть hover элемента **внутри** кнопки. Один знак меняет смысл."
      }
    },
    {
      title: "Переменные $",
      body: `Переменная Sass начинается с [[$]]. При сборке CSS она заменяется значением, браузер её не видит.

А переменная CSS ([[--rang]]) живёт в браузере и может меняться во время работы.`,
      analogy: "$ — отливка по форме: изделие готово, и форма не нужна. -- — лампа с регулятором: цвет меняешь, пока она горит.",
      why: "Для смены темы удобна переменная CSS, для размеров media query и расчётов — переменная Sass: в условии [[@media]] [[var()]] не работает.",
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
        why: "Переменная, созданная внутри блока, видна только в нём. Общие пиши в начале файла."
      }
    },
    {
      title: "Деление на файлы: @use",
      body: `Большой файл стилей делят на части. Файл, имя которого начинается с подчёркивания ([[_rang.scss]]), называется **partial** (часть): он не превращается в отдельный CSS.

Раньше части подключали через [[@import]], он устарел. Теперь [[@use]]: по имени видно, из какого файла переменная: [[rang.$asosiy]].`,
      analogy: "Разделить большую книгу рецептов на главы: супы отдельно, сладости отдельно. На первой странице только оглавление.",
      why: "Полезно и в маленьком проекте: цвета в одном файле, каждый блок в своём. Сколько бы раз ни подключили файл через @use, в CSS он попадёт один раз.",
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
        why: "@import делает все имена общими: если [[$asosiy]] есть в двух файлах, непонятно, какая сработала. Sass объявил, что уберёт его в будущем. Строки @use стоят **в начале** файла."
      }
    },
    {
      title: "Треугольник на CSS",
      body: "Если ширина и высота элемента 0, толстые рамки превращаются в треугольники. Сделай три прозрачными — останется один.",
      analogy: "Обратная сторона конверта: четыре клапана сходятся в центре. Сделаешь три из стекла — виден только один.",
      why: "Так рисуют стрелку у tooltip и dropdown. Современная замена — [[clip-path: polygon()]] из урока 8. Способ с рамками часто встретишь в готовом коде.",
      code: `.strelka {
  width: 0;
  height: 0;
  border: 20px solid transparent;
  border-top-color: #b3195f;     /* смотрит вниз */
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
        why: "Если ширина не 0, выйдет трапеция. Боковые рамки оставь прозрачными: именно они дают скошенный край."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "scss",
      task: "Переведи CSS в SCSS: [[.nav {}]], [[.nav__link {}]], [[.nav__link:hover {}]], [[.nav__link--active {}]].",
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
      task: "Вынеси цвета и отступ в переменные, используй в карточке и кнопке. Отступ кнопки пусть будет вдвое меньше, чем у карточки.",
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
      task: "Сделай только на CSS стрелку «дальше», которая смотрит вправо: пустую внутри, из линий (не треугольник).",
      solution: `.keyingi {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-top: 3px solid currentColor;
  border-right: 3px solid currentColor;
  transform: rotate(45deg);
}`,
      note: "Рисуем две стороны квадрата и поворачиваем на 45 градусов. Цвет currentColor, то есть следует за цветом текста."
    }
  ],
  homework: {
    task: "Переведи свой сайт на SCSS: цвета, общее, меню, карточка и форма в отдельных файлах.",
    checklist: [
      "Работает пакет [[sass]] или Live Sass Compiler",
      "Есть минимум 4 файла partial",
      "Используется @use, @import нет",
      "Вложенность не глубже 3 уровней",
      "В HTML подключён .css, а не .scss"
    ]
  },
  quiz: [
    {
      q: "Какой файл подключают к браузеру?",
      options: [
        ["[[style.css]]", "Готовый файл, собранный Sass."],
        ["[[style.scss]]", "Браузер его не поймёт."],
        ["Оба", "SCSS будет лишним грузом."]
      ],
      answer: 0
    },
    {
      q: "Во что превратится [[.btn { &:hover {} }]]?",
      options: [
        ["[[.btn:hover]]", "& заменяет родительский селектор."],
        ["[[.btn :hover]]", "Так выходит, если написать без &."],
        ["[[&:hover]]", "В обычном CSS у & другой смысл, Sass его заменяет."]
      ],
      answer: 0
    },
    {
      q: "Какой командой сейчас подключают файлы?",
      options: [
        ["[[@use]]", "Имена остаются в отдельной группе."],
        ["[[@import]]", "Это устаревший способ."],
        ["[[@link]]", "Такой команды нет."]
      ],
      answer: 0
    },
    {
      q: "Какая переменная подходит для смены темы?",
      options: [
        ["Переменная CSS [[--rang]]", "Она меняется в браузере во время работы."],
        ["Переменная Sass [[$rang]]", "Она исчезает при сборке."],
        ["Ничем", "Разница в том, когда они работают."]
      ],
      answer: 0
    },
    {
      q: "Почему имя файла начинается с [[_]]?",
      options: [
        ["Чтобы не превращался в отдельный CSS-файл", "Такой файл называется partial."],
        ["Чтобы был скрытым", "Скрытый файл начинается с точки."],
        ["Чтобы читался быстрее", "К скорости не относится."]
      ],
      answer: 0
    }
  ],
  recap: "Ты пишешь SCSS, браузер получает CSS. & — родительский селектор, $ — переменная. Подключай файлы через @use и избегай глубокой вложенности.",
  links: [
    ["Руководство Sass", "https://sass-lang.com/guide/"],
    ["Sass: @use", "https://sass-lang.com/documentation/at-rules/use/"],
    ["Установка Sass", "https://sass-lang.com/install/"]
  ],
  terms: [
    ["препроцессор", "Инструмент, который превращает удобный язык в обычный CSS."],
    ["Sass / SCSS", "Самый известный препроцессор CSS и его запись."],
    ["Less", "Другой препроцессор, похожий на Sass."],
    ["partial", "Файл Sass с подчёркиванием в начале, отдельно не собирается."],
    ["@use", "Современный способ подключить файл Sass."],
    ["nesting", "Запись правил одно внутри другого."]
  ],
  playground: {
    task: "Современные браузеры понимают вложенность и без Sass, поэтому её можно попробовать здесь. Измени цвет [[&:hover]] и подумай, почему вместо [[&--kichik]] написан отдельный [[.btn--kichik]] (браузер не знает [[&--]], это есть только в Sass).",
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
  title: "Sass: часть 2 и модальное окно",
  summary: "Превратишь повторяющиеся стили в шаблон и соберёшь модальное окно из того, что уже знаешь.",
  goals: [
    "Используешь % placeholder и @extend",
    "Напишешь @mixin с параметрами",
    "Посчитаешь прямо в Sass",
    "Соберёшь модальное окно с нуля"
  ],
  sections: [
    {
      title: "% placeholder и @extend",
      body: "Placeholder ([[%nom]]) — заготовка, которая сама в CSS не попадает. Работает там, где написано [[@extend %nom]]: Sass объединит эти селекторы в одно правило.",
      analogy: "Образец договора: сам по себе ничего не значит, но все присоединяются к нему «согласно образцу».",
      why: "Когда у нескольких элементов **совершенно одинаковая** основа: все кнопки, все карточки. CSS получается коротким.",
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
        why: "Если сделать extend обычного class, за ним потянутся и все его правила из других мест. Placeholder безопасен: он написан только для этого."
      }
    },
    {
      title: "@mixin",
      body: `Mixin — именованный набор правил, который принимает и параметры. Создаёшь через [[@mixin]], вставляешь через [[@include]].

[[@content]] позволяет передать внутрь mixin блок снаружи, это удобно для media query.`,
      analogy: "Кофейный автомат: нажимаешь кнопку и говоришь «большой, без сахара». Действие одно, а результат зависит от того, что сказал.",
      why: "Для повторов, где значение **везде разное**: кнопки разных цветов, круги разных размеров. Если параметр не нужен, хватит placeholder.",
      code: `@mixin tugma($rang, $matn: white) {   // у $matn есть значение по умолчанию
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
        why: "Mixin вызывают только через [[@include]]."
      }
    },
    {
      title: "Математика",
      body: `Sass умеет [[+]], [[-]], [[*]]. Для деления используют [[math.div()]]: знак [[/]] в CSS имеет и другой смысл ([[font: 16px/1.5]]).

[[math]] — готовый модуль Sass, его подключают через [[@use "sass:math"]].`,
      analogy: "Линейка с калькулятором: скажешь «640 раздели на три», и она сама запишет ответ.",
      why: "Для колонок в процентах и перевода px в rem. Если единицы разные ([[100% - 20px]]), Sass не посчитает: это делает [[calc()]] в браузере.",
      code: `@use "sass:math";

@function rem($px) {              // своя функция
  @return math.div($px, 16px) * 1rem;
}
.ustun {
  width: math.div(100%, 3);
  padding: 8px * 2;
  font-size: rem(24px);
  height: calc(100vh - 60px);     // единицы разные: calc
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
        why: "Деление через [[/]] устарело и в новых версиях как деление не работает."
      }
    },
    {
      title: "Практика: модальное окно",
      body: `Modal — окно, которое открывается поверх страницы и требует внимания. В нём три части: штора, окно, кнопка закрытия.

Здесь мы откроем его через [[:target]]: элемент, чей id совпал с [[#]] в адресе, переходит в это состояние. В третьем месяце сделаешь его на JavaScript через готовый тег HTML [[<dialog>]].`,
      analogy: "Занавес, опущенный перед сценой, и ведущий перед ним: декорации сзади есть, но все смотрят на него.",
      why: "Для подтверждения, формы входа, увеличения картинки. Не злоупотребляй: окно на каждом шагу раздражает.",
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
/* не видно, но на страницу нельзя нажать */`,
        good: `.modal {
  opacity: 0;
  visibility: hidden;
}`,
        why: "Прозрачная штора всё равно закрывает весь экран и мешает нажимать. visibility hidden делает её ненажимаемой."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "scss",
      task: "Напиши mixin, который делает круг любого размера, и используй для аватара (64px) и точки (10px).",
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
      task: "Вынеси общую основу трёх карточек в placeholder, а цвет — в mixin.",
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
      task: "Пройди по списку цветов (map) и автоматически создай для каждого class [[.btn--nom]].",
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
      note: "[[@each]] идёт по списку, [[#{$nom}]] вставляет переменную в имя селектора. Для новой кнопки добавишь в список одну строку."
    }
  ],
  homework: {
    task: "Добавь на сайт модальное окно «О проекте». Для кнопок напиши mixin, для общих частей placeholder.",
    checklist: [
      "Есть минимум один placeholder и два mixin",
      "Один mixin принимает параметр",
      "Используется math.div или своя функция",
      "Когда окно закрыто, страница под ним нажимается",
      "У кнопки закрытия есть aria-label"
    ]
  },
  quiz: [
    {
      q: "Виден ли placeholder в CSS-файле?",
      options: [
        ["Нет, попадают только те, кто его расширил", "Это заготовка, а не готовый class."],
        ["Да, под именем [[%tugma]]", "Такой селектор в CSS не работает."],
        ["Только как комментарий", "Он не попадает ни в каком виде."]
      ],
      answer: 0
    },
    {
      q: "У каждой кнопки свой цвет. Что удобнее?",
      options: [
        ["Mixin с параметром", "Цвет передаёшь аргументом."],
        ["Placeholder", "Placeholder не принимает параметров."],
        ["Писать каждую вручную", "Повторов станет больше, DRY нарушен."]
      ],
      answer: 0
    },
    {
      q: "Как разделить 100% на 3?",
      options: [
        ["[[math.div(100%, 3)]]", "Правильный способ сейчас."],
        ["[[100% / 3]]", "Устарело."],
        ["[[100% : 3]]", "Такого действия нет."]
      ],
      answer: 0
    },
    {
      q: "Кто посчитает [[100% - 20px]]?",
      options: [
        ["[[calc()]], в браузере", "Ширина родителя известна только в браузере."],
        ["Sass", "Он не умеет считать значения с разными единицами."],
        ["Никто, это ошибка", "Именно для этого и есть calc."]
      ],
      answer: 0
    },
    {
      q: "Закрытое окно мешает нажимать на странице. Почему?",
      options: [
        ["Задан только opacity 0", "Элемент на месте, нужен ещё visibility."],
        ["Маленький z-index", "С маленьким он бы не мешал."],
        ["Окно слишком большое", "Дело не в размере."]
      ],
      answer: 0
    }
  ],
  recap: "Для одинаковой основы placeholder, для меняющегося значения mixin. Деление через math.div. Modal: штора fixed, окно по центру через flex.",
  links: [
    ["Sass: @mixin", "https://sass-lang.com/documentation/at-rules/mixin/"],
    ["Sass: @extend", "https://sass-lang.com/documentation/at-rules/extend/"],
    ["Sass: модуль math", "https://sass-lang.com/documentation/modules/math/"]
  ],
  terms: [
    ["placeholder selector", "Заготовка с %, только для extend."],
    ["@extend", "Присоединение к правилам другого селектора."],
    ["@mixin", "Набор правил, который принимает параметры."],
    ["@include", "Вызов mixin."],
    ["modal", "Окно, открывающееся поверх страницы."],
    [":target", "Состояние элемента, совпавшего с # в адресе."]
  ],
  playground: {
    task: "Нажми кнопку и открой окно. Добавь ему появление снизу: дай [[.modal__box]] [[transform]] и [[transition]].",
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
  title: "Responsive: часть 1",
  summary: "Один и тот же сайт будет удобен и на телефоне, и на большом экране.",
  goals: [
    "Правильно используешь размеры min и max",
    "Напишешь media query",
    "Объяснишь разницу mobile-first и desktop-first",
    "Выберешь breakpoint по дизайну"
  ],
  sections: [
    {
      title: "max-width, min-width, min-height, max-height",
      body: `Эти четыре ограничивают размер. [[max-width: 600px]] — «не шире 600», [[min-width: 200px]] — «не уже 200».

При столкновении с [[width]] побеждает max, а ещё сильнее — min.`,
      analogy: "Надпись в лифте: «не больше 6 человек». Поедут и двое, а седьмой не поместится.",
      why: "[[max-width]] — для контейнера и картинки. [[min-height]] — для раздела, который может вырасти вместе с текстом. Не задавай высоту жёстким [[height]]: текст вылезет наружу.",
      code: `.container {
  max-width: 420px;       /* на большом экране тоже не расширится */
  margin: 0 auto;
  background: #fbe3ee;
}
.hero {
  min-height: 100px;      /* минимум столько, с текстом вырастет */
  padding: 16px;
}
.xat {
  max-height: 60px;       /* не больше этого */
  overflow-y: auto;
  border: 1px solid #b3195f;
}`,
      lang: "css",
      demo: `<div class="container"><div class="hero">Konteyner 420px dan kengaymaydi</div><div class="xat" tabindex="0">Birinchi qator<br>Ikkinchi qator<br>Uchinchi qator<br>To'rtinchi qator</div></div>`,
      mistake: {
        lang: "css",
        bad: ".hero { height: 300px; }",
        good: ".hero { min-height: 300px; }",
        why: "На телефоне текст займёт больше строк, не поместится в 300px и налезет на раздел ниже."
      }
    },
    {
      title: "Адаптивный дизайн",
      body: `Responsive (адаптивный) дизайн — один HTML подстраивается под разные экраны. Состоит из трёх вещей: относительные размеры (%, fr, rem), гибкие картинки ([[max-width: 100%]]) и media query.

Всё начинается с [[<meta name="viewport">]]. Без него телефон считает страницу шириной 980px и показывает уменьшенной.`,
      analogy: "Вода: нальёшь в пиалу — примет форму пиалы, в чайник — форму чайника.",
      why: "На многих сайтах больше половины посетителей приходят с телефона. Google тоже оценивает сайт прежде всего по мобильной версии.",
      code: `<style>
  * { box-sizing: border-box; }
  img { max-width: 100%; height: auto; }     /* не вылезает из коробки */
  .kartalar { display: flex; flex-wrap: wrap; gap: 12px; }
  .karta { flex: 1 1 160px; background: #fbe3ee; padding: 12px; }
</style>

<img src="tog.jpg" alt="Tog' manzarasi" width="500" height="333">
<div class="kartalar">
  <div class="karta">Birinchi</div>
  <div class="karta">Ikkinchi</div>
  <div class="karta">Uchinchi</div>
</div>
<!-- auto-fit: подстраивается и без media query -->`,
      lang: "html",
      demo: true,
      illustration: "breakpoints",
      mistake: {
        lang: "html",
        bad: `<meta name="viewport" content="width=1200">`,
        good: `<meta name="viewport" content="width=device-width, initial-scale=1">`,
        why: "С жёсткими 1200 телефон покажет страницу мелкой, и media query не сработают."
      }
    },
    {
      title: "Media queries",
      body: `Media query — блок CSS, который работает при условии: «если экран шире 600px». Ширина, на которой меняется раскладка, называется **breakpoint** (контрольная точка).

[[min-width: 600px]] — 600 и шире. [[max-width: 599px]] — 599 и уже. Есть и новая запись: [[@media (width >= 600px)]].`,
      analogy: "Правило погоды: «Если выше 25 градусов, одевайся легко». Правило записано всегда, но работает только при выполнении условия.",
      why: "Чтобы менять меню, число колонок и размер шрифта. В условии может быть не только ширина, но и тема ([[prefers-color-scheme]]), движение ([[prefers-reduced-motion]]).",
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
        why: "Media query не усиливает селектор. Обычное правило ниже его отменит, поэтому media query всегда пишут **после** основного правила."
      }
    },
    {
      title: "Mobile-first и desktop-first",
      body: "**Mobile-first** — сначала пишешь для телефона, потом через [[min-width]] добавляешь для больших. **Desktop-first** — сначала для компьютера, потом через [[max-width]] подгоняешь под маленькие.",
      analogy: "Начать с маленького чемодана: сперва самое нужное, а появится место — добавишь остальное. Наоборот — выбрасывать вещи из полного чемодана.",
      why: "В новом проекте удобнее mobile-first: кода меньше, ведь на телефоне всё в один столбец, а это и так по умолчанию. Desktop-first встречается, когда адаптируют старый сайт, сделанный только для компьютера.",
      code: `/* 1. Телефон: всё друг под другом, ничего не нужно */
.sahifa { display: grid; gap: 8px; }
.sahifa > * { background: #fbe3ee; padding: 12px; }

/* 2. Шире: появляется боковая панель */
@media (min-width: 480px) {
  .sahifa { grid-template-columns: 140px 1fr; }
}
/* 3. Ещё шире: растут шрифт и отступы */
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
        why: "Если смешать min и max, трудно понять, какая ширина под какое правило попадёт. Выбери одно направление и пиши от меньшего к большему."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "css",
      task: "Заголовок на телефоне 24px, а от 768px — 40px (mobile-first).",
      solution: `h1 { font-size: 24px; }

@media (min-width: 768px) {
  h1 { font-size: 40px; }
}`
    },
    {
      level: "O'rta",
      lang: "css",
      task: "Напиши без media query такой заголовок: плавно растёт с шириной экрана, но не меньше 24px и не больше 48px.",
      solution: `h1 {
  font-size: clamp(1.5rem, 1rem + 3vw, 3rem);
}`,
      note: "[[clamp(минимум, желаемое, максимум)]] принимает три значения. В среднем есть rem, поэтому он работает и тогда, когда пользователь увеличил шрифт."
    },
    {
      level: "Qiyin",
      lang: "css",
      task: "Карточки: на телефоне 1 колонка, от 600px две, от 1000px четыре. От 1000px первая карточка занимает две колонки.",
      solution: `.kartalar { display: grid; gap: 16px; }

@media (min-width: 600px) {
  .kartalar { grid-template-columns: 1fr 1fr; }
}
@media (min-width: 1000px) {
  .kartalar { grid-template-columns: repeat(4, 1fr); }
  .kartalar > :first-child { grid-column: span 2; }
}`,
      note: "Grid подробно изучишь в уроке 9, а здесь используй как готовую запись."
    }
  ],
  homework: {
    task: "Перепиши главную страницу своего сайта по mobile-first.",
    checklist: [
      "Есть тег viewport meta",
      "Media query только через min-width",
      "Нет жёстких height и большой width",
      "На 360px нет горизонтальной прокрутки",
      "Проверил три ширины в режиме телефона DevTools"
    ]
  },
  quiz: [
    {
      q: "Сколько займёт блок с [[max-width: 600px]] на экране 400px?",
      options: [
        ["Около 400px, поместится на экран", "max — только верхняя граница."],
        ["600px", "Так сделал бы жёсткий width."],
        ["0", "Ограничение не убирает размер."]
      ],
      answer: 0
    },
    {
      q: "Какое условие берут в mobile-first?",
      options: [
        ["[[min-width]]", "Начинаешь с маленького и добавляешь."],
        ["[[max-width]]", "Это desktop-first."],
        ["Условие не нужно", "Для большого экрана всё равно понадобится."]
      ],
      answer: 0
    },
    {
      q: "Media query не работает, ниже стоит такой же селектор. Почему?",
      options: [
        ["Нижнее правило его отменяет", "Сила равна, побеждает последнее."],
        ["Media query слабее", "Сила не меняется, дело в порядке."],
        ["Старый браузер", "Media query есть во всех браузерах."]
      ],
      answer: 0
    },
    {
      q: "Что будет без тега viewport meta?",
      options: [
        ["Телефон покажет страницу мелкой", "Он считает, что страница для широкого экрана."],
        ["Страница не откроется", "Откроется, но читать будет трудно."],
        ["Не загрузятся картинки", "К картинкам не относится."]
      ],
      answer: 0
    },
    {
      q: "Как выбирать breakpoint?",
      options: [
        ["По месту, где дизайн начинает ломаться", "Устройства меняются каждый год."],
        ["По размеру самого нового iPhone", "Завтра выйдет другая модель."],
        ["Всегда 1000px", "У каждого дизайна своя точка."]
      ],
      answer: 0
    }
  ],
  recap: "Начинай с маленького экрана и расширяй через min-width. Вместо жёстких размеров бери max-width и min-height. Media query пиши после основного правила.",
  links: [
    ["MDN: media query", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries"],
    ["web.dev: Responsive Design", "https://web.dev/learn/design"]
  ],
  terms: [
    ["адаптивный дизайн", "Когда один сайт подстраивается под разные экраны."],
    ["media query", "Блок CSS, который работает при выполнении условия."],
    ["breakpoint", "Ширина экрана, на которой меняется раскладка."],
    ["mobile-first", "Сначала написать для телефона, потом расширять."],
    ["desktop-first", "Сначала написать для компьютера, потом сужать."],
    ["clamp()", "Функция, которая держит значение между минимумом и максимумом."]
  ],
  playground: {
    task: "Меняй ширину экрана кнопками над результатом. Пусть на телефоне меню будет столбцом, а шире — строкой: напиши блок [[@media (min-width: 500px)]].",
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

/* Напиши media query здесь */`
  }
},

{
  id: "2-6",
  month: 2,
  day: 6,
  duration: "80 daqiqa",
  title: "Responsive: часть 2",
  summary: "Адаптируешь целую страницу под телефон и компьютер и поместишь широкую таблицу на узкий экран.",
  goals: [
    "Соберёшь гибкую шапку сайта и карточки",
    "Сделаешь нажимаемые места удобными для пальца",
    "Адаптируешь таблицу двумя способами",
    "Проверишь сайт на разных экранах"
  ],
  sections: [
    {
      title: "Практика responsive: собираем страницу",
      body: "Порядок адаптации готового макета всегда один: сначала HTML, потом вид для телефона, потом в каждом breakpoint пишешь только то, что меняется.",
      analogy: "Пошив одежды: сначала основной крой, а потом для каждого размера подгоняют только рукав и талию, а не шьют заново.",
      why: "Нажимаемые элементы на телефоне делай около 44px и больше: палец крупнее мыши. Текст не мельче 16px: из-за мелкого шрифта в input iPhone сам увеличивает страницу.",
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
        why: "В media query стоит только **разница**. Если повторить общую часть, потом придётся менять в двух местах."
      }
    },
    {
      title: "Скрыть и поменять порядок",
      body: "Некоторые блоки нужны только на одном размере: на телефоне кнопка-гамбургер, на компьютере полное меню. Управляешь этим через [[display: none]] в media query.",
      analogy: "Прилавок: в маленьком магазине только основной товар, в большом всё. Но ценник должен быть в обоих.",
      why: "Не прячь содержание на телефоне: пользователь его просто не найдёт. Скрывают только повторы и украшения. Скрытая картинка часто всё равно загружается и тратит трафик.",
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
        why: "Тому, кто зашёл с телефона, цена тоже нужна. Не хватает места — меняй раскладку, а не удаляй информацию."
      }
    },
    {
      title: "Гибкая таблица",
      body: `Если таблица не помещается на узкий экран, есть два решения. **Первое** — положить её в коробку с прокруткой. **Второе** — превратить каждую строку в карточку.

Во втором случае имя столбца лежит в атрибуте [[data-nom]] и выводится через [[::before]].`,
      analogy: "Широкая газета: либо читаешь, сдвигая (scroll), либо переписываешь каждую статью на отдельный лист (карточка).",
      why: "Если важно сравнивать числа, лучше scroll: столбцы сохраняются. Если каждая строка самостоятельна (заказ, контакт), удобнее карточка.",
      code: `<style>
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 8px 12px; border-bottom: 1px solid #d9a7c0; text-align: left; }

  @media (max-width: 499px) {
    thead { position: absolute; clip-path: inset(50%); }   /* скрыто от глаз */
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
        why: `Первая сдвигает вбок всю страницу. С коробкой-обёрткой сдвигается только таблица. [[tabindex="0"]] — чтобы прокручивать и с клавиатуры.`
      }
    },
    {
      title: "Проверка на разных экранах",
      body: "В DevTools [[Ctrl + Shift + M]] включает режим телефона. Кроме готовых устройств, медленно сужай ширину вручную: поломки чаще всего между двумя breakpoint.",
      analogy: "Проверить новый стул: не смотреть на картинку, а сесть и нагрузить.",
      why: "Перед сдачей проекта посмотри минимум на 360, 768 и 1280px, а если можно — на настоящем телефоне. Адрес Live Server открывается и с телефона в той же сети Wi-Fi.",
      code: `/* Временный помощник: находит элемент, вылезший за экран */
* { outline: 1px solid rgb(179 25 95 / 60%); }

.aybdor { width: 120%; background: #fbe3ee; }`,
      lang: "css",
      demo: `<p>Oddiy matn</p><div class="aybdor">Men ekrandan chiqib ketdim</div>`,
      mistake: {
        lang: "text",
        bad: "Проверять только на своём мониторе, на весь экран",
        good: `360 → 768 → 1280 px, увеличить текст до 200%,
проверить ещё длинное имя и пустой список`,
        why: "Реальные данные длиннее, чем в дизайне: вместо «Али» подставь «Абдурахмонжон Юлдошходжаев»."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "css",
      task: "Пусть на телефоне кнопки занимают всю строку, а от 600px стоят рядом.",
      solution: `.tugmalar { display: flex; flex-direction: column; gap: 10px; }

@media (min-width: 600px) {
  .tugmalar { flex-direction: row; }
}`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Напиши блок с картинкой и текстом: на телефоне картинка сверху, от 600px картинка справа, текст слева, ширина одинаковая.",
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
      note: "В HTML картинка первая, поэтому на телефоне она сверху. [[row-reverse]] на большом экране переносит её вправо."
    },
    {
      level: "Qiyin",
      lang: "css",
      task: "Напиши карточку через **container query**: картинка и текст рядом, если не экран, а место самой карточки шире 400px.",
      solution: `.joy { container-type: inline-size; }

.karta { display: grid; gap: 12px; }

@container (min-width: 400px) {
  .karta { grid-template-columns: 140px 1fr; }
}`,
      note: "[[@container]] смотрит на ширину родительской коробки. В боковой панели карточка будет столбцом, а в широком месте строкой, и всё одним CSS."
    }
  ],
  homework: {
    task: "Адаптируй все страницы сайта. Таблицу на странице контактов сделай гибкой через карточки или scroll.",
    checklist: [
      "Проверено на 360, 768 и 1280px",
      "Нажимаемые элементы не ниже 44px",
      "Таблица не сдвигает страницу вбок",
      "На телефоне не спрятана важная информация",
      "Текст читается и при увеличении до 200%"
    ]
  },
  quiz: [
    {
      q: "Что пишут внутри media query?",
      options: [
        ["Только меняющиеся свойства", "Остальное придёт из основного правила."],
        ["Все стили блока целиком", "Появятся повторы."],
        ["Только цвет", "Может быть любое свойство."]
      ],
      answer: 0
    },
    {
      q: "Важно сравнивать числа по столбцам. Как адаптировать таблицу?",
      options: [
        ["Положить в коробку с overflow-x: auto", "Столбцы останутся на месте."],
        ["Превратить в карточки", "Сравнивать станет труднее."],
        ["Сделать шрифт 8px", "Прочитать невозможно."]
      ],
      answer: 0
    },
    {
      q: "Какой размер кнопки удобен на телефоне?",
      options: [
        ["Минимум около 44px", "Палец нажмёт без промаха."],
        ["20px", "Нажмёшь на соседнюю."],
        ["Ничем", "Маленькая кнопка раздражает."]
      ],
      answer: 0
    },
    {
      q: "Что делает [[content: attr(data-nom)]]?",
      options: [
        ["Показывает текст из атрибута", "Имя столбца появляется рядом с каждой ячейкой."],
        ["Создаёт новый атрибут", "attr только читает."],
        ["Удаляет заголовок таблицы", "Заголовок прячут отдельно."]
      ],
      answer: 0
    },
    {
      q: "Где чаще всего появляются поломки?",
      options: [
        ["Между двумя breakpoint", "Поэтому сужай окно медленно."],
        ["Только на 360px", "Промежуточные ширины тоже важны."],
        ["Только на самом большом экране", "На большом экране места хватает."]
      ],
      answer: 0
    }
  ],
  recap: "HTML, вид для телефона, потом отличия. Не прячь содержание, а меняй раскладку. Для таблицы — коробка с прокруткой или карточки.",
  links: [
    ["MDN: Responsive design", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design"],
    ["MDN: container query", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries"]
  ],
  terms: [
    ["hamburger", "Кнопка меню с тремя полосками."],
    ["container query", "Условие, которое смотрит на ширину родителя, а не экрана."],
    ["атрибут data-", "Атрибут для своих данных: data-nom."],
    ["attr()", "Функция, которая читает в CSS значение атрибута."]
  ],
  playground: {
    task: "Пусть таблица останется таблицей и на узком экране, но сдвигается только она сама: оберни её в [[div]] с [[overflow-x: auto]]. Проверь кнопкой «360px».",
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
  title: "Картинки и иконки",
  summary: "Отправишь каждому экрану подходящую картинку, поработаешь с SVG и поставишь сайту значок.",
  goals: [
    "Подготовишь картинку для экрана Retina",
    "Напишешь srcset и sizes",
    "Сменишь формат через picture",
    "Подключишь SVG четырьмя способами",
    "Поставишь favicon"
  ],
  sections: [
    {
      title: "Картинки для Retina",
      body: `В современном телефоне на один CSS-пиксель приходится несколько настоящих точек. Это **DPR** (device pixel ratio, плотность пикселей): 2x, 3x. «Retina» — название от Apple.

Если в место 200px поставить картинку 200px, на экране 2x она будет мутной. Нужна картинка 400px.`,
      analogy: "Маленькое фото через проектор на большой стене: точки растут, и всё размывается.",
      why: "Для фото хватает 2x: разницу с 3x глаз почти не видит, а весит она много. С SVG для логотипов и иконок этой проблемы нет вовсе.",
      code: `<img
  src="avatar-200.webp"
  srcset="avatar-200.webp 1x, avatar-400.webp 2x"
  alt="Aziza surati"
  width="200" height="200">`,
      lang: "html",
      result: `Обычный экран:  загрузится avatar-200.webp
Телефон 2x:     загрузится avatar-400.webp
В обоих случаях картинка занимает место 200 × 200.`,
      illustration: "retina",
      mistake: {
        lang: "html",
        bad: `<img src="avatar-1600.jpg" alt="Aziza" width="200">`,
        good: `<img src="avatar-200.webp" srcset="avatar-400.webp 2x" alt="Aziza" width="200" height="200">`,
        why: "Если всем отправлять самую большую, у людей с обычным экраном зря тратится трафик."
      }
    },
    {
      title: "WebP",
      body: `WebP — формат от Google: подходит и для фото, и для прозрачных картинок, и для анимации. Обычно на 25–35% легче JPG. Его открывают все основные браузеры.

**AVIF** бывает ещё легче, но готовится медленнее.`,
      analogy: "Одну и ту же одежду сложить просто или в вакуумный пакет: одежда та же, места меньше.",
      why: "В новом проекте сделай его выбором по умолчанию для фото. PNG и JPG от дизайнера переводят через Squoosh или программу [[cwebp]].",
      code: `# программа cwebp: качество 80, ширина 800px
cwebp -q 80 -resize 800 0 tog.jpg -o tog-800.webp`,
      lang: "bash",
      result: `Saving file 'tog-800.webp'
File:      tog.jpg
Dimension: 800 x 533
Output:    61240 bytes

Это образец: точный вес зависит от картинки.`,
      mistake: {
        lang: "text",
        bad: "переименовать tog.jpg в tog.webp",
        good: "пересохранить через Squoosh или cwebp",
        why: "Смена расширения не меняет формат: внутри остаётся тот же JPG, и вес не уменьшается."
      }
    },
    {
      title: "Тег picture",
      body: "[[<picture>]] даёт несколько источников, и браузер берёт сверху первый подходящий [[<source>]]. В конце обязателен [[<img>]]: он и запасной вариант, и сама картинка.",
      analogy: "Меню ресторана: «Сначала жареная рыба, нет — на пару, нет и её — суп». Принесут первое, что есть.",
      why: "Нужен в двух случаях: дать запас новому формату (через [[type]]) и **art direction** — дать телефону иначе обрезанную картинку (через [[media]]).",
      code: `<picture>
  <!-- На узком экране другая картинка -->
  <source media="(max-width: 499px)" srcset="shahar.jpg">
  <!-- В остальных случаях -->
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
        why: "Без img ничего не видно: рисуется именно он, а source только подменяет источник. CSS class тоже давай img."
      }
    },
    {
      title: "srcset и sizes",
      body: `Если ширина картинки меняется вместе с экраном, [[1x/2x]] не хватает. В [[srcset]] пишешь настоящую ширину каждого файла через [[w]], а в [[sizes]] — сколько места картинка занимает на сайте.

Браузер считает: место × плотность, и берёт ближайшую.`,
      analogy: "Магазин обуви: ты выставляешь все размеры (srcset) и называешь размер ноги (sizes). Подходящую пару продавец находит сам.",
      why: "Для крупных фото: hero, галерея. Без [[sizes]] браузер решит, что картинка на весь экран, и загрузит большую.",
      code: `<img
  src="tog-800.webp"
  srcset="tog-400.webp 400w, tog-800.webp 800w, tog-1600.webp 1600w"
  sizes="(min-width: 900px) 33vw, 100vw"
  alt="Tog' manzarasi" width="800" height="533">`,
      lang: "html",
      result: `телефон 390px, 2x:   100vw = 390, × 2 = 780  → tog-800.webp
компьютер 1440px:    33vw  = 475, × 1 = 475  → tog-800.webp
1440px, экран 2x:    33vw  = 475, × 2 = 950  → tog-1600.webp`,
      illustration: "srcset",
      mistake: {
        lang: "html",
        bad: `<img srcset="tog-400.webp 400px, tog-800.webp 800px" alt="Tog'">`,
        good: `<img src="tog-800.webp" srcset="tog-400.webp 400w, tog-800.webp 800w" sizes="100vw" alt="Tog'">`,
        why: "В srcset единица не [[px]], а [[w]]. А src оставь как запас."
      }
    },
    {
      title: "Работа с SVG",
      body: `SVG — формат, который записывает фигуры текстом. Его подключают четырьмя способами: [[<img>]], фон в CSS, прямо в HTML (inline) и через [[<use>]].

Цвет легко менять в CSS только у inline SVG: [[fill]] — заливка, [[stroke]] — линия, [[currentColor]] — цвет текста.`,
      analogy: "SVG в img — картина в рамке, на неё только смотрят. Inline SVG — рисунок в твоих руках, крась любое место.",
      why: "Для цветного логотипа хватит img. Для иконки, которая меняет цвет при hover, — inline. Если иконка повторяется часто, запиши её один раз как [[<symbol>]] и вызывай через [[<use>]].",
      code: `<style>
  .tugma { display: inline-flex; gap: 8px; align-items: center; padding: 10px 16px; border: 2px solid; color: #b3195f; background: none; font-size: 1rem; }
  .tugma:hover { color: #1c55b8; }
  .ikonka { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; }
</style>

<!-- Объявляется один раз -->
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
        good: `/* <svg class="ikonka">...</svg> написан inline */
.ikonka { fill: red; }`,
        why: "SVG внутри img — отдельный документ: внешний CSS внутрь не проходит."
      }
    },
    {
      title: "Favicon и иконки",
      body: `**Favicon** — маленький значок вверху окна браузера. Современный набор: SVG (для любого размера) и PNG 180px для добавления на экран телефона.

Готовые иконки в SVG берут из бесплатных наборов: Lucide, Heroicons, Google Material Symbols.`,
      analogy: "Табличка с номером дома: среди 20 открытых окон твой сайт найдут именно по ней.",
      why: "На одной странице держи иконки одного стиля: не смешивай линейные и залитые. Не загружай целый шрифт с иконками: ради 5 знаков уйдут сотни килобайт.",
      code: `<head>
  <title>Kitobxon</title>
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
</head>`,
      lang: "html",
      result: `В окне браузера:  [значок] Kitobxon
На экране телефона: значок 180 × 180 px`,
      mistake: {
        lang: "html",
        bad: `<button><svg class="ikonka"><use href="#savat"/></svg></button>`,
        good: `<button type="button" aria-label="Savatga qo'shish">
  <svg class="ikonka" aria-hidden="true"><use href="#savat"/></svg>
</button>`,
        why: "Если у кнопки с одной иконкой нет имени, программа чтения с экрана скажет просто «кнопка»."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "html",
      task: "Логотип занимает 120px. Дай [[logo-120.png]] для обычного экрана и [[logo-240.png]] для 2x.",
      solution: `<img src="logo-120.png" srcset="logo-240.png 2x" alt="Kitobxon" width="120" height="40">`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Картинка hero есть в AVIF, WebP и JPG. Пусть браузер берёт самый новый формат, а картинка грузится сразу (не lazy).",
      solution: `<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" alt="Kutubxona zali" width="1200" height="600" fetchpriority="high">
</picture>`,
      note: `Картинке, которая видна сразу, lazy не ставят. [[fetchpriority="high"]] продвигает её в очереди вперёд.`
    },
    {
      level: "Qiyin",
      lang: "html",
      task: "Нарисуй SVG кодом: белая галочка в зелёном круге. Программа чтения с экрана должна прочитать «Bajarildi» («готово»).",
      solution: `<svg viewBox="0 0 40 40" width="40" height="40" role="img" aria-label="Bajarildi">
  <circle cx="20" cy="20" r="18" fill="green"/>
  <path d="M12 21l6 6 11-13" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>
</svg>`,
      note: "M — начальная точка, l — линия со сдвигом от предыдущей точки. Минус ведёт влево или вверх."
    }
  ],
  homework: {
    task: "Переведи все картинки сайта в WebP, крупным фото напиши srcset, поставь favicon и сделай иконки inline SVG.",
    checklist: [
      "У каждого фото есть width, height и alt",
      "Написан минимум один srcset и sizes",
      "У картинки hero нет lazy, у нижних есть",
      "Favicon виден",
      "У кнопок-иконок есть aria-label"
    ]
  },
  quiz: [
    {
      q: "Какая картинка нужна в место 300px для экрана 2x?",
      options: [
        ["Шириной 600px", "По две точки на каждый CSS-пиксель."],
        ["Шириной 300px", "Будет мутной."],
        ["Шириной 150px", "Ещё мутнее."]
      ],
      answer: 0
    },
    {
      q: "Что обязательно внутри picture?",
      options: [
        ["[[<img>]]", "Именно он рисует картинку."],
        ["Минимум два source", "Работает и без source."],
        ["Атрибут [[type]]", "Нужен только при смене формата."]
      ],
      answer: 0
    },
    {
      q: "Что значит [[800w]] в srcset?",
      options: [
        ["Настоящая ширина файла 800px", "По ней браузер считает."],
        ["Картинка видна на экране 800px", "Где показать, решает браузер."],
        ["Файл весит 800 КБ", "w — width, ширина."]
      ],
      answer: 0
    },
    {
      q: "Цвет иконки должен меняться при hover. Как подключить?",
      options: [
        ["Inline SVG, stroke или fill: currentColor", "CSS до неё достаёт."],
        ["Через img", "Внешний CSS внутрь не проходит."],
        ["Фоновой картинкой CSS", "Её цвет тоже напрямую не поменять."]
      ],
      answer: 0
    },
    {
      q: "Что будет, если переименовать tog.jpg в tog.webp?",
      options: [
        ["Внутри останется JPG", "Формат не в имени, а внутри файла."],
        ["Станет WebP", "Для этого нужна специальная программа."],
        ["Вес уменьшится", "Ничего не изменится."]
      ],
      answer: 0
    }
  ],
  recap: "Для фото WebP и srcset, для иконок SVG. sizes говорит, сколько места займёт картинка. Цветом inline SVG управляет currentColor.",
  links: [
    ["MDN: Responsive images", "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images"],
    ["MDN: picture", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture"],
    ["MDN: SVG", "https://developer.mozilla.org/en-US/docs/Web/SVG"],
    ["Иконки Lucide", "https://lucide.dev/"]
  ],
  terms: [
    ["retina / DPR", "Плотность настоящих точек на один CSS-пиксель."],
    ["srcset", "Список вариантов картинки."],
    ["sizes", "Сколько места картинка занимает на странице."],
    ["art direction", "Разная обрезка картинки для разных экранов."],
    ["inline SVG", "Код SVG, написанный прямо в HTML."],
    ["favicon", "Значок сайта в окне браузера."],
    ["AVIF", "Формат картинок, который бывает легче WebP."]
  ],
  playground: {
    task: `Измени цвет звезды при hover (через [[color]]), убери [[stroke]] и залей её через [[fill: currentColor]]. Попробуй добавить круг: [[<circle cx="50" cy="50" r="20"/>]].`,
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
  title: "Анимации CSS",
  summary: "Сделаешь элементы, которые двигаются сами, и откроешь меню и аккордеон без JavaScript.",
  goals: [
    "Напишешь анимацию через @keyframes",
    "Управишь свойствами animation",
    "Сделаешь мобильное меню через input:checked",
    "Оформишь аккордеон и scrollbar"
  ],
  sections: [
    {
      title: "@keyframes и animation",
      body: `[[@keyframes]] — сценарий анимации: как в 0%, как в 100%. А [[animation]] подключает его к элементу: имя, длительность, кривая скорости, сколько раз.

transition срабатывает при смене состояния, а animation начинается сама и может иметь много остановок.`,
      analogy: "transition — дверь, которая открывается, если толкнуть. animation — маятник часов: сам, снова и снова, по заданному пути.",
      why: "Для индикатора загрузки, привлечения внимания, эффекта появления. Бесконечную анимацию используй редко: она мешает читать и тратит батарею.",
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
        why: "Без длительности будет 0s, и ничего не увидишь. Вместо left плавнее работает transform."
      }
    },
    {
      title: "Свойства animation",
      body: `- [[animation-delay]] — задержка
- [[animation-iteration-count]] — сколько раз, [[infinite]] бесконечно
- [[animation-direction: alternate]] — туда и обратно
- [[animation-fill-mode: both]] — держать состояние до начала и после конца
- [[animation-play-state: paused]] — пауза`,
      analogy: "Музыкальный плеер: старт с задержкой, повтор, обратно, пауза.",
      why: "С задержкой элементы появляются один за другим. Без fill-mode элемент после анимации резко прыгает в прежнее состояние.",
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
        why: "Без forwards после анимации opacity снова станет 0, и элемент исчезнет."
      }
    },
    {
      title: "Мобильное меню через input:checked",
      body: "Checkbox помнит два состояния: отмечен или нет. [[<label>]] его нажимает, а [[input:checked ~ nav]] открывает меню. JavaScript не нужен.",
      analogy: "Выключатель света: нажал — горит, даже если убрал руку. Кнопка помнит состояние.",
      why: "Понять этот приём полезно, на маленьком сайте он работает. В большом проекте меню делают на JavaScript и [[<button aria-expanded>]]: программа чтения с экрана точно знает состояние.",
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
        why: "[[~]] находит только следующих соседей, поэтому input стоит **перед** меню."
      }
    },
    {
      title: "Аккордеон",
      body: `Аккордеон — блок вопрос-ответ, который открывается по нажатию. Раньше его тоже делали через checkbox. Теперь в HTML есть готовые теги: [[<details>]] и [[<summary>]].

Если дать нескольким details одинаковый [[name]], при открытии одного другой закроется.`,
      analogy: "Гармошка: растянешь одну складку — видно, что внутри, остальные сжаты.",
      why: "Для FAQ (частые вопросы), фильтров, длинных пояснений. Поддержка клавиатуры и программ чтения с экрана уже есть.",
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
        why: "До div не дойти клавишей Tab. А summary нажимается сам и отвечает на Enter и Space."
      }
    },
    {
      title: "Дизайн scrollbar",
      body: `Scrollbar — полоса сбоку, которая прокручивает страницу. Стандартный путь: [[scrollbar-width]] (auto, thin, none) и [[scrollbar-color]] (цвет ползунка, цвет дорожки).

Старый способ [[::-webkit-scrollbar]] тоже работает в Chrome и Safari и даёт больше возможностей.`,
      analogy: "Поменять кнопку лифта: пусть красивая, но человек должен узнать в ней кнопку лифта.",
      why: "Для внутренних коробок: чат, боковая панель. Не прячь прокрутку всей страницы: человек не поймёт, что есть продолжение.",
      code: `.oyna {
  height: 110px;
  overflow-y: auto;
  padding: 10px;
  background: #fbe3ee;
  scrollbar-width: thin;
  scrollbar-color: #b3195f #f3c9dc;   /* ползунок, дорожка */
}`,
      lang: "css",
      demo: `<div class="oyna" tabindex="0">1-qator<br>2-qator<br>3-qator<br>4-qator<br>5-qator<br>6-qator<br>7-qator<br>8-qator</div>`,
      mistake: {
        lang: "css",
        bad: "body { scrollbar-width: none; }",
        good: ".oyna { scrollbar-width: thin; }",
        why: "Если спрятать прокрутку, человек с мышью без колёсика не сможет листать."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "css",
      task: "Пусть точка уведомления в кнопке медленно мигает.",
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
      task: "Сделай **skeleton** (серый шаблон, видимый до прихода данных): по нему слева направо пробегает блик.",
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
      note: "Фон вдвое шире коробки, анимация только сдвигает его."
    },
    {
      level: "Qiyin",
      lang: "html",
      task: "Сделай значок-гамбургер: когда checkbox отмечен, три линии плавно превращаются в ✕.",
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
      note: "Линия 4px, промежуток 6px: крайние сдвигаются к центру на 10px, потом поворачиваются."
    }
  ],
  homework: {
    task: "Добавь на сайт мобильное меню, аккордеон FAQ и анимацию появления.",
    checklist: [
      "На телефоне меню открывается гамбургером",
      "FAQ сделан из details и summary",
      "Есть минимум два @keyframes",
      "Учтён prefers-reduced-motion",
      "В анимации используются transform и opacity"
    ]
  },
  quiz: [
    {
      q: "Чем отличаются transition и animation?",
      options: [
        ["animation начинается сама и имеет много остановок", "transition ждёт смены состояния."],
        ["transition быстрее", "Скорость зависит от длительности."],
        ["animation работает только у картинок", "Работает у любого элемента."]
      ],
      answer: 0
    },
    {
      q: "После анимации элемент вернулся в прежнее состояние. Решение?",
      options: [
        ["[[animation-fill-mode: forwards]]", "Сохраняет последнее состояние."],
        ["[[infinite]]", "Это повторяет без остановки."],
        ["[[animation-delay]]", "Это только откладывает."]
      ],
      answer: 0
    },
    {
      q: "Что обязательно в HTML, чтобы работало [[input:checked ~ nav]]?",
      options: [
        ["input перед nav, у одного родителя", "~ выбирает только следующих соседей."],
        ["nav внутри input", "input — одиночный тег, внутри у него ничего нет."],
        ["input в самом конце", "CSS не смотрит назад."]
      ],
      answer: 0
    },
    {
      q: "Лучший выбор для FAQ?",
      options: [
        ["[[<details>]] и [[<summary>]]", "Сразу работает и с клавиатуры."],
        ["div и hover", "Не работает на телефоне и с клавиатуры."],
        ["iframe", "Это для встраивания другой страницы."]
      ],
      answer: 0
    },
    {
      q: "Анимации не видно: [[animation: aylan infinite]]. Почему?",
      options: [
        ["Не указана длительность", "По умолчанию 0s."],
        ["infinite — неправильное слово", "Оно правильное."],
        ["Имя без кавычек", "Кавычки не нужны."]
      ],
      answer: 0
    }
  ],
  recap: "@keyframes — сценарий, animation — исполнение. fill-mode сохраняет последнее состояние. Для аккордеона details, для уменьшения движения prefers-reduced-motion.",
  links: [
    ["MDN: анимации CSS", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations"],
    ["MDN: details", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details"]
  ],
  terms: [
    ["@keyframes", "Сценарий с остановками анимации."],
    ["animation", "Свойство, которое подключает сценарий к элементу."],
    ["fill-mode", "Сохранение состояния до и после анимации."],
    ["аккордеон", "Блок вопрос-ответ, открывается по нажатию."],
    ["skeleton", "Шаблон, видимый до прихода данных."],
    ["scrollbar", "Полоса, которая прокручивает страницу или коробку."]
  ],
  playground: {
    task: "Доделай индикатор загрузки из трёх точек: дай 2-й и 3-й [[animation-delay]], чтобы они прыгали волной. Попробуй изменить скорость.",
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
  summary: "Научишься управлять строками и столбцами вместе: макет целой страницы уместится в несколько строк.",
  goals: [
    "Задашь столбцы, строки и gap",
    "Объяснишь fr и minmax",
    "Растянешь элемент на несколько ячеек",
    "Нарисуешь макет через grid-template-areas",
    "Сделаешь галерею без media query через auto-fit"
  ],
  sections: [
    {
      title: "Столбцы, строки и gap",
      body: "[[display: grid]] — раскладка в двух измерениях. [[grid-template-columns]] задаёт столбцы, [[grid-template-rows]] — строки. Дети сами встают в ячейки, не поместились — открывается новая строка.",
      analogy: "Шахматная доска: сначала рисуют клетки, потом ставят фигуры. А flex — бусы на нитке: только одно направление.",
      why: "Flex — для одной строки или столбца (меню). Grid — когда важны и строки, и столбцы (галерея, макет страницы). Их используют вместе.",
      code: `.tor {
  display: grid;
  grid-template-columns: 120px 120px 120px;  /* 3 столбца */
  grid-template-rows: 60px 40px;             /* 2 строки */
  gap: 10px 20px;                            /* между строками, между столбцами */
}
.tor div { background: #fbe3ee; border: 1px solid #b3195f; padding: 6px; }`,
      lang: "css",
      demo: `<div class="tor"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>`,
      mistake: {
        lang: "css",
        bad: ".karta { display: grid; grid-template-columns: 1fr 1fr; }",
        good: ".kartalar { display: grid; grid-template-columns: 1fr 1fr; }",
        why: "Как и flex, grid пишут **родителю**."
      }
    },
    {
      title: "fr, repeat и minmax",
      body: `[[fr]] (fraction, доля) — часть свободного места. [[1fr 2fr]]: второй вдвое шире. [[repeat(3, 1fr)]] — чтобы не писать трижды.

[[minmax(200px, 1fr)]] — минимум 200px, максимум одна доля.`,
      analogy: "Делим пиццу: 1fr — один кусок. Если друг взял два куска (2fr), у него два из трёх.",
      why: "fr заранее вычитает gap, поэтому ничего не вылезает, как бывает с %.",
      code: `.tor { display: grid; gap: 10px; margin-bottom: 10px; }
.a { grid-template-columns: 1fr 2fr 1fr; }
.b { grid-template-columns: 100px 1fr; }           /* жёсткий + остаток */
.c { grid-template-columns: repeat(4, 1fr); }
.d { grid-template-columns: minmax(120px, 200px) 1fr; }
.tor div { background: #fbe3ee; padding: 10px; }`,
      lang: "css",
      demo: `<div class="tor a"><div>1fr</div><div>2fr</div><div>1fr</div></div><div class="tor b"><div>100px</div><div>1fr</div></div><div class="tor c"><div>1</div><div>2</div><div>3</div><div>4</div></div><div class="tor d"><div>120-200</div><div>1fr</div></div>`,
      mistake: {
        lang: "css",
        bad: ".tor { grid-template-columns: 33.33% 33.33% 33.33%; gap: 20px; }",
        good: ".tor { grid-template-columns: repeat(3, 1fr); gap: 20px; }",
        why: "К трём 33.33% добавляется gap 40px, и выходит больше 100%. fr делит то, что осталось после gap."
      }
    },
    {
      title: "Растянуть элемент: grid-column и grid-row",
      body: `Линии grid нумеруются с 1: у 3 столбцов 4 линии. [[grid-column: 1 / 3]] — от первой линии до третьей, то есть 2 столбца.

Удобнее: [[span 2]] — займи две ячейки. [[1 / -1]] — от начала до конца.`,
      analogy: "Билет в театр: «ряд 3, места с 5 по 7». Занимаешь два места — называешь оба.",
      why: "Для большого фото в галерее, широкого блока, баннера на всю ширину.",
      code: `.tor {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 60px;          /* высота строк, открывшихся сама собой */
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
        bad: ".keng { grid-column: 1 / 2; }  /* думать, что это два столбца */",
        good: ".keng { grid-column: 1 / 3; }",
        why: "Числа — это номера **линий**, а не столбцов. Между линиями 1 и 2 один столбец."
      }
    },
    {
      title: "grid-template-areas",
      body: "Даёшь ячейкам имена и рисуешь макет текстом. Каждые кавычки — строка, каждое слово — ячейка. Ребёнок занимает место через [[grid-area: nom]]. Точка — пустая ячейка.",
      analogy: "План дома: пишешь на бумаге «кухня, кухня, ванная», и план сразу виден.",
      why: "Идеально для макета всей страницы. В media query перерисовываешь только текст, HTML не меняется.",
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
        why: "Во всех строках ячеек поровну, и каждое имя образует прямоугольник. Иначе браузер пропустит всю строку."
      }
    },
    {
      title: "auto-fit и auto-fill",
      body: `[[repeat(auto-fit, minmax(160px, 1fr))]] — «сделай столько столбцов не уже 160px, сколько поместится». Это адаптивная галерея одной строкой.

auto-fit схлопывает пустые столбцы и расширяет элементы. auto-fill сохраняет пустое место столбцами.`,
      analogy: "Книжная полка: стала шире — в ряд входит больше книг, никто не считает.",
      why: "Когда число карточек неизвестно: товары, статьи, картинки. Media query писать не нужно.",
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
        why: "auto-fit нужен минимальный размер, иначе нельзя посчитать, сколько столбцов поместится, и правило не работает."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "css",
      task: "Напиши grid: слева панель 200px, справа остальное место, промежуток 24px.",
      solution: `.sahifa {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 24px;
}`
    },
    {
      level: "O'rta",
      lang: "css",
      task: "Поставь элемент точно в центр ячейки. Потом запиши то же коротко для всех ячеек.",
      solution: `/* один элемент */
.element {
  justify-self: center;
  align-self: center;
}
/* для всех, пишется родителю */
.tor {
  display: grid;
  place-items: center;    /* align-items и justify-items вместе */
}`,
      note: "Это и самый короткий способ поставить элемент в центр экрана: [[display: grid; place-items: center]]."
    },
    {
      level: "Qiyin",
      lang: "css",
      task: "Страница статьи: текст по центру не шире 600px, по бокам пусто, но картинка [[.keng]] занимает всю ширину экрана.",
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
      note: "Всё стоит в среднем столбце, только .keng тянется от первой линии до последней."
    }
  ],
  homework: {
    task: "Переведи страницу «Мои работы» в галерею на grid, а макет главной — в grid-template-areas.",
    checklist: [
      "Галерея на auto-fit и minmax",
      "Минимум одна карточка занимает две ячейки",
      "Макет написан через areas и перерисован в breakpoint",
      "Доли в fr, а не в %",
      "Однострочные места вроде меню остались на flex"
    ]
  },
  quiz: [
    {
      q: "Когда выбирать grid, а когда flex?",
      options: [
        ["Важны два направления — grid, одно — flex", "Они дополняют друг друга."],
        ["Всегда grid, flex устарел", "Flex не устарел."],
        ["Grid только для картинок", "Подходит для любого макета."]
      ],
      answer: 0
    },
    {
      q: "Сколько займёт первый столбец при [[1fr 3fr]]?",
      options: [
        ["Четверть свободного места", "Всего 4 доли, у него 1."],
        ["Треть", "Всего долей 4, а не 3."],
        ["1px", "fr — не пиксели."]
      ],
      answer: 0
    },
    {
      q: "Сколько линий у grid из 4 столбцов?",
      options: [
        ["5", "Линии есть по обе стороны каждого столбца."],
        ["4", "Это число столбцов."],
        ["3", "Это число промежутков."]
      ],
      answer: 0
    },
    {
      q: "Как занять всю строку?",
      options: [
        ["[[grid-column: 1 / -1]]", "-1 означает последнюю линию."],
        ["[[grid-column: 100%]]", "Проценты не принимаются."],
        ["[[width: 100vw]]", "Вылезет из ячейки, и появится прокрутка."]
      ],
      answer: 0
    },
    {
      q: "Что делает auto-fit?",
      options: [
        ["Сам считает, сколько столбцов поместится", "Используется вместе с minmax."],
        ["Подстраивает шрифт", "К шрифту не относится."],
        ["Выравнивает высоту строк", "Это задаёт grid-auto-rows."]
      ],
      answer: 0
    }
  ],
  recap: "Grid пишут родителю. fr — доля свободного места, areas — рисунок макета, auto-fit с minmax — галерея без media query.",
  links: [
    ["MDN: CSS grid", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids"],
    ["web.dev: Grid", "https://web.dev/learn/css/grid"],
    ["Игра Grid Garden", "https://cssgridgarden.com/"]
  ],
  terms: [
    ["grid", "Раскладка в двух измерениях: строки и столбцы."],
    ["fr", "Доля свободного места."],
    ["minmax()", "Минимальный и максимальный размер."],
    ["grid-area", "Именованное место элемента."],
    ["auto-fit", "Автоматический подсчёт поместившихся столбцов."],
    ["span", "Сколько ячеек занять."]
  ],
  playground: {
    task: "Растяни первую картинку на 2×2 ячейки. Потом последнюю на всю строку ([[1 / -1]]). Что изменится, если добавить [[grid-auto-flow: dense]]?",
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
  title: "Bootstrap: часть 1",
  summary: "Соберёшь страницу из готовых class, не написав своего CSS.",
  goals: [
    "Подключишь Bootstrap к проекту",
    "Поработаешь с container, row и col",
    "Научишься читать class отступов",
    "Используешь class цветов, кнопок, текста и рамок"
  ],
  sections: [
    {
      title: "Что такое Bootstrap",
      body: `Bootstrap — набор готовых CSS class и частей на JavaScript. Его ещё называют **framework** (каркас). Пишешь [[class="btn btn-primary"]] — и кнопка готова.`,
      analogy: "Готовая кухонная мебель: размеры стандартные, собирается быстро. Своя подойдёт точно под комнату, но нужно время.",
      why: "Удобен для админ-панелей, внутренних систем, быстрых прототипов. Минус: сайты похожи друг на друга, и грузится лишний CSS. Бери его, когда хорошо освоишь CSS.",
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
        why: "Bootstrap даёт только внешний вид. Выбрать правильный тег HTML — всё равно твоя работа."
      }
    },
    {
      title: "Установка",
      body: `Проще всего — ссылка **CDN** (быстрые серверы, которые раздают файлы по всему миру). CSS в head, JavaScript в конец body. Точную ссылку копируй с [[getbootstrap.com]]: там свежая версия и код проверки ([[integrity]]).

Второй способ — npm: [[npm install bootstrap]].`,
      analogy: "CDN — вызвать такси, когда нужно. npm — своя машина: стоит в гараже, и её можно настраивать.",
      why: "Для учёбы хватит CDN. Если хочешь менять цвета через Sass или не зависеть от интернета — npm.",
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
      result: `Если заголовок синий и шрифт Bootstrap, значит, подключено.
файл bundle нужен для dropdown и modal.`,
      mistake: {
        lang: "html",
        bad: `<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="bootstrap.min.css">`,
        good: `<link rel="stylesheet" href="bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">`,
        why: "Свой CSS должен стоять после, иначе Bootstrap перекроет твои правила."
      }
    },
    {
      title: "Breakpoint и контейнеры",
      body: `Готовые точки Bootstrap: [[sm]] 576px, [[md]] 768px, [[lg]] 992px, [[xl]] 1200px, [[xxl]] 1400px. Class без буквы работает с самого маленького экрана (mobile-first).

[[.container]] — коробка по центру с заданной шириной в каждой точке, [[.container-fluid]] — на всю ширину. Внутри [[.row]] (строка), а в ней [[.col]] (столбец). Строка делится на 12 долей.`,
      analogy: "Делим хлеб на 12 кусков. Двоим по 6, троим по 4.",
      why: "[[col-12 col-md-4]] читай так: «на телефоне 12 из 12, с планшета 4 из 12». То есть на телефоне друг под другом, а шире — три столбца.",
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
        why: "У row по бокам отрицательный margin, его уравновешивают container и col. Содержимое всегда ставь внутрь col."
      }
    },
    {
      title: "Margin, padding и width",
      body: `Имя из трёх частей: свойство ([[m]], [[p]]), сторона ([[t]] верх, [[b]] низ, [[s]] начало, [[e]] конец, [[x]] бока, [[y]] верх-низ), размер (0–5). [[mt-3]] — 1rem сверху.

Для ширины [[w-25]], [[w-50]], [[w-75]], [[w-100]].`,
      analogy: "Язык сокращений: «MT3» — «Margin, Top, 3-й уровень». Выучишь раз — прочитаешь всё.",
      why: "Не надо придумывать отдельный class для каждого мелкого отступа. [[mx-auto]] ставит блок по центру, [[ms-auto]] во flex толкает вправо.",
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
        why: "В версии 5 вместо left/right пришли start/end. ml и mr из старых уроков больше не работают."
      }
    },
    {
      title: "Flex, align-items, justify-content и gutters",
      body: `Для flex: [[d-flex]], [[justify-content-between]], [[align-items-center]], [[flex-column]], [[gap-3]]. Можно добавить breakpoint: [[d-none d-md-flex]].

**Gutter** — расстояние между столбцами в row: [[g-3]] везде, [[gx-3]] между соседними, [[gy-3]] между строками.`,
      analogy: "Те же слова, что ты учил в CSS, только вместо двоеточия дефис.",
      why: "Для меню, нижней части карточки, кнопок формы. Gutter сохраняет расстояние и когда карточки переносятся на новую строку.",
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
        why: "justify-content работает только во flex (или grid), поэтому d-flex обязателен."
      }
    },
    {
      title: "Цвета, кнопки, typography и border",
      body: `Цвета названы по смыслу: [[primary]] основной, [[success]] успех, [[danger]] опасность, [[warning]] предупреждение, [[secondary]] второстепенный. Они повторяются везде: [[text-danger]], [[bg-success]], [[btn-warning]].

Текст: [[fs-1]]…[[fs-6]] размер, [[fw-bold]] жирный, [[text-center]]. Рамка: [[border]], [[border-top]], [[rounded]], [[rounded-circle]].`,
      analogy: "Цвета дорожных знаков: красный — запрет, жёлтый — осторожно. Важно не имя цвета, а смысл.",
      why: "Готовые кнопки: залитая [[btn-primary]], контурная [[btn-outline-primary]], размеры [[btn-lg]] и [[btn-sm]]. В одном месте пусть будет только одна главная (primary) кнопка.",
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
        why: "Жёлтый текст на белом почти не читается. alert даёт сразу и тёмный текст, и светлый фон."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "html",
      task: "Напиши блок по центру с большим внутренним отступом, скруглёнными углами и светлым фоном.",
      solution: `<div class="w-50 mx-auto p-5 bg-light rounded text-center">Salom</div>`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Раздел из двух столбцов: на телефоне друг под другом, с md 8 и 4 доли. Правый на телефоне не виден.",
      solution: `<div class="container">
  <div class="row">
    <main class="col-12 col-md-8">Maqola</main>
    <aside class="d-none d-md-block col-md-4">Bezakli blok</aside>
  </div>
</div>`,
      note: "[[d-none]] прячет на всех экранах, [[d-md-block]] снова показывает с 768px."
    },
    {
      level: "Qiyin",
      lang: "html",
      task: "Собери карточку цены только на class Bootstrap: заголовок, крупная цена, список из трёх пунктов, внизу кнопка на всю ширину.",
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
    task: "Собери страницу цен только на Bootstrap: меню, заголовок, три карточки цен, FAQ.",
    checklist: [
      "CSS Bootstrap подключён до твоего файла",
      "Карточки на телефоне друг под другом, с md в 3 столбца",
      "Отступы только через class m- и p-",
      "Одна главная кнопка выделяется",
      "Свой CSS не больше 10 строк"
    ]
  },
  quiz: [
    {
      q: "Что значит [[col-md-6]]?",
      options: [
        ["С 768px половина строки", "6 долей из 12."],
        ["6 столбцов", "Число означает доли."],
        ["Отступ 6px", "Отступ задают через m, p или g."]
      ],
      answer: 0
    },
    {
      q: "Как [[col-md-6]] стоит на телефоне?",
      options: [
        ["Занимает всю строку", "До md правило не действует."],
        ["Занимает половину", "Для этого нужен [[col-6]]."],
        ["Прячется", "Прячут через d-none."]
      ],
      answer: 0
    },
    {
      q: "Что такое [[py-4]]?",
      options: [
        ["Внутренний отступ сверху и снизу", "p — padding, y — по вертикали."],
        ["Внешний отступ по бокам", "Это [[mx-4]]."],
        ["Рамка 4px", "Рамка — через border."]
      ],
      answer: 0
    },
    {
      q: "Куда подключать свой CSS-файл?",
      options: [
        ["После Bootstrap", "Тогда твои правила сильнее."],
        ["До Bootstrap", "Bootstrap их перекроет."],
        ["Ничем", "В каскаде порядок важен."]
      ],
      answer: 0
    },
    {
      q: "Что делает [[ms-auto]] внутри flex?",
      options: [
        ["Толкает элемент к правому краю", "Левый margin забирает всё свободное место."],
        ["Уменьшает шрифт", "s — start, левая сторона."],
        ["Ставит элемент по центру", "Это [[mx-auto]]."]
      ],
      answer: 0
    }
  ],
  recap: "Bootstrap: container → row → col, 12 долей. Отступы m-/p-, цвета по смыслу. Свой CSS всегда подключают после.",
  links: [
    ["Bootstrap: Grid", "https://getbootstrap.com/docs/5.3/layout/grid/"],
    ["Bootstrap: Spacing", "https://getbootstrap.com/docs/5.3/utilities/spacing/"],
    ["Bootstrap: Buttons", "https://getbootstrap.com/docs/5.3/components/buttons/"]
  ],
  terms: [
    ["framework", "Рабочий каркас из готовых частей."],
    ["Bootstrap", "Один из самых известных CSS-фреймворков."],
    ["CDN", "Сеть серверов, которая быстро доставляет файлы."],
    ["container", "Коробка, которая держит содержимое по центру."],
    ["row и col", "Строка и столбец сетки Bootstrap."],
    ["gutter", "Расстояние между столбцами."],
    ["utility class", "Class, который делает одно маленькое дело: mt-3, d-flex."]
  ],
  playground: {
    task: "Пусть карточки на телефоне стоят друг под другом, а шире — рядом: [[col-12 col-sm-4]]. Добавь [[g-3]] и дай кнопкам разные виды.",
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
  title: "Bootstrap: часть 2",
  summary: "Соберёшь страницу из готовых компонентов и подгонишь под свой стиль.",
  goals: [
    "Объединишь navbar, карточки и форму",
    "Сменишь цвета Bootstrap через переменные",
    "Соберёшь нужную часть через Sass",
    "Используешь адаптивные class вместе"
  ],
  sections: [
    {
      title: "Практика: собираем лендинг",
      body: `Лендинг — страница с одной целью (запись, покупка). В Bootstrap его собирают из готовых блоков: [[navbar]], hero, [[card]], [[accordion]], форма.

Порядок: находишь компонент в документации, копируешь, меняешь текст, удаляешь лишнее.`,
      analogy: "Лего: кирпичики готовы, ты решаешь, в каком порядке их сложить.",
      why: "Быстрый образец можно показать клиенту за день. Разбирайся в каждой скопированной строке, иначе не найдёшь ошибку.",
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
        why: "Не выбирай тег h5 ради мелкого вида. Class [[.h5]] даёт размер, а тег сохраняет смысл. [[h-100]] выравнивает высоту карточек."
      }
    },
    {
      title: "Настройка под себя (custom)",
      body: `Компоненты Bootstrap 5.3 написаны на переменных CSS: [[--bs-btn-bg]], [[--bs-body-font-family]]. Задашь их заново в своём файле — настроишь без [[!important]].

Для глубокой настройки — Sass: меняешь [[$primary]] и собираешь Bootstrap заново.`,
      analogy: "Ремонт готового дома: меняешь краску, не трогая стен (переменная), или меняешь проект ещё на стройке (Sass).",
      why: "Без настройки сайт похож на тысячи других. Смени хотя бы основной цвет, шрифт и скругление.",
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
        bad: `/* внутри файла bootstrap.min.css */
.btn-primary { background: #b3195f; }`,
        good: `/* в своём style.css */
.btn-primary { --bs-btn-bg: #b3195f; --bs-btn-border-color: #b3195f; }`,
        why: "Если править сам файл Bootstrap, при обновлении вся работа пропадёт."
      }
    },
    {
      title: "Сборка через Sass",
      body: `Исходники SCSS у Bootstrap из npm лежат в [[node_modules/bootstrap/scss]]. Задашь переменную **до** них — весь набор соберётся в новом цвете.

Внутренние файлы Bootstrap 5.3 всё ещё написаны на [[@import]], поэтому здесь в виде исключения берут @import, и Sass выдаёт предупреждение.`,
      analogy: "Смешать краску на заводе: не перекрашивать каждую машину потом, а подать на конвейер другой цвет.",
      why: "Все [[text-primary]], [[bg-primary]], [[btn-primary]] меняются разом, и оттенки hover считаются сами.",
      code: `npm install bootstrap sass

scss/style.scss:
  $primary: #b3195f;            // до Bootstrap
  $font-family-base: "Rubik", sans-serif;
  @import "../node_modules/bootstrap/scss/bootstrap";

npx sass --load-path=. scss/style.scss css/style.css`,
      lang: "text",
      result: `css/style.css готов: bootstrap.min.css больше не нужен.
btn-primary, text-primary, bg-primary — все #b3195f.`,
      mistake: {
        lang: "text",
        bad: `@import "bootstrap";
$primary: #b3195f;      // поздно`,
        good: `$primary: #b3195f;
@import "bootstrap";`,
        why: "Bootstrap пишет переменную с [[!default]]: «если не задана раньше». Поэтому твоя должна стоять раньше."
      }
    },
    {
      title: "Адаптивные class",
      body: `Ко многим class добавляют breakpoint: [[text-center text-md-start]], [[d-none d-lg-block]], [[flex-column flex-sm-row]], [[p-2 p-md-5]].

Правило: class без буквы работает с телефона, class с буквой заменяет его с этой точки.`,
      analogy: "Расписание автобуса: «по будням каждые 10 минут, с субботы каждые 20». Пока не наступило новое правило, действует старое.",
      why: "Так можно адаптировать всю страницу без единого media query. Если список class слишком длинный, лучше написать свой.",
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
        why: "Первый работает наоборот: на телефоне виден, с md прячется. Читай: «сначала нет, с md есть»."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "css",
      task: "Смени в своём файле основной шрифт и фон Bootstrap.",
      solution: `body {
  --bs-body-font-family: "Rubik", sans-serif;
  --bs-body-bg: #fdf7fa;
}`
    },
    {
      level: "O'rta",
      lang: "html",
      task: "Напиши форму связи на Bootstrap: имя и телефон с md рядом, сообщение ниже, кнопка на телефоне во всю ширину.",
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
      note: "[[d-grid]] растягивает кнопку на всю ширину, [[d-md-block]] с md возвращает обычный вид."
    },
    {
      level: "Qiyin",
      lang: "html",
      task: "Напиши navbar, который на телефоне сворачивается (Bootstrap работает на JavaScript). Поясни, какой атрибут что связывает.",
      solution: `<nav class="navbar navbar-expand-md bg-light">
  <div class="container">
    <a class="navbar-brand" href="/">Kitobxon</a>
    <!-- значение target равно id ниже -->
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
      note: "[[navbar-expand-md]]: с 768px меню открыто. Чтобы работало, в конце страницы подключи bootstrap.bundle.min.js."
    }
  ],
  homework: {
    task: "Сделай полный лендинг: navbar, hero, карточки, цены, FAQ и форма. Настрой так, чтобы он не был похож на стандартный Bootstrap.",
    checklist: [
      "Изменены основной цвет, шрифт и скругление",
      "Файл bootstrap.min.css не тронут",
      "Нет !important",
      "Правильно выглядит на 360, 768 и 1200px",
      "Порядок заголовков (h1, h2, h3) не нарушен"
    ]
  },
  quiz: [
    {
      q: "Как правильно сменить цвет кнопки?",
      options: [
        ["Задать [[--bs-btn-bg]] в своём файле", "При обновлении не пропадёт."],
        ["Править bootstrap.min.css", "В новой версии сотрётся."],
        ["Писать style каждой кнопке", "Повторы, которыми нельзя управлять."]
      ],
      answer: 0
    },
    {
      q: "Где в Sass пишут [[$primary]]?",
      options: [
        ["До импорта Bootstrap", "Он работает с !default."],
        ["После импорта", "Поздно, цвета уже посчитаны."],
        ["Ничем", "Здесь всё решает порядок."]
      ],
      answer: 0
    },
    {
      q: "Что даёт [[text-center text-lg-start]]?",
      options: [
        ["До lg по центру, дальше слева", "Class без буквы работает с телефона."],
        ["По центру только на lg", "Прочитано наоборот."],
        ["Везде слева", "На маленьком экране действует центр."]
      ],
      answer: 0
    },
    {
      q: "h1 должен выглядеть меньше. Что сделать?",
      options: [
        [`[[<h1 class="h4">]]`, "Смысл сохранится, вид изменится."],
        ["Напишу [[<h4>]]", "Страница останется без главного заголовка."],
        ["Напишу [[<p>]]", "Потеряется смысл заголовка."]
      ],
      answer: 0
    },
    {
      q: "Кнопка navbar не открывает меню. Что проверить первым?",
      options: [
        ["Подключён ли файл JavaScript Bootstrap", "collapse работает на JS."],
        ["Цвет", "Цвет не влияет на открытие."],
        ["Шрифт", "Не связано."]
      ],
      answer: 0
    }
  ],
  recap: "Используй готовый компонент с пониманием, цвет и шрифт меняй через переменные. Class без буквы работает с телефона, с md — от 768px.",
  links: [
    ["Bootstrap: переменные CSS", "https://getbootstrap.com/docs/5.3/customize/css-variables/"],
    ["Bootstrap: Sass", "https://getbootstrap.com/docs/5.3/customize/sass/"],
    ["Bootstrap: Navbar", "https://getbootstrap.com/docs/5.3/components/navbar/"]
  ],
  terms: [
    ["лендинг", "Рекламная страница с одной целью."],
    ["navbar", "Готовый блок меню Bootstrap."],
    ["!default", "Пометка в Sass «если не задано раньше»."],
    ["прототип", "Быстро сделанный пробный образец."],
    ["data-bs-", "Атрибуты, которые дают команды JavaScript Bootstrap."]
  ],
  playground: {
    task: `Переведи кнопки на [[btn-brend]], измени скругление ([[--bs-btn-border-radius]]) и попробуй добавить внешнему [[div]] [[data-bs-theme="dark"]].`,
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
  title: "Ветки Git",
  summary: "Поработаешь как в команде: отдельная ветка, issue, слияние и чистый репозиторий.",
  goals: [
    "Создашь, сольёшь и удалишь ветку",
    "Решишь conflict",
    "Правильно напишешь issue",
    "Подготовишь .gitignore и README",
    "Правильно используешь calc()"
  ],
  sections: [
    {
      title: "Создание и удаление ветки",
      body: `**Branch** (ветка) — отдельная дорога истории. Главная — [[main]]. Новую работу делают в отдельной ветке, а main всегда остаётся рабочим.

[[git switch -c nom]] — создать и перейти. Старая запись: [[git checkout -b nom]].`,
      analogy: "Черновик книги: черкаешь сколько хочешь, а готовое переносишь в чистовик. Не понравилось — выбрасываешь.",
      why: "Каждая задача — отдельная ветка. Двое в команде работают одновременно и не мешают друг другу. Имена: [[feature/menyu]], [[fix/forma-xatosi]].",
      code: `git switch -c feature/menyu     # создать и перейти
git branch                      # список, * — где ты сейчас
git switch main                 # вернуться
git branch -d feature/menyu     # удалить (если уже слита)
git push origin --delete feature/menyu   # удалить и с GitHub`,
      lang: "bash",
      result: `Switched to a new branch 'feature/menyu'
* feature/menyu
  main
Switched to branch 'main'
Deleted branch feature/menyu (was 4d1c2aa).`,
      illustration: "git-branch",
      mistake: {
        lang: "bash",
        bad: `# Работать прямо в main
git commit -am "yarim tayyor menyu"
git push`,
        good: `git switch -c feature/menyu
git commit -am "Menyu: birinchi ko'rinish"
git push -u origin feature/menyu`,
        why: "Если в main останется недоделанный код, Netlify сразу выложит его на сайт."
      }
    },
    {
      title: "Git workflow: fetch, merge, pull, diff",
      body: `- [[git fetch]] — приносит новости с GitHub, файлы не трогает
- [[git merge nom]] — добавляет другую ветку в текущую
- [[git pull]] — fetch и merge вместе
- [[git diff]] — построчно показывает изменения, ещё не добавленные через add

Если две ветки изменили одну строку по-разному, возникает **conflict** (конфликт). Git отметит место, а ты оставишь нужное.`,
      analogy: "Два редактора по-разному исправили одну фразу. Секретарь кладёт обе рядом и спрашивает: «Какую оставить?»",
      why: "Начинай день с [[git pull]]: конфликтов будет меньше. Перед commit прочитай изменения через [[git diff]].",
      code: `git switch main
git pull
git merge feature/menyu`,
      lang: "bash",
      result: `Auto-merging index.html
CONFLICT (content): Merge conflict in index.html

внутри index.html:
<<<<<<< HEAD
<a href="/kurslar">Kurslar</a>
=======
<a href="/kurslar">Barcha kurslar</a>
>>>>>>> feature/menyu

Удали значки, оставь нужную строку, потом:
git add index.html
git commit`,
      mistake: {
        lang: "text",
        bad: `<<<<<<< HEAD
<a href="/">Kurslar</a>
=======
(закоммичено вместе со значками)`,
        good: `<a href="/kurslar">Barcha kurslar</a>`,
        why: "Если значки конфликта останутся в коде, их будет видно на странице. Перед add поищи в файле [[<<<]]."
      }
    },
    {
      title: "git pull",
      body: "[[git pull]] берёт новости с сервера и добавляет в текущую ветку. Если на компьютере есть незакоммиченные изменения в тех же файлах, Git остановится.",
      analogy: "Взять общую тетрадь: сначала смотришь, что написал коллега, потом продолжаешь.",
      why: "Если push отклонён ([[rejected]]), причина обычно в этом: кто-то сделал push раньше. Сначала pull, потом push.",
      code: `git push
# отклонено, значит, сначала берём новое
git stash          # временно отложить незаконченную работу
git pull
git stash pop      # вернуть работу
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
        why: "force может стереть коммиты коллеги. Не используй в общей ветке."
      }
    },
    {
      title: "GitHub issues",
      body: `**Issue** — запись о задаче или ошибке. У каждой есть номер ([[#12]]). **Label** (метка) показывает вид: [[bug]] — ошибка, [[enhancement]] — улучшение, [[documentation]].

Pull request — просьба «добавьте мою ветку в main». Если написать в нём [[Closes #12]], при слиянии issue закроется сама.`,
      analogy: "Заявка мастеру: не «кран течёт», а «кухонный кран на 2 этаже, течёт, когда открываешь горячую воду».",
      why: "Прочитав хорошую issue, можно взяться за работу без вопросов. Даже если работаешь один, issue служат планом.",
      code: `Заголовок: Форма связи не отправляется на iPhone
Label: bug

Шаги:
1. Открой /aloqa в Safari на iPhone
2. Заполни все поля, нажми «Отправить»

Ожидалось: надпись «Сообщение отправлено»
На деле: ничего не происходит
Картинка: (скриншот)`,
      lang: "text",
      result: `Открыта Issue #12.

Потом:
git switch -c fix/forma-12
git commit -m "Исправлена отправка формы, closes #12"`,
      illustration: "issue-flow",
      mistake: {
        lang: "text",
        bad: "Заголовок: не работает!!!",
        good: "Заголовок: Кнопка «+» в корзине увеличивает число дважды",
        why: "В заголовке должно быть, где и что происходит. «Не работает» среди 20 issue ничего не говорит."
      }
    },
    {
      title: ".gitignore и README",
      body: `[[.gitignore]] — список файлов, за которыми Git не должен следить: [[node_modules/]] (тысячи скачанных файлов), [[.env]] (секретные ключи), системные файлы.

[[README.md]] — описание, которое видно при открытии репозитория. Его пишут на **Markdown** (текст, оформленный простыми знаками).`,
      analogy: ".gitignore — список «это не берём» при переезде. README — табличка у двери: «Добро пожаловать, вот что здесь есть».",
      why: "Работодатель, открыв твой репозиторий, первым видит README: что это, как запустить, рабочая ссылка и скриншот.",
      code: `.gitignore:
  node_modules/
  .env
  .DS_Store
  dist/

README.md:
  # Kitobxon
  Каталог книг. Написан на HTML, SCSS и Bootstrap.

  **Сайт:** https://kitobxon.netlify.app

  ## Запуск
  1. \`npm install\`
  2. \`npx sass --watch scss:css\``,
      lang: "text",
      result: `На странице GitHub:
  Kitobxon (крупный заголовок)
  Каталог книг...
  Сайт: ссылка
  Запуск: 1, 2`,
      mistake: {
        lang: "bash",
        bad: `echo ".env" >> .gitignore
# но .env уже был закоммичен: всё равно отслеживается`,
        good: `echo ".env" >> .gitignore
git rm --cached .env
git commit -m ".env kuzatuvdan chiqarildi"`,
        why: ".gitignore действует только на файлы, которые ещё не отслеживаются. Если ключ остался в истории, его обязательно надо сменить."
      }
    },
    {
      title: "CSS calc()",
      body: "[[calc()]] — расчёт прямо в браузере. Умеет смешивать разные единицы: [[calc(100% - 240px)]]. Доступные знаки: [[+ - * /]].",
      analogy: "Калькулятор скидки: изменилась цена — сам изменился и ответ.",
      why: "Чтобы вычесть высоту меню из экрана или посчитать с переменными. Там, где справится grid или flex, calc не нужен.",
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
        why: "Пробелы вокруг [[+]] и [[-]] **обязательны**. Иначе не сработает всё правило."
      }
    },
    {
      title: "GitLab и Bitbucket",
      body: "GitHub не единственный. **GitLab** — со встроенными средствами автоматической проверки и выкладки (CI/CD), компания может поставить его и на свой сервер. **Bitbucket** — от Atlassian, хорошо связан с Jira (программа для задач).",
      analogy: "Разные банки: карты и приложения разные, а принцип перевода денег один.",
      why: "Команды Git везде одинаковы, отличаются только вид сайта и некоторые термины. Что бы ни использовала компания, освоишь за день.",
      code: `              GitHub          GitLab           Bitbucket
Слияние       Pull request    Merge request    Pull request
Автоматика    GitHub Actions  GitLab CI/CD     Pipelines
Плюс          открытый код    установка на     связь
                              свой сервер      с Jira`,
      lang: "text",
      result: `У всех трёх одинаково:
git clone, git push, git pull`,
      mistake: {
        lang: "text",
        bad: "«У нас GitLab» → «Я знаю только GitHub»",
        good: "«GitLab не использовал, но знаю Git и как устроены pull request»",
        why: "Знание — в самом Git. Меняется сервис — меняется только адрес [[remote]]."
      }
    }
  ],
  practice: [
    {
      level: "Oson",
      lang: "bash",
      task: "Создай ветку [[fix/rang]], закоммить одно изменение, слей в main и удали ветку.",
      solution: `git switch -c fix/rang
git commit -am "Tugma rangi tuzatildi"
git switch main
git merge fix/rang
git branch -d fix/rang`
    },
    {
      level: "O'rta",
      lang: "bash",
      task: "Ты по ошибке начал работать в main, но ещё не сделал commit. Перенеси изменения в новую ветку.",
      solution: `git switch -c feature/yangi-ish   # изменения перейдут вместе с тобой
git add .
git commit -m "Yangi ish boshlandi"`,
      note: "Незакоммиченные изменения при смене ветки уходят с тобой, а main остаётся чистым."
    },
    {
      level: "Qiyin",
      lang: "bash",
      task: "Нарочно создай conflict и реши его: измени один заголовок по-разному в двух ветках.",
      solution: `git switch -c a
echo "<h1>Variant A</h1>" > index.html
git commit -am "Sarlavha A"
git switch main
echo "<h1>Variant B</h1>" > index.html
git commit -am "Sarlavha B"
git merge a                 # появится CONFLICT
# открой index.html, удали значки и оставь один вариант
git add index.html
git commit -m "Sarlavha: A varianti tanlandi"`,
      note: "Если передумал, отмени слияние через [[git merge --abort]]."
    }
  ],
  homework: {
    task: "Итог месяца: веди лендинг на GitHub как в команде. Минимум 3 issue, 3 ветки и pull request.",
    checklist: [
      "В каждой issue есть шаги или точное описание и label",
      "В main нет прямых коммитов",
      "В .gitignore есть node_modules и .env",
      "В README есть описание, ссылка и скриншот",
      "Один conflict ты решил сам",
      "Сайт работает на Netlify"
    ]
  },
  quiz: [
    {
      q: "Чем отличаются [[git fetch]] и [[git pull]]?",
      options: [
        ["pull приносит и сразу сливает", "fetch только приносит."],
        ["fetch — это быстрый pull", "Они делают разное."],
        ["pull берёт только картинки", "Берёт все изменения."]
      ],
      answer: 0
    },
    {
      q: "Когда возникает conflict?",
      options: [
        ["Когда две ветки по-разному изменили одно место", "Git не знает, какой вариант верный."],
        ["При каждом merge", "Если места разные, сольёт сам."],
        ["Когда пропал интернет", "Это не связано."]
      ],
      answer: 0
    },
    {
      q: "Какая запись закрывает issue автоматически?",
      options: [
        ["[[Closes #12]]", "Срабатывает при слиянии pull request."],
        ["[[Delete 12]]", "Такой команды нет."],
        ["[[#12 bor]]", "Это будет просто ссылка."]
      ],
      answer: 0
    },
    {
      q: "Почему не работает [[calc(100%-20px)]]?",
      options: [
        ["Нет пробелов вокруг минуса", "Браузер не понимает это как вычитание."],
        ["Нельзя использовать проценты", "Именно для этого calc и нужен."],
        ["20px слишком мало", "Размер не важен."]
      ],
      answer: 0
    },
    {
      q: "Файл записан в .gitignore, но всё равно отслеживается. Почему?",
      options: [
        ["Он уже был закоммичен", "Убери его через [[git rm --cached]]."],
        [".gitignore не работает", "Он действует только на новые файлы."],
        ["Файл слишком большой", "От размера не зависит."]
      ],
      answer: 0
    }
  ],
  recap: "Каждая задача в своей ветке, main всегда рабочий. Начинай день с pull, убирай значки конфликта, заполняй README.",
  links: [
    ["Git: Branching", "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"],
    ["GitHub: Issues", "https://docs.github.com/en/issues"],
    ["GitHub: Pull requests", "https://docs.github.com/en/pull-requests"],
    ["MDN: calc()", "https://developer.mozilla.org/en-US/docs/Web/CSS/calc"]
  ],
  terms: [
    ["branch", "Отдельная дорога истории."],
    ["merge", "Добавление одной ветки в другую."],
    ["conflict", "Столкновение, когда одно место изменили по-разному."],
    ["pull request", "Просьба слить ветку."],
    ["issue", "Запись о задаче или ошибке."],
    ["label", "Метка, показывающая вид issue."],
    [".gitignore", "Список файлов, за которыми Git не следит."],
    ["README", "Файл, который знакомит с проектом."],
    ["Markdown", "Текст, оформленный простыми знаками."],
    ["stash", "Временно отложить незаконченную работу."],
    ["CI/CD", "Автоматическая проверка и выкладка кода."],
    ["calc()", "Функция для расчётов в CSS."]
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
