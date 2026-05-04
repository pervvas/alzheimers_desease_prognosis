import axios from "axios";
import type { PatientPayload, PredictionResult } from "../types/api";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/predict";

export const predictRisk = async (patient: PatientPayload): Promise<PredictionResult> => {
    const response = await axios.post<PredictionResult>(API_URL, patient);
    return response.data;
};
