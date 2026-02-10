from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter
from learning.views import (
    AnalyticsViewSet,
    CourseViewSet,
    EnrollmentViewSet,
    LessonViewSet,
    NotificationViewSet,
    QuizAttemptViewSet,
    UserViewSet,
)

router = DefaultRouter()
router.register('users', UserViewSet)
router.register('courses', CourseViewSet)
router.register('lessons', LessonViewSet)
router.register('enrollments', EnrollmentViewSet)
router.register('quiz-attempts', QuizAttemptViewSet)
router.register('analytics', AnalyticsViewSet, basename='analytics')
router.register('notifications', NotificationViewSet, basename='notifications')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('api/auth/', include('rest_framework.urls')),
]
