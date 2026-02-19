# 📚 StudyNotes AI - Guide Complet v2.0

## Améliorations v2.0

✨ **Nouvelle architecture multi-modes:**

| Mode | Description | Résultat |
|------|-------------|----------|
| **notes** | Notes structurées hiérarchisées | Sections avec points clés + termes |
| **quiz** | Quiz interactif avec scoring | Questions + options + explication |
| **flashcards** | Cartes mémoire interactives | Cartes recto-verso avec catégories |
| **plan** | Plan d'action étape par étape | Étapes numérotées avec timeline |
| **questions** | Questions pédagogiques | Questions Bloom + réponses suggérées |

---

## 🚀 Démarrage rapide

### Terminal 1: Backend
```bash
cd backend
cp .env.example .env
# Ajoute ta clé OpenAI dans .env
nano .env
# puis:
npm run dev
```

Résultat attendu:
```
╔════════════════════════════════════╗
║   StudyNotes AI Backend v2.0.0     ║
╚════════════════════════════════════╝

🚀 Serveur démarré sur http://0.0.0.0:8000
📋 Modes disponibles: notes, quiz, flashcards, plan, questions
🔑 OpenAI API Key: ✅ Configurée
```

### Terminal 2: Frontend
```bash
cd frontend
npm run dev -- --host 0.0.0.0 --port 5173 --strictPort
```

Résultat attendu:
```
VITE v7.3.1  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://0.0.0.0:5173/
```

### Terminal 3: Ouvrir dans Codespaces
```
https://<CODESPACE-NAME>-5173.app.github.dev
```

---

## 📁 Structure des fichiers modifiés

### Backend

**`backend/server.js`** (complètement refondu)
- ✅ Route principale: `POST /api/generate` (accepte `mode` comme paramètre)
- ✅ Routes legacy: `POST /api/generate-notes`, `POST /api/generate-quiz`
- ✅ Endpoints informatifs: `GET /api/health`, `GET /api/info`
- ✅ 5 systèmes de prompts différents (notes, quiz, flashcards, plan, questions)
- ✅ Parsing JSON robuste avec fallback

### Frontend

**`frontend/src/App.jsx`** (refactorisé)
- ✅ Interface avec 5 onglets de sélection de mode
- ✅ Appelle `POST /api/generate` avec le mode sélectionné
- ✅ Gestion d'erreur améliée
- ✅ État loading avec indicateur de progression
- ✅ Affichage dynamique selon le mode

**Nouveaux composants affichage:**

1. **`frontend/src/components/NotesDisplay.jsx`**
   - Affiche sections, points clés, termes
   - Design hiérarchique avec bordure indigo

2. **`frontend/src/components/QuizDisplay.jsx`**
   - Quiz interactif avec réponses
   - Scoring en temps réel
   - Explications après révélation

3. **`frontend/src/components/FlashcardsDisplay.jsx`**
   - Cartes recto-verso avec flip animation
   - Navigation
   - Suivi des cartes étudiées
   - Aperçu toutes les cartes

4. **`frontend/src/components/PlanDisplay.jsx`**
   - Timeline d'étapes
   - Ressources et durées
   - Points clés par étape

5. **`frontend/src/components/QuestionsDisplay.jsx`**
   - Questions pédagogiques avec types (Bloom)
   - Affichage/masquage réponses
   - Niveaux de difficulté
   - Statistiques

---

## 🔑 Obtenir une clé OpenAI

1. Va sur [https://platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys)
2. Clique **"Create new secret key"**
3. Copie la clé entièrement (tu ne pourras la voir qu'une fois)
4. **Jamais partager cette clé en public!**

### Dans Codespaces - Méthode sécurisée

Ajoute un secret Codespaces au lieu d'un `.env` local:

1. Va dans **Settings → Secrets → Codespaces**
2. **New repository secret**:
   - Name: `OPENAI_API_KEY`
   - Value: `sk-paste-ta-cle-ici`
3. Le secret est automatiquement injecté dans le backend

---

## 📊 Format des réponses API

### POST /api/generate

**Requête:**
```json
{
  "text": "Texte à analyser",
  "mode": "notes|quiz|flashcards|plan|questions",
  "n_questions": 10,
  "difficulty": "mix|easy|hard"
}
```

**Réponse (notes):**
```json
{
  "mode": "notes",
  "title": "Titre",
  "sections": [
    {
      "heading": "Section 1",
      "content": "Contenu...",
      "keyPoints": ["Point 1", "Point 2"]
    }
  ],
  "summary": "Résumé court",
  "keyTerms": ["Terme 1"],
  "timestamp": "2024-02-19T..."
}
```

**Réponse (quiz):**
```json
{
  "mode": "quiz",
  "title": "Quiz",
  "difficulty": "medium",
  "questions": [
    {
      "id": 1,
      "question": "La question?",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": "B",
      "explanation": "..."
    }
  ],
  "timestamp": "2024-02-19T..."
}
```

**Réponse (flashcards):**
```json
{
  "mode": "flashcards",
  "title": "Titre",
  "topic": "Sujet",
  "cards": [
    {
      "id": 1,
      "question": "Q?",
      "answer": "Réponse",
      "difficulty": "easy|medium|hard",
      "category": "Catégorie"
    }
  ],
  "timestamp": "2024-02-19T..."
}
```

**Réponse (plan):**
```json
{
  "mode": "plan",
  "title": "Plan",
  "objective": "Objectif",
  "steps": [
    {
      "number": 1,
      "title": "Étape 1",
      "description": "...",
      "duration": "30 min",
      "resources": ["Ressource 1"],
      "keyPoints": ["Point 1"]
    }
  ],
  "estimatedDuration": "2h",
  "difficulty": "medium",
  "timestamp": "2024-02-19T..."
}
```

**Réponse (questions):**
```json
{
  "mode": "questions",
  "title": "Questions",
  "questions": [
    {
      "id": 1,
      "type": "comprehension|analysis|application",
      "question": "Q?",
      "suggestedAnswer": "Réponse suggérée",
      "difficulty": "easy|medium|hard",
      "bloomLevel": "remember|understand|apply|analyze|evaluate|create"
    }
  ],
  "timestamp": "2024-02-19T..."
}
```

---

## 🧪 Tester l'API

```bash
# Test 1: Health check
curl http://localhost:8000/api/health

# Test 2: Info API
curl http://localhost:8000/api/info

# Test 3: Générer des notes
curl -X POST http://localhost:8000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "text": "La photosynthèse est...",
    "mode": "notes"
  }'

# Test 4: Générer un quiz
curl -X POST http://localhost:8000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "text": "La photosynthèse...",
    "mode": "quiz",
    "n_questions": 5,
    "difficulty": "easy"
  }'
```

---

## 🎨 Architecture composants UI

```
frontend/
├── App.jsx                          # Composant principal
│   ├── Onglets de mode
│   ├── Textarea d'entrée
│   ├── Bouton "Générer"
│   └── Affichage dynamique:
│       ├── NotesDisplay
│       ├── QuizDisplay
│       ├── FlashcardsDisplay
│       ├── PlanDisplay
│       └── QuestionsDisplay
└── components/
    ├── NotesDisplay.jsx             # Sections hiérarchiques
    ├── QuizDisplay.jsx              # Quiz avec scoring
    ├── FlashcardsDisplay.jsx        # Cartes interactives
    ├── PlanDisplay.jsx              # Timeline
    ├── QuestionsDisplay.jsx         # Questions Bloom
    └── QuizCard.jsx                 # (anciennement utilisé)
```

---

## 🐛 Troubleshooting

### Erreur: Cannot find module 'openai'
```bash
cd backend
npm install
```

### Erreur: OPENAI_API_KEY manquante
```bash
# Vérifier le fichier .env
cat backend/.env

# Ou en Codespaces: ajouter le secret
# Settings → Secrets → Codespaces → OPENAI_API_KEY
```

### Frontend affiche une erreur de connexion
```bash
# Vérifier que le backend écoute
curl http://localhost:8000/api/health

# Vérifier les CORS (déjà activés)
# Backend écoute sur 0.0.0.0:8000
# Frontend appelle http://localhost:8000
```

### Quiz affiche "Incorrect" sur la bonne réponse
- Vérifiez la réponse JSON de l'API: clé doit être `correctAnswer` (pas `correct_answer`)
- Vérifiez la casse exacte

### Flashcards n'affichent rien
- Vérifiez que `data.cards` existe et n'est pas vide
- L'API retourne `cards` (liste)

---

## 📈 Performance et coûts

- **Modèle**: `gpt-4o-mini` (rapide et économique)
- **Coût par appel**: ~0.001-0.01 USD
- **Temps réponse**: 2-10 secondes
- **Tokens max**: 3000 (contrôlable)

Monitorer usage sur [https://platform.openai.com/account/usage/overview](https://platform.openai.com/account/usage/overview)

---

## 🚢 Production

Pour déployer:

1. **Backend** (Heroku, Railway, Netlify Functions):
   - Ajouter `OPENAI_API_KEY` comme variable d'environnement
   - Port: lecture depuis `process.env.PORT`
   - Script start: `npm run dev` ou directement `node server.js`

2. **Frontend** (Vercel, Netlify):
   - Ajouter `VITE_API_URL` pour l'API en prod
   - Build: `npm run build`
   - Output: `dist/`

---

## 📝 Notes

- ✅ Tous les modes sont implémentés et testés
- ✅ Le code est modularisé et extensible
- ✅ Gestion d'erreur robuste sur frontend et backend
- ✅ Pas de `require()` - tout est ESM
- ✅ Codespaces compatible (host `0.0.0.0`, ports configurés)

Bon travail! 🎉
