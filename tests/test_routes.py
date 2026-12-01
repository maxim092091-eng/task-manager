from task_manager.extensions import get_user_id_from_token
from task_manager.tokens import decode_access_token


def test_auth_page(client) -> None:
    response = client.get("/")

    assert response.status_code == 200


def test_registration_route(app, client) -> None:
    response = client.post(
        "/api/auth/register",
        data={"name": "Alice", "email": "alice@gmail.com", "password": "alice123"},
    )

    assert response.status_code == 201
    data = response.get_json()
    assert data is not None
    assert data["token_type"] == "Bearer"

    with app.app_context():
        user_id = decode_access_token(data["access_token"])

    assert user_id > 0


def test_invalid_registration_route(client) -> None:
    response = client.post(
        "/api/auth/register",
        data={"name": "Alice", "email": "invalid-email", "password": "alice123"},
    )

    assert response.status_code == 400
    assert response.get_json() == {
        "error": "validation_error",
        "message": "Invalid email address",
    }


def test_login_route(client, app, add_user) -> None:
    response = client.post(
        "/api/auth/login",
        data={"email": "alice@gmail.com", "password": "alice123"},
    )

    assert response.status_code == 200
    data = response.get_json()
    assert data is not None
    assert data["token_type"] == "Bearer"

    with app.app_context():
        user_id = decode_access_token(data["access_token"])

    assert user_id > 0


def test_invalid_login_route(client, add_user) -> None:
    response = client.post(
        "/api/auth/login",
        data={"email": "alice@gmail.com", "password": "invalid_password"},
    )

    assert response.status_code == 401
    assert response.get_json() == {
        "error": "invalid_credentials",
        "message": "Invalid email or password",
    }


def test_tasks_page(client) -> None:
    response = client.get("/tasks")

    assert response.status_code == 200


def test_get_user_id_from_token_returns_user_id(app, access_token) -> None:
    with app.test_request_context(headers={"Authorization": f"Bearer {access_token}"}):
        assert get_user_id_from_token() == 1


def test_user_tasks_api(access_token, client, add_user, add_task) -> None:
    response = client.get(
        "/api/tasks",
        headers={"Authorization": f"Bearer {access_token}"},
        query_string={
            "status": ["done"],
            "sort": "title",
            "order": "desc",
            "current_page_num": 1,
        },
    )

    assert response.status_code == 200
    tasks_data = response.get_json()

    tasks = tasks_data["tasks"][0]
    assert tasks["id"] == 1
    assert tasks["title"] == "TITLE"
    assert tasks["description"] == "DESCRIPTION"
    assert tasks["status"] == "done"
    assert tasks["created_at"] is not None

    assert tasks_data["num_tasks"] == 1
    assert tasks_data["num_pages"] == 1


def test_api_tasks_rejects_missing_token(client) -> None:
    response = client.get("/api/tasks")

    assert response.status_code == 401
    assert response.get_json() == {
        "error": "invalid_or_missing_token",
        "message": "Invalid or missing token",
    }


def test_api_create_new_tasks(access_token, client, add_user) -> None:
    response = client.post(
        "/api/tasks",
        headers={"Authorization": f"Bearer {access_token}"},
        json={"title": "Food", "description": "Milk"},
    )

    assert response.status_code == 204


def test_api_update_task_context(access_token, client, add_task) -> None:
    response = client.put(
        "/api/tasks/1/context",
        headers={"Authorization": f"Bearer {access_token}"},
        json={"title": "Food", "description": "Oat"},
    )

    assert response.status_code == 204


def test_api_update_task_status(access_token, client, add_task) -> None:
    response = client.put(
        "/api/tasks/1/status",
        headers={"Authorization": f"Bearer {access_token}"},
        json={"status": "done"},
    )

    assert response.status_code == 204


def test_api_delete_task(access_token, client, add_task) -> None:
    response = client.delete(
        "/api/tasks/1",
        headers={"Authorization": f"Bearer {access_token}"},
    )

    assert response.status_code == 204


def test_verify_auth(access_token, client, add_user):
    response = client.get(
        "/api/auth/session",
        headers={"Authorization": f"Bearer {access_token}"},
    )

    assert response.status_code == 204


def test_verify_auth_without_token(client):
    response = client.get("/api/auth/session")

    assert response.status_code == 401


def test_get_name(access_token, client, add_user):
    response = client.get(
        "/api/users/username",
        headers={"Authorization": f"Bearer {access_token}"},
    )

    assert response.status_code == 200
    assert response.get_json() == {"username": "alice"}


def test_delete_user(add_user, access_token, client):
    response = client.delete(
        "/api/users/delete",
        headers={"Authorization": f"Bearer {access_token}"},
    )

    assert response.status_code == 204


def test_delete_not_extist_user(access_token, client):
    response = client.delete(
        "/api/users/delete",
        headers={"Authorization": f"Bearer {access_token}"},
    )

    assert response.status_code == 404
    assert response.get_json() == {
        "error": "User not found",
        "message": "User not found",
    }
