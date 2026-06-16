import fs from "node:fs/promises";

import { PokemonResumo } from "../models/Pokemon.js";
import { LocalBoxError } from "../models/CustomErrors.js";

export class BoxService {

  private readonly caminho = "./pc_box.json";

  private async garantirArquivo(): Promise<void> {

    try {
      await fs.access(this.caminho);
    } catch {
      await fs.writeFile(
        this.caminho,
        "[]"
      );
    }
  }

  async listar(): Promise<PokemonResumo[]> {

    await this.garantirArquivo();

    const dados = await fs.readFile(
      this.caminho,
      "utf-8"
    );

    return JSON.parse(dados);
  }

  async adicionar(
    pokemon: PokemonResumo
  ): Promise<void> {

    const lista = await this.listar();

    const existe = lista.some(
      item => item.id === pokemon.id
    );

    if (existe) {
      throw new LocalBoxError(
        "Pokemon ja cadastrado."
      );
    }

    lista.push(pokemon);

    await fs.writeFile(
      this.caminho,
      JSON.stringify(lista, null, 2)
    );
  }

  async remover(id: number): Promise<void> {

    const lista = await this.listar();

    const novaLista = lista.filter(
      pokemon => pokemon.id !== id
    );

    await fs.writeFile(
      this.caminho,
      JSON.stringify(novaLista, null, 2)
    );
  }
}