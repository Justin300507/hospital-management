from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Bed(Base):
    __tablename__ = "bed"
    __table_args__ = {"extend_existing": True}

    bed_id = Column(Integer, primary_key=True, nullable=False)
    ward = Column(String(100), nullable=True)
    room_number = Column(String(50), nullable=True)
    is_occupied = Column(Boolean, nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)
