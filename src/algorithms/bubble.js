export const bubbleCode = [
  'para i de 0 até n-2:',
  '  para j de 0 até n-2-i:',
  '    se v[j] > v[j+1]:',
  '      troca(v[j], v[j+1])',
];

export function bubbleSteps(input) {
  const a = [...input];
  const n = a.length;
  const steps = [];
  const sorted = [];

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      const before = [...a];
      const x = before[j];
      const y = before[j + 1];
      const swap = x > y;
      if (swap) [a[j], a[j + 1]] = [a[j + 1], a[j]];
      steps.push({
        kind: 'decide',
        input: 'buttons',
        options: ['swap', 'keep'],
        expected: swap ? 'swap' : 'keep',
        before,
        after: [...a],
        focus: [j, j + 1],
        sorted: [...sorted],
        sortedAfter: [...sorted],
        line: 2,
        lineAfter: swap ? 3 : 2,
        say: `A bolha ${x} é maior que a bolha ${y}?`,
        hint: `Compare os números: ${x} e ${y}. Se o da esquerda for maior, as bolhas trocam.`,
        ok: swap ? `${x} > ${y}: a bolha maior subiu para a direita!` : `${x} < ${y}: já estão em ordem.`,
        bad: swap
          ? `${x} é maior que ${y}. A bolha maior precisa ir para a direita: troque!`
          : `${x} é menor que ${y}. Elas já estão em ordem: não precisa trocar.`,
      });
    }
    sorted.push(n - 1 - i);
    steps.push({
      kind: 'info',
      array: [...a],
      focus: [n - 1 - i],
      sorted: [...sorted],
      line: 0,
      say: `Fim da passada ${i + 1}: a bolha ${a[n - 1 - i]} chegou ao topo e não sai mais de lá.`,
    });
  }

  steps.push({
    kind: 'done',
    array: [...a],
    focus: [],
    sorted: a.map((_, k) => k),
    line: -1,
    say: 'Todas as bolhas em ordem, da menor para a maior!',
  });
  return steps;
}
