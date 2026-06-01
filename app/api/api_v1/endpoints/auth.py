from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_db
from app.crud.crud_user import authenticate_user, create_user, get_user_by_email
from app.schemas.token import Token
from app.schemas.user import UserCreate, UserLogin, UserRead
from app.core.security import create_access_token
from sqlalchemy.orm import Session

router = APIRouter()


@router.post("/register", response_model=UserRead)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    existing_user = get_user_by_email(db, email=user_in.email)
    if existing_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="El correo ya está registrado")
    user = create_user(db, user_in=user_in)
    return user


@router.post("/login", response_model=Token)
def login(user_in: UserLogin, db: Session = Depends(get_db)):
    user = authenticate_user(db, email=user_in.email, password=user_in.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Correo o contraseña incorrectos")
    access_token = create_access_token(data={"sub": user.id})
    return {"access_token": access_token, "token_type": "bearer"}
