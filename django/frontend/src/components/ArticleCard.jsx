export default function ArticleCard({ article, onEdit, onDelete }) {
  const excerpt = article.contenu.length > 120
    ? article.contenu.slice(0, 120) + '...'
    : article.contenu

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('fr-FR', {
      day: '2-digit', month: 'long', year: 'numeric'
    })

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-gray-900 leading-snug">
          {article.titre}
        </h2>
        <p className="text-sm text-gray-400">
          {formatDate(article.date_creation)}
          {article.date_modif !== article.date_creation && (
            <span className="ml-2 italic">· modifié {formatDate(article.date_modif)}</span>
          )}
        </p>
      </div>

      <p className="text-gray-600 text-sm leading-relaxed flex-1">{excerpt}</p>

      <div className="flex gap-2 pt-2 border-t border-gray-100">
        <button
          onClick={() => onEdit(article)}
          className="flex-1 py-1.5 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Modifier
        </button>
        <button
          onClick={() => onDelete(article.id)}
          className="flex-1 py-1.5 text-sm rounded-lg border border-red-100 text-red-500 hover:bg-red-50 transition-colors"
        >
          Supprimer
        </button>
      </div>
    </div>
  )
}
