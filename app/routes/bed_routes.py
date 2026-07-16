from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy.orm import Session
from typing import Optional, Any

from app.database import get_db
from app.models.bed import Bed
from app.utils.auth import get_current_user
from app.schemas.bed import BedCreate, BedRead
from app.schemas.bed import BedResponse

bed_router = APIRouter()

@bed_router.get("/beds", response_model=dict)
def list_beds(
    search: Optional[str] = Query(None),
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    query = db.query(Bed)
    if search:
        query = query.filter(Bed.ward.ilike(f"%{search}%"))
    total = query.count()
    beds = query.offset(offset).limit(limit).all()
    beds = [BedResponse.model_validate(x, from_attributes=True) for x in beds]
    return {"items": beds, "total": total}

@bed_router.get("/beds/{bed_id}", response_model=BedRead)
def get_bed(
    bed_id: int,
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    bed = db.query(Bed).filter(Bed.bed_id == bed_id).first()
    if not bed:
        raise HTTPException(status_code=404, detail="Not found")
    return bed

@bed_router.post("/beds", status_code=status.HTTP_201_CREATED, response_model=BedRead)
def create_bed(
    bed_in: BedCreate,
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    bed = Bed(**{k: v for k, v in bed_in.dict().items() if k in Bed.__table__.columns.keys() and k not in {'is_occupied'}}, is_occupied=False)
    db.add(bed)
    db.commit()
    db.refresh(bed)
    return bed

@bed_router.put("/beds/{bed_id}", response_model=BedRead)
def update_bed(
    bed_in: BedCreate,
    bed_id: int,
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    bed = db.query(Bed).filter(Bed.bed_id == bed_id).first()
    if not bed:
        raise HTTPException(status_code=404, detail="Not found")
    for field, value in bed_in.model_dump().items():
        setattr(bed, field, value)
    db.commit()
    db.refresh(bed)
    return bed

@bed_router.delete("/beds/{bed_id}")
def delete_bed(
    bed_id: int,
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    bed = db.query(Bed).filter(Bed.bed_id == bed_id).first()
    if not bed:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(bed)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
