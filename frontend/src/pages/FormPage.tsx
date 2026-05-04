import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";
import { predictRisk } from "../api/predict";
import {
    createInitialFormValues,
    FORM_SECTIONS,
    MODEL_FEATURE_COUNT,
    TOTAL_FORM_FIELDS,
    type FormField,
} from "../config/formSchema";
import type { PatientPayload, PredictionResult } from "../types/api";

type Props = {
    onResult: (payload: PatientPayload, result: PredictionResult) => void;
};

const numberKeys = new Set(
    FORM_SECTIONS.flatMap((section) =>
        section.fields.filter((field) => field.type === "number").map((field) => field.key),
    ),
);

const parsePayload = (values: Record<string, string>): PatientPayload => {
    const payload: Record<string, number | string> = {};

    for (const [key, rawValue] of Object.entries(values)) {
        const value = rawValue.trim();
        if (!value) {
            continue;
        }

        if (numberKeys.has(key as keyof PatientPayload)) {
            payload[key] = Number(value);
        } else {
            payload[key] = value;
        }
    }

    return payload as PatientPayload;
};

const getErrorMessage = (error: unknown): string => {
    if (axios.isAxiosError(error)) {
        const detail = error.response?.data?.detail;
        if (typeof detail === "string") {
            return detail;
        }
        if (Array.isArray(detail)) {
            return detail.map((item) => `${item.loc?.join(".")}: ${item.msg}`).join("; ");
        }
        return `Request failed with status ${error.response?.status ?? "unknown"}.`;
    }

    return "Prediction request failed.";
};

const renderField = (
    field: FormField,
    value: string,
    onChange: (key: keyof PatientPayload, value: string) => void,
) => {
    const commonProps = {
        id: field.key,
        name: field.key,
        value,
        onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
            onChange(field.key, event.target.value),
    };

    if (field.type === "select") {
        return (
            <select {...commonProps}>
                <option value="">Not provided</option>
                {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        );
    }

    return (
        <input
            {...commonProps}
            type={field.type}
            min={field.type === "number" ? field.min : undefined}
            max={field.type === "number" ? field.max : undefined}
            step={field.type === "number" ? field.step ?? "any" : undefined}
            placeholder={field.placeholder}
        />
    );
};

export const FormPage = ({ onResult }: Props) => {
    const [formValues, setFormValues] = useState(createInitialFormValues);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const filledCount = useMemo(
        () => Object.values(formValues).filter((value) => value.trim() !== "").length,
        [formValues],
    );

    const handleChange = (key: keyof PatientPayload, value: string) => {
        setFormValues((current) => ({
            ...current,
            [key]: value,
        }));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);

        try {
            setLoading(true);
            const payload = parsePayload(formValues);
            const result = await predictRisk(payload);
            onResult(payload, result);
        } catch (submitError) {
            setError(getErrorMessage(submitError));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="layout-shell">
            <header className="page-header">
                <h1 className="eyebrow">Alzheimer's Disease Prognosis</h1>
            </header>

            <section className="intro-card">
                <div className="intro-copy">
                    <p>
                        This tool estimates the probability that a patient with baseline MCI will
                        progress to Alzheimer&apos;s disease over 2, 5, 10, and 15 years.
                    </p>
                    <p>
                        Fill in the fields available for the patient.
                    </p>
                </div>
                <div className="intro-stats" aria-label="Form summary">
                    <div className="stat-card">
                        <strong>{TOTAL_FORM_FIELDS} inputs</strong>
                        <span>Direct form fields</span>
                    </div>
                    <div className="stat-card">
                        <strong>{filledCount}</strong>
                        <span>Currently filled</span>
                    </div>
                </div>
            </section>

            <form className="form-card" onSubmit={handleSubmit}>
                {FORM_SECTIONS.map((section) => (
                    <section className="form-section" key={section.id}>
                        <div className="section-header">
                            <h2>{section.title}</h2>
                            <p>{section.description}</p>
                        </div>
                        <div className="field-grid">
                            {section.fields.map((field) => (
                                <label className="field-card" htmlFor={field.key} key={field.key}>
                                    <span className="field-label">
                                        {field.label}
                                        {field.required ? " *" : ""}
                                    </span>
                                    {renderField(field, formValues[field.key], handleChange)}
                                    {field.helperText ? (
                                        <span className="field-help">{field.helperText}</span>
                                    ) : null}
                                </label>
                            ))}
                        </div>
                    </section>
                ))}

                {error ? <div className="error-banner">{error}</div> : null}

                <div className="form-actions">
                    <button
                        className="ghost-button"
                        type="button"
                        onClick={() => setFormValues(createInitialFormValues())}
                    >
                        Reset form
                    </button>
                    <button className="primary-button" type="submit" disabled={loading}>
                        {loading ? "Calculating..." : "Estimate progression risk"}
                    </button>
                </div>
            </form>

            <p className="page-disclaimer">
                This tool is intended for research and clinical decision support purposes only and
                should not be used as a standalone diagnostic instrument.
            </p>
        </div>
    );
};
