from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class ContractRule(Base):
    __tablename__ = "contract_rules"

    id = Column(Integer, primary_key=True, index=True)
    contractor_id = Column(Integer, ForeignKey("contractors.id"), nullable=False)
    kpi_name = Column(String, nullable=False)  # e.g., "violation_density"
    threshold = Column(Float, nullable=False)
    penalty = Column(Float, nullable=False)
