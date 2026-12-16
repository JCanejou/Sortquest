# SortQuest 2

Jogo web didático de algoritmos de ordenação, no estilo Duolingo.

**Jogue:** https://sortquest-five.vercel.app

Projeto da 2ª avaliação de Estrutura de Dados (UPE), Prof. Rubens Karman.
Equipe: João Canejo, Eduardo, Thomas e Henrique.

## Mundos

| Mundo | Algoritmo | Metáfora |
|---|---|---|
| Aquário das Bolhas | Bubble Sort | Bolhas maiores sobem para o fim |
| Fila do Time | Selection Sort | Escolher sempre o menor da fila |
| Mão de Cartas | Insertion Sort | Encaixar cada carta na mão |
| Capitão Pivô | Quick Sort (Lomuto) | Times azul (≤ pivô) e laranja (> pivô) |

Cada mundo tem lições **Assista**, **Pratique** (3 corações e dica) e **Desafio** (7 elementos, cronômetro), além de um quiz. Também tem XP, estrelas, sequência de dias e uma **Corrida** que compara comparações e trocas entre dois algoritmos.

## Como rodar

```bash
npm install
npm run dev
```

Build de produção: `npm run build` (saída em `dist/`).

## Stack

React 19 · Vite 8 · Tailwind CSS 4 · motion. Sem servidor: o progresso fica no `localStorage`.

## Estrutura

- `src/algorithms/`: geradores de passos de cada algoritmo e a corrida
- `src/scenes/`: cena visual de cada mundo
- `src/screens/`: telas Home, Lição, Quiz, Resultado e Corrida
- `src/components/`: mascote Ordi, ícones, painel de código, confete
- `src/data/worlds.js`: mundos, lições e quizzes
- `src/lib/`: armazenamento, sons e sorteio de números
