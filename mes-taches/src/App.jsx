
import { useState } from 'react'

import Entete from './components/Entete.jsx'
import Pied from './components/Pied.jsx'
import Carte from './components/Carte.jsx'
import Compteur from './components/Compteur.jsx'
import ListeTaches from './components/ListeTaches.jsx'
import FormulaireAjout from './components/FormulaireAjout.jsx'
import Filtres from './components/Filtres.jsx'
import Statistiques from './components/Statistiques.jsx'

const TACHES_INITIALES = [
  {
    id: 1,
    titre: 'Installer Node.js et Vite',
    terminee: true
  },
  {
    id: 2,
    titre: 'Comprendre les composants',
    terminee: true
  },
  {
    id: 3,
    titre: 'Passer des données avec les props',
    terminee: false
  },
  {
    id: 4,
    titre: "Gérer l'état avec useState",
    terminee: false
  },
]

function App() {
  const [taches, setTaches] = useState(TACHES_INITIALES)

  const [filtreActuel, setFiltreActuel] = useState('toutes')

  // Ajouter une tâche
  function ajouterTache(titre) {
    const nouvelleTache = {
      id: Date.now(),
      titre: titre,
      terminee: false
    }

    setTaches((anciennesTaches) => [
      ...anciennesTaches,
      nouvelleTache
    ])
  }

  // Changer l'état d'une tâche
  function basculerTache(id) {
    setTaches((anciennesTaches) =>
      anciennesTaches.map((tache) =>
        tache.id === id
          ? { ...tache, terminee: !tache.terminee }
          : tache
      )
    )
  }

  // Supprimer une tâche
  function supprimerTache(id) {
    setTaches((anciennesTaches) =>
      anciennesTaches.filter(
        (tache) => tache.id !== id
      )
    )
  }

  // Filtrer les tâches
  const tachesFiltrees = taches.filter((tache) => {
    if (filtreActuel === 'a-faire') {
      return !tache.terminee
    }

    if (filtreActuel === 'terminees') {
      return tache.terminee
    }

    return true
  })

  return (
    <div className="app">

      <Entete
        titre="Mes tâches"
        sousTitre="Mon premier projet React"
      />

      <Carte titre="Compteur">
        <Compteur />
      </Carte>

      <Carte titre="Statistiques">
        <Statistiques taches={taches} />
      </Carte>

      <Carte titre="Ajouter une tâche">
        <FormulaireAjout onAjouter={ajouterTache} />
      </Carte>

      <Carte titre="Ma liste de tâches">

        <Filtres
          filtreActuel={filtreActuel}
          onChangerFiltre={setFiltreActuel}
        />

        <ListeTaches
          taches={tachesFiltrees}
          onBasculer={basculerTache}
          onSupprimer={supprimerTache}
        />

      </Carte>

      <Pied auteur="Aymane Bouhlaoui" />

    </div>
  )
}

export default App
