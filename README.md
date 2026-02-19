# StudyNotes AI

Application complète pour transformer vos cours en notes structurées avec l'IA.

## Architecture

```
studyNotes-AI/
├── frontend/              # Vite + React (localhost:5173)
│   ├── src/
│   │   ├── App.jsx       # Composant principal
│   │   ├── main.jsx
│   │   └── components/
│   │       └── QuizCard.jsx
│   └── vite.config.js
│
├── backend/               # Express + OpenAI (localhost:8000)
│   ├── server.js         # Serveur Express
│   ├── package.json
│   ├── .env              # À créer avec OPENAI_API_KEY
│   └── .env.example
│
└── README.md
```

## Démarrage rapide

### 1. Obtenir une clé OpenAI

1. Va sur [https://platform.openai.com/api/keys](https://platform.openai.com/api/keys)
2. Crée une nouvelle clé secrète
3. Copie-la (tu ne pourras pas la revoir)

### 2. Configurer le backend

```bash
cd backend
cp .env.example .env
# Édite .env et ajoute ta clé OpenAI
echo "OPENAI_API_KEY=sk-your-key" >> .env
npm install
```

### 3. Terminal 1 : Démarrer le backend

```bash
cd backend
npm run dev
```

Doit afficher:
```
Backend démarré sur http://0.0.0.0:8000
```

### 4. Terminal 2 : Démarrer le frontend

```bash
cd frontend
npm run dev -- --host 0.0.0.0 --port 5173 --strictPort
```

Doit afficher:
```
VITE v7.3.1  ready in XXX ms
  ➜  Local:   http://localhost:5173/
  ➜  Network: http://0.0.0.0:5173/
```

### 5. Ouvrir en GitHub Codespaces

Dans VS Code, ouvre la palette de commandes (Ctrl+Shift+P):
- Tape "Ports: Focus on Ports View"
- Clique sur le port 5173
- Clique sur l'icône "Ouvrir dans un navigateur"

Ou obtiens l'URL depuis l'onglet "Ports" → "Forwarded Addresses"

## Endpoints API

### POST `/api/generate-notes`

Génère des notes structurées.

```bash
curl -X POST http://localhost:8000/api/generate-notes \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Votre texte à analyser"
  }'
```

Réponse:
```json
{
  "title": "Titre",
  "summary": "Résumé court",
  "main_points": ["Point 1", "Point 2"],
  "key_concepts": ["Concept 1"],
  "detailed_notes": "Notes détaillées..."
}
```

### POST `/api/generate-quiz`

Génère un quiz.

```bash
curl -X POST http://localhost:8000/api/generate-quiz \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Votre texte",
    "n_questions": 10,
    "difficulty": "mix"
  }'
```

### GET `/api/health`

Vérifier que le backend fonctionne.

```bash
curl http://localhost:8000/api/health
```

## Configuration avancée

### Dossier: backend/

Voir [backend/README.md](backend/README.md) pour:
- Configuration complète d'OpenAI
- Setup en Codespaces avec secrets
- Dépannage

### Dossier: frontend/

Voir [frontend/README.md](frontend/README.md) pour:
- Build pour production
- Configuration Vite

## Troubleshooting

### Erreur 404 au démarrage du frontend

Assure-toi qu'il y a un `index.html` à la racine de `/frontend/`.

### Erreur CORS

Le backend a CORS activé. Si ça ne marche pas:
- Vérifie que `frontend` appelle `http://localhost:8000`
- Impossible en prod car différents domaines

### Erreur OpenAI API

```
Error: 401 Unauthorized
```
- Ta clé API est invalide ou expirée
- Crée une nouvelle clé sur platform.openai.com

### Backend ne démarre pas

Vérifie que le port 8000 est libre:
```bash
lsof -i :8000
```

## Performance

- Modèle: `gpt-4o-mini` (rapide, économique)
- Chaque appel: ~0.001-0.01 USD
- Temps de réponse: 2-10 secondes

## Structure des réponses

### Notes

```json
{
  "title": "Titre des notes",
  "summary": "Résumé court (1-2 phrases)",
  "main_points": [
    "Point clé 1",
    "Point clé 2",
    "Point clé 3"
  ],
  "key_concepts": [
    "Concept important 1",
    "Concept important 2"
  ],
  "detailed_notes": "..détails en paragraphes.."
}
```

### Quiz

```json
{
  "questions": [
    {
      "question": "La question?",
      "options": [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      "correct_answer": "Option B",
      "explanation": "Pourquoi B est correct..."
    }
  ]
}
```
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
