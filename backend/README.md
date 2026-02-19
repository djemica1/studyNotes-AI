# StudyNotes AI - Backend

Backend Express pour StudyNotes AI avec intégration OpenAI.

## Installation

```bash
cd backend
npm install
```

## Configuration

### 1. Créer un fichier `.env`

Copie le fichier `.env.example` et ajoute ta clé API OpenAI:

```bash
cp .env.example .env
```

Puis édite `.env`:

```
OPENAI_API_KEY=sk-your-api-key-here
PORT=8000
```

### 2. Obtenir une clé OpenAI

1. Va sur [https://platform.openai.com/api/keys](https://platform.openai.com/api/keys)
2. Clique sur "Create new secret key"
3. Copie la clé (tu ne pourras pas la voir à nouveau)
4. Colle-la dans `.env`

### 3. Configurer en GitHub Codespaces

#### Option A : Secret Codespaces (recommandé)
1. Va sur Settings → Secrets → Codespaces
2. Ajoute un nouveau secret:
   - **Name**: `OPENAI_API_KEY`
   - **Value**: `sk-your-api-key`
3. Le secret sera automatiquement injecté dans `process.env`

#### Option B : Variable d'environnement locale
```bash
export OPENAI_API_KEY=sk-your-api-key
```

## Démarrage

```bash
npm run dev
```

L'application écoute sur `http://0.0.0.0:8000`

## Routes API

### POST `/api/generate-notes`

Génère des notes structurées à partir d'un texte.

**Requête:**
```json
{
  "text": "Texte à analyser",
  "content": "Ou tu peux utiliser cette clé"
}
```

**Réponse:**
```json
{
  "title": "Titre des notes",
  "summary": "Résumé court",
  "main_points": ["Point 1", "Point 2"],
  "key_concepts": ["Concept 1", "Concept 2"],
  "detailed_notes": "Notes détaillées paragraphées"
}
```

### POST `/api/generate-quiz`

Génère un quiz à partir d'un contenu.

**Requête:**
```json
{
  "content": "Texte pour le quiz",
  "n_questions": 10,
  "difficulty": "mix"
}
```

**Réponse:**
```json
{
  "questions": [
    {
      "question": "La question?",
      "options": ["A", "B", "C", "D"],
      "correct_answer": "B",
      "explanation": "Explication"
    }
  ]
}
```

### GET `/api/health`

Vérifier que le backend fonctionne.

```
GET http://localhost:8000/api/health
```

## Dépannage

### Erreur: `OPENAI_API_KEY not found`
- Vérifie que tu as un fichier `.env`
- Vérifie que `OPENAI_API_KEY` est bien défini
- Redémarre le serveur après modification

### Erreur: `401 Unauthorized`
- Ta clé API est invalide ou expirée
- Crée une nouvelle clé sur OpenAI

### CORS errors
- Les erreurs CORS sont gérées (voir `cors()` dans server.js)
- Assure-toi que le frontend utilise `http://localhost:8000`

## Architecture

```
backend/
├── server.js          # Serveur Express principal
├── package.json       # Dépendances
├── .env              # Variables d'environnement (à créer)
└── .env.example      # Modèle de .env
```

## Modèles OpenAI utilisés

- **Notes**: `gpt-4o-mini` (rapide et económique)
- **Quiz**: `gpt-4o-mini` (rapide et económique)

## Limitation de l'API OpenAI

- Chaque appel coûte des tokens
- Le modèle `gpt-4o-mini` est très abordable
- Surveillance du usage sur [https://platform.openai.com/account/usage/overview](https://platform.openai.com/account/usage/overview)
