import openai

from app.core.config import settings
from app.services.prompt_builder import build_prompt

openai.api_key = settings.OPENAI_API_KEY


def generate_response(ai_profile, message: str) -> str:
    system_prompt = build_prompt(ai_profile)
    response = openai.ChatCompletion.create(
        model=settings.OPENAI_MODEL,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": message},
        ],
        temperature=0.8,
        max_tokens=500,
    )
    return response.choices[0].message["content"].strip()
