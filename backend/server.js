import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { OpenAI } from 'openai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json());

// Prompts structurés par mode
const prompts = {
  notes: {
    system: `Tu es un expert en prise de notes académiques.
    Analyse le texte fourni et crée des notes structurées, claires et hiérarchisées.
    Formate la réponse STRICTEMENT en JSON valide avec cette structure:
    {
      "title": "Titre des notes",
      "sections": [
        {
          "heading": "Titre de la section",
          "content": "Contenu détaillé de la section",
          "keyPoints": ["Point clé 1", "Point clé 2"]
        }
      ],
      "summary": "Résumé court (1-2 phrases)",
      "keyTerms": ["Terme 1", "Terme 2"]
    }`,
  },

  quiz: {
    system: `Tu es un expert en création de quiz pédagogique.
    Crée un quiz engageant et éducatif basé sur le texte fourni.
    Formate la réponse STRICTEMENT en JSON valide avec cette structure:
    {
      "title": "Titre du quiz",
      "difficulty": "medium",
      "questions": [
        {
          "id": 1,
          "question": "La question?",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswer": "Option B",
          "explanation": "Pourquoi B est correct"
        }
      ]
    }`,
  },

  flashcards: {
    system: `Tu es un expert en création de fichiers de cartes mémoire (flashcards).
    Crée des cartes pour mémoriser les concepts clés du texte.
    Formate la réponse STRICTEMENT en JSON valide avec cette structure:
    {
      "title": "Titre des cartes",
      "topic": "Sujet principal",
      "cards": [
        {
          "id": 1,
          "question": "Question ou terme à mémoriser",
          "answer": "Réponse ou définition concise",
          "difficulty": "easy|medium|hard",
          "category": "Catégorie"
        }
      ]
    }`,
  },

  plan: {
    system: `Tu es un expert en planification et organisation.
    Crée un plan d'action ou plan d'études détaillé basé sur le texte fourni.
    Formate la réponse STRICTEMENT en JSON valide avec cette structure:
    {
      "title": "Titre du plan",
      "objective": "Objectif du plan",
      "steps": [
        {
          "number": 1,
          "title": "Titre de l'étape",
          "description": "Description détaillée",
          "duration": "Durée estimée",
          "resources": ["Ressource 1"],
          "keyPoints": ["Point clé 1"]
        }
      ],
      "estimatedDuration": "Durée totale",
      "difficulty": "easy|medium|hard"
    }`,
  },

  questions: {
    system: `Tu es un expert en formulation de questions pédagogiques.
    Génère des questions de compréhension et d'analyse basées sur le texte.
    Formate la réponse STRICTEMENT en JSON valide avec cette structure:
    {
      "title": "Questions sur le sujet",
      "questions": [
        {
          "id": 1,
          "type": "comprehension|analysis|application",
          "question": "La question?",
          "suggestedAnswer": "Réponse suggérée ou points clés",
          "difficulty": "easy|medium|hard"
        }
      ]
    }`,
  },
};

// Route principale pour générer du contenu
app.post('/api/generate', async (req, res) => {
  try {
    const { text, content, mode = 'notes', n_questions, difficulty } = req.body;

    // Validation
    if (!text && !content) {
      return res.status(400).json({ error: 'Aucun texte fourni' });
    }

    const validModes = ['notes', 'quiz', 'flashcards', 'plan', 'questions'];
    if (!validModes.includes(mode)) {
      return res.status(400).json({ error: `Mode invalide. Modes valides: ${validModes.join(', ')}` });
    }

    const inputText = text || content;
    const prompt = prompts[mode];

    console.log(`📝 Génération en mode: ${mode}`);

    const message = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: prompt.system,
        },
        {
          role: 'user',
          content: `Génère le contenu en mode "${mode}" à partir de ce texte:\n\n${inputText}${
            mode === 'quiz' && n_questions ? `\n\nNombre de questions: ${n_questions}` : ''
          }${
            mode === 'quiz' && difficulty ? `\nDifficulté: ${difficulty}` : ''
          }`,
        },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const responseText = message.choices[0].message.content;

    // Parse JSON de la réponse
    let parsedResponse;
    try {
      // Cherche le JSON dans la réponse
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Aucun JSON trouvé dans la réponse');
      }
      parsedResponse = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error('Erreur de parsing JSON:', parseError.message);
      // Fallback: retourner la réponse brute
      parsedResponse = {
        mode,
        content: responseText,
        rawResponse: true,
      };
    }

    // Ajouter metadata
    parsedResponse.mode = mode;
    parsedResponse.timestamp = new Date().toISOString();

    res.json(parsedResponse);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    res.status(500).json({
      error: 'Erreur lors de la génération',
      details: error.message,
      mode: req.body.mode || 'unknown',
    });
  }
});

// Routes legacy (compatibilité)
app.post('/api/generate-notes', async (req, res) => {
  req.body.mode = 'notes';
  const { text, content } = req.body;

  try {
    if (!text && !content) {
      return res.status(400).json({ error: 'Aucun texte fourni' });
    }

    const inputText = text || content;
    const prompt = prompts.notes;

    const message = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: prompt.system,
        },
        {
          role: 'user',
          content: `Génère des notes structurées à partir de ce texte:\n\n${inputText}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const responseText = message.choices[0].message.content;

    let parsedResponse;
    try {
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      parsedResponse = jsonMatch ? JSON.parse(jsonMatch[0]) : { content: responseText };
    } catch {
      parsedResponse = { content: responseText };
    }

    res.json(parsedResponse);
  } catch (error) {
    console.error('Erreur OpenAI:', error);
    res.status(500).json({
      error: 'Erreur lors de la génération des notes',
      details: error.message,
    });
  }
});

app.post('/api/generate-quiz', async (req, res) => {
  req.body.mode = 'quiz';
  const { content, n_questions = 10, difficulty = 'mix' } = req.body;

  try {
    if (!content) {
      return res.status(400).json({ error: 'Aucun contenu fourni' });
    }

    const prompt = prompts.quiz;

    const message = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: prompt.system,
        },
        {
          role: 'user',
          content: `Génère ${n_questions} questions de quiz (difficulté: ${difficulty}) à partir de ce texte:\n\n${content}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const responseText = message.choices[0].message.content;

    let parsedResponse;
    try {
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      parsedResponse = jsonMatch ? JSON.parse(jsonMatch[0]) : { content: responseText };
    } catch {
      parsedResponse = { content: responseText };
    }

    res.json(parsedResponse);
  } catch (error) {
    console.error('Erreur OpenAI:', error);
    res.status(500).json({
      error: 'Erreur lors de la génération du quiz',
      details: error.message,
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    modes: ['notes', 'quiz', 'flashcards', 'plan', 'questions'],
  });
});

// Info endpoint
app.get('/api/info', (req, res) => {
  res.json({
    name: 'StudyNotes AI Backend',
    version: '2.0.0',
    modes: {
      notes: 'Génère des notes structurées',
      quiz: 'Génère un quiz interactif',
      flashcards: 'Crée des cartes mémoire',
      plan: 'Crée un plan d\'action',
      questions: 'Génère des questions pédagogiques',
    },
    endpoints: {
      'POST /api/generate': 'Route principale (body: text, content, mode, n_questions?, difficulty?)',
      'POST /api/generate-notes': 'Legacy - génère des notes',
      'POST /api/generate-quiz': 'Legacy - génère un quiz',
      'GET /api/health': 'Vérifie le statut du serveur',
      'GET /api/info': 'Informations sur l\'API',
    },
  });
});

app.listen(PORT, '0.0.0.0', () => {
  const apiKey = process.env.OPENAI_API_KEY ? '✅ Configurée' : '❌ Manquante';
  console.log(`
╔════════════════════════════════════╗
║   StudyNotes AI Backend v2.0.0     ║
╚════════════════════════════════════╝

🚀 Serveur démarré sur http://0.0.0.0:${PORT}

📋 Modes disponibles:
   • notes → Notes structurées
   • quiz → Quiz interactif
   • flashcards → Cartes mémoire
   • plan → Plan d'action
   • questions → Questions pédagogiques

🔑 OpenAI API Key: ${apiKey}

💡 Teste avec: curl http://localhost:${PORT}/api/info
  `);
});
