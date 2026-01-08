import hashlib
from datetime import datetime

def generate_evidence_hash(snapshot_path: str, timestamp: datetime, parking_lot_id: int) -> str:
    data = f"{snapshot_path}{timestamp.isoformat()}{parking_lot_id}"
    return hashlib.sha256(data.encode()).hexdigest()