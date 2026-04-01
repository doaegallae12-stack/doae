import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "welcome": "Welcome to our School",
      "home": "Home",
      "about": "About Us",
      "admissions": "Admissions",
      "academics": "Academics",
      "news": "News",
      "contact": "Contact",
      "login": "Login",
      "portal": "Student Portal",
      "transport": "Bus Tracking",
      "eta": "ETA",
      "arriving": "Arriving at school",
      "leaving": "Leaving school"
    }
  },
  fr: {
    translation: {
      "welcome": "Bienvenue dans notre école",
      "home": "Accueil",
      "about": "À Propos",
      "admissions": "Admissions",
      "academics": "Programmes",
      "news": "Actualités",
      "contact": "Contact",
      "login": "Connexion",
      "portal": "Portail Étudiant",
      "transport": "Suivi du Bus",
      "eta": "Arrivée prévue",
      "arriving": "Arrivée à l'école",
      "leaving": "Départ de l'école"
    }
  },
  ar: {
    translation: {
      "welcome": "مرحباً بكم في مدرستنا",
      "home": "الرئيسية",
      "about": "عن المدرسة",
      "admissions": "التسجيل",
      "academics": "البرامج الأكاديمية",
      "news": "الأخبار",
      "contact": "اتصل بنا",
      "login": "تسجيل الدخول",
      "portal": "بوابة الطالب",
      "transport": "تتبع الحافلة",
      "eta": "الوقت المتوقع",
      "arriving": "الوصول للمدرسة",
      "leaving": "مغادرة المدرسة"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
