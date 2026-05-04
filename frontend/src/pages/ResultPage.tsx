import { PatientSummary } from "../components/PatientSummary";
import { RiskGauge } from "../components/RiskGauge";
import type { PatientPayload, PredictionResult } from "../types/api";

type Props = {
    patient: PatientPayload;
    result: PredictionResult;
    onReset: () => void;
};

const HORIZONS: Array<{ key: keyof PredictionResult; label: string }> = [
    { key: "risk_2y", label: "AD conversion risk within 2 years" },
    { key: "risk_5y", label: "AD conversion risk within 5 years" },
    { key: "risk_10y", label: "AD conversion risk within 10 years" },
    { key: "risk_15y", label: "AD conversion risk within 15 years" },
];

export const ResultPage = ({ patient, result, onReset }: Props) => (
    <div className="layout-shell">
        <header className="page-header">
            <h1 className="eyebrow">Alzheimer's Disease Prognosis</h1>
            <div className="page-header-row">
                <h2>Individual Risk Profile</h2>
                <button className="primary-button" onClick={onReset} type="button">
                    New prediction
                </button>
            </div>
        </header>

        <section className="results-card">
            <div className="results-grid">
                {HORIZONS.map((item) => (
                    <RiskGauge key={item.key} label={item.label} value={result[item.key]} />
                ))}
            </div>
        </section>

        <PatientSummary patient={patient} />
    </div>
);
