import json
from django.test import TestCase


class PlaceMeDjangoApiTests(TestCase):
    def test_health_model_metrics_and_frontend_serving(self):
        health = self.client.get('/api/health')
        self.assertEqual(health.status_code, 200)
        self.assertEqual(health.json()['framework'], 'Django')
        self.assertTrue(health.json()['mlEnabled'])

        metrics = self.client.get('/api/model-metrics')
        self.assertEqual(metrics.status_code, 200)
        metrics_data = metrics.json()
        self.assertEqual(metrics_data['datasetRowsCleaned'], 1200)
        self.assertIn('selectedModel', metrics_data)

        home = self.client.get('/')
        self.assertEqual(home.status_code, 200)

    def test_ml_predict_and_profile_persistence(self):
        strong_resp = self.client.post(
            '/api/predict',
            data=json.dumps({
                'cgpa': 8.6,
                'ssc': 90,
                'hsc': 88,
                'backlogs': 0,
                'intern': 2,
                'projects': 3,
                'cp': 2,
                'skills': 5,
                'skillNames': ['DSA', 'Python', 'SQL', 'Django', 'React'],
                'year': 'Final',
                'userId': 'student_1',
                'aiAnalysis': True,
            }),
            content_type='application/json',
        )
        self.assertEqual(strong_resp.status_code, 200)
        strong_body = strong_resp.json()
        self.assertTrue(strong_body['success'])
        self.assertGreater(strong_body['probability'], 70)
        self.assertIn('modelInfo', strong_body)
        self.assertEqual(strong_body['modelInfo']['featuresUsed'], 12)
        self.assertIn('aiAnalysis', strong_body)

        weak_resp = self.client.post(
            '/api/predict',
            data=json.dumps({
                'cgpa': 5.5,
                'ssc': 55,
                'hsc': 52,
                'backlogs': 3,
                'intern': 0,
                'projects': 0,
                'cp': 0,
                'skills': 1,
                'year': '2nd',
            }),
            content_type='application/json',
        )
        self.assertEqual(weak_resp.status_code, 200)
        self.assertLess(weak_resp.json()['probability'], strong_body['probability'])

        latest = self.client.get('/api/profile/student_1/latest')
        self.assertEqual(latest.status_code, 200)
        self.assertEqual(latest.json()['profile']['cgpa'], 8.6)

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
