from pydantic import BaseModel


class AICustomizationBase(BaseModel):
    settings: dict


class AIProfileBase(BaseModel):
    name: str
    description: str | None = None
    role: str | None = None
    personality_type: str | None = None


class AIProfileCreate(AIProfileBase):
    customization: AICustomizationBase


class AIProfileUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    role: str | None = None
    personality_type: str | None = None
    customization: AICustomizationBase | None = None


class AIProfileRead(AIProfileBase):
    id: int
    owner_id: int
    customization: dict | None = None

    class Config:
        orm_mode = True
