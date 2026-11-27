import json
import tempfile
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings


@override_settings(MEDIA_ROOT=tempfile.mkdtemp())
class HireOrbitApiTests(TestCase):
    def test_health_and_initial_state_seeded(self):
        health_resp = self.client.get('/api/health/')
        self.assertEqual(health_resp.status_code, 200)
        self.assertEqual(health_resp.json()['framework'], 'Django')

        state_resp = self.client.get('/api/state/')
        self.assertEqual(state_resp.status_code, 200)
        body = state_resp.json()
        self.assertEqual(len(body['jobs']), 8)
        self.assertEqual(body['applications'], [])
        self.assertEqual(body['savedJobIds'], [])

    def test_create_job_bookmark_and_apply_with_resume_upload(self):
        # Create job
        job_resp = self.client.post(
            '/api/jobs/',
            data=json.dumps({
                'title': 'Django Backend Engineer',
                'company': 'HireOrbit Labs',
                'description': 'Build scalable Python & Django APIs.',
                'skills': ['Python', 'Django', 'PostgreSQL'],
            }),
            content_type='application/json',
        )
        self.assertEqual(job_resp.status_code, 201)
        job_id = job_resp.json()['job']['id']

        # Toggle bookmark
        bm_resp = self.client.post(f'/api/jobs/{job_id}/bookmark/')
        self.assertEqual(bm_resp.status_code, 200)
        self.assertTrue(bm_resp.json()['saved'])
        self.assertIn(job_id, bm_resp.json()['savedJobIds'])

        # Apply with multipart resume upload
        fake_pdf = SimpleUploadedFile('resume.pdf', b'%PDF-1.4 test content', content_type='application/pdf')
        app_resp = self.client.post(
            '/api/applications/',
            data={
                'jobId': job_id,
                'name': 'Aarav Patel',
                'email': 'aarav@example.com',
                'appliedVia': 'Direct In-App Apply',
                'resumeFile': fake_pdf,
            },
        )
        self.assertEqual(app_resp.status_code, 201)
        app_data = app_resp.json()['application']
        self.assertEqual(app_data['resumeFileName'], 'resume.pdf')
        self.assertTrue(app_data['receiptId'].startswith('HO-'))

        # Update status
        patch_resp = self.client.patch(
            f"/api/applications/{app_data['id']}/",
            data=json.dumps({'status': 'Interview'}),
            content_type='application/json',
        )
        self.assertEqual(patch_resp.status_code, 200)
        self.assertEqual(patch_resp.json()['application']['status'], 'Interview')

        # Delete application
        del_resp = self.client.delete(f"/api/applications/{app_data['id']}/")
        self.assertEqual(del_resp.status_code, 200)

    def test_progress_endpoints_and_reset(self):
        self.client.post(
            '/api/progress/dsa/toggle-solved/',
            data=json.dumps({'problemId': 'arr-1'}),
            content_type='application/json',
        )
        self.client.post(
            '/api/progress/dsa/note/',
            data=json.dumps({'problemId': 'arr-1', 'note': 'Use hash map'}),
            content_type='application/json',
        )
        self.client.post(
            '/api/progress/aptitude/record/',
            data=json.dumps({'isCorrect': True}),
            content_type='application/json',
        )
        self.client.post(
            '/api/progress/theme/',
            data=json.dumps({'theme': 'light'}),
            content_type='application/json',
        )

        state = self.client.get('/api/state/').json()
        self.assertEqual(state['solvedProblemIds'], ['arr-1'])
        self.assertEqual(state['problemNotes']['arr-1'], 'Use hash map')
        self.assertEqual(state['aptitudeScore'], {'attempted': 1, 'correct': 1})
        self.assertEqual(state['theme'], 'light')

        reset_resp = self.client.post('/api/reset/')
        self.assertEqual(reset_resp.status_code, 200)
        after = self.client.get('/api/state/').json()
        self.assertEqual(after['solvedProblemIds'], [])
        self.assertEqual(after['aptitudeScore'], {'attempted': 0, 'correct': 0})
