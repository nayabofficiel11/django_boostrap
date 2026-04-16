export default function ArticleTable({ articles, selected, onSelect, onEdit, onDelete }) {
  const formatDate = (dateStr) =>
    new Date(dateStr).toISOString().slice(0, 10)

  if (articles.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400 text-sm">
        Aucun article. Créez-en un avec "Create New".
      </div>
    )
  }

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-gray-100">
          <th className="text-left py-3 px-4 font-medium text-gray-500 w-8">
            <input
              type="checkbox"
              className="rounded border-gray-300"
              checked={selected.length === articles.length}
              onChange={(e) =>
                onSelect(e.target.checked ? articles.map((a) => a.id) : [])
              }
            />
          </th>
          <th className="text-left py-3 px-4 font-medium text-gray-500">Title</th>
          <th className="text-left py-3 px-4 font-medium text-gray-500">Author</th>
          <th className="text-left py-3 px-4 font-medium text-gray-500">Date</th>
          <th className="text-left py-3 px-4 font-medium text-gray-500">Actions</th>
        </tr>
      </thead>
      <tbody>
        {articles.map((article) => (
          <tr
            key={article.id}
            className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${
              selected.includes(article.id) ? 'bg-blue-50' : ''
            }`}
          >
            <td className="py-3 px-4">
              <input
                type="checkbox"
                className="rounded border-gray-300"
                checked={selected.includes(article.id)}
                onChange={(e) =>
                  onSelect(
                    e.target.checked
                      ? [...selected, article.id]
                      : selected.filter((id) => id !== article.id)
                  )
                }
              />
            </td>
            <td className="py-3 px-4 text-gray-800 font-medium">{article.titre}</td>
            <td className="py-3 px-4 text-gray-500">{article.auteur}</td>
            <td className="py-3 px-4 text-gray-500">{formatDate(article.date_creation)}</td>
            <td className="py-3 px-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onEdit(article)}
                  className="p-1.5 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                  title="Modifier"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={() => onDelete(article.id)}
                  className="p-1.5 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                  title="Supprimer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
