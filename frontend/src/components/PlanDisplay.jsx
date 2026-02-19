export default function PlanDisplay({ data }) {
  if (!data || !data.steps) return null;

  const difficultyColor = {
    easy: 'text-green-600',
    medium: 'text-yellow-600',
    hard: 'text-red-600',
  };

  return (
    <div className="mt-8 w-full max-w-3xl">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2">{data.title || 'Plan'}</h2>
        <p className="text-gray-700 mb-4">{data.objective}</p>
        
        <div className="flex gap-4 mb-6">
          {data.estimatedDuration && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="text-lg">⏱️</span>
              <span>{data.estimatedDuration}</span>
            </div>
          )}
          {data.difficulty && (
            <div className={`flex items-center gap-2 text-sm font-semibold ${difficultyColor[data.difficulty]}`}>
              <span>📊</span>
              <span>Difficulté: {data.difficulty}</span>
            </div>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-6">
        {data.steps.map((step, idx) => (
          <div key={idx} className="relative">
            {/* Timeline line */}
            {idx !== data.steps.length - 1 && (
              <div className="absolute left-8 top-16 w-1 h-12 bg-indigo-300"></div>
            )}

            {/* Step card */}
            <div className="flex gap-6">
              {/* Number circle */}
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md">
                  {step.number}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-700 mb-3">{step.description}</p>

                {step.duration && (
                  <div className="text-sm text-gray-600 mb-3">
                    ⏱️ Durée estimée: <strong>{step.duration}</strong>
                  </div>
                )}

                {step.keyPoints && step.keyPoints.length > 0 && (
                  <div className="mb-3">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Points clés:</p>
                    <ul className="list-disc list-inside space-y-1">
                      {step.keyPoints.map((point, i) => (
                        <li key={i} className="text-sm text-gray-600">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {step.resources && step.resources.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {step.resources.map((resource, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full"
                      >
                        {resource}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-8 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
        <h3 className="font-semibold text-gray-900 mb-2">Résumé du plan</h3>
        <ul className="space-y-1 text-sm text-gray-700">
          <li>📌 Étapes: <strong>{data.steps.length}</strong></li>
          {data.estimatedDuration && (
            <li>⏱️ Durée: <strong>{data.estimatedDuration}</strong></li>
          )}
          {data.difficulty && (
            <li>📊 Difficulté: <strong className={difficultyColor[data.difficulty]}>{data.difficulty}</strong></li>
          )}
        </ul>
      </div>
    </div>
  );
}
