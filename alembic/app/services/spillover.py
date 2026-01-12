from sqlalchemy.orm import Session
from app.models import SpilloverEvent

def aggregate_spillover_heatmap(db: Session, lot_id: int):
    events = db.query(SpilloverEvent).filter(SpilloverEvent.parking_lot_id == lot_id).all()
    return [{"lat": e.latitude, "lng": e.longitude, "type": e.event_type} for e in events]