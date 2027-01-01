
function Filtres({ filtreActuel, onChangerFiltre }) {
  const filtres = [
    { valeur: 'toutes', label: 'Toutes' },
    { valeur: 'a-faire', label: 'À faire' },
    { valeur: 'terminees', label: 'Terminées' },
  ]

  return (
    <div className="filtres">

      {filtres.map((filtre) => (
        <button
          key={filtre.valeur}
          className={
            filtreActuel === filtre.valeur ? 'actif' : ''
          }
          onClick={() => onChangerFiltre(filtre.valeur)}
        >
          {filtre.label}
        </button>
      ))}

    </div>
  )
}

export default Filtres
