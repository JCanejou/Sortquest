export const insertionCode = [
  'para i de 1 até n-1:',
  '  chave = v[i];  j = i - 1',
  '  enquanto j ≥ 0 e v[j] > chave:',
  '    v[j+1] = v[j];  j = j - 1',
  '  v[j+1] = chave',
];

export function insertionSteps(input) {
  const a = [...input];
  const n = a.length;
  const steps = [];

  for (let i = 1; i < n; i++) {
    const key = a[i];
    steps.push({
      kind: 'info',
      watchOnly: true,
      array: [...a],
      focus: [i],
      prefix: i,
      line: 1,
      say: `Pegamos a próxima carta: ${key}. As cartas à esquerda já estão organizadas.`,
    });

    let pos = i;
    while (pos > 0 && a[pos - 1] > key) {
      steps.push({
        kind: 'info',
        watchOnly: true,
        array: [...a],
        focus: [i],
        mark: pos - 1,
        prefix: i,
        line: 2,
        say: `${a[pos - 1]} é maior que ${key}: a carta ${key} precisa ficar antes dele.`,
      });
      pos--;
    }
    if (pos > 0) {
      steps.push({
        kind: 'info',
        watchOnly: true,
        array: [...a],
        focus: [i],
        mark: pos - 1,
        prefix: i,
        line: 2,
        say: `${a[pos - 1]} é menor que ${key}: achamos o lugar!`,
      });
    }

    const before = [...a];
    a.splice(i, 1);
    a.splice(pos, 0, key);
    const slots = [];
    for (let s = 0; s <= i; s++) slots.push(s);

    let ok;
    if (pos === i) ok = `${key} é maior que todas da mão: fica no fim.`;
    else if (pos === 0) ok = `${key} é a menor de todas: vai para o começo!`;
    else ok = `${key} entra entre o ${before[pos - 1]} e o ${before[pos]}.`;

    steps.push({
      kind: 'decide',
      input: 'slot',
      options: slots,
      expected: pos,
      before,
      after: [...a],
      focus: [i],
      prefix: i,
      prefixAfter: i + 1,
      line: 2,
      lineAfter: 4,
      say: `Onde a carta ${key} entra na parte organizada?`,
      hint: `Ela entra logo depois das cartas menores que ${key}.`,
      ok,
      bad: (slot) => {
        if (slot > pos) return `Ali a carta ${key} ficaria depois do ${before[slot - 1]}, que é maior que ela.`;
        return `Ali a carta ${key} ficaria antes do ${before[slot]}, que é menor que ela.`;
      },
    });
  }

  steps.push({
    kind: 'done',
    array: [...a],
    focus: [],
    prefix: n,
    sorted: a.map((_, k) => k),
    line: -1,
    say: 'Mão organizada! Cada carta entrou no lugar certo.',
  });
  return steps;
}
