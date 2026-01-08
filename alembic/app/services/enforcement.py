from sqlalchemy.orm import Session
from app.models import ParkingLot, VehicleEvent, Violation
from app.services.evidence import generate_evidence_hash
from datetime import datetime

def process_vehicle_event(db: Session, event: VehicleEvent):
    lot = db.query(ParkingLot).filter(ParkingLot.id == event.parking_lot_id).first()
    if not lot:
        raise ValueError("Parking lot not found")

    # Update vehicle count
    if event.event_type == "ENTRY":
        lot.current_vehicle_count += 1
    elif event.event_type == "EXIT":
        lot.current_vehicle_count = max(0, lot.current_vehicle_count - 1)
    lot.last_updated = datetime.utcnow()

    # Check for violation
    if lot.current_vehicle_count > lot.sanctioned_capacity and not lot.emergency_mode:
        hash_value = generate_evidence_hash(event.snapshot_path, event.timestamp, event.parking_lot_id)
        violation = Violation(
            parking_lot_id=event.parking_lot_id,
            timestamp=event.timestamp,
            evidence_hash=hash_value,
            vehicle_count_at_violation=lot.current_vehicle_count
        )
        db.add(violation)

    db.commit()