import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

import { PokeApiService } from "../services/PokeApiService.js";
import { BoxService } from "../services/BoxService.js";
import { formatarPokemon } from "../utils/textFormatters.js";

export class TerminalController {

  constructor(
    private readonly pokeApiService: PokeApiService,
    private readonly boxService: BoxService
  ) {}

  async iniciar(): Promise<void> {

    const rl = readline.createInterface({
      input: stdin,
      output: stdout
    });

    while (true) {

      console.log("\n=== POKEDEX TYPESCRIPT LITE ===");
      console.log("1 - Buscar Pokemon");
      console.log("2 - Listar Catalogo");
      console.log("3 - Remover Pokemon");
      console.log("0 - Sair");

      const opcao = await rl.question(
        "Escolha uma opcao: "
      );

      try {

        switch (opcao) {

          case "1": {

            const nome = await rl.question(
              "Nome ou ID: "
            );

            const pokemon =
              await this.pokeApiService.buscarPokemon(nome);

            console.log(
              formatarPokemon(pokemon)
            );

            const salvar = await rl.question(
              "Salvar no catalogo? (s/n): "
            );

            if (
              salvar.toLowerCase() === "s"
            ) {
              await this.boxService.adicionar(
                pokemon
              );

              console.log(
                "Pokemon salvo com sucesso."
              );
            }

            break;
          }

          case "2": {

            const lista =
              await this.boxService.listar();

            if (lista.length === 0) {
              console.log(
                "Catalogo vazio."
              );
              break;
            }

            lista.forEach(
              pokemon =>
                console.log(
                  formatarPokemon(pokemon)
                )
            );

            break;
          }

          case "3": {

            const id = Number(
              await rl.question(
                "ID do Pokemon: "
              )
            );

            await this.boxService.remover(id);

            console.log(
              "Pokemon removido."
            );

            break;
          }

          case "0":

            rl.close();
            return;

          default:

            console.log(
              "Opcao invalida."
            );
        }

      } catch (error) {

        if (error instanceof Error) {
          console.log(error.message);
        }
      }
    }
  }
}
