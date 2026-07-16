from sqlalchemy import Column, Integer, String, Date, DateTime, func
from app.database import Base

class Patient(Base):
    __tablename__ = "patient"
    __table_args__ = {"extend_existing": True}

    patient_id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=True)
    dob = Column(Date, nullable=True)
    gender = Column(String(50), nullable=True)
    contact = Column(String(255), nullable=True)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)

    @property
    def admissions(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None:
            return []
        from app.models.admission import Admission
        return _sess.query(Admission).filter(Admission.patient_id == self.id).all()

