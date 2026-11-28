import json
import random
import django
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from utils.ai_helper import _analyze_resume, call_claude
from utils.scorer import compute_score, get_model_metrics
from .models import ChatMessage, StudentProfile


def _parse_json(request):
    try:
        return json.loads(request.body.decode('utf-8') or '{}')
    except (json.JSONDecodeError, UnicodeDecodeError):
        return None


def _get_chat_history(session_id: str) -> list[dict]:
    msgs = list(ChatMessage.objects.filter(session_id=session_id).order_by('id')[:50])
    return [m.to_message() for m in msgs]


def _save_chat_message(session_id: str, role: str, content: str):
    ChatMessage.objects.create(session_id=session_id, role=role, content=content)


def _clear_chat(session_id: str):
    ChatMessage.objects.filter(session_id=session_id).delete()


# ── Health ────────────────────────────────────────────────────

@require_http_methods(['GET'])
def health(request):
    return JsonResponse({
        'status': 'ok',
        'message': 'PlaceMe Django + ML API is running',
        'framework': 'Django',
        'djangoVersion': django.get_version(),
        'mlEnabled': True,
        'version': '2.1.0',
        'endpoints': [
            'POST /api/predict',
            'GET  /api/model-metrics',
            'POST /api/chat',
            'GET  /api/chat/<session_id>',
            'DELETE /api/chat/<session_id>',
            'POST /api/resume/analyze',
            'POST /api/resume/rewrite',
            'POST /api/interview/start',
            'POST /api/interview/answer',
            'POST /api/roadmap/generate',
            'GET  /api/profile/<user_id>',
            'GET  /api/profile/<user_id>/latest',
        ],
    })


@require_http_methods(['GET'])
def model_metrics(request):
    return JsonResponse({'success': True, **get_model_metrics()})


# ── Predictor ─────────────────────────────────────────────────

@csrf_exempt
@require_http_methods(['POST'])
def predict(request):
    data = _parse_json(request)
    if not data:
        return JsonResponse({'error': 'JSON body required'}, status=400)

    required = ['cgpa', 'ssc', 'hsc', 'backlogs', 'intern', 'projects', 'cp', 'skills', 'year']
    for field in required:
        if field not in data:
            return JsonResponse({'error': f'Missing field: {field}'}, status=400)

    try:
        cgpa = float(data['cgpa'])
        ssc = int(data['ssc'])
        hsc = int(data['hsc'])
        backlogs = int(data['backlogs'])
        intern = int(data['intern'])
        projects = int(data['projects'])
        cp = int(data['cp'])
        skills = int(data['skills'])
        year = str(data['year'])
        skill_names = data.get('skillNames', [])
        user_id = data.get('userId')
        want_ai = bool(data.get('aiAnalysis', False))
    except (ValueError, TypeError) as exc:
        return JsonResponse({'error': f'Invalid field value: {exc}'}, status=400)

    result = compute_score(cgpa, ssc, hsc, backlogs, intern, projects, cp, skills, year)

    if user_id:
        StudentProfile.objects.create(
            user_id=user_id,
            cgpa=cgpa,
            ssc=ssc,
            hsc=hsc,
            backlogs=backlogs,
            intern=intern,
            projects=projects,
            cp=cp,
            skills=skills,
            skill_names=skill_names,
            year=year,
            probability=result['probability'],
        )

    if want_ai:
        prompt = f"""You are a senior campus placement advisor at an IIT.
Student profile:
- Year: {year}, CGPA: {cgpa}, SSC: {ssc}%, HSC: {hsc}%
- Backlogs: {backlogs}, Internships: {intern} (0=none, 3=PPO/full-time offer)
- Projects: {projects} (0=none, 3=5+ projects), CP level: {cp} (0=inactive, 3=advanced)
- Tech Skills: {', '.join(skill_names) if skill_names else 'none specified'}
- Model prediction: {result['probability']}% placement probability

Give a concise, honest analysis in 5-6 bullet points."""
        try:
            result['aiAnalysis'] = call_claude(
                messages=[{'role': 'user', 'content': prompt}],
                max_tokens=600,
            )
        except Exception as exc:
            result['aiAnalysis'] = f'[AI unavailable: {exc}]'

    return JsonResponse({'success': True, **result})


# ── AI Coach Chat ─────────────────────────────────────────────

COACH_SYSTEM = """You are PlaceMe AI Coach — an expert campus placement advisor for Indian engineering students (CS/IT branch).
You help students crack placement drives at companies like TCS, Infosys, Wipro, Accenture, Cognizant, Amazon, Microsoft, Google, Flipkart, and startups."""


@csrf_exempt
@require_http_methods(['POST'])
def chat_send(request):
    data = _parse_json(request)
    if not data or 'message' not in data:
        return JsonResponse({'error': 'message field required'}, status=400)

    session_id = data.get('sessionId', 'default')
    user_message = str(data['message']).strip()
    profile = data.get('profile')

    if not user_message:
        return JsonResponse({'error': 'message cannot be empty'}, status=400)

    system = COACH_SYSTEM
    if profile:
        system += (
            f"\n\nStudent's profile (from Predictor): CGPA {profile.get('cgpa')}, "
            f"Skills: {', '.join(profile.get('skillNames', [])) or 'not specified'}, "
            f"Placement probability: {profile.get('probability', 'unknown')}%."
        )

    history = _get_chat_history(session_id)
    history.append({'role': 'user', 'content': user_message})
    _save_chat_message(session_id, 'user', user_message)

    try:
        reply = call_claude(messages=history, system=system, max_tokens=800)
        _save_chat_message(session_id, 'assistant', reply)
        return JsonResponse({'success': True, 'reply': reply, 'sessionId': session_id})
    except Exception as exc:
        return JsonResponse({'error': str(exc)}, status=500)


@csrf_exempt
@require_http_methods(['GET', 'DELETE'])
def chat_session(request, session_id):
    if request.method == 'DELETE':
        _clear_chat(session_id)
        return JsonResponse({'success': True, 'message': 'Chat history cleared'})

    history = _get_chat_history(session_id)
    return JsonResponse({'success': True, 'history': history, 'count': len(history)})


# ── Resume Analyzer & Rewriter ────────────────────────────────

ATS_KEYWORDS_BY_STACK = {
    'python': ['REST API', 'Django/DRF', 'pandas', 'unit testing', 'CI/CD'],
    'java': ['Spring Boot', 'JPA/Hibernate', 'Maven', 'microservices', 'JUnit'],
    'javascript': ['React', 'Node.js', 'REST API', 'async/await', 'Jest'],
    'sql': ['PostgreSQL', 'query optimization', 'joins', 'indexing', 'transactions'],
    'default': ['Git', 'Agile', 'REST API', 'unit testing', 'Linux', 'Docker'],
}

REWRITE_TEMPLATES = [
    'Built a full-stack {domain} application using {tech}, reducing manual effort by 40% and serving 500+ users.',
    'Developed and deployed a {domain} module that improved {metric} performance by 30% through algorithmic optimization.',
    'Designed and implemented a RESTful API for {domain} with {tech}, achieving 99% uptime and sub-200ms response time.',
    'Automated {domain} workflow using {tech}, saving 5+ hours/week of manual work and eliminating human error.',
    'Collaborated in a team of 4 to build a {domain} system using Agile methodology, delivering all milestones on schedule.',
]


def _detect_stack(text: str) -> str:
    text_lower = text.lower()
    for lang in ['python', 'java', 'javascript', 'sql']:
        if lang in text_lower:
            return lang
    return 'default'


def _generate_bullets(resume_text: str) -> list[str]:
    stack = _detect_stack(resume_text)
    tech_map = {
        'python': 'Python/Django',
        'java': 'Java/Spring Boot',
        'javascript': 'React/Node.js',
        'sql': 'PostgreSQL',
        'default': 'the tech stack',
    }
    domains = ['user authentication', 'data analytics', 'e-commerce', 'inventory management', 'task automation']
    metrics = ['API response', 'database query', 'page load', 'data processing']
    return [
        template.format(
            domain=random.choice(domains),
            tech=tech_map[stack],
            metric=random.choice(metrics),
        )
        for template in random.sample(REWRITE_TEMPLATES, 3)
    ]


@csrf_exempt
@require_http_methods(['POST'])
def resume_analyze(request):
    data = _parse_json(request)
    if not data or 'resumeText' not in data:
        return JsonResponse({'error': 'resumeText required'}, status=400)

    resume_text = str(data['resumeText']).strip()[:3000]
    if not resume_text:
        return JsonResponse({'error': 'resumeText cannot be empty'}, status=400)

    analysis = _analyze_resume(resume_text)
    stack = _detect_stack(resume_text)
    keywords = ATS_KEYWORDS_BY_STACK.get(stack, ATS_KEYWORDS_BY_STACK['default'])

    strengths = [f['text'] for f in analysis['feedback'] if f['type'] == 'good']
    improvements = [f['text'] for f in analysis['feedback'] if f['type'] in ('bad', 'warn')]
    missing = []
    lower = resume_text.lower()
    if 'github' not in lower:
        missing.append('GitHub profile link')
    if not any(w in lower for w in ['project', 'built', 'developed']):
        missing.append('Projects section')
    if not any(w in lower for w in ['skill', 'proficient', 'familiar']):
        missing.append('Technical Skills section')
    if not any(w in lower for w in ['intern', 'experience', 'worked']):
        missing.append('Internship / Work Experience section')

    verdict = (
        'Strong resume with good fundamentals — a few tweaks will make it stand out.'
        if analysis['score'] >= 70
        else 'Resume needs improvement in key areas — focus on projects and quantifiable achievements.'
        if analysis['score'] >= 50
        else 'Resume requires significant work — add projects, skills, and links to boost your chances.'
    )

    return JsonResponse({
        'success': True,
        'atsScore': analysis['score'],
        'verdict': verdict,
        'strengths': strengths[:3] or ['Resume submitted successfully for review.'],
        'improvements': improvements[:3] or ['Consider adding more quantifiable achievements.'],
        'missing': missing[:3] or ['Looks complete — double-check formatting.'],
        'keywords': keywords[:4],
    })


@csrf_exempt
@require_http_methods(['POST'])
def resume_rewrite(request):
    data = _parse_json(request)
    if not data or 'resumeText' not in data:
        return JsonResponse({'error': 'resumeText required'}, status=400)

    resume_text = str(data['resumeText']).strip()[:2000]
    if not resume_text:
        return JsonResponse({'error': 'resumeText cannot be empty'}, status=400)

    return JsonResponse({'success': True, 'rewrittenBullets': _generate_bullets(resume_text)})


# ── Mock Interview ────────────────────────────────────────────

COMPANY_CTX = {
    'product': 'a top product company (Google / Microsoft / Amazon level). Focus on DSA (arrays, trees, DP, graphs), OOP, system design basics.',
    'service': 'TCS, Infosys, Wipro, or Cognizant. Focus on aptitude logic, basic CS (OS, DBMS, CN), simple coding, and communication.',
    'startup': 'a funded startup. Focus on practical skills, project experience, problem-solving attitude, and learning agility.',
    'mnc': 'Accenture, IBM, Capgemini, or Deloitte. Mix of technical basics, communication skills, and situational HR questions.',
}

TYPE_CTX = {
    'technical': 'technical round — DSA problems, CS fundamentals (OS, DBMS, OOP, Networks), and project deep-dives.',
    'hr': 'HR round — self-introduction, strengths/weaknesses, career goals, situational questions, team fit.',
    'system': 'system design round — design scalable systems (URL shortener, Instagram feed, chat app, parking lot).',
    'full': 'complete interview: first 4 questions are technical (DSA + CS), then 4 HR questions.',
}


def _build_interview_system(interview_type: str, company: str, candidate_name: str) -> str:
    return (
        f"You are a professional placement interviewer from {COMPANY_CTX.get(company, COMPANY_CTX['product'])}\n"
        f"You are conducting a {TYPE_CTX.get(interview_type, TYPE_CTX['technical'])}\n"
        f"The candidate's name is {candidate_name}."
    )


@csrf_exempt
@require_http_methods(['POST'])
def interview_start(request):
    data = _parse_json(request)
    if not data:
        return JsonResponse({'error': 'JSON body required'}, status=400)

    interview_type = data.get('type', 'technical')
    company = data.get('company', 'product')
    candidate_name = data.get('name', 'Candidate')
    session_id = data.get('sessionId')

    if not session_id:
        return JsonResponse({'error': 'sessionId required'}, status=400)

    _clear_chat(session_id)
    system = _build_interview_system(interview_type, company, candidate_name)
    messages = [{'role': 'user', 'content': 'Start the interview. Greet the candidate briefly and ask the first question only.'}]

    try:
        question = call_claude(messages=messages, system=system, max_tokens=400)
        _save_chat_message(session_id, 'user', 'Start the interview.')
        _save_chat_message(session_id, 'assistant', question)
        return JsonResponse({'success': True, 'question': question, 'sessionId': session_id})
    except Exception as exc:
        return JsonResponse({'error': str(exc)}, status=500)


@csrf_exempt
@require_http_methods(['POST'])
def interview_answer(request):
    data = _parse_json(request)
    if not data:
        return JsonResponse({'error': 'JSON body required'}, status=400)

    session_id = data.get('sessionId')
    user_answer = str(data.get('answer', '')).strip()
    interview_type = data.get('type', 'technical')
    company = data.get('company', 'product')
    candidate_name = data.get('name', 'Candidate')
    question_num = int(data.get('questionNum', 1))

    if not session_id or not user_answer:
        return JsonResponse({'error': 'sessionId and answer required'}, status=400)

    _save_chat_message(session_id, 'user', user_answer)
    history = _get_chat_history(session_id)
    system = _build_interview_system(interview_type, company, candidate_name)

    is_final = question_num >= 8
    if is_final:
        history.append({
            'role': 'user',
            'content': 'The interview is now complete. Please provide a comprehensive feedback report.',
        })

    try:
        response_text = call_claude(messages=history, system=system, max_tokens=600)
        _save_chat_message(session_id, 'assistant', response_text)
        return JsonResponse({'success': True, 'response': response_text, 'isFinal': is_final})
    except Exception as exc:
        return JsonResponse({'error': str(exc)}, status=500)


# ── Roadmap Generator ─────────────────────────────────────────

WEAK_LABELS = {
    'dsa': 'DSA / Problem Solving',
    'cs': 'CS Fundamentals (OS, DBMS, Computer Networks)',
    'projects': 'Projects / Portfolio',
    'aptitude': 'Aptitude / Verbal / Logical Reasoning',
    'communication': 'Communication / Soft Skills',
}

ROLE_LABELS = {
    'sde': 'Software Developer (SDE)',
    'analyst': 'Business / Data Analyst',
    'data': 'Data Scientist / ML Engineer',
    'devops': 'DevOps / Cloud Engineer',
}


@csrf_exempt
@require_http_methods(['POST'])
def roadmap_generate(request):
    data = _parse_json(request)
    if not data:
        return JsonResponse({'error': 'JSON body required'}, status=400)

    months = int(data.get('months', 6))
    weak_area = data.get('weakArea', 'dsa')
    daily_hrs = data.get('dailyHours', '2')
    role = data.get('role', 'sde')
    cgpa = data.get('cgpa')

    weak_label = WEAK_LABELS.get(weak_area, weak_area)
    role_label = ROLE_LABELS.get(role, role)
    context = f'CGPA: {cgpa}' if cgpa else 'CGPA not specified'

    prompt = (
        f'Create a structured study roadmap in JSON format.\n'
        f'- Months until campus placement: {months}\n'
        f'- Weakest area to focus on: {weak_label}\n'
        f'- Daily study time available: {daily_hrs} hours/day\n'
        f'- Target role: {role_label}\n'
        f'- {context}\n'
        'Return "weeks" JSON.'
    )

    try:
        raw = call_claude(messages=[{'role': 'user', 'content': prompt}], max_tokens=1500)
        clean = raw.replace('```json', '').replace('```', '').strip()
        result = json.loads(clean)
        return JsonResponse({'success': True, **result})
    except Exception as exc:
        return JsonResponse({'error': str(exc)}, status=500)


# ── Profiles ──────────────────────────────────────────────────

@require_http_methods(['GET'])
def profile_list(request, user_id):
    profiles = [p.to_dict() for p in StudentProfile.objects.filter(user_id=user_id)]
    return JsonResponse({'success': True, 'profiles': profiles, 'count': len(profiles)})


@require_http_methods(['GET'])
def profile_latest(request, user_id):
    profile = StudentProfile.objects.filter(user_id=user_id).last()
    if not profile:
        return JsonResponse({'success': False, 'message': 'No profiles found'}, status=404)
    return JsonResponse({'success': True, 'profile': profile.to_dict()})
