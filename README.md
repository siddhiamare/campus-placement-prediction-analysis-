# 🎓 Campus Placement Prediction & Prep Hub

A full-stack machine learning and placement preparation platform built to help engineering students predict placement readiness, identify skill gaps, practice interviews, and apply to tech roles—all in one place.

> **Architecture:** Python **Django 6.1** backend (migrated from Flask) with a trained **Scikit-learn** ML pipeline (`StandardScaler` + Classifier), **pandas/NumPy** preprocessing, SQLite ORM persistence, and a **React + TypeScript** job & DSA portal.

---

## 💡 What It Solves

Preparing for campus placements often means juggling scattered spreadsheets, random coding sheets, and generic advice. This repository brings **ML-powered placement prediction** and **structured preparation tools** together across two integrated modules:

- **PlaceMe (`placeme_django/`)** — Uses a trained Scikit-learn classification pipeline (benchmarked across Logistic Regression, Random Forest, and Gradient Boosting on 1,200 cleaned student records) to predict placement probability across 12 engineered features, alongside an ATS resume analyzer, mock interview simulator, and study roadmap generator.
- **HireOrbit (`hireorbit/`)** — A React + TypeScript + Django job portal and interview prep hub featuring live tech job feeds, multipart resume file uploads, an application tracker, company hiring guides, a multi-language DSA sheet (C++, Java, Python, JS), and a STAR behavioral simulator.

---

## 🛠️ Tech Stack

- **Machine Learning & Data:** Python, Scikit-learn, pandas, NumPy, Joblib
- **Backend:** Django 6.1, SQLite (Django ORM), Gunicorn, WhiteNoise
- **Frontend:** React, TypeScript, Vite, HTML5, CSS3, Vanilla JavaScript
- **Testing & Tooling:** Django `TestCase`, Git, GitHub

---

## 🚀 Quick Start

### 1. Run PlaceMe (Django + ML Predictor)
```bash
cd placeme_django/backend
pip install -r requirements.txt
python ml/train_model.py        # optional: retrain & benchmark ML pipeline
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
