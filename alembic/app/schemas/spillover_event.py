from pydantic import BaseModel
from datetime import datetime

class SpilloverEventCreate(BaseModel):
    parking_lot_id: int
    latitude: float
    longitude: float
    event_type: str  # "ILLEGAL_PARKING" or "QUEUE"
    timestamp: datetime

class SpilloverEventResponse(BaseModel):
    id: int
    parking_lot_id: int
    latitude: float
    longitude: float
    event_type: str
    timestamp: datetime

    class Config:
        orm_mode = True