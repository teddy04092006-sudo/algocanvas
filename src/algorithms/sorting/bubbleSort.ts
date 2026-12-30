import { recorder } from './recorder';
export function bubbleSort(input: number[]) {
  const r = recorder(input);
  for (let end = r.a.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) if (r.greater(i, i + 1)) { r.swap(i, i + 1); swapped = true; }
    if (!swapped) break;
    r.done(end);
  }
  return r.finish();
}
