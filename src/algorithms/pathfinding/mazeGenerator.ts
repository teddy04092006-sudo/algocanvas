export function recursiveBacktracking(rows: number, cols: number): Set<number> {
  const walls = new Set<number>(Array.from({ length: rows * cols }, (_, i) => i));
  const stack: [number, number][] = [[1, 1]];
  walls.delete(cols + 1);
  while (stack.length) {
    const [r, c] = stack[stack.length - 1];
    const next = [[-2, 0], [2, 0], [0, -2], [0, 2]].map(([a, b]) => [r + a, c + b])
      .filter(([y, x]) => y > 0 && x > 0 && y < rows - 1 && x < cols - 1 && walls.has(y * cols + x));
    if (!next.length) { stack.pop(); continue; }
    const [y, x] = next[Math.floor(Math.random() * next.length)];
    walls.delete(((r + y) / 2) * cols + (c + x) / 2); walls.delete(y * cols + x);
    stack.push([y, x]);
  }
  return walls;
}
export const randomWalls = (rows: number, cols: number) =>
  new Set(Array.from({ length: rows * cols }, (_, i) => i).filter(() => Math.random() < 0.28));
