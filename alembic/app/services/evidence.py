import hashlib
from datetime import datetime
from sqlalchemy.orm import Session
from app.models import EvidencePacket
from app.services.ledger import create_ledger_entry

def generate_evidence_hash(snapshot_path: str, timestamp: datetime, parking_lot_id: int) -> str:
    data = f"{snapshot_path}{timestamp.isoformat()}{parking_lot_id}"
    return hashlib.sha256(data.encode()).hexdigest()

def create_evidence_packet(db: Session, vehicle_plate: str, snapshot_path: str, event_type: str, parking_lot_id: int):
    # Create ledger entry first
    data = {"vehicle_plate": vehicle_plate, "snapshot_path": snapshot_path, "event_type": event_type, "parking_lot_id": parking_lot_id}
    ledger_entry = create_ledger_entry(db, "EVIDENCE_PACKET", data)
    
    vehicle_hash = hashlib.sha256(vehicle_plate.encode()).hexdigest()
    snapshot_hash = hashlib.sha256(snapshot_path.encode()).hexdigest()
    packet = EvidencePacket(
        timestamp=datetime.utcnow(),
        vehicle_hash=vehicle_hash,
        snapshot_hash=snapshot_hash,
        event_type=event_type,
        parking_lot_id=parking_lot_id,
        ledger_entry_id=ledger_entry.id
    )
    db.add(packet)
    db.commit()
    return packet