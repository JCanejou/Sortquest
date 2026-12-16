function recorder(input) {
  const a = [...input];
  const frames = [];
  let comparisons = 0;
  let swaps = 0;
  const snap = (pair) => frames.push({ array: [...a], pair, comparisons, swaps });
  const compare = (i, j) => {
    comparisons++;
    snap([i, j]);
  };
  const swap = (i, j) => {
    if (i === j) return;
    [a[i], a[j]] = [a[j], a[i]];
    swaps++;
    snap([i, j]);
  };
  return { a, frames, compare, swap, finish: () => snap([]), totals: () => ({ comparisons, swaps }) };
}

const runners = {
  bubble(r) {
    const { a } = r;
    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 0; j < a.length - 1 - i; j++) {
        r.compare(j, j + 1);
        if (a[j] > a[j + 1]) r.swap(j, j + 1);
      }
    }
  },
  selection(r) {
    const { a } = r;
    for (let i = 0; i < a.length - 1; i++) {
      let min = i;
      for (let j = i + 1; j < a.length; j++) {
        r.compare(j, min);
        if (a[j] < a[min]) min = j;
      }
      r.swap(i, min);
    }
  },
  insertion(r) {
    const { a } = r;
    for (let i = 1; i < a.length; i++) {
      let j = i;
      while (j > 0) {
        r.compare(j - 1, j);
        if (a[j - 1] > a[j]) {
          r.swap(j - 1, j);
          j--;
        } else {
          break;
        }
      }
    }
  },
  quick(r) {
    const { a } = r;
    const sort = (lo, hi) => {
      if (lo >= hi) return;
      let i = lo - 1;
      for (let j = lo; j < hi; j++) {
        r.compare(j, hi);
        if (a[j] <= a[hi]) {
          i++;
          r.swap(i, j);
        }
      }
      r.swap(i + 1, hi);
      sort(lo, i);
      sort(i + 2, hi);
    };
    sort(0, a.length - 1);
  },
};

export function raceFrames(algo, input) {
  const r = recorder(input);
  runners[algo](r);
  r.finish();
  return { frames: r.frames, ...r.totals() };
}
