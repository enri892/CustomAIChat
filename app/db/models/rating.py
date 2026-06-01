from sqlalchemy import Column, Integer, ForeignKey, Float
from app.db.base import Base


class Rating(Base):
    __tablename__ = "ratings"

    id = Column(Integer, primary_key=True, index=True)
    ai_profile_id = Column(Integer, ForeignKey("ai_profiles.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    value = Column(Float, nullable=False)
