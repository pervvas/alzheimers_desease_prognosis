import type { FormValue, PatientPayload } from "../types/api";

type PatientFieldKey = keyof PatientPayload;

export type FieldOption = {
    label: string;
    value: string;
};

type BaseField = {
    key: PatientFieldKey;
    label: string;
    placeholder?: string;
    helperText?: string;
    required?: boolean;
};

export type NumberField = BaseField & {
    type: "number";
    min?: number;
    max?: number;
    step?: number;
};

export type SelectField = BaseField & {
    type: "select";
    options: FieldOption[];
};

export type TextField = BaseField & {
    type: "text";
};

export type FormField = NumberField | SelectField | TextField;

export type FormSection = {
    id: string;
    title: string;
    description: string;
    fields: FormField[];
};

export const FIELD_LABELS: Record<PatientFieldKey, string> = {
    age: "Age",
    ptgender: "Sex",
    pteducat: "Education, years",
    ptraccat: "Race category",
    ptmarry: "Marital status",
    apoe4: "APOE e4 alleles",
    fdg: "FDG PET",
    av45: "AV45 PET",
    abeta: "Abeta",
    tau: "Tau",
    ptau: "pTau",
    cdrsb: "CDR-SB",
    adas11: "ADAS-11",
    adas13: "ADAS-13",
    adasq4: "ADAS Q4",
    mmse: "MMSE",
    ravlt_immediate: "RAVLT immediate",
    ravlt_learning: "RAVLT learning",
    ravlt_forgetting: "RAVLT forgetting",
    ravlt_perc_forgetting: "RAVLT % forgetting",
    ldeltotal: "Logical memory delayed total",
    digitscor: "Digit score",
    trabscor: "Trails B score",
    faq: "FAQ",
    moca: "MoCA",
    ecog_pt_mem: "ECogPt memory",
    ecog_pt_lang: "ECogPt language",
    ecog_pt_visspat: "ECogPt visuospatial",
    ecog_pt_plan: "ECogPt planning",
    ecog_pt_organ: "ECogPt organization",
    ecog_pt_divatt: "ECogPt divided attention",
    ecog_pt_total: "ECogPt total",
    ecog_sp_mem: "ECogSP memory",
    ecog_sp_lang: "ECogSP language",
    ecog_sp_visspat: "ECogSP visuospatial",
    ecog_sp_plan: "ECogSP planning",
    ecog_sp_organ: "ECogSP organization",
    ecog_sp_divatt: "ECogSP divided attention",
    ecog_sp_total: "ECogSP total",
    ventricles: "Ventricles",
    hippocampus: "Hippocampus",
    whole_brain: "Whole brain",
    entorhinal: "Entorhinal",
    fusiform: "Fusiform",
    mid_temp: "Mid temporal",
    icv: "ICV",
    fldstreng: "Field strength",
    fsversion: "FreeSurfer version",
    m_pacc_digit: "mPACC digit",
    m_pacc_trails_b: "mPACC Trails B",
};

export const FORM_SECTIONS: FormSection[] = [
    {
        id: "demographics",
        title: "Demographics and genetics",
        description: "Required patient profile fields plus optional risk modifiers.",
        fields: [
            { key: "age", label: "Age", type: "number", required: true, step: 1, placeholder: "Enter age" },
            {
                key: "ptgender",
                label: "Sex",
                type: "select",
                required: true,
                options: [
                    { label: "Female", value: "Female" },
                    { label: "Male", value: "Male" },
                ],
            },
            { key: "pteducat", label: "Education, years", type: "number", min: 0, step: 1 },
            {
                key: "ptraccat",
                label: "Race category",
                type: "select",
                options: [
                    { label: "White", value: "White" },
                    { label: "Black", value: "Black" },
                    { label: "Asian", value: "Asian" },
                    { label: "Am Indian/Alaskan", value: "Am Indian/Alaskan" },
                    { label: "Hawaiian/Other PI", value: "Hawaiian/Other PI" },
                    { label: "More than one", value: "More than one" },
                    { label: "Other", value: "Other" },
                ],
            },
            {
                key: "ptmarry",
                label: "Marital status",
                type: "select",
                options: [
                    { label: "Married", value: "Married" },
                    { label: "Other", value: "Other" },
                ],
            },
            { key: "apoe4", label: "APOE e4 alleles", type: "number", min: 0, max: 2, step: 1 },
        ],
    },
    {
        id: "pet",
        title: "PET and CSF",
        description: "Biomarker inputs. CSF fields accept censored values such as <200 or >1700.",
        fields: [
            { key: "fdg", label: "FDG PET", type: "number", step: 0.01 },
            { key: "av45", label: "AV45 PET", type: "number", step: 0.01 },
            { key: "abeta", label: "Abeta", type: "text", placeholder: "e.g. <200" },
            { key: "tau", label: "Tau", type: "text", placeholder: "e.g. 350" },
            { key: "ptau", label: "pTau", type: "text", placeholder: "e.g. >120" },
        ],
    },
    {
        id: "cognition",
        title: "Cognitive Testing",
        description: "Neuropsychological scores used by the survival model.",
        fields: [
            { key: "cdrsb", label: "CDR-SB", type: "number", step: 0.1 },
            { key: "adas11", label: "ADAS-11", type: "number", step: 0.1 },
            { key: "adas13", label: "ADAS-13", type: "number", step: 0.1 },
            { key: "adasq4", label: "ADAS Q4", type: "number", step: 0.1 },
            { key: "mmse", label: "MMSE", type: "number", step: 0.1 },
            { key: "ravlt_immediate", label: "RAVLT immediate", type: "number", step: 0.1 },
            { key: "ravlt_learning", label: "RAVLT learning", type: "number", step: 0.1 },
            { key: "ravlt_forgetting", label: "RAVLT forgetting", type: "number", step: 0.1 },
            { key: "ravlt_perc_forgetting", label: "RAVLT % forgetting", type: "number", step: 0.1 },
            { key: "ldeltotal", label: "Logical memory delayed total", type: "number", step: 0.1 },
            { key: "digitscor", label: "Digit score", type: "number", step: 0.1 },
            { key: "trabscor", label: "Trails B score", type: "number", step: 0.1 },
            { key: "faq", label: "FAQ", type: "number", step: 0.1 },
            { key: "moca", label: "MoCA", type: "number", step: 0.1 },
            { key: "m_pacc_digit", label: "mPACC digit", type: "number", step: 0.1 },
            { key: "m_pacc_trails_b", label: "mPACC Trails B", type: "number", step: 0.1 },
        ],
    },
    {
        id: "ecog",
        title: "Everyday Cognition",
        description: "Patient- and study-partner-reported ECog domains.",
        fields: [
            { key: "ecog_pt_mem", label: "ECogPt memory", type: "number", step: 0.1 },
            { key: "ecog_pt_lang", label: "ECogPt language", type: "number", step: 0.1 },
            { key: "ecog_pt_visspat", label: "ECogPt visuospatial", type: "number", step: 0.1 },
            { key: "ecog_pt_plan", label: "ECogPt planning", type: "number", step: 0.1 },
            { key: "ecog_pt_organ", label: "ECogPt organization", type: "number", step: 0.1 },
            { key: "ecog_pt_divatt", label: "ECogPt divided attention", type: "number", step: 0.1 },
            { key: "ecog_pt_total", label: "ECogPt total", type: "number", step: 0.1 },
            { key: "ecog_sp_mem", label: "ECogSP memory", type: "number", step: 0.1 },
            { key: "ecog_sp_lang", label: "ECogSP language", type: "number", step: 0.1 },
            { key: "ecog_sp_visspat", label: "ECogSP visuospatial", type: "number", step: 0.1 },
            { key: "ecog_sp_plan", label: "ECogSP planning", type: "number", step: 0.1 },
            { key: "ecog_sp_organ", label: "ECogSP organization", type: "number", step: 0.1 },
            { key: "ecog_sp_divatt", label: "ECogSP divided attention", type: "number", step: 0.1 },
            { key: "ecog_sp_total", label: "ECogSP total", type: "number", step: 0.1 },
        ],
    },
    {
        id: "mri",
        title: "MRI Volumetry",
        description: "Regional brain volume metrics and scan metadata.",
        fields: [
            { key: "ventricles", label: "Ventricles", type: "number", step: 0.01 },
            { key: "hippocampus", label: "Hippocampus", type: "number", step: 0.01 },
            { key: "whole_brain", label: "Whole brain", type: "number", step: 0.01 },
            { key: "entorhinal", label: "Entorhinal", type: "number", step: 0.01 },
            { key: "fusiform", label: "Fusiform", type: "number", step: 0.01 },
            { key: "mid_temp", label: "Mid temporal", type: "number", step: 0.01 },
            { key: "icv", label: "ICV", type: "number", step: 0.01 },
            { key: "fldstreng", label: "Field strength", type: "text", placeholder: "e.g. 3 Tesla" },
            { key: "fsversion", label: "FreeSurfer version", type: "text", placeholder: "e.g. 6.0.0" },
        ],
    },
];

export const TOTAL_FORM_FIELDS = FORM_SECTIONS.reduce(
    (count, section) => count + section.fields.length,
    0,
);

export const MODEL_FEATURE_COUNT = 56;

export const createInitialFormValues = (): Record<PatientFieldKey, FormValue> => ({
    age: "",
    ptgender: "Female",
    pteducat: "",
    ptraccat: "",
    ptmarry: "",
    apoe4: "",
    fdg: "",
    av45: "",
    abeta: "",
    tau: "",
    ptau: "",
    cdrsb: "",
    adas11: "",
    adas13: "",
    adasq4: "",
    mmse: "",
    ravlt_immediate: "",
    ravlt_learning: "",
    ravlt_forgetting: "",
    ravlt_perc_forgetting: "",
    ldeltotal: "",
    digitscor: "",
    trabscor: "",
    faq: "",
    moca: "",
    ecog_pt_mem: "",
    ecog_pt_lang: "",
    ecog_pt_visspat: "",
    ecog_pt_plan: "",
    ecog_pt_organ: "",
    ecog_pt_divatt: "",
    ecog_pt_total: "",
    ecog_sp_mem: "",
    ecog_sp_lang: "",
    ecog_sp_visspat: "",
    ecog_sp_plan: "",
    ecog_sp_organ: "",
    ecog_sp_divatt: "",
    ecog_sp_total: "",
    ventricles: "",
    hippocampus: "",
    whole_brain: "",
    entorhinal: "",
    fusiform: "",
    mid_temp: "",
    icv: "",
    fldstreng: "",
    fsversion: "",
    m_pacc_digit: "",
    m_pacc_trails_b: "",
});
