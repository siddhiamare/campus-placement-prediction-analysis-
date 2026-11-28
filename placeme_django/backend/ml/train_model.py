import json
from pathlib import Path
import sys
import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score, roc_auc_score
from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from ml.features import FEATURE_COLUMNS, clean_and_engineer_dataframe  # noqa: E402

DATA_PATH = BACKEND_DIR / 'data' / 'placement_records.csv'
MODEL_PATH = Path(__file__).resolve().parent / 'placement_model.joblib'
METRICS_PATH = Path(__file__).resolve().parent / 'model_metrics.json'


def generate_raw_dataset(n_samples: int = 1200, seed: int = 42) -> pd.DataFrame:
    """Create a realistic engineering campus placement dataset with raw noise/nulls for cleaning."""
    rng = np.random.default_rng(seed)

    cgpa = np.round(np.clip(rng.normal(7.6, 1.05, n_samples), 5.0, 10.0), 2)
    ssc = np.clip(rng.normal(79, 10, n_samples), 42, 100).round().astype(int)
    hsc = np.clip(rng.normal(77, 11, n_samples), 42, 100).round().astype(int)
    backlogs = rng.choice([0, 1, 2, 3], size=n_samples, p=[0.74, 0.14, 0.08, 0.04])
    intern = rng.choice([0, 1, 2, 3], size=n_samples, p=[0.35, 0.38, 0.18, 0.09])
    projects = rng.choice([0, 1, 2, 3], size=n_samples, p=[0.12, 0.36, 0.36, 0.16])
    cp = rng.choice([0, 1, 2, 3], size=n_samples, p=[0.24, 0.34, 0.28, 0.14])
    skills = np.clip(rng.poisson(3.6, n_samples), 0, 8)
    year = rng.choice(['2nd', '3rd', 'Final'], size=n_samples, p=[0.2, 0.35, 0.45])

    # Underlying placement probability signal + realistic recruitment noise
    year_bonus = np.where(year == 'Final', 0.45, np.where(year == '3rd', 0.15, -0.25))
    logit = (
        1.15 * (cgpa - 7.1)
        + 0.025 * (ssc - 75)
        + 0.025 * (hsc - 75)
        - 1.35 * backlogs
        + 0.95 * intern
        + 0.55 * projects
        + 0.65 * cp
        + 0.35 * (skills - 3)
        + year_bonus
        + rng.normal(0, 0.55, n_samples)
    )
    prob = 1.0 / (1.0 + np.exp(-logit))
    placed = (prob >= 0.5).astype(int)

    df = pd.DataFrame({
        'cgpa': cgpa.astype(object),
        'ssc': ssc.astype(object),
        'hsc': hsc.astype(object),
        'backlogs': backlogs,
        'intern': intern,
        'projects': projects,
        'cp': cp,
        'skills': skills,
        'year': year,
        'placed': placed,
    })

    # Inject ~3% missing values and duplicates so the pandas cleaning step processes real dirty data
    null_indices_cgpa = rng.choice(n_samples, size=24, replace=False)
    null_indices_ssc = rng.choice(n_samples, size=18, replace=False)
    df.loc[null_indices_cgpa, 'cgpa'] = np.nan
    df.loc[null_indices_ssc, 'ssc'] = np.nan
    duplicates = df.iloc[:15].copy()
    df = pd.concat([df, duplicates], ignore_index=True)

    return df


def train_and_save():
    DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    raw_df = generate_raw_dataset()
    raw_df.to_csv(DATA_PATH, index=False)

    raw_rows = len(raw_df)
    missing_before = int(raw_df.isna().sum().sum())

    cleaned_df = clean_and_engineer_dataframe(raw_df)
    cleaned_rows = len(cleaned_df)

    X = cleaned_df[FEATURE_COLUMNS]
    y = cleaned_df['placed'].astype(int)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    candidates = {
        'LogisticRegression': Pipeline([
            ('scaler', StandardScaler()),
            ('clf', LogisticRegression(max_iter=1000, random_state=42)),
        ]),
        'RandomForestClassifier': Pipeline([
            ('scaler', StandardScaler()),
            ('clf', RandomForestClassifier(n_estimators=200, max_depth=8, random_state=42)),
        ]),
        'GradientBoostingClassifier': Pipeline([
            ('scaler', StandardScaler()),
            ('clf', GradientBoostingClassifier(n_estimators=150, learning_rate=0.08, random_state=42)),
        ]),
    }

    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    comparison = {}
    best_name = None
    best_auc = -1.0
    best_pipeline = None

    for name, pipe in candidates.items():
        cv_acc = float(cross_val_score(pipe, X_train, y_train, cv=cv, scoring='accuracy').mean())
        pipe.fit(X_train, y_train)
        preds = pipe.predict(X_test)
        probs = pipe.predict_proba(X_test)[:, 1]
        test_acc = float(accuracy_score(y_test, preds))
        test_f1 = float(f1_score(y_test, preds))
        test_auc = float(roc_auc_score(y_test, probs))

        comparison[name] = {
            'cvAccuracy': round(cv_acc * 100, 2),
            'testAccuracy': round(test_acc * 100, 2),
            'f1Score': round(test_f1, 4),
            'rocAuc': round(test_auc, 4),
        }

        if test_auc > best_auc:
            best_auc = test_auc
            best_name = name
            best_pipeline = pipe

    # Extract feature importances if supported
    clf = best_pipeline.named_steps['clf']
    if hasattr(clf, 'feature_importances_'):
        raw_imp = clf.feature_importances_
    elif hasattr(clf, 'coef_'):
        raw_imp = np.abs(clf.coef_[0])
        raw_imp = raw_imp / raw_imp.sum()
    else:
        raw_imp = np.zeros(len(FEATURE_COLUMNS))

    feature_importances = [
        {'feature': col, 'importance': round(float(val) * 100, 2)}
        for col, val in sorted(zip(FEATURE_COLUMNS, raw_imp), key=lambda x: x[1], reverse=True)
    ]

    joblib.dump(best_pipeline, MODEL_PATH)

    metrics_payload = {
        'selectedModel': best_name,
        'datasetRowsRaw': raw_rows,
        'datasetRowsCleaned': cleaned_rows,
        'missingValuesImputed': missing_before,
        'duplicatesRemoved': raw_rows - cleaned_rows,
        'trainSamples': len(X_train),
        'testSamples': len(X_test),
        'featuresCount': len(FEATURE_COLUMNS),
        'features': FEATURE_COLUMNS,
        'metrics': comparison[best_name],
        'modelComparison': comparison,
        'topFeatures': feature_importances[:6],
    }

    with open(METRICS_PATH, 'w', encoding='utf-8') as f:
        json.dump(metrics_payload, f, indent=2)

    print(f'Trained & saved {best_name} to {MODEL_PATH}')
    print(json.dumps(metrics_payload['metrics'], indent=2))
    return metrics_payload


if __name__ == '__main__':
    train_and_save()
