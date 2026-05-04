import { useEffect, useState } from "react";
import type { Pokemon } from "../utils/types";

export const usePokemon = () => {
    const [pokemons, setPokemons] = useState<Pokemon[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPokemon = async (id: number): Promise<Pokemon> => {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        return await res.json();
    };

    useEffect(() => {
        const loadAll = async () => {
            const promises: Promise<Pokemon>[] = [];

            for (let i = 1; i <= 1000; i++) {
                promises.push(fetchPokemon(i));
            }

            const results = await Promise.all(promises);

            setPokemons(results);
            setLoading(false);
        };

        loadAll();
    }, []);

    return { pokemons, loading };
};
