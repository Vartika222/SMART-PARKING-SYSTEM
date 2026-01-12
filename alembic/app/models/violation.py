from sqlalchemy import Column, Integer, DateTime, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Violation(Base):
    __tablename__ = "violations"

    id = Column(Integer, primary_key=True, index=True)
    parking_lot_id = Column(Integer, ForeignKey("parking_lots.id"), nullable=False)
    timestamp = Column(DateTime, nullable=False)
    evidence_hash = Column(String, nullable=False)  # SHA-256 hash
    vehicle_count_at_violation = Column(Integer, nullable=False)
    evidence_packet_id = Column(Integer, ForeignKey("evidence_packets.id"), nullable=False)
    parking_lot = relationship("ParkingLot", back_populates="violations")
    evidence_packet = relationship("EvidencePacket")