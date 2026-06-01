from app.db.models.ai_profile import AIProfile


def build_prompt(ai_profile: AIProfile) -> str:
    customization = ai_profile.customization.settings if ai_profile.customization else {}
    tone = customization.get("tone", "neutral")
    style = customization.get("style", "claro y directo")
    persona = customization.get("persona", "una IA servicial")
    instructions = customization.get("instructions", "Responde con respeto y claridad.")

    prompt = (
        f"Eres {persona}. "
        f"Tu rol es: {ai_profile.role or 'asistente'}. "
        f"Tu personalidad es: {ai_profile.personality_type or 'neutra'}. "
        f"Tu tono debe ser {tone} y tu estilo {style}. "
        f"Reglas adicionales: {instructions}. "
        f"Contexto adicional de la IA: {ai_profile.description or 'sin descripción adicional'}. "
        f"Responde atendiendo la personalidad y las reglas de la IA."
    )

    return prompt
