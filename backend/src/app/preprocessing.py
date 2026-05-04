import re
import logging

import numpy as np
import pandas as pd

from .schemas import PatientData

logger = logging.getLogger(__name__)


class ADPreprocessor:
    def __init__(self, feature_names: list[str], imputer, scaler):
        self.feature_names = feature_names
        self.imputer = imputer
        self.scaler = scaler

    def preprocess(self, patient_data: PatientData) -> pd.DataFrame:
        df = self._build_features(patient_data)
        X_imputed = self.imputer.transform(df)
        X_scaled = self.scaler.transform(X_imputed)
        model_feature_names = self.imputer.get_feature_names_out(self.feature_names)
        return pd.DataFrame(X_scaled, columns=model_feature_names, index=df.index)

    def _build_features(self, data: PatientData) -> pd.DataFrame:
        row: dict = {}

        # --- демография ---
        row["age"] = data.age
        gender = str(data.ptgender or "").strip().lower()
        gender_map = {"male": 1, "female": 0}
        row["ptgender"] = gender_map.get(gender, np.nan)
        row["pteducat"] = data.pteducat
        row["ptmarry"] = 1 if str(data.ptmarry or "").strip().lower() == "married" else 0
        row["apoe4"] = data.apoe4

        # --- ПЭТ ---
        row["fdg"] = data.fdg
        row["av45"] = data.av45

        # --- ЦСЖ с цензурированием ---
        for col, val in [("abeta", data.abeta), ("tau", data.tau), ("ptau", data.ptau)]:
            s = str(val) if val is not None else ""
            row[f"{col}_censored"] = 1 if s.startswith(("<", ">")) else 0
            cleaned = re.sub(r"[^\d.]", "", s)
            row[col] = float(cleaned) if cleaned else np.nan

        # --- когнитивные тесты ---
        for attr in [
            "cdrsb", "adas11", "adas13", "adasq4", "mmse",
            "ravlt_immediate", "ravlt_learning", "ravlt_forgetting",
            "ravlt_perc_forgetting", "ldeltotal", "digitscor",
            "trabscor", "faq", "moca",
        ]:
            row[attr] = getattr(data, attr)

        # --- EcogPt ---
        for attr in [
            "ecog_pt_mem", "ecog_pt_lang", "ecog_pt_visspat", "ecog_pt_plan",
            "ecog_pt_organ", "ecog_pt_divatt", "ecog_pt_total",
        ]:
            row[attr] = getattr(data, attr)

        # --- EcogSP ---
        for attr in [
            "ecog_sp_mem", "ecog_sp_lang", "ecog_sp_visspat", "ecog_sp_plan",
            "ecog_sp_organ", "ecog_sp_divatt", "ecog_sp_total",
        ]:
            row[attr] = getattr(data, attr)

        # --- МРТ волюметрия ---
        row["ventricles"] = data.ventricles
        row["hippocampus"] = data.hippocampus
        row["whole_brain"] = data.whole_brain
        row["entorhinal"] = data.entorhinal
        row["fusiform"] = data.fusiform
        row["mid_temp"] = data.mid_temp
        row["icv"] = data.icv

        # --- параметры МРТ ---
        fld = str(data.fldstreng or "")
        m = re.search(r"(\d+(?:\.\d+)?)", fld)
        row["fldstreng"] = float(m.group(1)) if m else np.nan

        # --- fsversion ---
        fsv = str(data.fsversion or "")
        m2 = re.search(r"(\d+(?:\.\d+)?)", fsv)
        row["fsversion"] = float(m2.group(1)) if m2 else np.nan

        row["m_pacc_digit"] = data.m_pacc_digit
        row["m_pacc_trails_b"] = data.m_pacc_trails_b

        # --- OHE расы ---
        race_raw = str(data.ptraccat or "").strip()
        race_map = {
            "White": "White", "Black": "Black", "Asian": "Asian",
            "Am Indian/Alaskan": "Other", "Hawaiian/Other PI": "Other",
            "More than one": "Other", "Other": "Other",
        }
        race = race_map.get(race_raw, None)
        for cat in ["Asian", "Black", "Other", "White"]:
            row[f"race_{cat}"] = 1 if race == cat else 0

        df = pd.DataFrame([row])

        for col in self.feature_names:
            if col not in df.columns:
                df[col] = np.nan
        df = df[self.feature_names]

        return df
