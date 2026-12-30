export type Op =
  | { t: 'cmp' | 'swap'; i: number; j: number }
  | { t: 'set'; i: number; v: number }
  | { t: 'done'; i: number };

export function recorder(input: number[]) {
  const a = [...input], ops: Op[] = [];
  return {
    a, ops,
    greater(i: number, j: number) { ops.push({ t: 'cmp', i, j }); return a[i] > a[j]; },
    swap(i: number, j: number) { ops.push({ t: 'swap', i, j });[a[i], a[j]] = [a[j], a[i]]; },
    set(i: number, v: number) { ops.push({ t: 'set', i, v }); a[i] = v; },
    done(i: number) { ops.push({ t: 'done', i }); },
    finish() { a.forEach((_, i) => ops.push({ t: 'done', i })); return ops; },
  };
}
