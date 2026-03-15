import { useState } from "react"
import languages from "../assets/languages";

export default function AppMain() {

    const [selected, setSelected] = useState(0)

    return (
        <>
            {
                languages.map((language, i) => (
                    <button key={i} onClick={() => setSelected(i)}>{language.title}</button>
                ))
            }
            <div>
                {languages[selected]?.description}
            </div>
        </>
    )
}