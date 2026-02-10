from django.contrib import admin
from .models import Course, CourseCategory, CourseMessage, Enrollment, Lesson, Notification, Quiz, QuizAttempt, User

admin.site.register(User)
admin.site.register(CourseCategory)
admin.site.register(Course)
admin.site.register(Lesson)
admin.site.register(Enrollment)
admin.site.register(Quiz)
admin.site.register(QuizAttempt)
admin.site.register(CourseMessage)
admin.site.register(Notification)
