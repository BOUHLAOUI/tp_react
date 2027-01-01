function Pied(props) {
    const ANNEE = new Date().getFullYear() 
  return <footer className="pied">TP React-réalisé par {props.auteur}– {ANNEE}</footer>
}
export default Pied