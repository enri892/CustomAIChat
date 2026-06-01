from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db, get_current_user
from app.crud.crud_ai import get_ai_profile
from app.crud.crud_interaction import create_conversation
from app.schemas.interaction import ChatRequest, ChatResponse
from app.services.ai_runner import generate_response
from app.db.models.user import User

router = APIRouter()


@router.post("/{ai_id}", response_model=ChatResponse)
def chat_with_ai(ai_id: int, request: ChatRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    profile = get_ai_profile(db, ai_id=ai_id)
    if not profile:
        raise HTTPException(status_code=404, detail="IA no encontrada")
    answer = generate_response(profile, request.message)
    create_conversation(db, ai_profile_id=profile.id, user_id=current_user.id, question=request.message, answer=answer)
    return ChatResponse(answer=answer)
