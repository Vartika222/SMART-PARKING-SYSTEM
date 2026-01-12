from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models import Contractor, Violation, EmergencyEvent
from datetime import datetime, timedelta

def calculate_contractor_score(db: Session, contractor_id: int) -> dict:
    # Existing logic...
    total_violations = db.query(func.count(Violation.id)).join(Violation.parking_lot).filter(
        ParkingLot.contractor_id == contractor_id
    ).scalar()
    thirty_days_ago = datetime.utcnow() - timedelta(days=30)
    recent_violations = db.query(func.count(Violation.id)).join(Violation.parking_lot).filter(
        ParkingLot.contractor_id == contractor_id, Violation.timestamp >= thirty_days_ago
    ).scalar()
    violation_frequency = recent_violations / 30.0 if recent_violations else 0
    misuse_count = db.query(func.count(EmergencyEvent.id)).join(EmergencyEvent.parking_lot).filter(
        ParkingLot.contractor_id == contractor_id,
        EmergencyEvent.confidence_score < 0.8
    ).scalar()
    score = max(0, 100 - (total_violations * 2) - (violation_frequency * 5) - (misuse_count * 10))
    return {
        "contractor_id": contractor_id,
        "score": score,
        "total_violations": total_violations,
        "violation_frequency": violation_frequency,
        "emergency_misuse_count": misuse_count
    }

def calculate_extended_score(db: Session, contractor_id: int) -> dict:
    base = calculate_contractor_score(db, contractor_id)
    # NEW: Calculate extended KPIs from new tables
    contractor = db.query(Contractor).filter(Contractor.id == contractor_id).first()
    violation_density = contractor.violation_density  # Pre-calculated or queried
    dispute_ratio = contractor.dispute_ratio
    tamper_flag_frequency = contractor.tamper_flag_frequency
    return {**base, "violation_density": violation_density, "dispute_ratio": dispute_ratio, "tamper_flag_frequency": tamper_flag_frequency}