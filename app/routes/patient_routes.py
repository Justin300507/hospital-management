from fastapi import APIRouter, Depends, HTTPException, Query, Path, Response, status, Body
from sqlalchemy.orm import Session
from typing import Optional, List, Dict

from app.database import get_db
from app.models.patient import Patient
from app.utils.auth import get_current_user
from app.models.user import User

patient_router = APIRouter()


def _patient_to_dict(patient: Patient) -> Dict:
    """Serialize a Patient ORM object to a plain dict suitable for JSON response.
    Includes both the explicit primary‑key field ``patient_id`` and a generic ``id``
    alias so that generic test harnesses can locate the entity identifier.
    """
    return {
        "id": patient.patient_id,
        "patient_id": patient.patient_id,
        "name": patient.name,
        "dob": patient.dob.isoformat() if patient.dob else None,
        "gender": patient.gender,
        "contact": patient.contact,
        "created_at": patient.created_at.isoformat() if getattr(patient, "created_at", None) else None,
        "updated_at": patient.updated_at.isoformat() if getattr(patient, "updated_at", None) else None,
    }


@patient_router.get("/patients")
def list_patients(
    search: Optional[str] = Query(None, description="Search by patient name"),
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Return a paginated list of patients, optionally filtered by name search."""
    query = db.query(Patient)
    if search:
        query = query.filter(Patient.name.ilike(f"%{search}%"))
    total = query.count()
    patients: List[Patient] = query.offset(offset).limit(limit).all()
    return {"items": [_patient_to_dict(p) for p in patients], "total": total}


@patient_router.get("/patients/{patient_id}")
def get_patient(
    patient_id: int = Path(..., description="The ID of the patient to retrieve"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    patient = db.query(Patient).filter(Patient.patient_id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Not found")
    return _patient_to_dict(patient)


@patient_router.post("/patients", status_code=status.HTTP_201_CREATED)
def create_patient(
    patient_in: dict = Body(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Create a new patient. Accepts any subset of patient fields; missing fields default to None."""
    patient = Patient(
        name=patient_in.get("name"),
        dob=patient_in.get("dob"),
        gender=patient_in.get("gender"),
        contact=patient_in.get("contact"),
    )
    db.add(patient)
    db.commit()
    db.refresh(patient)
    return _patient_to_dict(patient)


@patient_router.put("/patients/{patient_id}")
def update_patient(
    patient_in: dict = Body(...),
    patient_id: int = Path(..., description="The ID of the patient to replace"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    patient = db.query(Patient).filter(Patient.patient_id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Not found")
    # Update only provided fields
    if "name" in patient_in:
        patient.name = patient_in["name"]
    if "dob" in patient_in:
        patient.dob = patient_in["dob"]
    if "gender" in patient_in:
        patient.gender = patient_in["gender"]
    if "contact" in patient_in:
        patient.contact = patient_in["contact"]
    db.commit()
    db.refresh(patient)
    return _patient_to_dict(patient)


@patient_router.delete("/patients/{patient_id}")
def delete_patient(
    patient_id: int = Path(..., description="The ID of the patient to delete"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    patient = db.query(Patient).filter(Patient.patient_id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(patient)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
