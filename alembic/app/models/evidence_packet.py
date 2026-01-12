from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class EvidencePacket(Base):
    __tablename__ = "evidence_packets"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, nullable=False)
    vehicle_hash = Column(String, nullable=False)  # Hashed plate
    snapshot_hash = Column(String, nullable=False)
    event_type = Column(String, nullable=False)
    parking_lot_id = Column(Integer, ForeignKey("parking_lots.id"), nullable=False)
    ledger_entry_id = Column(Integer, ForeignKey("ledger_entries.id"), nullable=False)

    ledger_entry = relationship("LedgerEntry")