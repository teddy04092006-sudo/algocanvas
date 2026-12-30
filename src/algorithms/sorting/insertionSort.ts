import { recorder } from './recorder';
export function insertionSort(input: number[]) {
  const r = recorder(input);
  for (let i = 1; i < r.a.length; i++)
    for (let j = i; j > 0 && r.greater(j - 1, j); j--) r.swap(j - 1, j);
  return r.finish();
}
