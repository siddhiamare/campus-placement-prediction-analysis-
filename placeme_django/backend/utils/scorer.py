import json
from pathlib import Path
import joblib
import pandas as pd

from ml.features import FEATURE_COLUMNS, clean_and_engineer_dataframe

ML_DIR = Path(__file__).resolve().parent.parent / 'ml'
MODEL_PATH = ML_DIR / 'placement_model.joblib'
METRICS_PATH = ML_DIR / 'model_metrics.json'

_MODEL_CACHE = None
_METRICS_CACHE = None


def _get_model_and_metrics():
    global _MODEL_CACHE, _METRICS_CACHE
    if _MODEL_CACHE is None:
        if not MODEL_PATH.exists():
            from ml.train_model import train_and_save
            train_and_save()
        _MODEL_CACHE = joblib.load(MODEL_PATH)

    if _METRICS_CACHE is None and METRICS_PATH.exists():
        with open(METRICS_PATH, 'r', encoding='utf-8') as f:
            _METRICS_CACHE = json.load(f)

    return _MODEL_CACHE, (_METRICS_CACHE or {})


def get_model_metrics() -> dict:
    """Return persisted training/evaluation metrics for the active scikit-learn model."""
    _, metrics = _get_model_and_metrics()
    return metrics


def compute_score(cgpa, ssc, hsc, backlogs, intern, projects, cp, skills, year):
    """
    Predict placement probability using a trained scikit-learn Pipeline
    (StandardScaler + classifier) and engineered pandas features, paired
    with domain breakdown percentages and personalized insights.
    """
    model, metrics = _get_model_and_metrics()

    raw_row = pd.DataFrame([{
        'cgpa': cgpa,
        'ssc': ssc,
        'hsc': hsc,
        'backlogs': backlogs,
        'intern': intern,
        'projects': projects,
        'cp': cp,
        'skills': skills,
        'year': year,
    }])
    processed = clean_and_engineer_dataframe(raw_row)
    X = processed[FEATURE_COLUMNS]

    raw_prob = float(model.predict_proba(X)[0][1])
    prob = max(5, min(97, round(raw_prob * 100)))

    # Section breakdown percentages for UI progress bars
    acad = max(
        0.0,
        min(30.0, ((cgpa - 5.0) / 5.0) * 30.0)
        + min(8.0, (ssc / 100.0) * 8.0)
        + min(8.0, (hsc / 100.0) * 8.0)
        - [0, 5, 10, 18][min(backlogs, 3)],
    )
    tech = max(0.0, min(32.0, min(20.0, skills * 3.2) + [0, 3, 8, 12][min(cp, 3)]))
    ind = max(0.0, min(30.0, [0, 8, 14, 18][min(intern, 3)] + [0, 4, 9, 12][min(projects, 3)]))

    breakdown = {
        'academics': round((acad / 46.0) * 100),
        'technical': round((tech / 32.0) * 100),
        'industry': round((ind / 30.0) * 100),
    }

    insights = []
    if cgpa >= 8.0:
        insights.append({'type': 'good', 'text': 'Excellent CGPA — most companies shortlist 7.5+. You are in a strong position.'})
    elif cgpa >= 7.0:
        insights.append({'type': 'warn', 'text': f'CGPA {cgpa} is decent but some MNCs require 7.5+. Strong projects can compensate.'})
    else:
        insights.append({'type': 'bad', 'text': 'Low CGPA reduces shortlisting chances. Focus on projects and skills to stand out.'})

    if backlogs > 0:
        insights.append({'type': 'bad', 'text': f'{backlogs} active backlog(s) — many campus drives disqualify you. Clear them immediately.'})
    else:
        insights.append({'type': 'good', 'text': 'Clean academic record — no backlog restrictions apply.'})

    if intern >= 2:
        insights.append({'type': 'good', 'text': 'Multiple internships significantly boost recruiter confidence in your profile.'})
    elif intern == 1:
        insights.append({'type': 'warn', 'text': 'One internship is good. A 2nd or a strong personal project will strengthen further.'})
    else:
        insights.append({'type': 'bad', 'text': 'No internship experience — build 2–3 deployed projects to compensate.'})

    if skills >= 4:
        insights.append({'type': 'good', 'text': f'{skills} skills selected. Ensure you have deep expertise in at least 2 of them.'})
    elif skills >= 2:
        insights.append({'type': 'warn', 'text': f'Only {skills} skills — add 2 more relevant tech skills for better positioning.'})
    else:
        insights.append({'type': 'bad', 'text': 'Very few skills — recruiters expect DSA + at least one full tech stack.'})

    if cp >= 2:
        insights.append({'type': 'good', 'text': 'CP experience will help in online assessment rounds at most product companies.'})
    else:
        insights.append({'type': 'warn', 'text': 'Solve 2–3 LeetCode problems daily to prepare for OA rounds.'})

    model_stats = metrics.get('metrics', {})
    return {
        'probability': prob,
        'breakdown': breakdown,
        'insights': insights,
        'modelInfo': {
            'algorithm': metrics.get('selectedModel', 'LogisticRegression'),
            'testAccuracy': model_stats.get('testAccuracy'),
            'rocAuc': model_stats.get('rocAuc'),
            'f1Score': model_stats.get('f1Score'),
            'prediction': 'Placed' if prob >= 50 else 'Needs Improvement',
            'featuresUsed': len(FEATURE_COLUMNS),
        },
    }
