from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import sqlite3
from datetime import datetime
import uuid
import uvicorn

APP_TITLE = "StudyNotes AI API"

app = FastAPI(title=APP_TITLE)

# CORS: autorise le frontend à appeler l'API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # en prod, on limitera au vrai domaine
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_PATH = "studynotes.db"


def get_conn():
    return sqlite3.connect(DB_PATH)


def init_db():
    conn = get_conn()
    cur = conn.cursor()
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS sessions (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            original_text TEXT NOT NULL,
            structured_notes TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )
    conn.commit()
    conn.close()


@app.on_event("startup")
def on_startup():
    init_db()


class GenerateNotesRequest(BaseModel):
    text: str = Field(..., min_length=10, description="Texte du cours à transformer")


class GenerateNotesResponse(BaseModel):
    id: str
    title: str
    structured_notes: str


def generate_structured_notes_locally(text: str) -> tuple[str, str]:
    """
    Version STABLE (sans IA externe) pour démarrer.
    On fait une structuration simple pour valider tout le flux backend + DB.
    Ensuite, on remplacera cette fonction par un appel à un LLM.
    """
    cleaned = text.strip()
    # Titre naïf: première ligne ou extrait
    first_line = cleaned.splitlines()[0] if cleaned.splitlines() else cleaned[:80]
    title = first_line[:120].strip() or "Cours (sans titre)"

    # Notes structurées (simple)
    structured = (
        f"# {title}\n\n"
        "## Introduction\n"
        "- (Généré en mode local) Résumé rapide du contenu fourni.\n\n"
        "## Points clés\n"
        "- Idée 1 : ...\n"
        "- Idée 2 : ...\n"
        "- Idée 3 : ...\n\n"
        "## Contenu source (extrait)\n"
        f"> {cleaned[:800].replace('\\n', '\\n> ')}\n"
    )
    return title, structured


@app.get("/health")
def health():
    return {"status": "ok", "app": APP_TITLE}


@app.post("/api/generate-notes", response_model=GenerateNotesResponse)
def generate_notes(payload: GenerateNotesRequest):
    text = payload.text.strip()
    if len(text) < 10:
        raise HTTPException(status_code=400, detail="Texte trop court (min 10 caractères).")

    # 1) Génération (local stable pour l'instant)
    title, structured_notes = generate_structured_notes_locally(text)

    # 2) Sauvegarde en DB
    session_id = str(uuid.uuid4())
    created_at = datetime.utcnow().isoformat()

    try:
        conn = get_conn()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO sessions (id, title, original_text, structured_notes, created_at) VALUES (?, ?, ?, ?, ?)",
            (session_id, title, text, structured_notes, created_at),
        )
        conn.commit()
        conn.close()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur DB: {e}")

    return GenerateNotesResponse(id=session_id, title=title, structured_notes=structured_notes)


@app.get("/api/sessions")
def list_sessions(limit: int = 20):
    """Historique minimal: liste des dernières sessions (sans auth pour l'instant)."""
    conn = get_conn()
    cur = conn.cursor()
    cur.execute(
        "SELECT id, title, created_at FROM sessions ORDER BY created_at DESC LIMIT ?",
        (limit,),
    )
    rows = cur.fetchall()
    conn.close()
    return {
        "sessions": [{"id": r[0], "title": r[1], "created_at": r[2]} for r in rows]
    }


@app.get("/api/sessions/{session_id}")
def get_session(session_id: str):
    conn = get_conn()
    cur = conn.cursor()
    cur.execute(
        "SELECT id, title, original_text, structured_notes, created_at FROM sessions WHERE id = ?",
        (session_id,),
    )
    row = cur.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Session introuvable.")

    return {
        "id": row[0],
        "title": row[1],
        "original_text": row[2],
        "structured_notes": row[3],
            "created_at": row[4],
        }
    
    
from typing import List

class GenerateQuizRequest(BaseModel):
    content: str
    n_questions: int = 10
    difficulty: str = "mix"  # easy | medium | hard | mix

class QuizQuestion(BaseModel):
    question: str
    choices: List[str]
    answer_index: int
    explanation: str

class GenerateQuizResponse(BaseModel):
    title: str
    questions: List[QuizQuestion]


@app.post("/api/generate-quiz", response_model=GenerateQuizResponse)
def generate_quiz(payload: GenerateQuizRequest):
    # ✅ VERSION SIMPLE (mock) : on renvoie un exemple
    # (Ensuite on branchera ton IA pour générer du vrai contenu)
    return {
"title": "QCM - Révision",
"questions": [
{
"question": "Quel est le thème principal du cours ?",
"choices": [
"La géographie médiévale",
"La littérature médiévale et l’amour",
"La grammaire moderne",
"La poésie romantique"
],
"answer_index": 1,
"explanation": "Le cours traite de Chrétien de Troyes, de l’amour et de la chevalerie."
}
]
}
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
from fastapi import Request

templates = Jinja2Templates(directory="templates")

@app.get("/", response_class=HTMLResponse)
def home(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})
