import math

from flask import Blueprint, jsonify, render_template, request
from flask.typing import ResponseReturnValue
from werkzeug.exceptions import HTTPException

from .auth import delete_user, get_username_by_id, login, registration
from .auth_utils import require_auth
from .extensions import (
    is_login_blocked,
    rate_limiter,
    record_failed_login_attempt,
    reset_failed_login_attempts,
)
from .tasks import (
    create_task,
    delete_task,
    get_tasks,
    update_task_context,
    update_task_status,
)

main = Blueprint("main", __name__)


@main.errorhandler(Exception)
def handle_unexpected_error(error) -> ResponseReturnValue:
    """Execute a function and return a JSON error response if ValueError occurs."""
    if isinstance(error, HTTPException):
        return error

    main.logger.exception("Unexpected server error")

    return jsonify(error="Internal server error"), 500


@main.get("/")
@rate_limiter()
def index_route() -> ResponseReturnValue:
    """Render the auth page."""
    return render_template("auth.html")


@main.get("/api/auth/session")
@require_auth
def verify_auth_route(user_id: int) -> ResponseReturnValue:
    """Verify that a user exists by ID."""
    return "", 204


@main.post("/api/auth/register")
@rate_limiter(limit=10, window=300, throttling=2)
def registration_route() -> ResponseReturnValue:
    """Register a user and return a JWT access token in JSON format."""
    try:
        token = registration(
            request.form.get("name", ""),
            request.form.get("email", ""),
            request.form.get("password", ""),
        )

    except ValueError as error:
        return jsonify(error="validation_error", message=str(error)), 400

    return jsonify(access_token=token, token_type="Bearer"), 201


@main.post("/api/auth/login")
@rate_limiter(
    limit=10,
    window=300,
    throttling=2,
)
def login_route() -> ResponseReturnValue:
    """Authenticate a user and return a JWT access token in JSON format."""
    email = request.form.get("email", "").strip().lower()
    blocked_response = is_login_blocked(email)
    if blocked_response is not None:
        return blocked_response

    try:
        token = login(
            email,
            request.form.get("password", ""),
        )

    except ValueError:
        record_failed_login_attempt(email)
        return jsonify(
            error="invalid_credentials", message="Invalid email or password"
        ), 401

    reset_failed_login_attempts(email)

    return jsonify(access_token=token, token_type="Bearer")


@main.delete("/api/users/delete")
@require_auth
def delete_user_route(user_id: int) -> ResponseReturnValue:
    """Delete the currently authenticated user."""
    try:
        delete_user(user_id)

    except ValueError as e:
        e = str(e)
        return jsonify({"error": str(e), "message": str(e)}), 404

    return "", 204


@main.get("/tasks")
@rate_limiter()
def tasks_page_route() -> ResponseReturnValue:
    """Render the authenticated user's tasks page."""
    return render_template("tasks.html")


@main.get("/api/tasks")
@require_auth
@rate_limiter(key_type="user")
def get_user_tasks_route(user_id: int) -> ResponseReturnValue:
    """Return the current user's tasks with pagination and filtering."""

    status = request.args.getlist("status")
    sort_by = request.args.get("sort", "created_at")
    sort_order = request.args.get("order", "desc")
    page = request.args.get("current_page_num", default=1, type=int)

    num_tasks, rows = get_tasks(status, sort_by, sort_order, page, user_id)

    num_pages = max(math.ceil(num_tasks / 10), 1)

    return jsonify(
        tasks=[dict(row) for row in rows],
        num_tasks=num_tasks,
        num_pages=num_pages,
    )


@main.post("/api/tasks")
@require_auth
@rate_limiter(throttling=1, key_type="user")
def create_task_route(user_id: int) -> ResponseReturnValue:
    """Create a new task for the authenticated user and return the operation result."""
    data = request.get_json()

    title = data.get("title", "").strip()
    description = data.get("description", "")

    try:
        create_task(user_id, title, description)

    except ValueError as e:
        e = str(e)
        return jsonify({"error": str(e), "message": str(e)}), 422

    return "", 204


@main.put("/api/tasks/<int:task_id>/context")
@require_auth
@rate_limiter(throttling=1, key_type="user")
def update_task_context_route(user_id: int, task_id: int) -> ResponseReturnValue:
    """Update the title and description of an existing task for the authenticated user."""
    data = request.get_json()

    title = data.get("title", "").strip()
    description = data.get("description", "")

    try:
        update_task_context(task_id, user_id, title, description)

    except ValueError as e:
        e = str(e)
        return jsonify({"error": str(e), "message": str(e)}), 422

    return "", 204


@main.put("/api/tasks/<int:task_id>/status")
@require_auth
@rate_limiter(throttling=1, key_type="user")
def update_task_status_route(user_id: int, task_id: int) -> ResponseReturnValue:
    """Update the status of an existing task for the authenticated user."""
    data = request.get_json()
    status = data.get("status", "todo").strip()

    try:
        update_task_status(task_id, user_id, status)

    except ValueError as e:
        e = str(e)
        return jsonify({"error": str(e), "message": str(e)}), 422

    return "", 204


@main.delete("/api/tasks/<int:task_id>")
@require_auth
@rate_limiter(throttling=1, key_type="user")
def delete_task_route(user_id: int, task_id: int) -> ResponseReturnValue:
    """Delete a task belonging to the authenticated user."""
    delete_task(task_id, user_id)

    return "", 204


@main.get("/api/users/username")
@require_auth
def get_username_route(user_id: int) -> ResponseReturnValue:
    """Get the username of the authenticated user."""
    return jsonify(username=get_username_by_id(user_id)), 200
