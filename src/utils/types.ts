export interface PokemonType {
    type: {
        name: string;
    };
}

export interface Pokemon {
    id: number;
    name: string;

    sprites: {
        front_default: string | null;
        other: {
            "official-artwork": {
                front_default: string | null;
            };
        };
    };

    types: {
        type: {
            name: string;
        };
    }[];

    stats: {
        base_stat: number;
        stat: {
            name: string;
        };
    }[];
}

