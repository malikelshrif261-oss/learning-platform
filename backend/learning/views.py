from django.core.mail import send_mail
from django.db.models import Avg, Count
from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Course, Enrollment, Lesson, Notification, QuizAttempt, User
from .serializers import (
    CourseSerializer,
    EnrollmentSerializer,
    LessonSerializer,
    NotificationSerializer,
    QuizAttemptSerializer,
    UserSerializer,
)


class IsTeacherOrAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in {'teacher', 'admin'}


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    search_fields = ['username', 'email']


class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.select_related('teacher', 'category').prefetch_related('lessons').all()
    serializer_class = CourseSerializer
    search_fields = ['title', 'description']
    filterset_fields = ['category', 'is_published']

    def perform_create(self, serializer):
        serializer.save(teacher=self.request.user)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def enroll(self, request, pk=None):
        course = self.get_object()
        enrollment, _ = Enrollment.objects.get_or_create(student=request.user, course=course)
        send_mail(
            f'Enrollment confirmation: {course.title}',
            'Thanks for enrolling. You will receive reminders for upcoming lessons.',
            None,
            [request.user.email],
            fail_silently=True,
        )
        return Response(EnrollmentSerializer(enrollment).data)


class LessonViewSet(viewsets.ModelViewSet):
    queryset = Lesson.objects.select_related('course').all()
    serializer_class = LessonSerializer
    filterset_fields = ['course']


class EnrollmentViewSet(viewsets.ModelViewSet):
    queryset = Enrollment.objects.select_related('student', 'course').all()
    serializer_class = EnrollmentSerializer
    filterset_fields = ['student', 'course']


class QuizAttemptViewSet(viewsets.ModelViewSet):
    queryset = QuizAttempt.objects.select_related('quiz', 'student').all()
    serializer_class = QuizAttemptSerializer


class NotificationViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = NotificationSerializer

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)


class AnalyticsViewSet(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def list(self, request):
        return Response(
            {
                'course_popularity': list(
                    Course.objects.annotate(enrolled=Count('enrollments')).values('title', 'enrolled')
                ),
                'average_progress': Enrollment.objects.aggregate(avg=Avg('progress')),
                'top_rated': list(Course.objects.order_by('-rating').values('title', 'rating')[:5]),
            }
        )
