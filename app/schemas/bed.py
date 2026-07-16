from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field, ConfigDict


class BedCreate(BaseModel):
    ward: Optional[str] = Field(None, min_length=1)
    room_number: Optional[str] = Field(None, min_length=1)
    is_occupied: bool

    model_config = ConfigDict(from_attributes=True)


class BedUpdate(BaseModel):
    ward: Optional[str] = Field(None, min_length=1)
    room_number: Optional[str] = Field(None, min_length=1)
    is_occupied: Optional[bool] = None

    model_config = ConfigDict(from_attributes=True)


class BedResponse(BaseModel):
    id: int
    ward: Optional[str] = None
    room_number: Optional[str] = None
    is_occupied: Optional[bool] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class BedRead(BaseModel):
    ward: Optional[str] = None
    room_number: Optional[str] = None
    is_occupied: Optional[bool] = None

    model_config = ConfigDict(from_attributes=True)
