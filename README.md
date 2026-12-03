# task-manager
A web application for managing personal tasks, with account registration and login.

## Features
- Create an account and sign in.
- Create, edit, and delete tasks.
- Filter tasks by status.
- Sort tasks by date, title, or status, in ascending or descending order.
- Browse tasks using pagination.
- Sign out or delete your account.

## Requirements
- Python 3.10 or later.
- Flask 3.1 or later.
- PyJWT 2.10 or later, but below 3.0.
- Werkzeug 3.1 or later.
- `FLASK_SECRET_KEY` and `JWT_SECRET_KEY` environment variables. `JWT_SECRET_KEY` must be at least 32 bytes long.

## Technologies
- Python and Flask for the backend.
- SQLite for data storage.
- JWT authentication with PyJWT.
- Werkzeug for password hashing.
- HTML, CSS, and JavaScript for the frontend.
- pytest for testing.

## Installation

### Clone the repository

```console
git clone https://github.com/maxim092091-eng/task-manager.git
``` 

### Navigate to the project directory

```console
cd task-manager
``` 

### Create a virtual environment

#### Windows (Powershell)

```powershell
py -m venv .venv
```

#### Linux/macOS

```bash
python3 -m venv .venv
```

### Activate the virtual environment

#### Windows (Powershell)

```powershell
.\.venv\Scripts\Activate.ps1
```

#### Linux/macOS

```bash
source .venv/bin/activate
```

### Install the project

```console
python -m pip install .
```

### Configure secret keys

Before starting the application, set these environment variables:
- `FLASK_SECRET_KEY` - Flask's secret key.
- `JWT_SECRET_KEY` - the key used to sign JWTs; it must be at least 32 bytes long.

Generate a different value for each key by running this command twice:

```console
python -c "import secrets; print(secrets.token_hex(32))"
```

Then set the generated values:

#### Windows (Powershell)
```powershell
$env:FLASK_SECRET_KEY="<secret-key>"
$env:JWT_SECRET_KEY="<jwt-secret-key>"
```

#### Linux/macOS
```bash
export FLASK_SECRET_KEY="<secret-key>"
export JWT_SECRET_KEY="<jwt-secret-key>"
```

### Configure access token lifetime

Access tokens expire after 15 minutes by default. To change this, set `JWT_ACCESS_TOKEN_MINUTES` before starting the application:

#### Windows (Powershell)
```PowerShell
$env:JWT_ACCESS_TOKEN_MINUTES="<minutes>"
```

#### Linux/macOS
```bash
export JWT_ACCESS_TOKEN_MINUTES="<minutes>"
```

### Configure the data directory

By default, the SQLite database is stored locally on the machine running the application. To store it in a different directory, set `TASK_MANAGER_DATA_PATH` before starting the application:

#### Windows (Powershell)
```PowerShell
$env:TASK_MANAGER_DATA_PATH="<path>"
```

#### Linux/macOS
```bash
export TASK_MANAGER_DATA_PATH="<path>"
```

## Usage

### Run locally

Start the application:

```console
flask --app "task_manager:create_app" run
```

Open the application in your browser:

http://127.0.0.1:5000

## Project Structure

```
task-manager/
├── src/task_manager/   # application code
│   ├── static/         # CSS, JavaScript, fonts
│   └── templates/      # HTML templates
├── tests/              # pytest tests
├── pyproject.toml      # project metadata and dependencies
├── README.md
└── LICENSE
```

## Tests

Install pytest:
```console
python -m pip install pytest
```

Run the tests with:

```console
pytest
```

## Project

This project was built following the [Todo List API](https://roadmap.sh/projects/todo-list-api) project requirements from Roadmap.sh.

## License

This project is licensed under the MIT License.

## Author

Created by [Maxim](https://github.com/maxim092091-eng)
