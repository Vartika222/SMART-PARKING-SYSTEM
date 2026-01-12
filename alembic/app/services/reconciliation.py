from sqlalchemy.orm import Session
from app.models import SettlementSummary, LedgerEntry
from datetime import datetime

def generate_settlement(db: Session, contractor_id: int, period_start: datetime, period_end: datetime):
    # Mock calculation from ledger (in reality, aggregate revenue from entries)
    revenue_entries = db.query(LedgerEntry).filter(
        LedgerEntry.event_type == "VEHICLE_ENTRY",
        LedgerEntry.timestamp.between(period_start, period_end)
    ).count() * 10  # Mock revenue per entry
    penalties = db.query(SettlementSummary).filter(
        SettlementSummary.contractor_id == contractor_id,
        SettlementSummary.period_end <= period_end
    ).with_entities(func.sum(SettlementSummary.penalties)).scalar() or 0
    net_payment = revenue_entries - penalties
    summary = SettlementSummary(
        contractor_id=contractor_id,
        period_start=period_start,
        period_end=period_end,
        revenue_share=revenue_entries,
        penalties=penalties,
        net_payment=net_payment,
        status="PENDING"
    )
    db.add(summary)
    db.commit()
    return summary