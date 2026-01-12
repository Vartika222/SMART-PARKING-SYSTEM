from pydantic import BaseModel
from datetime import datetime

class EvidencePacketResponse(BaseModel):
    id: int
    timestamp: datetime
    vehicle_hash: str
    snapshot_hash: str
    event_type: str
    parking_lot_id: int

    class Config:
        orm_mode = True