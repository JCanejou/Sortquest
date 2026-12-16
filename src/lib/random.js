export function randomArray(size, min = 1, max = 20) {
  for (;;) {
    const pool = [];
    for (let v = min; v <= max; v++) pool.push(v);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const arr = pool.slice(0, size);
    const sorted = arr.every((v, i) => i === 0 || arr[i - 1] < v);
    if (!sorted) return arr;
  }
}
