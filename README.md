# Pokédex TypeScript Lite

## Sobre o projeto

O Pokédex TypeScript Lite é uma aplicação desenvolvida em Node.js com TypeScript que consome dados da PokeAPI e permite organizar Pokémons em um catálogo local.

O projeto foi desenvolvido com arquitetura em camadas, separando responsabilidades entre Controller, Services, Models e Utils.

---
## Arquitetura Utilizada

O projeto foi desenvolvido utilizando arquitetura em camadas:

### Controllers

Responsáveis pela interação com o usuário através do terminal.

- TerminalController.ts

### Services

Responsáveis pelas regras de negócio e integração com serviços externos.

- PokeApiService.ts
- BoxService.ts

### Models

Responsáveis pelas interfaces e classes de domínio.

- Pokemon.ts
- CustomErrors.ts

### Utils

Responsáveis por funções auxiliares reutilizáveis.

- textFormatters.ts

## Objetivo

Praticar conceitos fundamentais de desenvolvimento back-end com:

- Node.js
- TypeScript
- Interfaces
- Classes
- Funções tipadas
- Consumo de APIs
- JSON
- Async/Await
- Fetch
- Tratamento de erros
- Persistência em arquivos
- Git e GitHub
- Kanban

---

## Tecnologias Utilizadas

- Node.js
- TypeScript
- TSX
- PokeAPI
- Git
- GitHub

---

## Estrutura do Projeto

```text
pokedex-typescript-lite
│
├── package.json
├── tsconfig.json
├── pc_box.json
├── README.md
│
└── src
    │
    ├── main.ts
    │
    ├── controllers
    │   └── TerminalController.ts
    │
    ├── services
    │   ├── PokeApiService.ts
    │   └── BoxService.ts
    │
    ├── models
    │   ├── Pokemon.ts
    │   └── CustomErrors.ts
    │
    └── utils
        └── textFormatters.ts
```

---

## Pré-requisitos

Antes de executar o projeto é necessário possuir:

- Node.js
- npm
- Git

---

## Instalação

Clone o repositório:

```bash
git clone LINK_DO_REPOSITORIO
```

Entre na pasta:

```bash
cd pokedex-typescript-lite
```

Instale as dependências:

```bash
npm install
```

---

## Execução

Modo desenvolvimento:

```bash
npm run dev
```

Compilar o projeto:

```bash
npm run build
```

Executar versão compilada:

```bash
npm start
```

---

## Funcionalidades

- Buscar Pokémon por nome ou ID
- Consumir a PokeAPI
- Transformar resposta da API em objeto simplificado
- Salvar Pokémon em catálogo local
- Impedir registros duplicados
- Listar catálogo
- Remover Pokémon por ID
- Persistir dados em arquivo JSON
- Exibir mensagens no terminal

---

## Conceitos Aplicados

### Interfaces TypeScript

Foram utilizadas interfaces para representar:

- PokemonResumo
- PokemonApiResponse

### Async/Await

Utilizado para realizar requisições assíncronas à PokeAPI.

### Fetch

Utilizado para consumir a API oficial dos Pokémons.

### Tratamento de Erros

Implementado através de:

- try/catch
- APIError
- LocalBoxError

### Métodos de Array

Utilizados:

- map()
- filter()
- some()
- find()
- forEach()

---

## Exemplos de Uso

### Buscar Pokémon

Entrada:

pikachu

Saída:

#25 - pikachu

Tipos: electric

HP: 35

Attack: 55

Defense: 40

### Pokémon inexistente

Entrada:

pokemon-inexistente

Saída:

Pokémon não encontrado.

### Remoção

Entrada:

25

Saída:

Pokémon removido com sucesso.

---

## Kanban

Link do Kanban:

COLE_AQUI_SEU_LINK

---

## Branches Utilizadas

- main
- develop
- feat/pokedex
- docs/readme

---

## Melhorias Futuras

- Filtro por tipo
- Ordenação de catálogo
- Estatísticas avançadas
- API própria utilizando Express
- Banco de dados relacional

---

## Autor

Lenon Augusto Santos Santana