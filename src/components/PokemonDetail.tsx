import type { Pokemon } from "../utils/types";

interface Props {
    pokemon: Pokemon;
    onBack: () => void;
}

export default function PokemonDetail({ pokemon, onBack }: Props) {
    const sprite =
        pokemon.sprites.other["official-artwork"].front_default ??
        pokemon.sprites.front_default ??
        "";

    return (
        <div className="detail-container">
            <div className="detail-card">

                <button className="back-btn" onClick={onBack}>← Back</button>

                <img className="detail-img" src={sprite} alt={pokemon.name} />

                <h2 className="detail-title">
                    {pokemon.name[0].toUpperCase() + pokemon.name.slice(1)}
                </h2>

                <div className="detail-types">
                    {pokemon.types.map((t) => (
                        <span key={t.type.name} className={`type-badge ${t.type.name}`}>
                            {t.type.name}
                        </span>
                    ))}
                </div>


                <div className="detail-stats-simple">
                    {pokemon.stats.map((s) => (
                        <p key={s.stat.name}>
                            <strong>{s.stat.name.toUpperCase()}</strong> : {s.base_stat}
                        </p>
                    ))}
                </div>

            </div>
        </div>
    );
}
