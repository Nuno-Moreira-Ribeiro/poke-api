import { useState } from "react";
import { usePokemonList } from "./hooks/usePokemonList";
import { usePokemonDetail } from "./hooks/usePokemonDetail";
import PokemonList from "./components/PokemonList";
import PokemonDetail from "./components/PokemonDetail";

export default function App() {
    const { list, loading } = usePokemonList();
    const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
    const { pokemon, loading: loadingDetail } = usePokemonDetail(selectedUrl);

    const [search, setSearch] = useState("");

    const filteredList = list.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            {!selectedUrl && (
                <>
                    <input
                        className="search-input"
                        type="text"
                        placeholder="Search Pokémon..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />


                    {loading ? (
                        <p>Loading list...</p>
                    ) : (
                        <PokemonList list={filteredList} onSelect={setSelectedUrl} />
                    )}
                </>
            )}

            {selectedUrl && loadingDetail && <p>Loading details...</p>}

            {pokemon && (
                <PokemonDetail
                    pokemon={pokemon}
                    onBack={() => setSelectedUrl(null)}
                />
            )}
        </div>
    );
}
