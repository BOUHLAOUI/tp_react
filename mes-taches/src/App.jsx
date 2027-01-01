
import { useState, useEffect } from 'react'

import Entete from './components/Entete.jsx'
import Pied from './components/Pied.jsx'
import Carte from './components/Carte.jsx'
import Compteur from './components/Compteur.jsx'
import ListeTaches from './components/ListeTaches.jsx'
import FormulaireAjout from './components/FormulaireAjout.jsx'
import Filtres from './components/Filtres.jsx'
import Statistiques from './components/Statistiques.jsx'
import Horloge from './components/Horloge.jsx'

function App() {
  const [taches, setTaches] = useState([])
  const [filtreActuel, setFiltreActuel] = useState('toutes')

  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  // Charger les tâches depuis le fichier JSON
  useEffect(() => {
    async function chargerTaches() {
      try {
        setChargement(true)
        setErreur(null)

        const reponse = await fetch('/taches.json')

        if (!reponse.ok) {
          throw new Error('Impossible de charger les tâches.')
        }

        const donnees = await reponse.json()

        setTaches(donnees)

      } catch (error) {
        setErreur(error.message)

      } finally {
        setChargement(false)
      }
    }

    chargerTaches()
  }, [])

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

  // Calculer les tâches restantes
  const restantes = taches.filter(
    (tache) => !tache.terminee
  ).length

  // Modifier le titre de l'onglet
  useEffect(() => {
    document.title = `(${restantes}) Mes tâches`
  }, [restantes])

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

      <Carte titre="Horloge">
        <Horloge />
      </Carte>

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

        {chargement ? (
          <p>Chargement des tâches...</p>
        ) : erreur ? (
          <p className="erreur">
            Erreur : {erreur}
          </p>
        ) : (
          <ListeTaches
            taches={tachesFiltrees}
            onBasculer={basculerTache}
            onSupprimer={supprimerTache}
          />
        )}

      </Carte>

      <Pied auteur="Aymane Bouhlaoui" />

    </div>
  )
}

export default App
