from pydantic import BaseModel
from datetime import datetime

class DisputeEvidenceCreate(BaseModel):
    citizen_id: str
    parking_lot_id: int
    claimed_occupancy: int
    evidence_description: str
    timestamp: datetime

class DisputeEvidenceResponse(BaseModel):
    id: int
    citizen_id: str
    parking_lot_id: int
    claimed_occupancy: int
    evidence_description: str
    timestamp: datetime

    class Config:
        orm_mode = True