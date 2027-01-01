
import { useState, useEffect } from 'react'

function Horloge() {
  const [heure, setHeure] = useState(new Date())

  useEffect(() => {
    const intervalle = setInterval(() => {
      setHeure(new Date())
    }, 1000)

    return () => {
      clearInterval(intervalle)
    }
  }, [])

  return (
    <div className="horloge">
      <p>Heure actuelle</p>

      <h2>
        {heure.toLocaleTimeString('fr-FR')}
      </h2>

      <p>
        {heure.toLocaleDateString('fr-FR')}
      </p>
    </div>
  )
}

export default Horloge
