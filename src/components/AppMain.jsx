import languages from "../assets/languages";

export default function AppMain() {

    const selected = 0

    return (
        <>
            {
                languages.map(language => (
                    <button>{language.title}</button>
                ))
            }
            <div>
                {languages[selected].description}
            </div>
        </>
    )
}