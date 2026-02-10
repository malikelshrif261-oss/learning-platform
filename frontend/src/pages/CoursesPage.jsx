import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const courses = [
  { title: 'Full-Stack Web Engineering', slug: 'full-stack-web-engineering', desc: 'Build production-ready web apps', progress: 65 },
  { title: 'Cloud Deployment Essentials', slug: 'cloud-deployment-essentials', desc: 'Deploy on AWS and GCP', progress: 20 },
  { title: 'Modern UI Systems', slug: 'modern-ui-systems', desc: 'Create scalable interfaces', progress: 85 }
];

export default function CoursesPage() {
  const [term, setTerm] = useState('');
  const { t } = useTranslation();
  const filtered = courses.filter((c) => c.title.toLowerCase().includes(term.toLowerCase()));

  return (
    <section className="section">
      <h1>Courses</h1>
      <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder={t('search')} className="search" />
      <div className="grid">
        {filtered.map((course) => (
          <article className="card" key={course.slug}>
            <h3>{course.title}</h3>
            <p>{course.desc}</p>
            <div className="progress"><div style={{ width: `${course.progress}%` }} /></div>
            <small>{course.progress}% complete</small>
            <Link to={`/courses/${course.slug}`}>Open details</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
