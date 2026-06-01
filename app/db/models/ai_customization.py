from sqlalchemy import Column, Integer, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.db.base import Base


class AICustomization(Base):
    __tablename__ = "ai_customizations"

    id = Column(Integer, primary_key=True, index=True)
    ai_profile_id = Column(Integer, ForeignKey("ai_profiles.id"), nullable=False)
    settings = Column(JSON, nullable=False)

    ai_profile = relationship("AIProfile", back_populates="customization")
