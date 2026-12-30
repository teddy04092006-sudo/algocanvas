import { recorder } from './recorder';
export function mergeSort(input: number[]) {
  const r = recorder(input);
  const sort = (lo: number, hi: number) => {
    if (lo >= hi) return;
    const mid = (lo + hi) >> 1;
    sort(lo, mid); sort(mid + 1, hi);
    const left = r.a.slice(lo, mid + 1), right = r.a.slice(mid + 1, hi + 1);
    let i = 0, j = 0;
    for (let k = lo; k <= hi; k++) {
      if (i < left.length && j < right.length) r.ops.push({ t: 'cmp', i: lo + i, j: mid + 1 + j });
      r.set(k, j >= right.length || (i < left.length && left[i] <= right[j]) ? left[i++] : right[j++]);
    }
  };
  sort(0, input.length - 1);
  return r.finish();
}
