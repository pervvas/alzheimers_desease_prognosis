from .model_loader import TIME_HORIZONS
from .preprocessing import ADPreprocessor
from .schemas import PatientData


def predict_ad_risk(
    patient_data: PatientData,
    preprocessor: ADPreprocessor,
    cox_model,
) -> dict[str, float]:
    X = preprocessor.preprocess(patient_data)
    survival_by_time = cox_model.predict_survival_function(
        X,
        times=list(TIME_HORIZONS.values()),
    )

    return {
        key: round(float((1 - survival_by_time.loc[months].iloc[0]) * 100), 2)
        for key, months in TIME_HORIZONS.items()
    }
