from collections.abc import Callable
from functools import wraps

from flask import jsonify, request

from .tokens import decode_access_token


def get_user_id_from_token() -> int:
    """Return the user ID from the access token."""
    authorization = request.authorization

    if (
        authorization is None
        or authorization.type.lower() != "bearer"
        or not authorization.token
    ):
        raise ValueError("Bearer token required")

    return decode_access_token(authorization.token)


def require_auth(view: Callable) -> Callable:
    """Require authentication before calling the view."""

    @wraps(view)
    def wrapped(*args, **kwargs) -> Callable:
        try:
            user_id = get_user_id_from_token()

        except ValueError:
            return jsonify(
                error="invalid_or_missing_token", message="Invalid or missing token"
            ), 401

        return view(user_id, *args, **kwargs)

    return wrapped
