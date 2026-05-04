import PokemonCard from "./PokemonCard";

interface PokemonListItem {
    name: string;
    url: string;
}

interface Props {
    list: PokemonListItem[];
    onSelect: (url: string) => void;
}

export default function PokemonList({ list, onSelect }: Props) {
    return (
        <div className="grid-container">
            {list.map((p) => (
                <PokemonCard
                    key={p.name}
                    name={p.name}
                    url={p.url}
                    onClick={() => onSelect(p.url)}
                />
            ))}
        </div>
    );
}
