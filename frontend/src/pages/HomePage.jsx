import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const featured = [
  { title: 'Full-Stack Web Engineering', category: 'Development', rating: 4.8 },
  { title: 'Product Design Mastery', category: 'Design', rating: 4.7 },
  { title: 'Data Science with Python', category: 'Data', rating: 4.9 },
];

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <main>
      <section className="hero">
        <h1>{t('hero')}</h1>
        <p>Professional, scalable, and personalized online education platform.</p>
        <div className="hero-actions">
          <Link to="/courses" className="btn primary">{t('cta')}</Link>
          <Link to="/dashboard" className="btn secondary">Open Dashboard</Link>
        </div>
      </section>

      <section className="section">
        <h2>{t('featured')}</h2>
        <div className="grid">
          {featured.map((course) => (
            <article className="card" key={course.title}>
              <h3>{course.title}</h3>
              <p>{course.category}</p>
              <p>⭐ {course.rating}</p>
              <Link to="/courses/full-stack-web-engineering">View Course</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t('categories')}</h2>
        <div className="chips">
          {['Development', 'Business', 'Marketing', 'Design', 'AI'].map((name) => <span key={name}>{name}</span>)}
        </div>
      </section>
    </main>
  );
}
