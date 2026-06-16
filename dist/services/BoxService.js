import fs from "node:fs/promises";
import { LocalBoxError } from "../models/CustomErrors.js";
export class BoxService {
    caminho = "./pc_box.json";
    async garantirArquivo() {
        try {
            await fs.access(this.caminho);
        }
        catch {
            await fs.writeFile(this.caminho, "[]");
        }
    }
    async listar() {
        await this.garantirArquivo();
        const dados = await fs.readFile(this.caminho, "utf-8");
        return JSON.parse(dados);
    }
    async adicionar(pokemon) {
        const lista = await this.listar();
        const existe = lista.some(item => item.id === pokemon.id);
        if (existe) {
            throw new LocalBoxError("Pokemon ja cadastrado.");
        }
        lista.push(pokemon);
        await fs.writeFile(this.caminho, JSON.stringify(lista, null, 2));
    }
    async remover(id) {
        const lista = await this.listar();
        const novaLista = lista.filter(pokemon => pokemon.id !== id);
        await fs.writeFile(this.caminho, JSON.stringify(novaLista, null, 2));
    }
}
