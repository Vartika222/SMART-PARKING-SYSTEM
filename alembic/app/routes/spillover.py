from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.spillover import aggregate_spillover_heatmap
from app.schemas.spillover_event import SpilloverEventCreate, SpilloverEventResponse
from app.models import SpilloverEvent

router = APIRouter()

@router.post("/ingest/spillover-event", response_model=SpilloverEventResponse)
def ingest_spillover_event(event: SpilloverEventCreate, db: Session = Depends(get_db)):
    """Ingest spillover event from ML (e.g., illegal parking)."""
    db_event = SpilloverEvent(**event.dict())
    db.add(db_event)
    db.commit()
    return db_event

@router.get("/heatmap/{lot_id}", response_model=list[dict])
def get_spillover_heatmap(lot_id: int, db: Session = Depends(get_db)):
    """Get aggregated heatmap data for spillover events."""
    return aggregate_spillover_heatmap(db, lot_id)