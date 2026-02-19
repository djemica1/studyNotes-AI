import { useState } from 'react';

export default function FlashcardsDisplay({ data }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [studiedCards, setStudiedCards] = useState(new Set());

  if (!data || !data.cards || data.cards.length === 0) return null;

  const card = data.cards[currentIdx];
  const progress = ((currentIdx + 1) / data.cards.length) * 100;

  const handleNext = () => {
    if (currentIdx < data.cards.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
      setFlipped(false);
    }
  };

  const handleMarkStudied = () => {
    const newStudied = new Set(studiedCards);
    newStudied.add(card.id);
    setStudiedCards(newStudied);
  };

  const isStudied = studiedCards.has(card.id);
  const studiedCount = studiedCards.size;

  return (
    <div className="mt-8 w-full max-w-2xl">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2">{data.title || 'Flashcards'}</h2>
        {data.topic && <p className="text-gray-600">Sujet: {data.topic}</p>}
      </div>

      {/* Progress bars */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>{currentIdx + 1} / {data.cards.length}</span>
          <span>{studiedCount} étudiées</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Card */}
      <div
        onClick={() => setFlipped(!flipped)}
        className="relative h-64 mb-6 cursor-pointer perspective group"
      >
        <div
          className={`absolute w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg p-8 flex items-center justify-center transition-transform duration-300 ${
            flipped ? 'transform scale-95 opacity-0' : 'transform scale-100 opacity-100'
          }`}
        >
          <div className="text-center">
            <p className="text-gray-300 text-sm mb-2">Question</p>
            <p className="text-white text-xl font-semibold text-balance">{card.question}</p>
            <p className="text-gray-300 text-xs mt-4">Cliquer pour révéler</p>
          </div>
        </div>

        <div
          className={`absolute w-full h-full bg-gradient-to-br from-green-500 to-teal-600 rounded-xl shadow-lg p-8 flex items-center justify-center transition-transform duration-300 ${
            flipped ? 'transform scale-100 opacity-100' : 'transform scale-95 opacity-0'
          }`}
        >
          <div className="text-center">
            <p className="text-green-100 text-sm mb-2">Réponse</p>
            <p className="text-white text-xl font-semibold text-balance">{card.answer}</p>
            <p className="text-green-100 text-xs mt-4">Cliquer pour retourner</p>
          </div>
        </div>
      </div>

      {/* Card info */}
      {card.category && (
        <div className="mb-4 flex justify-between items-center">
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
            {card.category}
          </span>
          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-800 rounded-full">
            Difficulté: {card.difficulty || 'medium'}
          </span>
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={handlePrev}
          disabled={currentIdx === 0}
          className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          ← Précédente
        </button>
        
        <button
          onClick={handleMarkStudied}
          className={`flex-1 px-4 py-2 font-semibold rounded-lg transition ${
            isStudied
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-300 text-gray-800 hover:bg-gray-400'
          }`}
        >
          {isStudied ? '✓ Étudiée' : 'Marquer étudiée'}
        </button>

        <button
          onClick={handleNext}
          disabled={currentIdx === data.cards.length - 1}
          className="flex-1 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Suivante →
        </button>
      </div>

      {/* All cards overview */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-lg font-semibold mb-3">Aperçu des cartes</h3>
        <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
          {data.cards.map((c, idx) => (
            <button
              key={c.id}
              onClick={() => {
                setCurrentIdx(idx);
                setFlipped(false);
              }}
              className={`p-2 rounded text-left text-xs transition-colors ${
                idx === currentIdx
                  ? 'bg-indigo-600 text-white'
                  : studiedCards.has(c.id)
                  ? 'bg-green-100 text-green-800 hover:bg-green-200'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {idx + 1}. {c.question.substring(0, 30)}...
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
