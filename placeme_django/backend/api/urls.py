from django.urls import re_path
from . import views

urlpatterns = [
    re_path(r'^health/?$', views.health, name='api-health'),
    re_path(r'^model-metrics/?$', views.model_metrics, name='api-model-metrics'),
    re_path(r'^predict/?$', views.predict, name='api-predict'),
    re_path(r'^chat/?$', views.chat_send, name='api-chat-send'),
    re_path(r'^chat/(?P<session_id>[^/]+)/?$', views.chat_session, name='api-chat-session'),
    re_path(r'^resume/analyze/?$', views.resume_analyze, name='api-resume-analyze'),
    re_path(r'^resume/rewrite/?$', views.resume_rewrite, name='api-resume-rewrite'),
    re_path(r'^interview/start/?$', views.interview_start, name='api-interview-start'),
    re_path(r'^interview/answer/?$', views.interview_answer, name='api-interview-answer'),
    re_path(r'^roadmap/generate/?$', views.roadmap_generate, name='api-roadmap-generate'),
    re_path(r'^profile/(?P<user_id>[^/]+)/latest/?$', views.profile_latest, name='api-profile-latest'),
    re_path(r'^profile/(?P<user_id>[^/]+)/?$', views.profile_list, name='api-profile-list'),
]
