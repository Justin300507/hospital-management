from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func
from app.database import Base

class Admission(Base):
    __tablename__ = "admissions"
    __table_args__ = {"extend_existing": True}

    admission_id = Column(Integer, primary_key=True, nullable=False)
    patient_id = Column(Integer, ForeignKey("patient.patient_id"), nullable=False)
    bed_id = Column(Integer, ForeignKey("bed.bed_id"), nullable=False)
    admission_date = Column(DateTime, nullable=False)
    discharge_date = Column(DateTime, nullable=True)
    diagnosis = Column(String(500), nullable=True)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)

    @property
    def id(self):
        return self.admission_id

    @property
    def bed(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None or self.bed_id is None:
            return None
        from app.models.bed import Bed
        return _sess.query(Bed).get(self.bed_id)

    @property
    def patient(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None or self.patient_id is None:
            return None
        from app.models.patient import Patient
        return _sess.query(Patient).get(self.patient_id)
