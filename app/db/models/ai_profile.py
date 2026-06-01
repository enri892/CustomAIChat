from sqlalchemy import Column, Integer, String, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.db.base import Base


class AIProfile(Base):
    __tablename__ = "ai_profiles"

    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    role = Column(String, nullable=True)
    personality_type = Column(String, nullable=True)

    owner = relationship("User", backref="ai_profiles")
    customization = relationship(
        "AICustomization",
        uselist=False,
        back_populates="ai_profile",
        cascade="all, delete-orphan",
    )
