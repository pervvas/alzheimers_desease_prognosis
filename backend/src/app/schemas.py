from pydantic import BaseModel, Field
from typing import Optional


class PatientData(BaseModel):
    # Демография
    age: float = Field(..., description="Patient age in years")
    ptgender: str = Field(..., description="Male / Female")
    pteducat: Optional[float] = None
    ptraccat: Optional[str] = Field(None, description="White / Black / Asian / Other")
    ptmarry: Optional[str] = Field(None, description="Married / Other")
    # Genetics
    apoe4: Optional[float] = Field(None, description="0 / 1 / 2")

    # ПЭТ
    fdg: Optional[float] = None
    av45: Optional[float] = None

    # ЦСЖ (строки, допускаются '<200' или '>1700')
    abeta: Optional[str] = None
    tau: Optional[str] = None
    ptau: Optional[str] = None

    # Нейропсихология
    cdrsb: Optional[float] = None
    adas11: Optional[float] = None
    adas13: Optional[float] = None
    adasq4: Optional[float] = None
    mmse: Optional[float] = None
    ravlt_immediate: Optional[float] = None
    ravlt_learning: Optional[float] = None
    ravlt_forgetting: Optional[float] = None
    ravlt_perc_forgetting: Optional[float] = None
    ldeltotal: Optional[float] = None
    digitscor: Optional[float] = None
    trabscor: Optional[float] = None
    faq: Optional[float] = None
    moca: Optional[float] = None

    # EcogPt
    ecog_pt_mem: Optional[float] = None
    ecog_pt_lang: Optional[float] = None
    ecog_pt_visspat: Optional[float] = None
    ecog_pt_plan: Optional[float] = None
    ecog_pt_organ: Optional[float] = None
    ecog_pt_divatt: Optional[float] = None
    ecog_pt_total: Optional[float] = None

    # EcogSP
    ecog_sp_mem: Optional[float] = None
    ecog_sp_lang: Optional[float] = None
    ecog_sp_visspat: Optional[float] = None
    ecog_sp_plan: Optional[float] = None
    ecog_sp_organ: Optional[float] = None
    ecog_sp_divatt: Optional[float] = None
    ecog_sp_total: Optional[float] = None

    # МРТ волюметрия
    ventricles: Optional[float] = None
    hippocampus: Optional[float] = None
    whole_brain: Optional[float] = None
    entorhinal: Optional[float] = None
    fusiform: Optional[float] = None
    mid_temp: Optional[float] = None
    icv: Optional[float] = None

    # Параметры сканирования
    fldstreng: Optional[str] = Field(None, description="напр. '3 Tesla'")
    fsversion: Optional[str] = Field(None, description="напр. '6.0.0'")

    # mPACC
    m_pacc_digit: Optional[float] = None
    m_pacc_trails_b: Optional[float] = None
