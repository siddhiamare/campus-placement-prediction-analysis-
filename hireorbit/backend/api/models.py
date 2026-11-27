from django.db import models


class Job(models.Model):
    """Represents a curated, live-fetched, or user-posted tech job listing."""

    id = models.CharField(max_length=120, primary_key=True)
    title = models.CharField(max_length=255)
    company = models.CharField(max_length=255)
    logo = models.URLField(max_length=500, blank=True, default='')
    location = models.CharField(max_length=255)
    work_mode = models.CharField(max_length=50, default='Hybrid')
    job_type = models.CharField(max_length=50, default='Full-time')
    experience = models.CharField(max_length=80, default='Freshers / 0-1 yr')
    salary = models.CharField(max_length=120)
    min_salary = models.IntegerField(default=12)
    posted_date = models.CharField(max_length=80, default='Just now')
    deadline = models.CharField(max_length=40, default='2026-10-30')
    category = models.CharField(max_length=100, default='Software Engineering')
    skills = models.JSONField(default=list)
    description = models.TextField()
    responsibilities = models.JSONField(default=list)
    requirements = models.JSONField(default=list)
    perks = models.JSONField(default=list)
    company_overview = models.TextField(blank=True, default='')
    apply_url = models.URLField(max_length=500, default='https://careers.google.com')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'company': self.company,
            'logo': self.logo,
            'location': self.location,
            'workMode': self.work_mode,
            'jobType': self.job_type,
            'experience': self.experience,
            'salary': self.salary,
            'minSalary': self.min_salary,
            'postedDate': self.posted_date,
            'deadline': self.deadline,
            'category': self.category,
            'skills': self.skills,
            'description': self.description,
            'responsibilities': self.responsibilities,
            'requirements': self.requirements,
            'perks': self.perks,
            'companyOverview': self.company_overview,
            'applyUrl': self.apply_url,
        }

    def __str__(self):
        return f'{self.company} - {self.title}'


class JobBookmark(models.Model):
    """Stores bookmarked job IDs."""

    job = models.OneToOneField(Job, on_delete=models.CASCADE, related_name='bookmark')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'Bookmark: {self.job_id}'


class JobApplication(models.Model):
    """Stores job applications with optional uploaded resume files and tracking stage."""

    id = models.CharField(max_length=120, primary_key=True)
    job = models.ForeignKey(Job, on_delete=models.CASCADE, related_name='applications')
    applied_date = models.CharField(max_length=40)
    status = models.CharField(max_length=40, default='Applied')
    notes = models.TextField(blank=True, default='')
    applicant_name = models.CharField(max_length=255, default='Candidate')
    applicant_email = models.CharField(max_length=255, default='candidate@example.com')
    phone = models.CharField(max_length=60, blank=True, default='')
    portfolio_url = models.CharField(max_length=500, blank=True, default='')
    resume_file = models.FileField(upload_to='resumes/', null=True, blank=True)
    resume_file_name = models.CharField(max_length=255, blank=True, default='Resume.pdf')
    resume_file_size = models.CharField(max_length=60, blank=True, default='1.2 MB')
    applied_via = models.CharField(max_length=60, default='Direct In-App Apply')
    receipt_id = models.CharField(max_length=60, blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def to_dict(self):
        return {
            'id': self.id,
            'jobId': self.job_id,
            'appliedDate': self.applied_date,
            'status': self.status,
            'notes': self.notes,
            'applicantName': self.applicant_name,
            'applicantEmail': self.applicant_email,
            'phone': self.phone,
            'portfolioUrl': self.portfolio_url,
            'resumeFileName': self.resume_file_name,
            'resumeFileSize': self.resume_file_size,
            'resumeUrl': self.resume_file.url if self.resume_file else None,
            'appliedVia': self.applied_via,
            'receiptId': self.receipt_id,
        }

    def __str__(self):
        return f'{self.applicant_name} -> {self.job_id} ({self.status})'


class UserProgress(models.Model):
    """Stores DSA sheet progress, problem notes, aptitude quiz score, and UI theme."""

    profile_key = models.CharField(max_length=50, unique=True, default='default')
    theme = models.CharField(max_length=10, default='dark')
    dsa_solved = models.JSONField(default=list)
    dsa_saved = models.JSONField(default=list)
    dsa_notes = models.JSONField(default=dict)
    aptitude_attempted = models.IntegerField(default=0)
    aptitude_correct = models.IntegerField(default=0)
    updated_at = models.DateTimeField(auto_now=True)

    @classmethod
    def get_default(cls):
        obj, _ = cls.objects.get_or_create(profile_key='default')
        return obj

    def to_dict(self):
        return {
            'theme': self.theme,
            'solvedProblemIds': self.dsa_solved,
            'savedProblemIds': self.dsa_saved,
            'problemNotes': self.dsa_notes,
            'aptitudeScore': {
                'attempted': self.aptitude_attempted,
                'correct': self.aptitude_correct,
            },
        }
