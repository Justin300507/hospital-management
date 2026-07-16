from datetime import date, datetime
from typing import Optional, List

from pydantic import BaseModel, Field, ConfigDict


class PatientCreate(BaseModel):
    name: Optional[str] = Field(default=None, min_length=1)
    dob: Optional[date] = Field(default=None)
    gender: Optional[str] = Field(default=None, min_length=1)
    contact: Optional[str] = Field(default=None, min_length=1)

    model_config = ConfigDict(from_attributes=True)


class PatientUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1)
    dob: Optional[date] = None
    gender: Optional[str] = Field(None, min_length=1)
    contact: Optional[str] = Field(None, min_length=1)

    model_config = ConfigDict(from_attributes=True)


class PatientResponse(BaseModel):
    id: int
    name: Optional[str] = None
    dob: Optional[date] = None
    gender: Optional[str] = None
    contact: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    admissions: Optional[List] = None

    model_config = ConfigDict(from_attributes=True)
