
from sqlalchemy import Column, Integer, String, Text, DateTime, JSON
from sqlalchemy.sql import func
from database import Base

class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(Integer, primary_key=True, index=True)
    listing = Column(Text, nullable=False)
    risk_score = Column(Integer, nullable=False)
    risk_level = Column(String(50), nullable=False)
    summary = Column(Text)
    findings = Column(JSON)
    recommendation = Column(Text)
    verification_steps = Column(JSON)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
