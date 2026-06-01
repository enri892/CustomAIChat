from sqlalchemy.orm import Session

from app.db.models.conversation import Conversation
from app.db.models.rating import Rating


def create_conversation(db: Session, ai_profile_id: int, user_id: int, question: str, answer: str) -> Conversation:
    conversation = Conversation(
        ai_profile_id=ai_profile_id,
        user_id=user_id,
        question=question,
        answer=answer,
    )
    db.add(conversation)
    db.commit()
    db.refresh(conversation)
    return conversation


def create_rating(db: Session, ai_profile_id: int, user_id: int, value: float) -> Rating:
    rating = Rating(
        ai_profile_id=ai_profile_id,
        user_id=user_id,
        value=value,
    )
    db.add(rating)
    db.commit()
    db.refresh(rating)
    return rating
