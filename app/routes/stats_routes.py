from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.utils.auth import get_current_user, oauth2_scheme

# Import models
from app.models.patient import Patient
from app.models.bed import Bed
from app.models.admission import Admission
from app.models.user import User

stats_router = APIRouter()

@stats_router.get("/stats/summary")
def get_stats_summary(
    db: Session = Depends(get_db),
    _: str = Depends(oauth2_scheme),
    current_user: User = Depends(get_current_user),
) -> dict:
    """Return aggregate counts for dashboard overview.

    The response includes:
    - total_patients: total number of patients in the system
    - total_beds: total number of beds configured
    - occupied_beds: number of beds currently marked as occupied
    - active_admissions: number of admissions without a discharge date
    """
    # Total patients
    total_patients = db.query(func.count(Patient.patient_id)).scalar() or 0

    # Total beds and occupied beds
    total_beds = db.query(func.count(Bed.bed_id)).scalar() or 0
    occupied_beds = (
        db.query(func.count(Bed.bed_id))
        .filter(Bed.is_occupied == True)  # noqa: E712
        .scalar()
        or 0
    )

    # Active admissions (no discharge_date)
    active_admissions = (
        db.query(func.count(Admission.admission_id))
        .filter(Admission.discharge_date == None)  # noqa: E711
        .scalar()
        or 0
    )

    return {
        "total_patients": total_patients,
        "total_beds": total_beds,
        "occupied_beds": occupied_beds,
        "active_admissions": active_admissions,
    }
