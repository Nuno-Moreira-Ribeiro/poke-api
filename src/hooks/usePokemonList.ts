import { useEffect, useState } from "react";

interface PokemonListItem {
    name: string;
    url: string;
}

export const usePokemonList = () => {
    const [list, setList] = useState<PokemonListItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000");
            const data = await res.json();
            setList(data.results);
            setLoading(false);
        };

        load();
    }, []);

    return { list, loading };
};

