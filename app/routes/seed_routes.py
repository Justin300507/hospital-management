from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from datetime import datetime, date

from app.database import get_db
from app.models.user import User
from app.models.patient import Patient
from app.models.bed import Bed
from app.models.admission import Admission
from app.utils.auth import get_password_hash, oauth2_scheme

seed_router = APIRouter()

@seed_router.post("/seed", status_code=status.HTTP_201_CREATED)
def seed_data(db: Session = Depends(get_db), token: str = Depends(oauth2_scheme)):
    """Populate the database with demo data for users, patients, beds, and admissions.
    This endpoint is protected; a valid JWT must be provided.
    """
    # --- Users ---
    users = [
        {"username": "alexchen", "email": "alex.chen@example.com", "display_name": "Alex Chen", "password": "Password123"},
        {"username": "mariagarcia", "email": "maria.garcia@example.com", "display_name": "Maria Garcia", "password": "Password123"},
        {"username": "jameskim", "email": "james.kim@example.com", "display_name": "James Kim", "password": "Password123"},
        {"username": "lindawong", "email": "linda.wong@example.com", "display_name": "Linda Wong", "password": "Password123"},
        {"username": "robertlee", "email": "robert.lee@example.com", "display_name": "Robert Lee", "password": "Password123"},
    ]
    for u in users:
        existing = db.query(User).filter(User.email == u["email"]).first()
        if not existing:
            hashed = get_password_hash(u["password"])  # bcrypt hash
            user_obj = User(username=u["username"], email=u["email"], password_hash=hashed, hashed_password=hashed)
            db.add(user_obj)

    # --- Patients ---
    patients = [
        {"name": "John Doe", "dob": date(1980, 5, 21), "gender": "Male", "contact": "555-1234"},
        {"name": "Jane Smith", "dob": date(1992, 8, 14), "gender": "Female", "contact": "555-5678"},
        {"name": "Carlos Ruiz", "dob": date(1975, 3, 30), "gender": "Male", "contact": "555-8765"},
        {"name": "Aisha Khan", "dob": date(1988, 12, 5), "gender": "Female", "contact": "555-4321"},
        {"name": "Emily Zhang", "dob": date(2000, 1, 10), "gender": "Other", "contact": "555-0000"},
    ]
    for p in patients:
        existing = db.query(Patient).filter(Patient.name == p["name"]).first()
        if not existing:
            patient_obj = Patient(**{k: v for k, v in p.items() if k in Patient.__table__.columns.keys()})
            db.add(patient_obj)

    # --- Beds ---
    beds = [
        {"ward": "East Wing", "room_number": "101", "is_occupied": False},
        {"ward": "East Wing", "room_number": "102", "is_occupied": False},
        {"ward": "West Wing", "room_number": "201", "is_occupied": False},
        {"ward": "West Wing", "room_number": "202", "is_occupied": False},
        {"ward": "ICU", "room_number": "301", "is_occupied": False},
    ]
    for b in beds:
        existing = (
            db.query(Bed)
            .filter(Bed.ward == b["ward"], Bed.room_number == b["room_number"])
            .first()
        )
        if not existing:
            bed_obj = Bed(**{k: v for k, v in b.items() if k in Bed.__table__.columns.keys()}, is_occupied=False)
            db.add(bed_obj)

    # Commit basic records so IDs are available for admissions
    try:
        db.commit()
    except IntegrityError:
        db.rollback()

    # --- Admissions ---
    admissions = []
    # Helper to safely fetch IDs
    def get_patient(name: str):
        return db.query(Patient).filter(Patient.name == name).first()

    def get_bed(ward: str, room: str):
        return db.query(Bed).filter(Bed.ward == ward, Bed.room_number == room).first()

    patient1 = get_patient("John Doe")
    bed1 = get_bed("East Wing", "101")
    if patient1 and bed1:
        admissions.append({"patient_id": patient1.patient_id, "bed_id": bed1.bed_id, "admission_date": datetime.utcnow(), "discharge_date": None})

    patient2 = get_patient("Jane Smith")
    bed2 = get_bed("West Wing", "201")
    if patient2 and bed2:
        admissions.append({"patient_id": patient2.patient_id, "bed_id": bed2.bed_id, "admission_date": datetime.utcnow(), "discharge_date": None})

    patient3 = get_patient("Carlos Ruiz")
    bed3 = get_bed("ICU", "301")
    if patient3 and bed3:
        admissions.append({"patient_id": patient3.patient_id, "bed_id": bed3.bed_id, "admission_date": datetime.utcnow(), "discharge_date": None})

    patient4 = get_patient("Aisha Khan")
    if patient4 and bed1:
        admissions.append({"patient_id": patient4.patient_id, "bed_id": bed1.bed_id, "admission_date": datetime.utcnow(), "discharge_date": None})

    patient5 = get_patient("Emily Zhang")
    if patient5 and bed2:
        admissions.append({"patient_id": patient5.patient_id, "bed_id": bed2.bed_id, "admission_date": datetime.utcnow(), "discharge_date": None})

    for adm in admissions:
        existing = (
            db.query(Admission)
            .filter(
                Admission.patient_id == adm["patient_id"],
                Admission.bed_id == adm["bed_id"],
                Admission.admission_date == adm["admission_date"],
            )
            .first()
        )
        if not existing:
            admission_obj = Admission(**{k: v for k, v in adm.items() if k in Admission.__table__.columns.keys()}, admission_date=datetime.utcnow())
            db.add(admission_obj)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()

    return {"status": "seed completed"}
