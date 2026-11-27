from django.contrib import admin
from .models import ChatMessage, StudentProfile


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ('user_id', 'year', 'cgpa', 'probability', 'saved_at')
    search_fields = ('user_id', 'year')


@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ('session_id', 'role', 'timestamp')
    list_filter = ('role',)
    search_fields = ('session_id', 'content')
