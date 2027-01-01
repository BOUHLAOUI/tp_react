
function Statistiques({ taches }) {
  const total = taches.length

  const terminees = taches.filter(
    (tache) => tache.terminee
  ).length

  const restantes = total - terminees

  return (
    <div className="statistiques">

      <div className="statistique">
        <h3>{total}</h3>
        <p>Total des tâches</p>
      </div>

      <div className="statistique">
        <h3>{terminees}</h3>
        <p>Tâches terminées</p>
      </div>

      <div className="statistique">
        <h3>{restantes}</h3>
        <p>Tâches restantes</p>
      </div>

    </div>
  )
}

export default Statistiques
