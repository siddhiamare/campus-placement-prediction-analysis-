from django.core.management.base import BaseCommand
from api.seed import ensure_seeded
from api.models import Job


class Command(BaseCommand):
    help = 'Seed initial curated HireOrbit tech jobs into the database'

    def handle(self, *args, **options):
        before = Job.objects.count()
        ensure_seeded()
        after = Job.objects.count()
        self.stdout.write(self.style.SUCCESS(f'Jobs in DB: {after} (added {after - before})'))
