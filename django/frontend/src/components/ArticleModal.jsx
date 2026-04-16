import { useState, useEffect } from 'react'

export default function ArticleModal({ article, onSave, onClose }) {
  const [titre, setTitre] = useState('')
  const [auteur, setAuteur] = useState('Admin User')
  const [contenu, setContenu] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (article) {
      setTitre(article.titre)
      setAuteur(article.auteur || 'Admin User')
      setContenu(article.contenu)
    }
  }, [article])

  const validate = () => {
    const errs = {}
    if (!titre.trim()) errs.titre = 'Le titre est obligatoire'
    if (!auteur.trim()) errs.auteur = "L'auteur est obligatoire"
    if (!contenu.trim()) errs.contenu = 'Le contenu est obligatoire'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    await onSave({ titre: titre.trim(), auteur: auteur.trim(), contenu: contenu.trim() })
    setLoading(false)
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            {article ? 'Modifier l\'article' : 'Nouvel article'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Titre</label>
            <input
              type="text"
              value={titre}
              onChange={(e) => { setTitre(e.target.value); setErrors(p => ({ ...p, titre: '' })) }}
              placeholder="Titre de l'article"
              className={`border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-300 transition ${
                errors.titre ? 'border-red-400' : 'border-gray-200'
              }`}
            />
            {errors.titre && <p className="text-red-500 text-xs">{errors.titre}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Auteur</label>
            <input
              type="text"
              value={auteur}
              onChange={(e) => { setAuteur(e.target.value); setErrors(p => ({ ...p, auteur: '' })) }}
              placeholder="Nom de l'auteur"
              className={`border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-300 transition ${
                errors.auteur ? 'border-red-400' : 'border-gray-200'
              }`}
            />
            {errors.auteur && <p className="text-red-500 text-xs">{errors.auteur}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Contenu</label>
            <textarea
              value={contenu}
              onChange={(e) => { setContenu(e.target.value); setErrors(p => ({ ...p, contenu: '' })) }}
              placeholder="Écrivez votre article ici..."
              rows={6}
              className={`border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-300 transition resize-none ${
                errors.contenu ? 'border-red-400' : 'border-gray-200'
              }`}
            />
            {errors.contenu && <p className="text-red-500 text-xs">{errors.contenu}</p>}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-600 text-sm hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-60"
            >
              {loading ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
