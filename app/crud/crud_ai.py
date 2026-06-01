from sqlalchemy.orm import Session

from app.db.models.ai_customization import AICustomization
from app.db.models.ai_profile import AIProfile
from app.schemas.ai import AIProfileCreate, AIProfileUpdate


def get_ai_profiles(db: Session, skip: int = 0, limit: int = 100) -> list[AIProfile]:
    return db.query(AIProfile).offset(skip).limit(limit).all()


def get_ai_profile(db: Session, ai_id: int) -> AIProfile | None:
    return db.query(AIProfile).filter(AIProfile.id == ai_id).first()


def create_ai_profile(db: Session, owner_id: int, profile_in: AIProfileCreate) -> AIProfile:
    ai_profile = AIProfile(
        owner_id=owner_id,
        name=profile_in.name,
        description=profile_in.description,
        role=profile_in.role,
        personality_type=profile_in.personality_type,
    )
    db.add(ai_profile)
    db.flush()
    customization = AICustomization(
        ai_profile_id=ai_profile.id,
        settings=profile_in.customization.settings,
    )
    db.add(customization)
    db.commit()
    db.refresh(ai_profile)
    return ai_profile


def update_ai_profile(db: Session, ai_profile: AIProfile, profile_in: AIProfileUpdate) -> AIProfile:
    if profile_in.name is not None:
        ai_profile.name = profile_in.name
    if profile_in.description is not None:
        ai_profile.description = profile_in.description
    if profile_in.role is not None:
        ai_profile.role = profile_in.role
    if profile_in.personality_type is not None:
        ai_profile.personality_type = profile_in.personality_type
    if profile_in.customization is not None:
        if ai_profile.customization is None:
            ai_profile.customization = AICustomization(
                ai_profile_id=ai_profile.id,
                settings=profile_in.customization.settings,
            )
            db.add(ai_profile.customization)
        else:
            ai_profile.customization.settings = profile_in.customization.settings
    db.commit()
    db.refresh(ai_profile)
    return ai_profile
