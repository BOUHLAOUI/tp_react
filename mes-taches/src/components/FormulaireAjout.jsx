
import { useState } from 'react'

function FormulaireAjout({ onAjouter }) {
  const [titre, setTitre] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    const nouveauTitre = titre.trim()

    if (nouveauTitre === '') return

    onAjouter(nouveauTitre)

    setTitre('')
  }

  return (
    <form onSubmit={handleSubmit} className="formulaire">

      <input
        type="text"
        placeholder="Ajouter une nouvelle tâche..."
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
      />

      <button
        type="submit"
        disabled={titre.trim() === ''}
      >
        Ajouter
      </button>

    </form>
  )
}

export default FormulaireAjout
