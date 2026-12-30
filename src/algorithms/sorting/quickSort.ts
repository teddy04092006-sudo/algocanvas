import { recorder } from './recorder';
export function quickSort(input: number[]) {
  const r = recorder(input);
  const sort = (lo: number, hi: number) => {
    if (lo > hi) return;
    if (lo === hi) return r.done(lo);
    const mid = (lo + hi) >> 1;
    if (mid !== hi) r.swap(mid, hi);
    let p = lo;
    for (let i = lo; i < hi; i++) if (r.greater(hi, i)) { if (i !== p) r.swap(i, p); p++; }
    if (p !== hi) r.swap(p, hi);
    r.done(p); sort(lo, p - 1); sort(p + 1, hi);
  };
  sort(0, input.length - 1);
  return r.finish();
}
