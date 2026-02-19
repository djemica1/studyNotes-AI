import { useState } from 'react';
import NotesDisplay from './components/NotesDisplay.jsx';
import QuizDisplay from './components/QuizDisplay.jsx';
import FlashcardsDisplay from './components/FlashcardsDisplay.jsx';
import PlanDisplay from './components/PlanDisplay.jsx';
import QuestionsDisplay from './components/QuestionsDisplay.jsx';

const API_BASE_URL = 'http://localhost:8000';

const MODES = {
  notes: { label: 'Notes', icon: '📝', description: 'Notes structurées' },
  quiz: { label: 'Quiz', icon: '❓', description: 'Quiz interactif' },
  flashcards: { label: 'Flashcards', icon: '🎴', description: 'Cartes mémoire' },
  plan: { label: 'Plan', icon: '📋', description: 'Plan d\'action' },
  questions: { label: 'Questions', icon: '❔', description: 'Questions pédagogiques' },
};

function App() {
  const [input, setInput] = useState('');
  const [activeTab, setActiveTab] = useState('notes');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleGenerate = async () => {
    if (!input.trim()) {
      setError('Veuillez entrer du texte');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: input,
          mode: activeTab,
          n_questions: 10,
          difficulty: 'mix',
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Erreur ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error('Erreur:', err);
      setError(
        err.message || 'Une erreur est survenue. Vérifiez que le backend est en cours d\'exécution.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setError(null);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🎓</span>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">StudyNotes AI</h1>
              <p className="text-sm text-gray-600">
                Transformez vos cours en contenu structuré avec l'IA
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <div className="flex gap-2 flex-wrap">
            {Object.entries(MODES).map(([key, mode]) => (
              <button
                key={key}
                onClick={() => handleTabChange(key)}
                className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  activeTab === key
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-indigo-300 hover:shadow-md'
                }`}
              >
                <span>{mode.icon}</span>
                <span>{mode.label}</span>
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {MODES[activeTab].description}
          </p>
        </div>

        {/* Input area */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Collez votre contenu ici:
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder="Collez votre cours, article, ou texte à analyser..."
            className="w-full h-48 p-4 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 resize-none disabled:bg-gray-100 disabled:cursor-not-allowed transition"
          />

          {/* Character count */}
          <div className="flex justify-between items-center mt-3">
            <span className="text-xs text-gray-500">
              {input.length} caractères
            </span>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    ></path>
                  </svg>
                  Génération en cours...
                </>
              ) : (
                <>
                  <span>✨</span>
                  <span>Générer</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 mb-6">
            <div className="flex gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="font-semibold text-red-800">Erreur</p>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <svg
                className="animate-spin h-12 w-12 text-indigo-600 mb-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
              <p className="text-gray-700 font-semibold">
                Génération de votre {MODES[activeTab].label.toLowerCase()}...
              </p>
              <p className="text-sm text-gray-500 mt-1">Cela peut prendre quelques secondes</p>
            </div>
          </div>
        )}

        {/* Results */}
        {result && !loading && (
          <div className="animate-fadeIn">
            {activeTab === 'notes' && <NotesDisplay data={result} />}
            {activeTab === 'quiz' && <QuizDisplay data={result} />}
            {activeTab === 'flashcards' && <FlashcardsDisplay data={result} />}
            {activeTab === 'plan' && <PlanDisplay data={result} />}
            {activeTab === 'questions' && <QuestionsDisplay data={result} />}

            {/* Result metadata */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Généré le {new Date(result.timestamp).toLocaleString('fr-FR')}
              </p>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!result && !loading && !error && (
          <div className="text-center py-12 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border-2 border-dashed border-indigo-200">
            <div className="text-5xl mb-4">{MODES[activeTab].icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun contenu généré
            </h3>
            <p className="text-gray-600">
              Collez du texte et cliquez sur "Générer" pour créer des {MODES[activeTab].label.toLowerCase()}
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p>
            StudyNotes AI • Alimenté par{' '}
            <span className="font-semibold">OpenAI</span> • © 2024
          </p>
        </div>
      </footer>

      {/* Animation styles */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}

export default App;
