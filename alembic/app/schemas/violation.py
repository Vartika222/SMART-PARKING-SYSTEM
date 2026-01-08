from pydantic import BaseModel
from datetime import datetime

class ViolationResponse(BaseModel):
    id: int
    parking_lot_id: int
    timestamp: datetime
    evidence_hash: str
    vehicle_count_at_violation: int

    class Config:
        orm_mode = True