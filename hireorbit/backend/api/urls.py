from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health, name='api-health'),
    path('state/', views.get_state, name='api-state'),
    path('jobs/', views.jobs_collection, name='api-jobs'),
    path('jobs/fetch-live/', views.fetch_live_jobs, name='api-jobs-fetch-live'),
    path('jobs/<str:job_id>/bookmark/', views.toggle_bookmark, name='api-job-bookmark'),
    path('applications/', views.applications_collection, name='api-applications'),
    path('applications/<str:app_id>/', views.application_detail, name='api-application-detail'),
    path('progress/dsa/toggle-solved/', views.toggle_dsa_solved, name='api-dsa-toggle-solved'),
    path('progress/dsa/toggle-saved/', views.toggle_dsa_saved, name='api-dsa-toggle-saved'),
    path('progress/dsa/note/', views.save_dsa_note, name='api-dsa-note'),
    path('progress/aptitude/record/', views.record_aptitude, name='api-aptitude-record'),
    path('progress/aptitude/reset/', views.reset_aptitude, name='api-aptitude-reset'),
    path('progress/theme/', views.update_theme, name='api-theme'),
    path('reset/', views.reset_all_data, name='api-reset'),
]
