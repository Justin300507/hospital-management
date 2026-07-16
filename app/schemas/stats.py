from typing import Optional

from pydantic import BaseModel, Field, ConfigDict


class StatsCreate(BaseModel):
    model_config = {"from_attributes": True}
    title: str = Field(min_length=1)
    description: str = Field(min_length=1)
    value: int


class StatsUpdate(BaseModel):
    model_config = {"from_attributes": True}
    title: Optional[str] = Field(default=None, min_length=1)
    description: Optional[str] = Field(default=None, min_length=1)
    value: Optional[int] = None


class StatsResponse(BaseModel):
    id: int
    title: Optional[str] = None
    description: Optional[str] = None
    value: Optional[int] = None

    model_config = ConfigDict(from_attributes=True)
