from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.citizen import submit_dispute
from app.schemas.dispute_evidence import DisputeEvidenceCreate, DisputeEvidenceResponse

router = APIRouter()

@router.post("/dispute", response_model=DisputeEvidenceResponse)
def submit_citizen_dispute(dispute: DisputeEvidenceCreate, db: Session = Depends(get_db)):
    """Submit citizen dispute evidence (rate-limited, enters ledger)."""
    return submit_dispute(db, dispute)

@router.get("/verify/{lot_id}", response_model=dict)
def verify_lot_occupancy(lot_id: int, db: Session = Depends(get_db)):
    """Allow citizens to verify published occupancy vs. ledger data."""
    # Mock: In reality, query ledger for actual occupancy
    published = 50  # From municipal API
    ledger_count = db.query(LedgerEntry).filter(LedgerEntry.event_type == "VEHICLE_ENTRY", LedgerEntry.related_id == lot_id).count()  # Simplified
    return {"published_occupancy": published, "ledger_occupancy": ledger_count}