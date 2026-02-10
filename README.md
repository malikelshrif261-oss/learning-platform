# NovaLearn: Advanced Online Learning Platform

A full-stack, production-ready starter for a modern online learning platform with a **Django REST backend** and **React frontend**.

## Architecture

- **Frontend**: React + Vite, responsive UI, i18n (English/Arabic), dashboards, course discovery, search, interactive learning UI.
- **Backend**: Django + Django REST Framework with role-based user model, course/lesson/enrollment APIs, quiz attempts, notifications, and analytics endpoints.
- **Data Layer**: Configurable for PostgreSQL/MySQL in production (SQLite default for local dev).
- **Security**: Secure middleware defaults, SSL-ready settings, secure cookies in non-debug mode, XSS/content type protections.
- **Scalability**: Stateless API design, easy horizontal scaling behind Gunicorn + reverse proxy, cloud object storage ready for media URLs.

## Feature Coverage

### Frontend
- Modern, responsive layout for desktop/tablet/mobile.
- Navigation: Home, Courses, About, Contact, Login/Register.
- Homepage hero banner + CTA buttons.
- Featured courses + categories.
- Course listing with search + progress bars.
- Course details with lesson/video section, quiz popup, and reminder notification UI.
- Separate student/teacher dashboard blocks.
- English (default) + Arabic language switch.

### Backend
- Custom `User` model with roles: student, teacher, admin.
- CRUD APIs for users, courses, lessons, enrollments, quiz attempts.
- Course enrollment endpoint with email notification hook.
- Analytics endpoint for popularity/progress/rating insights.
- Admin panel registrations for all core entities.

## Project Structure

```text
backend/
  config/
  learning/
frontend/
  src/
```

## Local Development

## 1) Backend setup (Django)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 0.0.0.0:8000
```

> API root: `http://localhost:8000/api/`

### Database configuration (PostgreSQL/MySQL)
Use environment variables:

```bash
export DB_ENGINE=django.db.backends.postgresql
export DB_NAME=learning_platform
export DB_USER=postgres
export DB_PASSWORD=your_password
export DB_HOST=localhost
export DB_PORT=5432
```

For MySQL:

```bash
export DB_ENGINE=django.db.backends.mysql
```

## 2) Frontend setup (React)

```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0 --port 5173
```

Open `http://localhost:5173`.

## API Highlights

- `GET/POST /api/courses/`
- `POST /api/courses/{id}/enroll/`
- `GET/POST /api/lessons/`
- `GET/POST /api/enrollments/`
- `GET/POST /api/quiz-attempts/`
- `GET /api/analytics/`
- `GET /api/notifications/`

## Deployment (Cloud)

### Backend (AWS EC2 / GCP Compute Engine / Cloud Run)
1. Build environment with Python 3.11+.
2. Install dependencies and run migrations.
3. Use Gunicorn:
   ```bash
   gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 4
   ```
4. Put Nginx (or cloud load balancer) in front.
5. Set `DJANGO_DEBUG=0`, configure `DJANGO_ALLOWED_HOSTS`, and enable SSL termination.
6. For media/video at scale, store files in S3 or GCS and persist URLs in `video_url` fields.

### Frontend (AWS S3+CloudFront / GCP Storage+CDN / Vercel)
1. Build static assets:
   ```bash
   npm run build
   ```
2. Upload `frontend/dist` to static hosting.
3. Configure API base URL to point to deployed Django backend.
4. Add caching and compression via CDN.

## Recommended Production Enhancements

- Add JWT auth + refresh flow for SPA login.
- Add Celery + Redis for async emails/reminders.
- Integrate WebSocket chat (Django Channels) for real-time Q&A.
- Add object-storage-backed upload pipeline with signed URLs for video streaming.
- Add test suite (pytest + React Testing Library + Playwright) and CI/CD.
- Add SEO metadata generation and sitemap support.

## Notes

This implementation provides a strong production starter scaffold and can be extended into a full enterprise LMS quickly.
