/* Mundarija: bosh sahifa va yon menyu uchun */
window.KURS = {
  months: [
    {
      n: 1,
      title: "HTML va CSS asoslari",
      learn: "Sahifa skeletini tuzasan, matn va rasm joylaysan, Flexbox bilan bloklarni teraysan, forma va dropdown menyu yasaysan.",
      project: "Bir necha sahifali shaxsiy sayt: menyu, galereya va aloqa formasi bilan."
    },
    {
      n: 2,
      title: "Git, Sass, Responsive, Grid, Bootstrap",
      learn: "Kodni GitHubda saqlaysan, CSS ni Sass bilan tartibga solasan, saytni telefon va kompyuterga moslaysan.",
      project: "Telefonda ham, kompyuterda ham to'g'ri ochiladigan, internetga joylangan landing sahifa."
    },
    {
      n: 3,
      title: "JavaScript asoslari",
      learn: "O'zgaruvchi, shart, sikl, funksiya, massiv va obyekt bilan ishlaysan; sahifani tugma bosilganda o'zgartirasan.",
      project: `"Sonni top" o'yini va tab bilan ishlaydigan interfeys.`
    },
    {
      n: 4,
      title: "Chuqur JavaScript",
      learn: "Serverdan ma'lumot olasan, asinxron kodni tushunasan, class va modullar bilan ishlaysan.",
      project: "Ob-havo va kino qidiruv ilovalari."
    },
    {
      n: 5,
      title: "React ekotizimi",
      learn: "Komponent, state va hooklar bilan ilova qurasan; routing, Redux Toolkit, Next.js va TypeScript bilan tanishasan.",
      project: "Bir necha sahifali, ikki tilli React ilova."
    }
  ],
  hero: {
    html: `<h1>Salom, dunyo!</h1>
<p>Bu mening birinchi sahifam.</p>
<button>Bos</button>`,
    css: "",
    js: ""
  },
  next: {
    title: "Keyingi qadam",
    summary: "Kurs tugadi. Endi bilimni ishga aylantirish kerak: portfolio, rezyume, ariza va muntazam o'rganish."
  },
  lessons: [
    {
      id: "1-1",
      month: 1,
      day: 1,
      title: "Kirish: birinchi HTML sahifa",
      summary: "Sayt nimadan tuzilganini bilib olasan, kod muharririni sozlaysan va birinchi sahifangni yozasan.",
      duration: "90 daqiqa"
    },
    {
      id: "1-2",
      month: 1,
      day: 2,
      title: "Teglar va rasmlar",
      summary: "Havola, ro'yxat va rasm qo'shasan, kodingni tekshirishni va brauzer ichiga qarashni o'rganasan.",
      duration: "80 daqiqa"
    },
    {
      id: "1-3",
      month: 1,
      day: 3,
      title: "CSS ga kirish",
      summary: "Sahifaga rang va shakl berasan, qaysi qoida kuchliroq ekanini bilib olasan va sayt qanday ochilishini tushunasan.",
      duration: "90 daqiqa"
    },
    {
      id: "1-4",
      month: 1,
      day: 4,
      title: "Display va selectorlar zanjiri",
      summary: "Nega ba'zi elementlar yonma-yon, ba'zilari ustma-ust turishini tushunasan va kodni tez yozishni o'rganasan.",
      duration: "80 daqiqa"
    },
    {
      id: "1-5",
      month: 1,
      day: 5,
      title: "Box Model va semantik teglar",
      summary: "Har bir element aslida quti ekanini ko'rasan, masofalarni aniq boshqarasan va sahifani ma'noli bo'laklarga ajratasan.",
      duration: "80 daqiqa"
    },
    {
      id: "1-6",
      month: 1,
      day: 6,
      title: "Flexbox",
      summary: "Bloklarni qatorga, ustunga va markazga joylashtirasan. Bu kursda eng ko'p ishlatadigan mavzulardan biri.",
      duration: "90 daqiqa"
    },
    {
      id: "1-7",
      month: 1,
      day: 7,
      title: "O'lchov birliklari",
      summary: "px, foiz, em, rem, vw va vh ni qachon ishlatishni bilasan, flex elementlarining o'zini boshqarasan.",
      duration: "90 daqiqa"
    },
    {
      id: "1-8",
      month: 1,
      day: 8,
      title: "Fon va soyalar",
      summary: "Fonga rasm va gradient qo'yasan, element shaklini kesasan, soya berasan va o'lcham hisobidagi eng mashhur xatoni yo'qotasan.",
      duration: "80 daqiqa"
    },
    {
      id: "1-9",
      month: 1,
      day: 9,
      title: "Formalar va jadval",
      summary: "Foydalanuvchidan ma'lumot oladigan forma yasaysan, jadval tuzasan va sahifaga xarita yoki video joylaysan.",
      duration: "90 daqiqa"
    },
    {
      id: "1-10",
      month: 1,
      day: 10,
      title: "Position va z-index",
      summary: "Elementni kerakli nuqtaga aniq qo'yasan, yopishqoq menyu qilasan va qatlamlar tartibini boshqarasan.",
      duration: "90 daqiqa"
    },
    {
      id: "1-11",
      month: 1,
      day: 11,
      title: "Psevdoelementlar va o'zgaruvchilar",
      summary: "HTML ga tegmasdan bezak qo'shasan, ochiladigan menyu yasaysan va ranglarni bitta joydan boshqarasan.",
      duration: "80 daqiqa"
    },
    {
      id: "1-12",
      month: 1,
      day: 12,
      title: "Transition va Transform",
      summary: "Oy mavzularini yakunlaysan: saytni sahifalarga bo'lasan, elementlarni silliq harakatlantirasan va shaxsiy checkbox yasaysan.",
      duration: "100 daqiqa"
    },
    {
      id: "2-1",
      month: 2,
      day: 1,
      title: "Git va GitHub",
      summary: "Kodingni yo'qolmaydigan qilib saqlaysan va birinchi loyihangni internetga chiqarasan.",
      duration: "80 daqiqa"
    },
    {
      id: "2-2",
      month: 2,
      day: 2,
      title: "BEM va Netlify",
      summary: "Class nomlarini tartibga solasan, birovning loyihasini yuklab olasan va saytingni hammaga ochasan.",
      duration: "80 daqiqa"
    },
    {
      id: "2-3",
      month: 2,
      day: 3,
      title: "Sass: 1-qism",
      summary: "CSS ni o'zgaruvchi, ichma-ich yozish va alohida fayllar bilan tartibli yozasan.",
      duration: "90 daqiqa"
    },
    {
      id: "2-4",
      month: 2,
      day: 4,
      title: "Sass: 2-qism va modal oyna",
      summary: "Takrorlanadigan stillarni qolipga aylantirasan va o'rganganlaring bilan modal oyna yasaysan.",
      duration: "80 daqiqa"
    },
    {
      id: "2-5",
      month: 2,
      day: 5,
      title: "Responsive: 1-qism",
      summary: "Bitta sayt telefonda ham, katta ekranda ham qulay ko'rinadigan bo'ladi.",
      duration: "80 daqiqa"
    },
    {
      id: "2-6",
      month: 2,
      day: 6,
      title: "Responsive: 2-qism",
      summary: "To'liq sahifani telefon va kompyuterga moslaysan, keng jadvalni tor ekranga sig'dirasan.",
      duration: "80 daqiqa"
    },
    {
      id: "2-7",
      month: 2,
      day: 7,
      title: "Rasmlar va ikonkalar",
      summary: "Har ekranga mos rasm yuborasan, SVG bilan ishlaysan va saytga belgi qo'yasan.",
      duration: "80 daqiqa"
    },
    {
      id: "2-8",
      month: 2,
      day: 8,
      title: "CSS animatsiyalar",
      summary: "O'zi harakatlanadigan elementlar yasaysan, JavaScript siz menyu va akkordeon ochasan.",
      duration: "90 daqiqa"
    },
    {
      id: "2-9",
      month: 2,
      day: 9,
      title: "CSS Grid",
      summary: "Qator va ustunni birga boshqarasan: butun sahifa maketini bir necha qatorda yozasan.",
      duration: "90 daqiqa"
    },
    {
      id: "2-10",
      month: 2,
      day: 10,
      title: "Bootstrap: 1-qism",
      summary: "Tayyor class lar bilan CSS yozmasdan sahifa yig'asan.",
      duration: "90 daqiqa"
    },
    {
      id: "2-11",
      month: 2,
      day: 11,
      title: "Bootstrap: 2-qism",
      summary: "Tayyor komponentlardan sahifa yig'asan va uni o'z uslubingga moslaysan.",
      duration: "80 daqiqa"
    },
    {
      id: "2-12",
      month: 2,
      day: 12,
      title: "Git branchlar",
      summary: "Jamoadagi kabi ishlaysan: alohida branch, issue, birlashtirish va toza repo.",
      duration: "100 daqiqa"
    },
    {
      id: "3-1",
      month: 3,
      day: 1,
      title: "JavaScript ga kirish",
      summary: "HTML va CSS bilimingni mustahkamlaysan va birinchi JavaScript kodingni ishga tushirasan.",
      duration: "80 daqiqa"
    },
    {
      id: "3-2",
      month: 3,
      day: 2,
      title: "O'zgaruvchilar va turlar",
      summary: "Qiymatlarni nomlab saqlaysan, hisoblaysan va ma'lumot turlarini ajratasan.",
      duration: "100 daqiqa"
    },
    {
      id: "3-3",
      month: 3,
      day: 3,
      title: "Shartlar",
      summary: "Dastur vaziyatga qarab turlicha ishlaydigan bo'ladi.",
      duration: "80 daqiqa"
    },
    {
      id: "3-4",
      month: 3,
      day: 4,
      title: "DOM bilan tanishuv",
      summary: "Sahifadagi elementlarni topasan, o'zgartirasan va foydalanuvchi harakatiga javob berasan.",
      duration: "100 daqiqa"
    },
    {
      id: "3-5",
      month: 3,
      day: 5,
      title: "Funksiyalar",
      summary: "Kodni nomlangan bo'laklarga ajratasan va takrorlashni kompyuterga topshirasan.",
      duration: "100 daqiqa"
    },
    {
      id: "3-6",
      month: 3,
      day: 6,
      title: "Switch va xatolar",
      summary: "Xato xabarini o'qib, sababini topasan. Sahifaga yangi element qo'shasan va tema almashtirasan.",
      duration: "90 daqiqa"
    },
    {
      id: "3-7",
      month: 3,
      day: 7,
      title: "Massiv",
      summary: "Ko'p qiymatni bitta o'zgaruvchida saqlaysan va boshqarasan.",
      duration: "80 daqiqa"
    },
    {
      id: "3-8",
      month: 3,
      day: 8,
      title: "Obyekt",
      summary: "Haqiqiy narsalarni kodda tasvirlaysan va qiymatlar xotirada qanday saqlanishini tushunasan.",
      duration: "90 daqiqa"
    },
    {
      id: "3-9",
      month: 3,
      day: 9,
      title: "Date va sikllar",
      summary: "Sana bilan ishlaysan, sikllarning qisqa turlarini va arrow function ni o'rganasan.",
      duration: "100 daqiqa"
    },
    {
      id: "3-10",
      month: 3,
      day: 10,
      title: "Massiv metodlari",
      summary: "Saralash, saralab olish va yig'ishni bir qatorda bajarasan.",
      duration: "90 daqiqa"
    },
    {
      id: "3-11",
      month: 3,
      day: 11,
      title: "Tab va RegEx",
      summary: "Tab li interfeys yasaysan va matndan qolip bo'yicha izlaysan.",
      duration: "80 daqiqa"
    },
    {
      id: "3-12",
      month: 3,
      day: 12,
      title: "Takrorlash",
      summary: "O'yin yozasan, foydali funksiyalarni jamlaysan va imtihon masalalarini yechasan.",
      duration: "120 daqiqa"
    },
    {
      id: "4-1",
      month: 4,
      day: 1,
      title: "Scope",
      summary: "O'zgaruvchi qayerda ko'rinishini aniq bilasan va sahifaga ko'p element qo'shishni tezlashtirasan.",
      duration: "90 daqiqa"
    },
    {
      id: "4-2",
      month: 4,
      day: 2,
      title: "Funksional yondashuv",
      summary: "Kodni toza va o'qiladigan yozasan, bitta tinglovchi bilan yuzlab tugmani boshqarasan.",
      duration: "90 daqiqa"
    },
    {
      id: "4-3",
      month: 4,
      day: 3,
      title: "Saqlash va Promise",
      summary: "Ma'lumotni brauzerda saqlaysan va kelajakda keladigan javob bilan ishlashni o'rganasan.",
      duration: "90 daqiqa"
    },
    {
      id: "4-4",
      month: 4,
      day: 4,
      title: "API bilan ishlash",
      summary: "Boshqa dasturdan ma'lumot olasan va unga yuborasan.",
      duration: "100 daqiqa"
    },
    {
      id: "4-5",
      month: 4,
      day: 5,
      title: "Asinxronlik",
      summary: "JavaScript bir vaqtda bitta ish qilib, qanday qilib kutib qolmasligini tushunasan.",
      duration: "110 daqiqa"
    },
    {
      id: "4-6",
      month: 4,
      day: 6,
      title: "Taymer va CRUD",
      summary: `Vaqtni boshqarasan, "murakkab" funksiyalarni tushunasan va kino qidiruv ilovasini yozasan.`,
      duration: "110 daqiqa"
    },
    {
      id: "4-7",
      month: 4,
      day: 7,
      title: "Zamonaviy JS",
      summary: "Obyekt va massivlar bilan qisqa va xavfsiz ishlaysan, kodni fayllarga bo'lasan.",
      duration: "100 daqiqa"
    },
    {
      id: "4-8",
      month: 4,
      day: 8,
      title: "Slider va Auth",
      summary: "Rasm almashtirgich yozasan, kosmos API lariga ulanasan va kirish tizimi qanday ishlashini tushunasan.",
      duration: "100 daqiqa"
    },
    {
      id: "4-9",
      month: 4,
      day: 9,
      title: "Hoisting va filtrlash",
      summary: "E'lonlar qanday ishlashini tushunasan, rasm yuklaysan va to'liq katalog yasaysan.",
      duration: "90 daqiqa"
    },
    {
      id: "4-10",
      month: 4,
      day: 10,
      title: "this va OOP",
      summary: "Kodni real narsalar kabi obyektlarga ajratasan va this ning sirini yechasan.",
      duration: "110 daqiqa"
    },
    {
      id: "4-11",
      month: 4,
      day: 11,
      title: "Meros",
      summary: "Bir class dan boshqasini hosil qilasan va ichki ma'lumotni himoyalaysan.",
      duration: "90 daqiqa"
    },
    {
      id: "4-12",
      month: 4,
      day: 12,
      title: "Set, Map, Axios",
      summary: "Yangi ma'lumot tuzilmalari, ovoz bilan boshqarish, sahifalash va JavaScript ning to'liq takrori.",
      duration: "110 daqiqa"
    },
    {
      id: "5-1",
      month: 5,
      day: 1,
      title: "React ga kirish",
      summary: "Birinchi React ilovangni yaratasan va uni komponentlardan yig'asan.",
      duration: "120 daqiqa"
    },
    {
      id: "5-2",
      month: 5,
      day: 2,
      title: "Asoslar: props va state",
      summary: "Komponentlarga ma'lumot berasan, ularni jonlantirasan va birinchi Todo ilovani yozasan.",
      duration: "100 daqiqa"
    },
    {
      id: "5-3",
      month: 5,
      day: 3,
      title: "useRef va useState",
      summary: "Elementga to'g'ridan-to'g'ri murojaat qilasan, komponentlarni bir-biri bilan gaplashtirasan va ikki tilli ilova yasaysan.",
      duration: "110 daqiqa"
    },
    {
      id: "5-4",
      month: 5,
      day: 4,
      title: "useReducer",
      summary: "Murakkab holatni bitta joydan boshqarasan va React qachon qayta chizishini aniq bilasan.",
      duration: "90 daqiqa"
    },
    {
      id: "5-5",
      month: 5,
      day: 5,
      title: "useEffect va stillar",
      summary: "Komponentni tashqi dunyo bilan bog'laysan: so'rov, taymer, brauzer hodisalari. Stil berish usullarini solishtirasan.",
      duration: "100 daqiqa"
    },
    {
      id: "5-6",
      month: 5,
      day: 6,
      title: "Context API",
      summary: "Ma'lumotni qavatma-qavat uzatmasdan, kerakli komponentga to'g'ridan-to'g'ri yetkazasan.",
      duration: "90 daqiqa"
    },
    {
      id: "5-7",
      month: 5,
      day: 7,
      title: "Routing",
      summary: "Ko'p sahifali React ilova qurasan, sahifalarni himoyalaysan va harakat qo'shasan.",
      duration: "110 daqiqa"
    },
    {
      id: "5-8",
      month: 5,
      day: 8,
      title: "Auth va custom hooklar",
      summary: "Ortiqcha chizishni kamaytirasan va takrorlangan mantiqni o'z hookingga chiqarasan.",
      duration: "110 daqiqa"
    },
    {
      id: "5-9",
      month: 5,
      day: 9,
      title: "Redux",
      summary: "Katta ilovaning umumiy holatini bitta joyda, qat'iy qoida bilan boshqarasan.",
      duration: "90 daqiqa"
    },
    {
      id: "5-10",
      month: 5,
      day: 10,
      title: "Redux Toolkit",
      summary: "Redux ni zamonaviy, qisqa usulda yozasan va so'rovlarni holat bilan bog'laysan.",
      duration: "100 daqiqa"
    },
    {
      id: "5-11",
      month: 5,
      day: 11,
      title: "Next.js",
      summary: "Ilovani tez ochiladigan qilasan, server tomonda chizasan va tayyor bulutli baza bilan ishlaysan.",
      duration: "110 daqiqa"
    },
    {
      id: "5-12",
      month: 5,
      day: 12,
      title: "TypeScript va test",
      summary: "Kodingni xatolardan himoyalaysan va kursni professional loyiha bilan yakunlaysan.",
      duration: "120 daqiqa"
    }
  ]
};
