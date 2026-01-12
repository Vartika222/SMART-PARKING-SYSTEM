from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class DisputeEvidence(Base):
    __tablename__ = "dispute_evidences"

    id = Column(Integer, primary_key=True, index=True)
    citizen_id = Column(String, nullable=False)  # Anonymized
    parking_lot_id = Column(Integer, ForeignKey("parking_lots.id"), nullable=False)
    claimed_occupancy = Column(Integer, nullable=False)
    evidence_description = Column(Text, nullable=False)
    timestamp = Column(DateTime, nullable=False)
    ledger_entry_id = Column(Integer, ForeignKey("ledger_entries.id"), nullable=False)
