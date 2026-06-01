from app.db.models.ai_profile import AIProfile


def enrich_ai_profile(ai_profile: AIProfile) -> dict:
    customization = ai_profile.customization.settings if ai_profile.customization else {}
    return {
        "id": ai_profile.id,
        "owner_id": ai_profile.owner_id,
        "name": ai_profile.name,
        "description": ai_profile.description,
        "role": ai_profile.role,
        "personality_type": ai_profile.personality_type,
        "customization": customization,
    }
