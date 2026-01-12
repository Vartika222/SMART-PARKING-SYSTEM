from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.contractor import calculate_extended_score
from app.services.reconciliation import generate_settlement
from app.schemas.settlement_summary import SettlementSummaryResponse
from app.schemas.contract_rule import ContractRuleCreate, ContractRuleResponse
from app.models import ContractRule
from datetime import datetime

router = APIRouter()

@router.get("/{contractor_id}/performance", response_model=dict)
def get_contractor_performance(contractor_id: int, db: Session = Depends(get_db)):
    """Get extended contractor KPIs and score."""
    return calculate_extended_score(db, contractor_id)

@router.post("/rules", response_model=ContractRuleResponse)
def create_contract_rule(rule: ContractRuleCreate, db: Session = Depends(get_db)):
    """Create a new contract rule for KPIs."""
    db_rule = ContractRule(**rule.dict())
    db.add(db_rule)
    db.commit()
    return db_rule

@router.post("/{contractor_id}/settlement", response_model=SettlementSummaryResponse)
def generate_contractor_settlement(contractor_id: int, period_start: datetime, period_end: datetime, db: Session = Depends(get_db)):
    """Generate automated settlement summary."""
    return generate_settlement(db, contractor_id, period_start, period_end)