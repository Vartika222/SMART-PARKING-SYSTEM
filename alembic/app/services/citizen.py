from sqlalchemy.orm import Session
from app.models import DisputeEvidence
from app.services.ledger import create_ledger_entry
from fastapi import HTTPException

# Mock rate limiting (use Redis in production)
rate_limits = {}

def rate_limited(citizen_id: str) -> bool:
    now = datetime.utcnow().timestamp()
    if citizen_id in rate_limits and now - rate_limits[citizen_id] < 3600:  # 1 hour
        return True
    rate_limits[citizen_id] = now
    return False

def submit_dispute(db: Session, dispute: DisputeEvidenceCreate):
    if rate_limited(dispute.citizen_id):
        raise HTTPException(status_code=429, detail="Rate limited")
    ledger_entry = create_ledger_entry(db, "DISPUTE", dispute.dict())
    db_dispute = DisputeEvidence(**dispute.dict(), ledger_entry_id=ledger_entry.id)
    db.add(db_dispute)
    db.commit()
    return db_dispute