import json
from django.test import TestCase


class PlaceMeDjangoApiTests(TestCase):
    def test_health_and_frontend_serving(self):
        health = self.client.get('/api/health')
        self.assertEqual(health.status_code, 200)
        self.assertEqual(health.json()['framework'], 'Django')

        home = self.client.get('/')
        self.assertEqual(home.status_code, 200)

    def test_predict_and_profile_persistence(self):
        resp = self.client.post(
            '/api/predict',
            data=json.dumps({
                'cgpa': 8.4,
                'ssc': 88,
                'hsc': 85,
                'backlogs': 0,
                'intern': 1,
                'projects': 2,
                'cp': 2,
                'skills': 4,
                'skillNames': ['DSA', 'Python', 'SQL', 'Django'],
                'year': 'Final',
                'userId': 'student_1',
                'aiAnalysis': True,
            }),
            content_type='application/json',
        )
        self.assertEqual(resp.status_code, 200)
        body = resp.json()
        self.assertTrue(body['success'])
        self.assertGreater(body['probability'], 50)
        self.assertIn('aiAnalysis', body)

        latest = self.client.get('/api/profile/student_1/latest')
        self.assertEqual(latest.status_code, 200)
        self.assertEqual(latest.json()['profile']['cgpa'], 8.4)

    def test_chat_resume_interview_and_roadmap(self):
        chat = self.client.post(
            '/api/chat',
            data=json.dumps({'message': 'How should I prepare DSA?', 'sessionId': 's1'}),
            content_type='application/json',
        )
        self.assertEqual(chat.status_code, 200)
        self.assertTrue(chat.json()['success'])

        resume = self.client.post(
            '/api/resume/analyze',
            data=json.dumps({'resumeText': 'Python Django GitHub project built API developer skills'}),
            content_type='application/json',
        )
        self.assertEqual(resume.status_code, 200)
        self.assertIn('atsScore', resume.json())

        interview = self.client.post(
            '/api/interview/start',
            data=json.dumps({'type': 'technical', 'company': 'product', 'name': 'Siddhi', 'sessionId': 'iv1'}),
            content_type='application/json',
        )
        self.assertEqual(interview.status_code, 200)
        self.assertIn('question', interview.json())

        roadmap = self.client.post(
            '/api/roadmap/generate',
            data=json.dumps({'months': 4, 'weakArea': 'dsa', 'dailyHours': '3', 'role': 'sde'}),
            content_type='application/json',
        )
        self.assertEqual(roadmap.status_code, 200)
        self.assertTrue(len(roadmap.json()['weeks']) > 0)
