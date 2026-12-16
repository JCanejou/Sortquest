export const selectionCode = [
  'para i de 0 até n-2:',
  '  menor = i',
  '  para j de i+1 até n-1:',
  '    se v[j] < v[menor]: menor = j',
  '  troca(v[i], v[menor])',
];

export function selectionSteps(input) {
  const a = [...input];
  const n = a.length;
  const steps = [];
  const sorted = [];

  for (let i = 0; i < n - 1; i++) {
    let min = i;
    steps.push({
      kind: 'info',
      watchOnly: true,
      array: [...a],
      focus: [i],
      sorted: [...sorted],
      line: 1,
      say: `Vaga ${i + 1} da fila: começamos achando que o ${a[i]} é o mais baixo.`,
    });
    for (let j = i + 1; j < n; j++) {
      const smaller = a[j] < a[min];
      const prev = a[min];
      if (smaller) min = j;
      steps.push({
        kind: 'info',
        watchOnly: true,
        array: [...a],
        focus: [j],
        mark: min,
        sorted: [...sorted],
        line: 3,
        say: smaller ? `${a[j]} é menor que ${prev}: novo mais baixo!` : `${a[j]} não é menor que ${prev}. Seguimos procurando.`,
      });
    }

    const before = [...a];
    const value = before[min];
    const target = before[i];
    [a[i], a[min]] = [a[min], a[i]];
    const candidates = [];
    for (let k = i; k < n; k++) candidates.push(k);

    steps.push({
      kind: 'decide',
      input: 'tap',
      options: candidates,
      expected: min,
      before,
      after: [...a],
      focus: candidates,
      sorted: [...sorted],
      sortedAfter: [...sorted, i],
      line: 3,
      lineAfter: 4,
      say: `Quem é o mais baixo entre os que ainda não estão na fila?`,
      hint: `Olhe os números nas camisas. O menor número é o mais baixo.`,
      ok: min === i ? `Isso! O ${value} já estava na vaga ${i + 1}.` : `Isso! O ${value} troca de lugar com o ${target} e entra na vaga ${i + 1}.`,
      bad: (choice) => `O ${before[choice]} não é o mais baixo: ainda tem alguém menor que ele.`,
    });
    sorted.push(i);
  }

  steps.push({
    kind: 'done',
    array: [...a],
    focus: [],
    sorted: a.map((_, k) => k),
    line: -1,
    say: 'Fila pronta, do mais baixo para o mais alto!',
  });
  return steps;
}
