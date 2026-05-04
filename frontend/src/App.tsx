import { useState } from "react";
import { FormPage } from "./pages/FormPage";
import { ResultPage } from "./pages/ResultPage";
import type { PatientPayload, PredictionResult } from "./types/api";

function App() {
    const [result, setResult] = useState<PredictionResult | null>(null);
    const [patient, setPatient] = useState<PatientPayload | null>(null);
    const [page, setPage] = useState<"form" | "result">("form");

    const handleResult = (submittedPatient: PatientPayload, data: PredictionResult) => {
        setPatient(submittedPatient);
        setResult(data);
        setPage("result");
    };

    const handleReset = () => {
        setResult(null);
        setPatient(null);
        setPage("form");
    };

    return (
        <main className="app-root">
            {page === "form" && <FormPage onResult={handleResult} />}
            {page === "result" && result && patient && (
                <ResultPage patient={patient} result={result} onReset={handleReset} />
            )}
        </main>
    );
}

export default App;
