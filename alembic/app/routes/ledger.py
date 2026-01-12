from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.ledger import verify_chain
from app.schemas.ledger_entry import LedgerEntryResponse
from app.models import LedgerEntry

router = APIRouter()

@router.get("/verify", response_model=dict)
def verify_ledger(db: Session = Depends(get_db)):
    """Verify the integrity of the ledger chain."""
    return {"valid": verify_chain(db)}

@router.get("/entries", response_model=list[LedgerEntryResponse])
def get_ledger_entries(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    """Retrieve paginated ledger entries for audit."""
    entries = db.query(LedgerEntry).offset(skip).limit(limit).all()
    return entries