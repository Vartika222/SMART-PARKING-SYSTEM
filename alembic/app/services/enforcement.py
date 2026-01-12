from sqlalchemy.orm import Session
from app.models import ParkingLot, VehicleEvent, Violation
from app.services.evidence import create_evidence_packet
from app.services.ledger import create_ledger_entry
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

    # Create ledger entry for the event
    data = {"parking_lot_id": event.parking_lot_id, "event_type": event.event_type, "timestamp": event.timestamp.isoformat(), "snapshot_path": event.snapshot_path}
    ledger_entry = create_ledger_entry(db, "VEHICLE_EVENT", data)

    # Check for violation
    if lot.current_vehicle_count > lot.sanctioned_capacity and not lot.emergency_mode:
        # Create evidence packet (includes ledger link)
        packet = create_evidence_packet(db, "unknown_plate", event.snapshot_path, event.event_type, event.parking_lot_id)  # Vehicle plate mocked; in reality, from ML
        violation = Violation(
            parking_lot_id=event.parking_lot_id,
            timestamp=event.timestamp,
            evidence_hash=packet.snapshot_hash,  # Legacy hash, now supplemented
            vehicle_count_at_violation=lot.current_vehicle_count,
            evidence_packet_id=packet.id  # NEW: Link to full packet
        )
        db.add(violation)
        # Optionally, create another ledger entry for violation
        violation_data = {"violation_id": violation.id, "parking_lot_id": event.parking_lot_id, "timestamp": event.timestamp.isoformat()}
        create_ledger_entry(db, "VIOLATION", violation_data)

    db.commit()