import { PokemonResumo } from "../models/Pokemon.js";

export function formatarPokemon(
  pokemon: PokemonResumo
): string {

  return `
#${pokemon.id} - ${pokemon.nome}

Tipos: ${pokemon.tipos.join(", ")}

HP: ${pokemon.hp}
Attack: ${pokemon.attack}
Defense: ${pokemon.defense}
`;
}
