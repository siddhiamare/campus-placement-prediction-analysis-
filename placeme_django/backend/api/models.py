import uuid
from django.db import models


class StudentProfile(models.Model):
    """Stores student placement prediction profiles in SQLite via Django ORM."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user_id = models.CharField(max_length=120, db_index=True)
    cgpa = models.FloatField()
    ssc = models.IntegerField()
    hsc = models.IntegerField()
    backlogs = models.IntegerField(default=0)
    intern = models.IntegerField(default=0)
    projects = models.IntegerField(default=0)
    cp = models.IntegerField(default=0)
    skills = models.IntegerField(default=0)
    skill_names = models.JSONField(default=list)
    year = models.CharField(max_length=20, default='Final')
    probability = models.IntegerField(default=0)
    saved_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['saved_at']

    def to_dict(self):
        return {
            'id': str(self.id),
            'cgpa': self.cgpa,
            'ssc': self.ssc,
            'hsc': self.hsc,
            'backlogs': self.backlogs,
            'intern': self.intern,
            'projects': self.projects,
            'cp': self.cp,
            'skills': self.skills,
            'skillNames': self.skill_names,
            'year': self.year,
            'probability': self.probability,
            'saved_at': self.saved_at.isoformat(),
        }


class ChatMessage(models.Model):
    """Stores AI Coach and Mock Interview conversation messages."""

    session_id = models.CharField(max_length=120, db_index=True)
    role = models.CharField(max_length=20)
    content = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['timestamp', 'id']

    def to_message(self):
        return {'role': self.role, 'content': self.content}
