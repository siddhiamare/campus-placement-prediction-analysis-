import json
import random
import re
import time
from datetime import date
import django
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
import requests

from .models import Job, JobApplication, JobBookmark, UserProgress
from .seed import ensure_seeded

ALLOWED_APPLICATION_STATUSES = {'Saved', 'Applied', 'Screening', 'Interview', 'Offered', 'Rejected'}


def _parse_json_body(request):
    try:
        return json.loads(request.body.decode('utf-8') or '{}')
    except (json.JSONDecodeError, UnicodeDecodeError):
        return None


def _categorize_title(title: str) -> str:
    lower = title.lower()
    if 'frontend' in lower or 'react' in lower or 'ui' in lower:
        return 'Frontend'
    if 'backend' in lower or 'api' in lower or 'java' in lower or 'go' in lower:
        return 'Backend'
    if 'data' in lower or 'analyst' in lower or 'analytics' in lower:
        return 'Data & Analytics'
    if 'devops' in lower or 'cloud' in lower or 'sre' in lower or 'platform' in lower:
        return 'DevOps & Cloud'
    if 'ai' in lower or 'ml' in lower or 'machine learning' in lower:
        return 'AI / ML'
    if 'full stack' in lower or 'fullstack' in lower:
        return 'Full Stack'
    return 'Software Engineering'


def health(request):
    return JsonResponse({
        'status': 'ok',
        'service': 'HireOrbit API',
        'framework': 'Django',
        'djangoVersion': django.get_version(),
    })


@require_http_methods(['GET'])
def get_state(request):
    """Hydrate complete HireOrbit client state from Django SQLite database."""
    ensure_seeded()
    progress = UserProgress.get_default()
    jobs = [job.to_dict() for job in Job.objects.all()]
    saved_job_ids = list(JobBookmark.objects.values_list('job_id', flat=True))
    applications = [app.to_dict() for app in JobApplication.objects.select_related('job').all()]

    payload = {
        'jobs': jobs,
        'savedJobIds': saved_job_ids,
        'applications': applications,
        **progress.to_dict(),
    }
    return JsonResponse(payload)


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def jobs_collection(request):
    ensure_seeded()
    if request.method == 'GET':
        return JsonResponse({'jobs': [j.to_dict() for j in Job.objects.all()]})

    data = _parse_json_body(request)
    if data is None:
        return JsonResponse({'error': 'Invalid JSON payload'}, status=400)

    title = (data.get('title') or '').strip()
    company = (data.get('company') or '').strip()
    description = (data.get('description') or '').strip()
    if not title or not company or not description:
        return JsonResponse({'error': 'title, company, and description are required'}, status=400)

    job = Job.objects.create(
        id=f'job-{int(time.time() * 1000)}',
        title=title,
        company=company,
        logo=data.get('logo') or '',
        location=data.get('location') or 'Bengaluru, India',
        work_mode=data.get('workMode') or 'Hybrid',
        job_type=data.get('jobType') or 'Full-time',
        experience=data.get('experience') or 'Freshers / 0-1 yr',
        salary=data.get('salary') or '₹16 - ₹22 LPA',
        min_salary=int(data.get('minSalary') or 12),
        posted_date='Just now',
        deadline=data.get('deadline') or '2026-10-30',
        category=data.get('category') or 'Software Engineering',
        skills=data.get('skills') or [],
        description=description,
        responsibilities=data.get('responsibilities') or [],
        requirements=data.get('requirements') or [],
        perks=data.get('perks') or [],
        company_overview=data.get('companyOverview') or f'{company} is a leading tech organization.',
        apply_url=data.get('applyUrl') or 'https://careers.google.com',
    )
    return JsonResponse({'job': job.to_dict()}, status=201)


@csrf_exempt
@require_http_methods(['POST'])
def fetch_live_jobs(request):
    """Fetch live tech jobs from Arbeitnow public API via Django backend and persist new ones."""
    ensure_seeded()
    try:
        resp = requests.get('https://www.arbeitnow.com/api/job-board-api', timeout=10)
        resp.raise_for_status()
        raw = resp.json()
    except requests.RequestException as exc:
        return JsonResponse({'error': f'Failed to reach live job feed: {exc}', 'jobs': [], 'addedCount': 0}, status=502)

    items = raw.get('data') or []
    existing_pairs = set(Job.objects.values_list('title', 'company'))
    added_jobs = []

    for idx, item in enumerate(items[:12]):
        title = (item.get('title') or 'Software Engineer').strip()
        company = (item.get('company_name') or 'Tech Company').strip()
        if (title, company) in existing_pairs:
            continue

        tags = item.get('tags') or []
        skills = tags[:5] if tags else ['Software Engineering', 'Problem Solving', 'Tech Stack']
        is_remote = bool(item.get('remote', False))
        location = item.get('location') or ('Remote (Global)' if is_remote else 'Bengaluru / Europe')
        raw_desc = re.sub(r'<[^>]*?>', '', item.get('description') or '')
        summary = (raw_desc[:320] + '...') if raw_desc else 'Exciting live opportunity to build scalable modern web applications.'
        job_types = item.get('job_types') or []
        job_type = 'Full-time' if not job_types or job_types[0] == 'Full Time' else 'Contract'

        job = Job.objects.create(
            id=f"live-{item.get('slug') or idx}-{int(time.time() * 1000)}",
            title=title[:255],
            company=company[:255],
            logo='https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=128&auto=format&fit=crop&q=80',
            location=location[:255],
            work_mode='Remote' if is_remote else 'Hybrid',
            job_type=job_type,
            experience='Freshers / 0-1 yr',
            salary='₹18 - ₹32 LPA / $70K - $120K',
            min_salary=18,
            posted_date='Live Feed (Today)',
            deadline='2026-11-30',
            category=_categorize_title(title),
            skills=skills,
            description=summary,
            responsibilities=[
                'Design, build, and deploy high-quality software services and modules.',
                'Collaborate with cross-functional product and engineering teams globally.',
                'Write unit tests, participate in code reviews, and monitor production health.',
            ],
            requirements=[
                'Degree in Computer Science or demonstrable real-world project portfolio.',
                'Proficiency with modern programming languages (TypeScript, Python, Java, Go).',
                'Solid understanding of Git, APIs, and algorithmic problem-solving.',
            ],
            perks=['Remote Flexibility', 'Global Learning Stipend', 'Health Benefits', 'Flexible Hours'],
            company_overview=f'{company} is actively hiring software engineers through their verified online career portal.',
            apply_url=item.get('url') or 'https://careers.google.com',
        )
        existing_pairs.add((title, company))
        added_jobs.append(job.to_dict())

    return JsonResponse({
        'addedCount': len(added_jobs),
        'addedJobs': added_jobs,
        'jobs': [j.to_dict() for j in Job.objects.all()],
    })


@csrf_exempt
@require_http_methods(['POST'])
def toggle_bookmark(request, job_id):
    ensure_seeded()
    try:
        job = Job.objects.get(pk=job_id)
    except Job.DoesNotExist:
        return JsonResponse({'error': 'Job not found'}, status=404)

    existing = JobBookmark.objects.filter(job=job).first()
    if existing:
        existing.delete()
        saved = False
    else:
        JobBookmark.objects.create(job=job)
        saved = True

    return JsonResponse({
        'saved': saved,
        'savedJobIds': list(JobBookmark.objects.values_list('job_id', flat=True)),
    })


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def applications_collection(request):
    ensure_seeded()
    if request.method == 'GET':
        apps = [a.to_dict() for a in JobApplication.objects.select_related('job').all()]
        return JsonResponse({'applications': apps})

    # Support both multipart/form-data (with real resume file) and application/json
    if request.content_type and request.content_type.startswith('multipart/form-data'):
        data = request.POST
        uploaded_file = request.FILES.get('resumeFile')
    else:
        data = _parse_json_body(request)
        if data is None:
            return JsonResponse({'error': 'Invalid JSON payload'}, status=400)
        uploaded_file = None

    job_id = data.get('jobId')
    if not job_id:
        return JsonResponse({'error': 'jobId is required'}, status=400)

    try:
        job = Job.objects.get(pk=job_id)
    except Job.DoesNotExist:
        return JsonResponse({'error': 'Job not found'}, status=404)

    existing = JobApplication.objects.filter(job=job).first()
    if existing:
        return JsonResponse({'error': 'Already applied to this role', 'application': existing.to_dict()}, status=409)

    applied_via = data.get('appliedVia') or 'Direct In-App Apply'
    receipt_id = f'HO-{date.today().year}-{random.randint(100000, 999999)}'

    resume_name = data.get('resumeFileName') or 'Resume.pdf'
    resume_size = data.get('resumeFileSize') or '1.2 MB'
    if uploaded_file is not None:
        resume_name = uploaded_file.name
        resume_size = f'{uploaded_file.size / (1024 * 1024):.2f} MB'

    app = JobApplication.objects.create(
        id=f'app-{int(time.time() * 1000)}',
        job=job,
        applied_date=date.today().isoformat(),
        status='Applied',
        applicant_name=data.get('name') or 'Candidate',
        applicant_email=data.get('email') or 'candidate@example.com',
        phone=data.get('phone') or '',
        portfolio_url=data.get('portfolioUrl') or '',
        notes=data.get('notes') or '',
        resume_file=uploaded_file,
        resume_file_name=resume_name,
        resume_file_size=resume_size,
        applied_via=applied_via,
        receipt_id=receipt_id,
    )

    return JsonResponse({'application': app.to_dict()}, status=201)


@csrf_exempt
@require_http_methods(['PATCH', 'DELETE'])
def application_detail(request, app_id):
    try:
        app = JobApplication.objects.get(pk=app_id)
    except JobApplication.DoesNotExist:
        return JsonResponse({'error': 'Application not found'}, status=404)

    if request.method == 'DELETE':
        if app.resume_file:
            app.resume_file.delete(save=False)
        app.delete()
        return JsonResponse({'deleted': True, 'id': app_id})

    data = _parse_json_body(request)
    if data is None:
        return JsonResponse({'error': 'Invalid JSON payload'}, status=400)

    status_val = data.get('status')
    if status_val not in ALLOWED_APPLICATION_STATUSES:
        return JsonResponse({'error': 'Invalid application status'}, status=400)

    app.status = status_val
    app.save(update_fields=['status'])
    return JsonResponse({'application': app.to_dict()})


@csrf_exempt
@require_http_methods(['POST'])
def toggle_dsa_solved(request):
    data = _parse_json_body(request)
    if data is None or not data.get('problemId'):
        return JsonResponse({'error': 'problemId is required'}, status=400)

    problem_id = data['problemId']
    progress = UserProgress.get_default()
    solved = list(progress.dsa_solved)
    if problem_id in solved:
        solved.remove(problem_id)
        is_solved = False
    else:
        solved.append(problem_id)
        is_solved = True

    progress.dsa_solved = solved
    progress.save(update_fields=['dsa_solved', 'updated_at'])
    return JsonResponse({'solved': is_solved, 'solvedProblemIds': solved})


@csrf_exempt
@require_http_methods(['POST'])
def toggle_dsa_saved(request):
    data = _parse_json_body(request)
    if data is None or not data.get('problemId'):
        return JsonResponse({'error': 'problemId is required'}, status=400)

    problem_id = data['problemId']
    progress = UserProgress.get_default()
    saved = list(progress.dsa_saved)
    if problem_id in saved:
        saved.remove(problem_id)
        is_saved = False
    else:
        saved.append(problem_id)
        is_saved = True

    progress.dsa_saved = saved
    progress.save(update_fields=['dsa_saved', 'updated_at'])
    return JsonResponse({'saved': is_saved, 'savedProblemIds': saved})


@csrf_exempt
@require_http_methods(['POST'])
def save_dsa_note(request):
    data = _parse_json_body(request)
    if data is None or not data.get('problemId'):
        return JsonResponse({'error': 'problemId is required'}, status=400)

    progress = UserProgress.get_default()
    notes = dict(progress.dsa_notes)
    notes[data['problemId']] = data.get('note', '')
    progress.dsa_notes = notes
    progress.save(update_fields=['dsa_notes', 'updated_at'])
    return JsonResponse({'problemNotes': notes})


@csrf_exempt
@require_http_methods(['POST'])
def record_aptitude(request):
    data = _parse_json_body(request)
    if data is None or 'isCorrect' not in data:
        return JsonResponse({'error': 'isCorrect is required'}, status=400)

    progress = UserProgress.get_default()
    progress.aptitude_attempted += 1
    if bool(data['isCorrect']):
        progress.aptitude_correct += 1
    progress.save(update_fields=['aptitude_attempted', 'aptitude_correct', 'updated_at'])
    return JsonResponse({
        'aptitudeScore': {
            'attempted': progress.aptitude_attempted,
            'correct': progress.aptitude_correct,
        }
    })


@csrf_exempt
@require_http_methods(['POST'])
def reset_aptitude(request):
    progress = UserProgress.get_default()
    progress.aptitude_attempted = 0
    progress.aptitude_correct = 0
    progress.save(update_fields=['aptitude_attempted', 'aptitude_correct', 'updated_at'])
    return JsonResponse({'aptitudeScore': {'attempted': 0, 'correct': 0}})


@csrf_exempt
@require_http_methods(['POST'])
def update_theme(request):
    data = _parse_json_body(request)
    if data is None or data.get('theme') not in ('dark', 'light'):
        return JsonResponse({'error': 'theme must be dark or light'}, status=400)

    progress = UserProgress.get_default()
    progress.theme = data['theme']
    progress.save(update_fields=['theme', 'updated_at'])
    return JsonResponse({'theme': progress.theme})


@csrf_exempt
@require_http_methods(['POST'])
def reset_all_data(request):
    for app in JobApplication.objects.all():
        if app.resume_file:
            app.resume_file.delete(save=False)
    JobApplication.objects.all().delete()
    JobBookmark.objects.all().delete()

    progress = UserProgress.get_default()
    progress.dsa_solved = []
    progress.dsa_saved = []
    progress.dsa_notes = {}
    progress.aptitude_attempted = 0
    progress.aptitude_correct = 0
    progress.save()

    return JsonResponse({'reset': True})
