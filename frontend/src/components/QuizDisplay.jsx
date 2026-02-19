import { useState } from 'react';

export default function QuizDisplay({ data }) {
  const [answers, setAnswers] = useState({});
  const [revealed, setRevealed] = useState({});

  if (!data || !data.questions) return null;

  const handleSubmit = (qId, optionText) => {
    const question = data.questions.find((q) => q.id === qId);
    if (!question) return;

    const isCorrect = optionText === question.correctAnswer;
    setAnswers({ ...answers, [qId]: { text: optionText, correct: isCorrect } });
    setRevealed({ ...revealed, [qId]: true });
  };

  const correctCount = Object.values(answers).filter((a) => a.correct).length;
  const score = data.questions.length > 0 
    ? Math.round((correctCount / data.questions.length) * 100)
    : 0;

  return (
    <div className="mt-8 w-full max-w-3xl">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-3xl font-bold">{data.title || 'Quiz'}</h2>
        {Object.keys(answers).length > 0 && (
          <div className="text-right">
            <p className="text-sm text-gray-600">Score</p>
            <p className={`text-3xl font-bold ${
              score >= 70 ? 'text-green-600' : score >= 50 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {score}%
            </p>
          </div>
        )}
      </div>

      <div className="space-y-6">
        {data.questions.map((question, idx) => {
          const answered = answers[question.id];
          const isRevealed = revealed[question.id];

          return (
            <div
              key={question.id}
              className="border-2 border-gray-200 rounded-lg p-6 hover:border-indigo-300 transition"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex-1">
                  {idx + 1}. {question.question}
                </h3>
                {isRevealed && (
                  <div className={`ml-4 px-3 py-1 rounded-full text-sm font-semibold ${
                    answered.correct
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {answered.correct ? '✓ Correct' : '✗ Incorrect'}
                  </div>
                )}
              </div>

              <div className="space-y-2 mb-4">
                {question.options.map((option, oIdx) => {
                  const isSelected = answered?.text === option;
                  const isCorrectOption = option === question.correctAnswer;

                  let bgColor = 'bg-gray-50 border-gray-200';
                  if (isRevealed) {
                    if (isCorrectOption) {
                      bgColor = 'bg-green-100 border-green-400';
                    } else if (isSelected && !answered.correct) {
                      bgColor = 'bg-red-100 border-red-400';
                    }
                  } else if (isSelected) {
                    bgColor = 'bg-indigo-100 border-indigo-400';
                  }

                  return (
                    <button
                      key={oIdx}
                      onClick={() => !isRevealed && handleSubmit(question.id, option)}
                      disabled={isRevealed}
                      className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-colors cursor-pointer hover:border-indigo-300 disabled:cursor-not-allowed ${bgColor}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {isRevealed && question.explanation && (
                <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400 rounded">
                  <p className="text-sm text-blue-800">
                    <strong>Explication:</strong> {question.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {Object.keys(answers).length === data.questions.length && (
        <div className="mt-6 p-4 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg text-center">
          <p className="text-sm text-gray-700 mb-2">Quiz terminé!</p>
          <p className="text-2xl font-bold text-indigo-900">
            {correctCount} / {data.questions.length} bonnes réponses
          </p>
        </div>
      )}
    </div>
  );
}
