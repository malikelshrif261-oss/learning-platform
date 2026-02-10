import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: { translation: { home: 'Home', courses: 'Courses', about: 'About', contact: 'Contact', login: 'Login/Register', hero: 'Upgrade your skills with world-class instructors', cta: 'Start Learning Today', featured: 'Featured Courses', categories: 'Popular Categories', search: 'Search courses...' } },
  ar: { translation: { home: 'الرئيسية', courses: 'الدورات', about: 'حول', contact: 'اتصل', login: 'تسجيل الدخول/حساب', hero: 'طوّر مهاراتك مع مدربين عالميين', cta: 'ابدأ التعلم الآن', featured: 'الدورات المميزة', categories: 'الفئات الشائعة', search: 'ابحث عن الدورات...' } }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;
