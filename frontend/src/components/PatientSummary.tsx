import { FIELD_LABELS } from "../config/formSchema";
import type { PatientPayload } from "../types/api";

type Props = {
    patient: PatientPayload;
};

export const PatientSummary = ({ patient }: Props) => {
    const entries = Object.entries(patient) as Array<[keyof PatientPayload, string | number]>;

    return (
        <div className="summary-card">
            <div className="summary-title">Submitted inputs</div>
            <div className="summary-grid">
                {entries.map(([key, value]) => (
                    <div className="summary-item" key={key}>
                        <span>{FIELD_LABELS[key]}</span>
                        <strong>{value}</strong>
                    </div>
                ))}
            </div>
        </div>
    );
};
