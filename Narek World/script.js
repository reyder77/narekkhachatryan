function scrollToSection(id){
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}
const translations = {
  hy: {
    headerTitle: "Բարի գալուստ իմ պորտֆոլիո!",
    headerDesc: "Ես Նարեկ Խաչատրյանն եմ, 17 տարեկան, Web ծրագրավորող",
    skillsTitle: "Skills / Հմտություններ",
    templatesTitle: "Templates / Կայքեր",
    templatesDesc: "Սքրինշոթերը տեղադրելու համար պատրաստ բաժին:",
    contactTitle: "Contact / Կապ",
    telegram: "Telegram: @webdeveloper17",
    email: "Email: khachatryannarek345@gmail.com",
    phone1: "Phone: +37444252828",
    instagram: "Instagram: @xachat1yan9"
  },
  en: {
    headerTitle: "Welcome to my portfolio!",
    headerDesc: "I am Narek Khachatryan, 17 years old, Web developer",
    skillsTitle: "Skills",
    templatesTitle: "Templates / Websites",
    templatesDesc: "Section ready for screenshots of your websites.",
    contactTitle: "Contact",
    telegram: "Telegram: @webdeveloper17",
    email: "Email: khachatryannarek345@gmail.com",
    phone1: "Phone: +37444252828",
    instagram: "Instagram: @xachat1yan9"
  },
  ru: {
    headerTitle: "Добро пожаловать в мое портфолио!",
    headerDesc: "Я Нарек Хачатрян, 17 лет, Web-разработчик",
    skillsTitle: "Навыки",
    templatesTitle: "Шаблоны / Сайты",
    templatesDesc: "Раздел готов для скриншотов ваших сайтов.",
    contactTitle: "Контакт",
    telegram: "Telegram: @webdeveloper17",
    email: "Email: khachatryannarek345@gmail.com",
    phone1: "Тел.: +37444252828",
    instagram: "Instagram: @xachat1yan9"
  }
};

function setLanguage(lang){
  document.getElementById('header-title').textContent = translations[lang].headerTitle;
  document.getElementById('header-desc').textContent = translations[lang].headerDesc;
  document.getElementById('skills-title').textContent = translations[lang].skillsTitle;
  document.getElementById('templates-title').textContent = translations[lang].templatesTitle;
  document.getElementById('templates-desc').textContent = translations[lang].templatesDesc;
  document.getElementById('contact-title').textContent = translations[lang].contactTitle;
  document.getElementById('telegram').textContent = translations[lang].telegram;
  document.getElementById('email').textContent = translations[lang].email;
  document.getElementById('phone1').textContent = translations[lang].phone1;
  document.getElementById('instagram').textContent = translations[lang].instagram;
}
