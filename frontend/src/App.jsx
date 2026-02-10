import { Link, Route, Routes } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import DashboardPage from './pages/DashboardPage';
import CourseDetailPage from './pages/CourseDetailPage';

export default function App() {
  const { t, i18n } = useTranslation();

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">NovaLearn</div>
        <div className="nav-links">
          <Link to="/">{t('home')}</Link>
          <Link to="/courses">{t('courses')}</Link>
          <a href="#about">{t('about')}</a>
          <a href="#contact">{t('contact')}</a>
          <a href="#auth" className="login-link">{t('login')}</a>
          <button onClick={() => i18n.changeLanguage(i18n.language === 'en' ? 'ar' : 'en')}>EN/AR</button>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:slug" element={<CourseDetailPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </div>
  );
}
