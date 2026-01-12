from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.evidence_packet import EvidencePacketResponse
from app.models import Violation

router = APIRouter()

@router.get("/packets/{violation_id}", response_model=EvidencePacketResponse)
def get_evidence_packet(violation_id: int, db: Session = Depends(get_db)):
    """Retrieve evidence packet for a violation (for dispute resolution)."""
    violation = db.query(Violation).filter(Violation.id == violation_id).first()
    if not violation:
        raise HTTPException(status_code=404, detail="Violation not found")
    return violation.evidence_packet