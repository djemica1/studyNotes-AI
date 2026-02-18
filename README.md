# StudyNotes AI

Minimal FastAPI backend for the StudyNotes AI project.

## Endpoints

- `GET /health` – check service status
- `POST /api/generate-notes` – accepts JSON `{ "text": "..." }` and returns generated `title` and `structured_notes` plus session id
- `POST /api/generate-quiz` – accepts JSON `{ "content": "...", "n_questions": number, "difficulty": "mix|easy|hard" }` and returns a quiz object (used by frontend)
- `GET /api/sessions` – list recent sessions
- `GET /api/sessions/{session_id}` – retrieve session details

The generation currently uses a local stub; will be replaced by LLM integration later.

## Development

1. Create a virtual environment: `python -m venv venv`.
2. Activate it (Windows): `venv\Scripts\activate`.
3. Install dependencies: `pip install -r requirements.txt`.
4. Run the server: `uvicorn main:app --reload --host 0.0.0.0 --port 8000`.
## Frontend

A React + Vite frontend lives in the `frontend` directory.  See `frontend/README.md` for instructions on installing dependencies and running the development server (defaults to `http://localhost:3000`).

## Notes

This project is part of a study product for university students. The initial backend is intentionally simple; the focus is on safe, stable API behaviour and later adding AI-driven features.
