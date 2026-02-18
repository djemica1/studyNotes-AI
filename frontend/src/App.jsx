import { useState } from 'react';
import axios from 'axios';
import QuizCard from './components/QuizCard.jsx';

function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notesResult, setNotesResult] = useState(null);
  const [quizResult, setQuizResult] = useState(null);
  const [activeTab, setActiveTab] = useState('notes');

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    setNotesResult(null);
    setQuizResult(null);
    try {
      if (activeTab === 'notes') {
        const res = await axios.post('/api/generate-notes', { text: input, content: input });
        setNotesResult(res.data);
      } else if (activeTab === 'quiz') {
        const res = await axios.post('/api/generate-quiz', {
          content: input,
          n_questions: 10,
          difficulty: 'mix',
        });
        setQuizResult(res.data);
      } else {
        // other tabs not implemented yet
        setError('Onglet non supporté pour l’instant.');
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Une erreur est survenue.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold">StudyNotes AI</h1>
        <p className="mt-2 text-lg text-gray-600">
          Transform your lessons into structured, intelligent notes.
        </p>
      </header>

      {/* Tabs */}
      <div className="w-full max-w-2xl mb-6">
        {['notes', 'quiz', 'flashcards', 'plan', 'questions'].map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setError(null);
              setNotesResult(null);
              setQuizResult(null);
            }}
            className={`px-4 py-2 mr-2 rounded-t-lg transition-colors ${
              activeTab === tab
                ? 'bg-white border-t border-l border-r border-gray-200 text-gray-900'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="w-full max-w-2xl">
        <textarea
          className="w-full h-48 p-4 rounded-lg shadow-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none text-gray-800"
          placeholder="Paste your lesson or upload transcript here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button
          className="mt-4 w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center"
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading && (
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
          )}
          {loading
            ? activeTab === 'notes'
              ? 'Analyzing and structuring your content...'
              : activeTab === 'quiz'
              ? 'Generating quiz...'
              : 'Processing...'
            : activeTab === 'notes'
            ? 'Generate Notes'
            : activeTab === 'quiz'
            ? 'Generate Quiz'
            : 'Generate'}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 w-full max-w-2xl bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
          {error}
        </div>
      )}

      {/* Placeholder for other tabs */}
      {['flashcards','plan','questions'].includes(activeTab) && !error && (
        <div className="mt-6 w-full max-w-2xl text-gray-600 italic">
          Feature "{activeTab}" coming soon.
        </div>
      )}

      {/* Result: Notes */}
      {notesResult && (
        <div className="mt-8 w-full max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">{notesResult.title}</h2>
          <div className="prose prose-indigo break-words">
            {notesResult.structured_notes.split('\n').map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        </div>
      )}

      {/* Result: Quiz */}
      {quizResult && quizResult.questions && (
        <div className="mt-8 w-full max-w-3xl space-y-6">
          {quizResult.questions.map((q, qi) => (
            <QuizCard key={qi} question={q} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
