from django.contrib import admin
from .models import Job, JobApplication, JobBookmark, UserProgress


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ('id', 'company', 'title', 'category', 'work_mode', 'salary', 'posted_date')
    search_fields = ('title', 'company', 'category', 'location')


@admin.register(JobBookmark)
class JobBookmarkAdmin(admin.ModelAdmin):
    list_display = ('job', 'created_at')


@admin.register(JobApplication)
class JobApplicationAdmin(admin.ModelAdmin):
    list_display = ('id', 'applicant_name', 'job', 'status', 'applied_via', 'applied_date')
    list_filter = ('status', 'applied_via')


@admin.register(UserProgress)
class UserProgressAdmin(admin.ModelAdmin):
    list_display = ('profile_key', 'theme', 'aptitude_attempted', 'aptitude_correct', 'updated_at')
