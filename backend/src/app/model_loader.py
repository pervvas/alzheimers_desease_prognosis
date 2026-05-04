import json
from pathlib import Path

import numpy as np
from joblib import load

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"

TIME_HORIZONS: dict[str, int] = {
    "risk_2y":  24,
    "risk_5y":  60,
    "risk_10y": 120,
    "risk_15y": 180,
}


def _patch_imputer_compatibility(imputer) -> None:
    statistics = getattr(imputer, "statistics_", None)
    fit_dtype = getattr(imputer, "_fit_dtype", None)

    if statistics is not None and not hasattr(imputer, "_fill_dtype"):
        imputer._fill_dtype = np.asarray(statistics).dtype

    if fit_dtype is None and statistics is not None:
        imputer._fit_dtype = np.asarray(statistics).dtype


def load_artifacts() -> tuple:
    cox_model = load(MODEL_DIR / "cox_model.joblib")
    imputer = load(MODEL_DIR / "imputer.joblib")
    scaler = load(MODEL_DIR / "scaler.joblib")
    _patch_imputer_compatibility(imputer)

    with open(MODEL_DIR / "feature_names.json", "r") as f:
        feature_names = json.load(f)

    return cox_model, imputer, scaler, feature_names
