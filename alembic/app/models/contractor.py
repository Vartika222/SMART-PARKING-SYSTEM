from sqlalchemy import Column, Integer, String, Float
from sqlalchemy.orm import relationship
from app.database import Base

class Contractor(Base):
    __tablename__ = "contractors"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    violation_density = Column(Float, default=0.0)  # NEW: KPI - violations per unit area/time
    dispute_ratio = Column(Float, default=0.0)      # NEW: KPI - disputes per violation
    tamper_flag_frequency = Column(Float, default=0.0)  # NEW: KPI - ledger tamper flags

    parking_lots = relationship("ParkingLot", back_populates="contractor")
    contract_rules = relationship("ContractRule", back_populates="contractor")  # NEW
    settlement_summaries = relationship("SettlementSummary", back_populates="contractor")  # NEW