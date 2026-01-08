from pydantic import BaseModel
from datetime import datetime

class EmergencyEventCreate(BaseModel):
    parking_lot_id: int
    event_type: str  # "START" or "END"
    timestamp: datetime
    confidence_score: float