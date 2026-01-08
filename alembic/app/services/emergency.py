from sqlalchemy.orm import Session
from app.models import ParkingLot, EmergencyEvent
from datetime import datetime

def process_emergency_event(db: Session, event: EmergencyEvent):
    lot = db.query(ParkingLot).filter(ParkingLot.id == event.parking_lot_id).first()
    if not lot:
        raise ValueError("Parking lot not found")

    if event.event_type == "START":
        lot.emergency_mode = True
    elif event.event_type == "END":
        lot.emergency_mode = False
    lot.last_updated = datetime.utcnow()

    db.commit()