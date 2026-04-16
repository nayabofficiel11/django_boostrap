import ArticleCard from './ArticleCard'

export default function ArticleList({ articles, onEdit, onDelete }) {
  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-gray-400">
        <p className="text-5xl mb-4">📝</p>
        <p className="text-lg font-medium">Aucun article pour l'instant</p>
        <p className="text-sm mt-1">Créez votre premier article avec le bouton ci-dessus.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
