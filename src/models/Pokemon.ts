export interface PokemonApiResponse {
  id: number;
  name: string;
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

export interface PokemonResumo {
  id: number;
  nome: string;
  tipos: string[];
  hp: number;
  attack: number;
  defense: number;
}