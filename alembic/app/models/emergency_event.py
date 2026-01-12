from sqlalchemy import Column, Integer, String, DateTime, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class EmergencyEvent(Base):
    __tablename__ = "emergency_events"

    id = Column(Integer, primary_key=True, index=True)
    parking_lot_id = Column(Integer, ForeignKey("parking_lots.id"), nullable=False)
    event_type = Column(String, nullable=False)  # "START" or "END"
    timestamp = Column(DateTime, nullable=False)
    confidence_score = Column(Float, nullable=False)

    parking_lot = relationship("ParkingLot", back_populates="emergency_events")