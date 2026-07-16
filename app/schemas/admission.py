from datetime import datetime
from typing import Optional, Any

from pydantic import BaseModel, Field, ConfigDict

class AdmissionCreate(BaseModel):
    bed_id: Optional[Any] = None
    patient_id: Optional[Any] = None
    admission_date: datetime
    diagnosis: Optional[str] = Field(default=None, min_length=1)
    discharge_date: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

class AdmissionUpdate(BaseModel):
    admission_date: Optional[datetime] = None
    diagnosis: Optional[str] = Field(default=None, min_length=1)
    discharge_date: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

class AdmissionResponse(BaseModel):
    id: int
    patient_id: Optional[int] = None
    bed_id: Optional[int] = None
    admission_date: Optional[datetime] = None
    discharge_date: Optional[datetime] = None
    diagnosis: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

# Auth related schemas