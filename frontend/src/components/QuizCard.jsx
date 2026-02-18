import { useState } from 'react';

export default function QuizCard({ question }) {
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (option) => {
    if (revealed) return;
    setSelected(option);
    setRevealed(true);
  };

  const isCorrect = selected === question.correct_answer;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h3 className="text-xl font-semibold mb-4">{question.question}</h3>
      <div className="space-y-2">
        {question.options.map((opt, idx) => {
          const isSelected = selected === opt;
          const correct = optionIsCorrect(opt, question.correct_answer);
          return (
            <button
              key={idx}
              onClick={() => handleSelect(opt)}
              disabled={revealed}
              className={`w-full text-left px-4 py-2 rounded-md border transition-colors
                ${isSelected ? (isCorrect ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400') : 'bg-gray-50 border-gray-200'}
                hover:bg-gray-100`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className="mt-4 bg-gray-50 p-4 rounded">
          <p>
            <strong>Correct answer:</strong> {question.correct_answer}
          </p>
          {question.justification && (
            <p className="mt-2 text-gray-700">{question.justification}</p>
          )}
        </div>
      )}
    </div>
  );
}

function optionIsCorrect(opt, correct) {
  return opt === correct;
}
