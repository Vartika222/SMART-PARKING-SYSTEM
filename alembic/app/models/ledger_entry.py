from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class LedgerEntry(Base):
    __tablename__ = "ledger_entries"

    id = Column(Integer, primary_key=True, index=True)
    event_type = Column(String, nullable=False)
    data_hash = Column(String, nullable=False)
    previous_hash = Column(String, nullable=False)
    timestamp = Column(DateTime, nullable=False)
    merkle_root = Column(String, nullable=False)
    signature = Column(Text, nullable=False)
    related_id = Column(Integer, nullable=True)