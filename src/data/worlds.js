import { bubbleSteps, bubbleCode } from '../algorithms/bubble';
import { selectionSteps, selectionCode } from '../algorithms/selection';
import { insertionSteps, insertionCode } from '../algorithms/insertion';
import { quickSteps, quickCode } from '../algorithms/quick';

export const worlds = [
  {
    id: 'bubble',
    algo: 'Bubble Sort',
    name: 'Aquário das Bolhas',
    color: '#2BA8F0',
    dark: '#1479C2',
    soft: '#E3F4FF',
    metaphor: 'Num aquário, as bolhas maiores sobem mais rápido. O Bubble Sort faz igual: compara duas bolhas vizinhas e, se a da esquerda for maior, elas trocam de lugar. A cada passada, a maior bolha chega ao topo.',
    rule: 'Esquerda maior que a direita? Troca!',
    complexity: { best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)' },
    note: 'Nesta versão, o Bubble Sort sempre faz todas as passadas: n(n−1)/2 comparações.',
    steps: bubbleSteps,
    code: bubbleCode,
    actions: {
      swap: { label: 'Trocar', tone: 'sun' },
      keep: { label: 'Em ordem', tone: 'mint' },
    },
    quiz: [
      {
        q: 'Depois da 1ª passada do Bubble Sort em [5, 2, 8, 1], onde está o 8?',
        options: ['Na primeira posição', 'Na última posição', 'No meio', 'Não se moveu'],
        answer: 1,
        why: 'A cada passada, a maior bolha sobe até o fim: [2, 5, 1, 8].',
      },
      {
        q: 'O que o Bubble Sort compara em cada passo?',
        options: ['Dois vizinhos', 'O primeiro e o último', 'Todos com um pivô', 'Só os números pares'],
        answer: 0,
        why: 'Ele sempre olha duas posições vizinhas: v[j] e v[j+1].',
      },
      {
        q: 'Quantas comparações esta versão faz com 5 bolhas?',
        options: ['5', '10', '20', '25'],
        answer: 1,
        why: 'n(n−1)/2 = 5 × 4 / 2 = 10 comparações.',
      },
      {
        q: 'Qual a complexidade do Bubble Sort no pior caso?',
        options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n²)'],
        answer: 3,
        why: 'Duas repetições aninhadas sobre o array: cerca de n² operações.',
      },
    ],
  },
  {
    id: 'selection',
    algo: 'Selection Sort',
    name: 'Fila do Time',
    color: '#2FCB7A',
    dark: '#1C9A58',
    soft: '#E2F9EC',
    metaphor: 'O técnico quer o time em fila, do mais baixo para o mais alto. Ele olha todo mundo que ainda não está na fila, escolhe o mais baixo e coloca na próxima vaga. Isso é o Selection Sort: selecionar o menor e trocar.',
    rule: 'Ache o menor de quem sobrou e leve para a próxima vaga.',
    complexity: { best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)' },
    note: 'Faz sempre n(n−1)/2 comparações, mas no máximo n−1 trocas.',
    steps: selectionSteps,
    code: selectionCode,
    quiz: [
      {
        q: 'Em [7, 3, 9, 1], qual número vai primeiro para a posição 0?',
        options: ['7', '3', '1', '9'],
        answer: 2,
        why: 'O Selection Sort procura o menor de todos: o 1.',
      },
      {
        q: 'O que o Selection Sort procura em cada passada?',
        options: ['Dois vizinhos fora de ordem', 'O menor dos que sobraram', 'Um pivô', 'A carta seguinte'],
        answer: 1,
        why: 'Cada passada seleciona o menor da parte não ordenada.',
      },
      {
        q: 'Quantas trocas ele faz, no máximo, com n elementos?',
        options: ['n − 1', 'n²', 'n log n', 'Nenhuma'],
        answer: 0,
        why: 'Uma troca por passada, e são n − 1 passadas.',
      },
      {
        q: 'Qual a complexidade do Selection Sort, em qualquer caso?',
        options: ['O(n)', 'O(n²)', 'O(log n)', 'O(n log n)'],
        answer: 1,
        why: 'Mesmo com o array ordenado ele compara todos com todos: O(n²).',
      },
    ],
  },
  {
    id: 'insertion',
    algo: 'Insertion Sort',
    name: 'Mão de Cartas',
    color: '#FF5D6C',
    dark: '#D93D4C',
    soft: '#FFE8EA',
    metaphor: 'Sabe quando você recebe cartas uma por uma e vai encaixando cada nova no lugar certo da mão? Isso é o Insertion Sort. A parte esquerda está sempre organizada, e cada carta nova entra na posição certa dela.',
    rule: 'Pegue a próxima carta e encaixe na parte organizada.',
    complexity: { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)' },
    note: 'Se a mão já vier quase organizada, ele é muito rápido: O(n).',
    steps: insertionSteps,
    code: insertionCode,
    quiz: [
      {
        q: 'Sua mão é [2, 5, 9] e chega a carta 6. Onde ela entra?',
        options: ['Antes do 2', 'Entre 2 e 5', 'Entre 5 e 9', 'Depois do 9'],
        answer: 2,
        why: '6 é maior que 5 e menor que 9.',
      },
      {
        q: 'O que é verdade sobre a parte esquerda do array?',
        options: ['Está sempre organizada', 'Está sempre vazia', 'Tem só o pivô', 'É sorteada'],
        answer: 0,
        why: 'Cada carta nova é inserida mantendo a parte esquerda em ordem.',
      },
      {
        q: 'Se o array já estiver ordenado, o Insertion Sort é…',
        options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'],
        answer: 2,
        why: 'Cada carta já está no lugar: uma comparação por carta.',
      },
      {
        q: 'E no pior caso (array ao contrário)?',
        options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
        answer: 1,
        why: 'Cada carta nova precisa passar por todas as anteriores.',
      },
    ],
  },
  {
    id: 'quick',
    algo: 'Quick Sort',
    name: 'Capitão Pivô',
    color: '#FF9F1C',
    dark: '#D9790A',
    soft: '#FFF0DC',
    metaphor: 'Na educação física, um capitão (o pivô) separa a turma: quem é menor que ele vai para um time, quem é maior vai para outro. No fim, o capitão fica no meio, no lugar certo, e cada time repete a brincadeira com um novo capitão.',
    rule: 'Menor que o capitão vai para o azul; maior, para o laranja.',
    complexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)' },
    note: 'O pior caso acontece quando o pivô é sempre o menor ou o maior do grupo.',
    steps: quickSteps,
    code: quickCode,
    actions: {
      left: { label: 'Menor', tone: 'blue' },
      right: { label: 'Maior', tone: 'orange' },
    },
    quiz: [
      {
        q: 'Capitão (pivô) 5 em [8, 2, 9, 1, 5]. Quem vai para o time dos menores?',
        options: ['8 e 9', '2 e 1', 'Só o 8', 'Ninguém'],
        answer: 1,
        why: '2 e 1 são menores que 5.',
      },
      {
        q: 'Depois da partição, onde fica o pivô?',
        options: ['Sempre no começo', 'Em qualquer lugar', 'Na posição final correta', 'Sempre no fim'],
        answer: 2,
        why: 'À esquerda só ficam menores e à direita só maiores: é o lugar dele.',
      },
      {
        q: 'Qual a complexidade média do Quick Sort?',
        options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'],
        answer: 1,
        why: 'Em média os grupos se dividem ao meio: log n níveis de n operações.',
      },
      {
        q: 'Quando o Quick Sort fica lento, O(n²)?',
        options: ['Quando o pivô é sempre o menor ou o maior', 'Quando há 10 elementos', 'Nunca', 'Quando o pivô fica no meio'],
        answer: 0,
        why: 'Aí um dos times fica vazio e o problema diminui só 1 por vez.',
      },
    ],
  },
];

export const nodes = [
  { id: 'watch', label: 'Assista', desc: 'O mascote mostra o algoritmo passo a passo', xp: 10 },
  { id: 'practice', label: 'Pratique', desc: 'Sua vez, com dicas e 3 corações', xp: 15 },
  { id: 'quiz', label: 'Quiz', desc: '4 perguntas sobre o algoritmo e a complexidade', xp: 20 },
  { id: 'challenge', label: 'Desafio', desc: 'Mais elementos, sem dicas, contra o relógio', xp: 30 },
];

export const sizes = { watch: 5, practice: 5, challenge: 7 };

export function worldById(id) {
  return worlds.find((w) => w.id === id);
}
