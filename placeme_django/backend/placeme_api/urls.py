import mimetypes
from pathlib import Path
from django.conf import settings
from django.contrib import admin
from django.http import FileResponse, Http404
from django.urls import include, path, re_path


def serve_frontend(request, resource=''):
    frontend_root = Path(settings.FRONTEND_DIR).resolve()
    rel = (resource or '').lstrip('/')
    candidate = (frontend_root / rel).resolve() if rel else (frontend_root / 'index.html')

    # Guard against path traversal outside frontend_root
    if frontend_root not in candidate.parents and candidate != frontend_root:
        raise Http404('Not found')

    if not candidate.exists() or candidate.is_dir():
        candidate = frontend_root / 'index.html'

    if not candidate.exists():
        raise Http404('Frontend files not found')

    content_type, _ = mimetypes.guess_type(str(candidate))
    return FileResponse(open(candidate, 'rb'), content_type=content_type or 'application/octet-stream')


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    re_path(r'^(?P<resource>.*)$', serve_frontend, name='serve-frontend'),
]
