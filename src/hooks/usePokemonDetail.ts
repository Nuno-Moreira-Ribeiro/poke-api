import { useEffect, useState } from "react";
import type { Pokemon } from "../utils/types";

export const usePokemonDetail = (url: string | null) => {
    const [pokemon, setPokemon] = useState<Pokemon | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!url) {
            setPokemon(null);
            return;
        }

        const load = async () => {
            setLoading(true);
            const res = await fetch(url);
            const data = await res.json();
            setPokemon(data);
            setLoading(false);
        };

        load();
    }, [url]);

    return { pokemon, loading };
};

