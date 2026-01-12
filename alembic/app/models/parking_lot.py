from sqlalchemy import Column, Integer, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base
from datetime import datetime

class ParkingLot(Base):
    __tablename__ = "parking_lots"

    id = Column(Integer, primary_key=True, index=True)
    sanctioned_capacity = Column(Integer, nullable=False)
    contractor_id = Column(Integer, ForeignKey("contractors.id"), nullable=False)
    current_vehicle_count = Column(Integer, default=0)
    emergency_mode = Column(Boolean, default=False)
    last_updated = Column(DateTime, default=datetime.utcnow)

    contractor = relationship("Contractor", back_populates="parking_lots")
    vehicle_events = relationship("VehicleEvent", back_populates="parking_lot")
    emergency_events = relationship("EmergencyEvent", back_populates="parking_lot")
    violations = relationship("Violation", back_populates="parking_lot")