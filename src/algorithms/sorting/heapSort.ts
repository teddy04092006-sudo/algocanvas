import { recorder } from './recorder';
export function heapSort(input: number[]) {
  const r = recorder(input), n = input.length;
  const sift = (i: number, size: number) => {
    for (;;) {
      let m = i;
      for (const c of [2 * i + 1, 2 * i + 2]) if (c < size && r.greater(c, m)) m = c;
      if (m === i) return;
      r.swap(i, m); i = m;
    }
  };
  for (let i = (n >> 1) - 1; i >= 0; i--) sift(i, n);
  for (let end = n - 1; end > 0; end--) { r.swap(0, end); r.done(end); sift(0, end); }
  return r.finish();
}
