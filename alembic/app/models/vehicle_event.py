from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class VehicleEvent(Base):
    __tablename__ = "vehicle_events"

    id = Column(Integer, primary_key=True, index=True)
    parking_lot_id = Column(Integer, ForeignKey("parking_lots.id"), nullable=False)
    event_type = Column(String, nullable=False)  # "ENTRY" or "EXIT"
    timestamp = Column(DateTime, nullable=False)
    snapshot_path = Column(String, nullable=False)

    parking_lot = relationship("ParkingLot", back_populates="vehicle_events")