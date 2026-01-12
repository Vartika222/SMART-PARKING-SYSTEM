from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.dashboard import DashboardStats, ContractorScore
from app.models import ParkingLot, Violation, EmergencyEvent, LedgerEntry, DisputeEvidence  # NEW imports
from app.services.contractor import calculate_extended_score
from sqlalchemy import func

router = APIRouter()

@router.get("/dashboard/stats", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    total_lots = db.query(func.count(ParkingLot.id)).scalar()
    total_violations = db.query(func.count(Violation.id)).scalar()
    active_emergencies = db.query(func.count(ParkingLot.id)).filter(ParkingLot.emergency_mode == True).scalar()
    total_ledger_entries = db.query(func.count(LedgerEntry.id)).scalar()  # NEW
    active_disputes = db.query(func.count(DisputeEvidence.id)).scalar()   # NEW
    return DashboardStats(
        total_parking_lots=total_lots,
        total_violations=total_violations,
        active_emergencies=active_emergencies,
        total_ledger_entries=total_ledger_entries,  # NEW
        active_disputes=active_disputes            # NEW
    )

@router.get("/violations")
def get_violations(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    violations = db.query(Violation).offset(skip).limit(limit).all()
    return violations

@router.get("/contractor/{contractor_id}/score", response_model=ContractorScore)
def get_contractor_score(contractor_id: int, db: Session = Depends(get_db)):
    score_data = calculate_extended_score(db, contractor_id)  # MODIFIED: Now uses extended score
    return ContractorScore(**score_data)