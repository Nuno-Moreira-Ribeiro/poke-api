interface Props {
    name: string;
    url: string;
    onClick: () => void;
}

export default function PokemonCard({ name, url, onClick }: Props) {
    const id = url.split("/").filter(Boolean).pop();
    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

    return (
        <div className="pokemon-card" onClick={onClick}>
            <img src={image} alt={name} />
            <h3>{name[0].toUpperCase() + name.slice(1)}</h3>
        </div>
    );
}
