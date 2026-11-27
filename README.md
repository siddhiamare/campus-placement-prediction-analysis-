# 🎓 Campus Placement Prediction & Prep Hub

A full-stack campus placement platform built to help engineering students evaluate their placement readiness, target skill gaps, practice interviews, and apply to tech roles—all in one place.

> **Backend Architecture:** Migrated from Flask to **Django 6.1** with SQLite ORM persistence, REST APIs, and production WSGI/WhiteNoise support.

---

## 💡 What It Solves

Preparing for campus placements often means juggling scattered spreadsheets, random coding sheets, and generic advice. This repository brings **data-driven placement prediction** and **structured preparation tools** together across two integrated modules:

- **PlaceMe (`placeme_django/`)** — Evaluates student profiles across 8 academic & technical parameters to predict placement probability, identifies weak areas, simulates mock interviews, scores resumes for ATS readiness, and builds personalized study roadmaps.
- **HireOrbit (`hireorbit/`)** — A React + TypeScript + Django job portal and interview prep hub featuring live tech job feeds, real resume file uploads, an application pipeline tracker, company hiring guides, a topic-wise DSA sheet (C++, Java, Python, JS), and an interactive STAR behavioral simulator.

---

## 🛠️ Tech Stack

- **Backend:** Python, Django 6.1, SQLite (Django ORM), Gunicorn, WhiteNoise
- **Frontend:** React, HTML5, CSS3
- **Testing & Tooling:** Django `TestCase`, Git, GitHub

---

## 🚀 Quick Start

### 1. Run PlaceMe (Django + Frontend)
```bash
cd placeme_django/backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```
Visit `http://127.0.0.1:8000/`

### 2. Run HireOrbit (Django API + React Frontend)
```bash
# Terminal 1 – Backend
cd hireorbit/backend
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_jobs
python manage.py runserver 8001

# Terminal 2 – Frontend
cd hireorbit
npm install
npm run dev
```
Visit `http://localhost:5173/`

---

## 🧪 Tests

```bash
cd placeme_django/backend && python manage.py test
cd hireorbit/backend && python manage.py test
```

---

## 👩‍💻 Author

**Siddhi Amare**  
GitHub: [@siddhiamare](https://github.com/siddhiamare)
