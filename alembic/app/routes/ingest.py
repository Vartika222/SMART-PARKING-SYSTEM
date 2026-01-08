from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.vehicle_event import VehicleEventCreate
from app.schemas.emergency_event import EmergencyEventCreate
from app.models.vehicle_event import VehicleEvent
from app.models.emergency_event import EmergencyEvent
from app.services.enforcement import process_vehicle_event
from app.services.emergency import process_emergency_event

router = APIRouter()

@router.post("/vehicle-event")
def ingest_vehicle_event(event: VehicleEventCreate, db: Session = Depends(get_db)):
    db_event = VehicleEvent(**event.dict())
    db.add(db_event)
    db.commit()
    process_vehicle_event(db, db_event)
    return {"message": "Vehicle event ingested"}

@router.post("/emergency-event")
def ingest_emergency_event(event: EmergencyEventCreate, db: Session = Depends(get_db)):
    db_event = EmergencyEvent(**event.dict())
    db.add(db_event)
    db.commit()
    process_emergency_event(db, db_event)
    return {"message": "Emergency event ingested"}