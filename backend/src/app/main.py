from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from .model_loader import load_artifacts
from .preprocessing import ADPreprocessor
from .predictor import predict_ad_risk
from .schemas import PatientData


@asynccontextmanager
async def lifespan(app: FastAPI):
    cox_model, imputer, scaler, feature_names = load_artifacts()

    app.state.cox_model = cox_model
    app.state.preprocessor = ADPreprocessor(
        feature_names=feature_names,
        imputer=imputer,
        scaler=scaler,
    )
    yield

app = FastAPI(
    title="Alzheimer Risk Prediction API",
    version="1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/predict")
def predict(patient: PatientData, request: Request) -> dict:
    risks = predict_ad_risk(
        patient_data=patient,
        preprocessor=request.app.state.preprocessor,
        cox_model=request.app.state.cox_model,
    )
    return risks
