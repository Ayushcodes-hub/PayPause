import logging
from uuid import UUID

import httpx
from fastapi import Depends, HTTPException, status
from fastapi.security import (
    HTTPAuthorizationCredentials,
    HTTPBearer,
)
from pydantic import BaseModel, ValidationError

from app.core.config import settings


logger = logging.getLogger("paypause.authentication")

bearer_scheme = HTTPBearer(auto_error=False)


class AuthenticatedUser(BaseModel):
    """Minimal, server-verified Supabase user identity."""

    id: UUID
    email: str | None = None


def authentication_error() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Authentication is required or the access token is invalid.",
        headers={"WWW-Authenticate": "Bearer"},
    )


def authentication_unavailable() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        detail="Authentication service is temporarily unavailable.",
    )


async def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(
        bearer_scheme
    ),
) -> AuthenticatedUser:
    """
    Validate the bearer token directly with Supabase Auth.

    User identity is always obtained from Supabase's verified response.
    Never trust user IDs supplied by request bodies or query parameters.
    """

    if credentials is None:
        raise authentication_error()

    if credentials.scheme.lower() != "bearer":
        raise authentication_error()

    # Normalize configuration to avoid whitespace/newline URL failures.
    supabase_url = (settings.SUPABASE_URL or "").strip().rstrip("/")
    supabase_key = (settings.SUPABASE_ANON_KEY or "").strip()

    if not supabase_url or not supabase_key:
        logger.error(
            "Supabase authentication configuration is incomplete. "
            "URL configured=%s, API key configured=%s",
            bool(supabase_url),
            bool(supabase_key),
        )
        raise authentication_unavailable()

    url = f"{supabase_url}/auth/v1/user"

    headers = {
        "apikey": supabase_key,
        "Authorization": f"Bearer {credentials.credentials}",
        "Accept": "application/json",
    }

    try:
        timeout = httpx.Timeout(15.0, connect=10.0)

        async with httpx.AsyncClient(timeout=timeout) as client:
            response = await client.get(url, headers=headers)

    except httpx.TimeoutException as exc:
        logger.error(
            "Supabase authentication timed out: %s",
            type(exc).__name__,
        )
        raise authentication_unavailable() from None

    except httpx.RequestError as exc:
        logger.error(
            "Supabase authentication request failed: %s: %s",
            type(exc).__name__,
            str(exc)[:300],
        )
        raise authentication_unavailable() from None

    if response.status_code in (401, 403):
        logger.warning(
            "Supabase rejected the access token. HTTP status=%s",
            response.status_code,
        )
        raise authentication_error()

    if response.status_code == 429:
        logger.error("Supabase authentication rate limited the request.")
        raise authentication_unavailable()

    if response.status_code != 200:
        # Log safe error metadata, never request headers or credentials.
        try:
            error_payload = response.json()
            if not isinstance(error_payload, dict):
                error_payload = {}
        except ValueError:
            error_payload = {}

        error_code = (
            error_payload.get("code")
            or error_payload.get("error_code")
            or "unknown"
        )
        error_message = (
            error_payload.get("msg")
            or error_payload.get("message")
            or error_payload.get("error_description")
            or "No error description returned"
        )

        logger.error(
            "Supabase authentication returned HTTP %s. "
            "Error code=%s, message=%s",
            response.status_code,
            str(error_code)[:100],
            str(error_message)[:300],
        )

        raise authentication_unavailable()

    try:
        payload = response.json()
        user = AuthenticatedUser.model_validate(payload)

    except (ValueError, ValidationError, TypeError) as exc:
        logger.error(
            "Supabase returned an invalid user response: %s",
            type(exc).__name__,
        )
        raise authentication_unavailable() from None

    logger.info("Supabase authentication successful.")

    return user
