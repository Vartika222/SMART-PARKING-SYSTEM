from pydantic import BaseModel
from datetime import datetime

class VehicleEventCreate(BaseModel):
    parking_lot_id: int
    event_type: str  # "ENTRY" or "EXIT"
    timestamp: datetime
    snapshot_path: str