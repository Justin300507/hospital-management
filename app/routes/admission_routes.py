from fastapi import APIRouter, Depends, HTTPException, Query, Path
from sqlalchemy.orm import Session
from datetime import datetime
from typing import Optional, Any

from app.database import get_db
from app.utils.auth import get_current_user
from app.models.admission import Admission
from app.models.patient import Patient
from app.models.bed import Bed
from app.schemas.admission import AdmissionCreate, AdmissionUpdate, AdmissionResponse

admission_router = APIRouter()

@admission_router.get("/admissions", response_model=dict)
def list_admissions(
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    patient_id: Optional[int] = Query(None),
    bed_id: Optional[int] = Query(None),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    query = db.query(Admission)
    if patient_id is not None:
        query = query.filter(Admission.patient_id == patient_id)
    if bed_id is not None:
        query = query.filter(Admission.bed_id == bed_id)
    total = query.count()
    admissions = query.offset(offset).limit(limit).all()
    items = [AdmissionResponse.model_validate(a, from_attributes=True).model_dump() for a in admissions]
    return {"items": items, "total": total}

@admission_router.get("/admissions/{admission_id}", response_model=AdmissionResponse)
def get_admission(
    admission_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    admission = db.query(Admission).filter(Admission.admission_id == admission_id).first()
    if not admission:
        raise HTTPException(status_code=404, detail="Not found")
    return AdmissionResponse.model_validate(admission, from_attributes=True)

@admission_router.post("/admissions", response_model=AdmissionResponse, status_code=201)
def create_admission(
    admission_in: AdmissionCreate,
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    patient = db.query(Patient).filter(Patient.patient_id == admission_in.patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    bed = db.query(Bed).filter(Bed.bed_id == admission_in.bed_id).first()
    if not bed:
        raise HTTPException(status_code=404, detail="Bed not found")
    if getattr(bed, "is_occupied", False):
        raise HTTPException(status_code=400, detail="Bed is already occupied")
    bed.is_occupied = True
    admission = Admission(
        patient_id=admission_in.patient_id,
        bed_id=admission_in.bed_id,
        diagnosis=admission_in.diagnosis,
        admission_date=admission_in.admission_date,
    )
    db.add(bed)
    db.add(admission)
    db.commit()
    db.refresh(admission)
    return AdmissionResponse.model_validate(admission, from_attributes=True)

@admission_router.put("/admissions/{admission_id}", response_model=AdmissionResponse)
def replace_admission(
    admission_in: AdmissionCreate,
    admission_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    admission = db.query(Admission).filter(Admission.admission_id == admission_id).first()
    if not admission:
        raise HTTPException(status_code=404, detail="Not found")
    patient = db.query(Patient).filter(Patient.patient_id == admission_in.patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    new_bed = db.query(Bed).filter(Bed.bed_id == admission_in.bed_id).first()
    if not new_bed:
        raise HTTPException(status_code=404, detail="Bed not found")
    if getattr(new_bed, "is_occupied", False) and new_bed.bed_id != admission.bed_id:
        raise HTTPException(status_code=400, detail="Bed is already occupied")
    old_bed = db.query(Bed).filter(Bed.bed_id == admission.bed_id).first()
    if old_bed and old_bed.bed_id != new_bed.bed_id:
        old_bed.is_occupied = False
        db.add(old_bed)
    new_bed.is_occupied = True
    db.add(new_bed)
    admission.patient_id = admission_in.patient_id
    admission.bed_id = admission_in.bed_id
    admission.diagnosis = admission_in.diagnosis
    if admission_in.admission_date is not None:
        admission.admission_date = admission_in.admission_date
    db.add(admission)
    db.commit()
    db.refresh(admission)
    return AdmissionResponse.model_validate(admission, from_attributes=True)

@admission_router.patch("/admissions/{admission_id}", response_model=AdmissionResponse)
def discharge_admission(
    admission_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    admission = db.query(Admission).filter(Admission.admission_id == admission_id).first()
    if not admission:
        raise HTTPException(status_code=404, detail="Not found")
    if admission.discharge_date is not None:
        raise HTTPException(status_code=400, detail="Admission already discharged")
    admission.discharge_date = datetime.utcnow()
    bed = db.query(Bed).filter(Bed.bed_id == admission.bed_id).first()
    if bed:
        bed.is_occupied = False
        db.add(bed)
    db.add(admission)
    db.commit()
    db.refresh(admission)
    return AdmissionResponse.model_validate(admission, from_attributes=True)

@admission_router.delete("/admissions/{admission_id}", status_code=204)
def delete_admission(
    admission_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    admission = db.query(Admission).filter(Admission.admission_id == admission_id).first()
    if not admission:
        raise HTTPException(status_code=404, detail="Not found")
    bed = db.query(Bed).filter(Bed.bed_id == admission.bed_id).first()
    if bed:
        bed.is_occupied = False
        db.add(bed)
    db.delete(admission)
    db.commit()
    return None