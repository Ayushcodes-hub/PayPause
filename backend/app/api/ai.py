import logging

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field, field_validator

from app.core.auth import AuthenticatedUser, get_current_user
from app.services.ai.groq_provider import (
    AIProviderNotConfigured,
    AIProviderUnavailable,
    get_ai_provider,
)

logger = logging.getLogger("paypause.api.ai")
router = APIRouter(prefix="/api/ai", tags=["AI Assistant"])


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=4000)

    @field_validator("message")
    @classmethod
    def validate_message(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Message cannot be empty.")
        return cleaned


@router.post("/chat")
async def chat(
    payload: ChatRequest,
    current_user: AuthenticatedUser = Depends(get_current_user),
):
    """Authenticated financial education assistant; does not access bank accounts."""
    try:
        provider = get_ai_provider()
        reply = await provider.generate_text(
            system_prompt=(
                "You are PayPause, a careful financial education assistant for "
                "Indian consumers. Explain payment statuses, UPI safety, refunds, "
                "subscriptions, budgeting concepts and bill terminology in clear "
                "language. Never claim to access a bank account or execute a payment. "
                "Never ask for or repeat UPI PINs, OTPs, CVVs, passwords or full card "
                "details. Do not invent RBI rules, legal deadlines, transaction facts "
                "or guaranteed outcomes. State uncertainty and recommend checking "
                "the user's bank or official provider for account-specific facts. "
                "You provide general information, not personalised financial advice."
            ),
            user_prompt=payload.message,
            temperature=0.2,
            max_tokens=900,
        )
        return {"reply": reply}

    except AIProviderNotConfigured:
        raise HTTPException(
            status_code=503,
            detail="AI assistant is not configured. Set AI_API_KEY and AI_MODEL on the backend.",
        )
    except AIProviderUnavailable:
        raise HTTPException(
            status_code=502,
            detail="The AI provider is temporarily unavailable. Please try again.",
        )
    except Exception:
        logger.exception("AI assistant request failed for an authenticated user")
        raise HTTPException(
            status_code=502,
            detail="The AI assistant could not complete this request.",
        )