from pydantic import BaseModel
from datetime import datetime

class LedgerEntryResponse(BaseModel):
    id: int
    event_type: str
    data_hash: str
    previous_hash: str
    merkle_root: str
    timestamp: datetime
    signature: str

    class Config:
        orm_mode = True