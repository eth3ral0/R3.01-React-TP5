export default function FiltrePiquant({ burgers = [], seuil = 3 }) {
    const assezPiquants = burgers.filter(({ niveau }) => niveau >= seuil)

    if (assezPiquants.length === 0) {
        return <p>Aucun burger ne correspond</p>
    }

    return (
        <ul>
            {assezPiquants.map(({ nom }) => (
                <li key={nom}>{nom}</li>
            ))}
        </ul>
    )
}