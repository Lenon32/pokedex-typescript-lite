
import {
  PokemonApiResponse,
  PokemonResumo
} from "../models/Pokemon.js";

import { APIError } from "../models/CustomErrors.js";

export class PokeApiService {

  async buscarPokemon(
    nomeOuId: string
  ): Promise<PokemonResumo> {

    try {

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nomeOuId.toLowerCase()}`
      );

      if (!response.ok) {
        throw new APIError(
          "Pokemon nao encontrado."
        );
      }

      const data: PokemonApiResponse =
        await response.json();

      const hp =
        data.stats.find(
          stat => stat.stat.name === "hp"
        )?.base_stat ?? 0;

      const attack =
        data.stats.find(
          stat => stat.stat.name === "attack"
        )?.base_stat ?? 0;

      const defense =
        data.stats.find(
          stat => stat.stat.name === "defense"
        )?.base_stat ?? 0;

      return {
        id: data.id,
        nome: data.name,
        tipos: data.types.map(
          tipo => tipo.type.name
        ),
        hp,
        attack,
        defense
      };

    } catch (error) {

      if (error instanceof APIError) {
        throw error;
      }

      throw new APIError(
        "Erro ao consultar a PokeAPI."
      );
    }
  }
}
