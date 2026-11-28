import pandas as pd

YEAR_MAP = {'2nd': 0, '3rd': 1, 'Final': 2}

FEATURE_COLUMNS = [
    'cgpa',
    'ssc',
    'hsc',
    'backlogs',
    'intern',
    'projects',
    'cp',
    'skills',
    'year_encoded',
    'academic_index',
    'practical_index',
    'eligibility_flag',
]


def clean_and_engineer_dataframe(df: pd.DataFrame) -> pd.DataFrame:
    """Clean raw student placement records and compute engineered ML features."""
    cleaned = df.copy()

    # Drop exact duplicate rows during batch/training preprocessing
    if len(cleaned) > 1:
        cleaned = cleaned.drop_duplicates()

    numeric_defaults = {
        'cgpa': 7.0,
        'ssc': 75.0,
        'hsc': 75.0,
        'backlogs': 0,
        'intern': 0,
        'projects': 1,
        'cp': 1,
        'skills': 2,
    }

    for col, default_val in numeric_defaults.items():
        cleaned[col] = pd.to_numeric(cleaned[col], errors='coerce')
        if len(cleaned) > 1 and cleaned[col].notna().any():
            cleaned[col] = cleaned[col].fillna(cleaned[col].median())
        else:
            cleaned[col] = cleaned[col].fillna(default_val)

    # Enforce valid domain bounds (outlier clipping)
    cleaned['cgpa'] = cleaned['cgpa'].clip(5.0, 10.0)
    cleaned['ssc'] = cleaned['ssc'].clip(40, 100)
    cleaned['hsc'] = cleaned['hsc'].clip(40, 100)
    cleaned['backlogs'] = cleaned['backlogs'].clip(0, 3).round().astype(int)
    cleaned['intern'] = cleaned['intern'].clip(0, 3).round().astype(int)
    cleaned['projects'] = cleaned['projects'].clip(0, 3).round().astype(int)
    cleaned['cp'] = cleaned['cp'].clip(0, 3).round().astype(int)
    cleaned['skills'] = cleaned['skills'].clip(0, 12).round().astype(int)

    # Encode academic year
    cleaned['year'] = cleaned['year'].fillna('Final').astype(str)
    cleaned['year_encoded'] = cleaned['year'].map(YEAR_MAP).fillna(2).astype(int)

    # Domain feature engineering
    cleaned['academic_index'] = (cleaned['cgpa'] * 10.0 * 0.6) + (cleaned['ssc'] * 0.2) + (cleaned['hsc'] * 0.2)
    cleaned['practical_index'] = (cleaned['intern'] * 2.0) + cleaned['projects'] + cleaned['cp'] + (cleaned['skills'] * 0.5)
    cleaned['eligibility_flag'] = ((cleaned['cgpa'] >= 6.5) & (cleaned['backlogs'] == 0)).astype(int)

    return cleaned
