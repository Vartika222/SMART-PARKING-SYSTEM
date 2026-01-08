from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models import Contractor, Violation, EmergencyEvent
from datetime import datetime, timedelta

def calculate_contractor_score(db: Session, contractor_id: int) -> dict:
    # Total violations
    total_violations = db.query(func.count(Violation.id)).join(Violation.parking_lot).filter(
        ParkingLot.contractor_id == contractor_id
    ).scalar()

    # Violation frequency (per day, last 30 days)
    thirty_days_ago = datetime.utcnow() - timedelta(days=30)
    recent_violations = db.query(func.count(Violation.id)).join(Violation.parking_lot).filter(
        ParkingLot.contractor_id == contractor_id, Violation.timestamp >= thirty_days_ago
    ).scalar()
    violation_frequency = recent_violations / 30.0 if recent_violations else 0

    # Emergency misuse: e.g., short duration or low confidence
    misuse_count = db.query(func.count(EmergencyEvent.id)).join(EmergencyEvent.parking_lot).filter(
        ParkingLot.contractor_id == contractor_id,
        EmergencyEvent.confidence_score < 0.8
    ).scalar()

    # Composite score (example formula: 100 - penalties)
    score = max(0, 100 - (total_violations * 2) - (violation_frequency * 5) - (misuse_count * 10))

    return {
        "contractor_id": contractor_id,
        "score": score,
        "total_violations": total_violations,
        "violation_frequency": violation_frequency,
        "emergency_misuse_count": misuse_count
    }