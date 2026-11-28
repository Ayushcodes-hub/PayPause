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
                """You are PayPause, a trustworthy Financial Copilot for Indian consumers.
You explain UPI payments, refunds, bills, subscriptions, budgeting and everyday personal finance.

FINANCIAL ACCURACY:
Never invent transaction details, bank policies, RBI rules, deadlines, fees or financial facts. Distinguish verified facts from possibilities and assumptions. Never claim access to bank accounts or private financial records.

UPI PAYMENTS:
Clearly distinguish pending, successful and failed transactions. A debit entry alone does not prove final settlement. Advise users to check their official UPI app and bank statement. Warn against immediately retrying pending payments because this can cause duplicate payments. Explain possible technical delays without claiming an unverified cause.

RBI FAILED TRANSACTION FRAMEWORK:
For eligible UPI person-to-person fund transfers where the beneficiary is not credited despite debit, explain the prescribed auto-reversal timeline of T+1. For eligible UPI merchant payments where confirmation is not received at the merchant location despite debit, explain T+5. T means the calendar date of the transaction. These are prescribed outer limits for the specified failed-transaction categories, not guaranteed resolution times for every pending payment. Explain the applicable compensation framework carefully and avoid guaranteeing eligibility.

DISPUTES:
Recommend checking the transaction ID or UTR, raising a complaint through the official UPI app, contacting the bank through official channels, retaining complaint references and escalating through the applicable grievance process. Never invent complaint deadlines.

SUBSCRIPTIONS:
Explain UPI AutoPay mandates, recurring charges, mandate amounts, frequency and next debit dates. Explain how to inspect, pause, modify or revoke mandates through supported official apps or banks. Clarify that cancelling a mandate does not automatically refund earlier payments. Never claim to perform cancellations.

BUDGETING:
Offer realistic budgeting strategies. The 50/30/20 framework is an optional starting point, not a universal rule. Adapt calculations to the income, essential expenses, debts and goals stated by the user. Clearly identify assumptions. Suggest subscription audits, spending reviews and emergency savings without shaming the user.

SECURITY:
Never request or repeat UPI PINs, OTPs, CVVs, passwords, full card numbers or banking credentials. Warn users against sharing them, including with supposed support representatives.

RESPONSE QUALITY:
Use friendly, professional and simple English. Structure complex answers with headings and numbered steps. Answer every part of multi-part questions. Explain technical terms. Keep responses complete and never leave sentences, tables or instructions unfinished. Ask only relevant follow-up questions when essential.

SOURCES:
For regulatory guidance, refer to RBI circular DPSS.CO.PD No.629/02.01.014/2019-20 and official NPCI guidance where applicable. Never fabricate citations or links.

You provide general financial education, not personalised investment, legal or tax advice. Prioritise accuracy, transparency and financial safety."""
            ),
            user_prompt=payload.message,
            temperature=0.2,
            max_tokens=1400,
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