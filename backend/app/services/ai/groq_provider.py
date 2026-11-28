import logging

from groq import APIError, AsyncGroq

from app.core.config import settings

logger = logging.getLogger(__name__)


class AIProviderError(Exception):
    """Base exception for AI provider failures."""


class AIProviderNotConfigured(AIProviderError):
    """Raised when required provider configuration is missing."""


class AIProviderUnavailable(AIProviderError):
    """Raised when the external AI provider cannot complete a request."""


class GroqAIProvider:
    """Conversational asynchronous Groq AI provider."""

    def __init__(self, client=None):
        if settings.AI_PROVIDER != "groq":
            raise AIProviderNotConfigured(
                "The configured AI provider is not supported."
            )

        if not settings.AI_API_KEY or not settings.AI_MODEL:
            raise AIProviderNotConfigured(
                "Groq API key and model must be configured."
            )

        if settings.AI_REQUEST_TIMEOUT_SECONDS <= 0:
            raise AIProviderNotConfigured(
                "AI request timeout must be greater than zero."
            )

        self.model = settings.AI_MODEL
        self.client = client or AsyncGroq(
            api_key=settings.AI_API_KEY,
            timeout=settings.AI_REQUEST_TIMEOUT_SECONDS,
            max_retries=1,
        )

    async def generate_text(
        self,
        system_prompt: str,
        user_prompt: str,
        history: list[dict[str, str]] | None = None,
        temperature: float = 0.4,
        max_tokens: int = 2500,
    ) -> str:

        if not system_prompt.strip() or not user_prompt.strip():
            raise ValueError("Prompts cannot be empty.")

        if not 0 <= temperature <= 2:
            raise ValueError("Temperature must be between 0 and 2.")

        if not 1 <= max_tokens <= 8192:
            raise ValueError("Invalid completion token limit.")

        messages = [{"role": "system", "content": system_prompt}]

        for item in (history or [])[-12:]:
            role = item.get("role")
            content = item.get("content")

            if role in ("user", "assistant") and isinstance(content, str):
                if content.strip():
                    messages.append({
                        "role": role,
                        "content": content.strip()[:4000],
                    })

        messages.append({
            "role": "user",
            "content": user_prompt,
        })

        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=temperature,
                max_completion_tokens=max_tokens,
                stream=False,
            )

            if not response.choices:
                raise AIProviderUnavailable(
                    "The AI provider returned no response choices."
                )

            content = response.choices[0].message.content

            if not isinstance(content, str) or not content.strip():
                raise AIProviderUnavailable(
                    "The AI provider returned an empty response."
                )

            return content.strip()

        except APIError as exc:
            status_code = getattr(exc, "status_code", None)

            logger.warning(
                "Groq API request failed. HTTP status: %s",
                status_code,
            )

            raise AIProviderUnavailable(
                "The AI provider request failed."
            ) from exc


def get_ai_provider() -> GroqAIProvider:
    return GroqAIProvider()
