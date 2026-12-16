export const quickCode = [
  'quick(v, ini, fim):',
  '  se ini < fim:',
  '    pivô = v[fim];  i = ini - 1',
  '    para j de ini até fim-1:',
  '      se v[j] ≤ pivô: i++; troca(v[i], v[j])',
  '    troca(v[i+1], v[fim])',
  '    quick(v, ini, i);  quick(v, i+2, fim)',
];

export function quickSteps(input) {
  const a = [...input];
  const steps = [];
  const sorted = [];

  function sort(lo, hi) {
    if (lo > hi) return;
    if (lo === hi) {
      sorted.push(lo);
      steps.push({
        kind: 'info',
        array: [...a],
        focus: [lo],
        sorted: [...sorted],
        meta: null,
        line: 1,
        say: `O grupo só tem o ${a[lo]}: ele já está no lugar certo.`,
      });
      return;
    }

    const pivot = a[hi];
    steps.push({
      kind: 'info',
      array: [...a],
      focus: [hi],
      sorted: [...sorted],
      meta: { lo, hi, i: lo - 1, j: lo },
      line: 2,
      say: `Novo capitão: ${pivot}! Ele vai separar o grupo em menores e maiores.`,
    });

    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      const before = [...a];
      const value = before[j];
      const left = value <= pivot;
      const iBefore = i;
      if (left) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
      }
      steps.push({
        kind: 'decide',
        input: 'buttons',
        options: ['left', 'right'],
        expected: left ? 'left' : 'right',
        before,
        after: [...a],
        focus: [j],
        sorted: [...sorted],
        sortedAfter: [...sorted],
        meta: { lo, hi, i: iBefore, j },
        metaAfter: { lo, hi, i, j: j + 1 },
        line: 4,
        lineAfter: 4,
        say: `O ${value} é menor ou maior que o capitão ${pivot}?`,
        hint: `Compare ${value} com ${pivot}. Menores vão para o time azul; maiores, para o laranja.`,
        ok: left ? `${value} < ${pivot}: entrou no time dos menores.` : `${value} > ${pivot}: fica no time dos maiores.`,
        bad: left
          ? `${value} é menor que ${pivot}, então vai para o time dos menores.`
          : `${value} é maior que ${pivot}, então fica no time dos maiores.`,
      });
    }

    [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
    sorted.push(i + 1);
    steps.push({
      kind: 'info',
      array: [...a],
      focus: [i + 1],
      sorted: [...sorted],
      meta: { lo, hi, i, j: hi + 1, placed: i + 1 },
      line: 5,
      say: `O capitão ${pivot} vai para o meio: à esquerda só menores, à direita só maiores. Lugar certo!`,
    });

    sort(lo, i);
    sort(i + 2, hi);
  }

  sort(0, a.length - 1);
  steps.push({
    kind: 'done',
    array: [...a],
    focus: [],
    sorted: a.map((_, k) => k),
    meta: null,
    line: -1,
    say: 'Todos os grupos separados: a turma está em ordem!',
  });
  return steps;
}
