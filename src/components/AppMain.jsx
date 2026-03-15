import { useState } from "react"
import languages from "../assets/languages";

export default function AppMain() {

    const [selected, setSelected] = useState(null)

    return (
        <>
            <div className="container">
                {
                    languages.map((language, i) => (
                        <button key={i} onClick={() => setSelected(i)} className={`btn ${i === selected ? "btn-warning" : "btn-outline-secondary text-dark"} m-2`}>{language.title}</button>       //Se l'indice nel bottone corrente è uguale allo stato allora si colora di uno,altrimenti dell'altro
                    ))
                }
                <div className="card row m-2">
                    <div className="card-body bg-secondary-subtle">
                        <h2>{languages[selected]?.title}</h2>
                        {languages[selected]?.description}
                    </div>
                </div>
            </div>
        </>
    )
}