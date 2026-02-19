export default function NotesDisplay({ data }) {
  if (!data) return null;

  return (
    <div className="mt-8 w-full max-w-3xl">
      <h2 className="text-3xl font-bold mb-2">{data.title || 'Notes'}</h2>
      
      {data.summary && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-800">{data.summary}</p>
        </div>
      )}

      {data.sections && data.sections.length > 0 && (
        <div className="space-y-6 mb-8">
          {data.sections.map((section, idx) => (
            <section key={idx} className="border-l-4 border-indigo-500 pl-4">
              <h3 className="text-2xl font-semibold mb-3 text-indigo-900">
                {section.heading}
              </h3>
              <p className="text-gray-700 mb-4 whitespace-pre-wrap">{section.content}</p>
              {section.keyPoints && section.keyPoints.length > 0 && (
                <ul className="list-disc list-inside space-y-1 text-gray-600 mb-4">
                  {section.keyPoints.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}

      {data.keyTerms && data.keyTerms.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Termes clés</h3>
          <div className="flex flex-wrap gap-2">
            {data.keyTerms.map((term, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm"
              >
                {term}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
