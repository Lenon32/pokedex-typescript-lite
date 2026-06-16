export function formatarPokemon(pokemon) {
    return `
#${pokemon.id} - ${pokemon.nome}

Tipos: ${pokemon.tipos.join(", ")}

HP: ${pokemon.hp}
Attack: ${pokemon.attack}
Defense: ${pokemon.defense}
`;
}
