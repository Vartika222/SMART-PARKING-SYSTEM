from pydantic import BaseModel
from datetime import datetime

class SettlementSummaryResponse(BaseModel):
    id: int
    contractor_id: int
    period_start: datetime
    period_end: datetime
    revenue_share: float
    penalties: float
    net_payment: float
    status: str

    class Config:
        orm_mode = True