export interface Grid { rows: number; cols: number; walls: Set<number>; weights: Set<number>; start: number; end: number }
export interface Step { i: number; visited: boolean }
export interface PathResult { steps: Step[]; path: number[]; cost: number }

export function neighbors(g: Grid, i: number): number[] {
  const r = Math.floor(i / g.cols), c = i % g.cols, out: number[] = [];
  if (r > 0) out.push(i - g.cols);
  if (c < g.cols - 1) out.push(i + 1);
  if (r < g.rows - 1) out.push(i + g.cols);
  if (c > 0) out.push(i - 1);
  return out.filter(n => !g.walls.has(n));
}

function build(g: Grid, prev: Map<number, number>, steps: Step[], found: boolean): PathResult {
  const path: number[] = [];
  if (found) for (let i: number | undefined = g.end; i !== undefined; i = prev.get(i)) path.unshift(i);
  const cost = path.slice(1).reduce((s, i) => s + (g.weights.has(i) ? 5 : 1), 0);
  return { steps, path, cost };
}

/** Best-first search: Dijkstra (h = 0) and A*. */
export function bestFirst(g: Grid, h: (i: number) => number): PathResult {
  const dist = new Map([[g.start, 0]]), prev = new Map<number, number>(), done = new Set<number>(), steps: Step[] = [];
  const open = [{ i: g.start, f: h(g.start) }];
  while (open.length) {
    let b = 0;
    for (let k = 1; k < open.length; k++) if (open[k].f < open[b].f) b = k;
    const { i } = open.splice(b, 1)[0];
    if (done.has(i)) continue;
    done.add(i); steps.push({ i, visited: true });
    if (i === g.end) return build(g, prev, steps, true);
    for (const n of neighbors(g, i)) {
      const d = dist.get(i)! + (g.weights.has(n) ? 5 : 1);
      if (d < (dist.get(n) ?? Infinity)) {
        dist.set(n, d); prev.set(n, i); open.push({ i: n, f: d + h(n) }); steps.push({ i: n, visited: false });
      }
    }
  }
  return build(g, prev, steps, false);
}

/** Unweighted traversal: BFS (queue) and DFS (stack). */
export function traverse(g: Grid, lifo: boolean): PathResult {
  const prev = new Map<number, number>(), seen = new Set<number>(), steps: Step[] = [];
  const open: [number, number?][] = [[g.start]];
  if (!lifo) seen.add(g.start);
  while (open.length) {
    const [i, from] = lifo ? open.pop()! : open.shift()!;
    if (lifo) { if (seen.has(i)) continue; seen.add(i); if (from !== undefined) prev.set(i, from); }
    steps.push({ i, visited: true });
    if (i === g.end) return build(g, prev, steps, true);
    for (const n of neighbors(g, i)) {
      if (seen.has(n)) continue;
      if (!lifo) { seen.add(n); prev.set(n, i); }
      open.push([n, i]); steps.push({ i: n, visited: false });
    }
  }
  return build(g, prev, steps, false);
}
