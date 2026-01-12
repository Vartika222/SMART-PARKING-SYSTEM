from pydantic import BaseModel

class ContractRuleCreate(BaseModel):
    contractor_id: int
    kpi_name: str
    threshold: float
    penalty: float

class ContractRuleResponse(BaseModel):
    id: int
    contractor_id: int
    kpi_name: str
    threshold: float
    penalty: float

    class Config:
        orm_mode = True