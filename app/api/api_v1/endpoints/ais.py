from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_db, get_current_user
from app.crud.crud_ai import create_ai_profile, get_ai_profile, get_ai_profiles, update_ai_profile
from app.schemas.ai import AIProfileCreate, AIProfileRead, AIProfileUpdate
from app.db.models.user import User
from app.db.models.ai_profile import AIProfile

router = APIRouter()


@router.get("/", response_model=list[AIProfileRead])
def list_ai_profiles(skip: int = 0, limit: int = 50, db: Session = Depends(get_db)):
    profiles = get_ai_profiles(db, skip=skip, limit=limit)
    return [
        AIProfileRead(
            id=profile.id,
            owner_id=profile.owner_id,
            name=profile.name,
            description=profile.description,
            role=profile.role,
            personality_type=profile.personality_type,
            customization=profile.customization.settings if profile.customization else {},
        )
        for profile in profiles
    ]


@router.post("/", response_model=AIProfileRead, status_code=status.HTTP_201_CREATED)
def create_ai(profile_in: AIProfileCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    profile = create_ai_profile(db, owner_id=current_user.id, profile_in=profile_in)
    return AIProfileRead(
        id=profile.id,
        owner_id=profile.owner_id,
        name=profile.name,
        description=profile.description,
        role=profile.role,
        personality_type=profile.personality_type,
        customization=profile.customization.settings if profile.customization else {},
    )


@router.get("/{ai_id}", response_model=AIProfileRead)
def get_ai(ai_id: int, db: Session = Depends(get_db)):
    profile = get_ai_profile(db, ai_id=ai_id)
    if not profile:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="IA no encontrada")
    return AIProfileRead(
        id=profile.id,
        owner_id=profile.owner_id,
        name=profile.name,
        description=profile.description,
        role=profile.role,
        personality_type=profile.personality_type,
        customization=profile.customization.settings if profile.customization else {},
    )


@router.put("/{ai_id}", response_model=AIProfileRead)
def update_ai(ai_id: int, profile_in: AIProfileUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    profile = get_ai_profile(db, ai_id=ai_id)
    if not profile:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="IA no encontrada")
    if profile.owner_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No tienes permisos para editar esta IA")
    updated_profile = update_ai_profile(db, ai_profile=profile, profile_in=profile_in)
    return AIProfileRead(
        id=updated_profile.id,
        owner_id=updated_profile.owner_id,
        name=updated_profile.name,
        description=updated_profile.description,
        role=updated_profile.role,
        personality_type=updated_profile.personality_type,
        customization=updated_profile.customization.settings if updated_profile.customization else {},
    )
