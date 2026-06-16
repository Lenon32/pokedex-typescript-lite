import { PokeApiService } from "./services/PokeApiService.js";
import { BoxService } from "./services/BoxService.js";
import { TerminalController } from "./controllers/TerminalController.js";

const pokeApiService = new PokeApiService();

const boxService = new BoxService();

const controller = new TerminalController(
  pokeApiService,
  boxService
);

controller.iniciar();
