import { useState } from 'react';

export default function QuestionsDisplay({ data }) {
  const [expandedId, setExpandedId] = useState(null);

  if (!data || !data.questions) return null;

  const typeColors = {
    comprehension: 'blue',
    analysis: 'purple',
    application: 'green',
    synthesis: 'orange',
  };

  const bloomLevelLabels = {
    remember: 'Se souvenir',
    understand: 'Comprendre',
    apply: 'Appliquer',
    analyze: 'Analyser',
    evaluate: 'Évaluer',
    create: 'Créer',
  };

  const difficultyEmoji = {
    easy: '🟢',
    medium: '🟡',
    hard: '🔴',
  };

  return (
    <div className="mt-8 w-full max-w-3xl">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2">{data.title || 'Questions'}</h2>
        <p className="text-gray-600">{data.questions.length} questions à explorer</p>
      </div>

      {/* Filter info */}
      <div className="mb-6 p-3 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          💡 Cliquez sur une question pour voir la réponse suggérée et les détails.
        </p>
      </div>

      {/* Questions list */}
      <div className="space-y-3">
        {data.questions.map((question, idx) => {
          const isExpanded = expandedId === question.id;
          const bgColor = typeColors[question.type] || 'gray';

          return (
            <div
              key={question.id}
              className="border-2 border-gray-200 rounded-lg overflow-hidden hover:border-indigo-300 transition"
            >
              {/* Question header */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : question.id)}
                className="w-full text-left p-4 hover:bg-gray-50 transition flex items-start justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl font-bold text-gray-400">{idx + 1}</span>
                    <span className={`px-2 py-1 text-xs font-semibold text-white rounded bg-${bgColor}-500`}>
                      {question.type || 'comprehension'}
                    </span>
                    {question.difficulty && (
                      <span className="text-sm">{difficultyEmoji[question.difficulty]}</span>
                    )}
                  </div>
                  <p className="text-lg font-semibold text-gray-900">{question.question}</p>
                </div>
                <div className={`text-2xl transition-transform ml-4 flex-shrink-0 ${
                  isExpanded ? 'transform rotate-180' : ''
                }`}>
                  ⌄
                </div>
              </button>

              {/* Answer section */}
              {isExpanded && (
                <div className="border-t border-gray-200 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 space-y-4">
                  {/* Details row */}
                  <div className="flex flex-wrap gap-4 text-sm">
                    {question.type && (
                      <div>
                        <span className="font-semibold text-gray-700">Type:</span>
                        <span className="ml-2 text-gray-600">
                          {question.type === 'comprehension' && 'Compréhension'}
                          {question.type === 'analysis' && 'Analyse'}
                          {question.type === 'application' && 'Application'}
                          {question.type === 'synthesis' && 'Synthèse'}
                        </span>
                      </div>
                    )}
                    {question.difficulty && (
                      <div>
                        <span className="font-semibold text-gray-700">Difficulté:</span>
                        <span className="ml-2 text-gray-600">
                          {question.difficulty === 'easy' && 'Facile'}
                          {question.difficulty === 'medium' && 'Moyen'}
                          {question.difficulty === 'hard' && 'Difficile'}
                        </span>
                      </div>
                    )}
                    {question.bloomLevel && (
                      <div>
                        <span className="font-semibold text-gray-700">Niveau Bloom:</span>
                        <span className="ml-2 text-gray-600">
                          {bloomLevelLabels[question.bloomLevel] || question.bloomLevel}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Answer */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Réponse suggérée:</h4>
                    <div className="p-3 bg-white rounded border border-indigo-200">
                      <p className="text-gray-700 whitespace-pre-wrap">
                        {question.suggestedAnswer}
                      </p>
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="p-3 bg-blue-50 border-l-4 border-blue-400 rounded">
                    <p className="text-sm text-blue-800">
                      💡 <strong>Conseil:</strong> Réfléchissez d'abord à votre propre réponse avant de consulter la réponse suggérée.
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Statistics */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-600 font-semibold">Total</p>
          <p className="text-3xl font-bold text-blue-900">{data.questions.length}</p>
        </div>
        
        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
          <p className="text-sm text-purple-600 font-semibold">Niveaux Bloom</p>
          <p className="text-xs text-purple-700 mt-1">
            {Array.from(new Set(data.questions.map((q) => q.bloomLevel))).join(', ') || '—'}
          </p>
        </div>
      </div>
    </div>
  );
}
