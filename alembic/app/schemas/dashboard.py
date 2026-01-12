from pydantic import BaseModel

class DashboardStats(BaseModel):
    total_parking_lots: int
    total_violations: int
    active_emergencies: int
    total_ledger_entries: int  # NEW
    active_disputes: int       # NEW

class ContractorScore(BaseModel):
    contractor_id: int
    score: float  # 0-100 scale
    total_violations: int
    violation_frequency: float  # per day
    emergency_misuse_count: int
    violation_density: float    # NEW
    dispute_ratio: float        # NEW
    tamper_flag_frequency: float  # NEW