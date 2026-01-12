from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class SettlementSummary(Base):
    __tablename__ = "settlement_summaries"
    id = Column(Integer, primary_key=True, index=True)
    contractor_id = Column(Integer, ForeignKey("contractors.id"), nullable=False)
    period_start = Column(DateTime, nullable=False)
    period_end = Column(DateTime, nullable=False)
    revenue_share = Column(Float, nullable=False)
    penalties = Column(Float, nullable=False)
    net_payment = Column(Float, nullable=False)
    status = Column(String, nullable=False)