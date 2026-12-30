import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { dijkstra } from '../algorithms/pathfinding/dijkstra';
import { astar, type Heuristic } from '../algorithms/pathfinding/astar';
import { bfs } from '../algorithms/pathfinding/bfs';
import { dfs } from '../algorithms/pathfinding/dfs';
import { recursiveBacktracking, randomWalls } from '../algorithms/pathfinding/mazeGenerator';
import type { Grid, PathResult } from '../algorithms/pathfinding/search';
import { info, type AlgoId } from '../data/algorithmInfo';
import { tone } from '../utils/audioEngine';
import { useCanvas } from './useCanvas';
import StatsBar from './StatsBar';

const ROWS = 25, COLS = 51, START = 11 * COLS + 5, END = 11 * COLS + 45;
type Tool = 'wall' | 'weight' | 'erase';
const empty = (): Grid => ({ rows: ROWS, cols: COLS, walls: new Set(), weights: new Set(), start: START, end: END });

export default function PathfindingBoard({ algo, setAlgo }: { algo: AlgoId; setAlgo: (a: AlgoId) => void }) {
  const [grid, setGrid] = useState<Grid>(empty);
  const [tool, setTool] = useState<Tool>('wall');
  const [heur, setHeur] = useState<Heuristic>('manhattan');
  const [result, setResult] = useState<PathResult | null>(null);
  const [n, setN] = useState(0);
  const drag = useRef<'start' | 'end' | Tool | null>(null), lastCell = useRef(-1);
  const total = result ? result.steps.length + result.path.length : 0;
  const reset = () => { setResult(null); setN(0); };

  useEffect(() => {
    if (!result || n >= total) return;
    const id = requestAnimationFrame(() => {
      const s = result.steps[n];
      tone(((s ? s.i : result.path[n - result.steps.length]) % COLS) / COLS);
      setN(Math.min(total, n + (s ? 6 : 1)));
    });
    return () => cancelAnimationFrame(id);
  }, [result, n, total]);

  const state = useMemo(() => {
    const visited = new Set<number>(), frontier = new Set<number>();
    result?.steps.slice(0, n).forEach(s => {
      if (s.visited) { visited.add(s.i); frontier.delete(s.i); } else if (!visited.has(s.i)) frontier.add(s.i);
    });
    const path = new Set(result?.path.slice(0, Math.max(0, n - result.steps.length)));
    return { visited, frontier, path };
  }, [result, n]);

  const { ref, size } = useCanvas((c, w, h) => {
    const s = Math.min(w / COLS, h / ROWS);
    c.clearRect(0, 0, w, h);
    for (let i = 0; i < ROWS * COLS; i++) {
      const x = (i % COLS) * s, y = Math.floor(i / COLS) * s;
      c.shadowBlur = state.path.has(i) ? 10 : 0; c.shadowColor = '#facc15';
      c.fillStyle = i === grid.start ? '#22c55e' : i === grid.end ? '#ef4444' : grid.walls.has(i) ? '#8b949e'
        : state.path.has(i) ? '#facc15' : state.visited.has(i) ? (grid.weights.has(i) ? '#155e75' : '#0891b2')
          : state.frontier.has(i) ? '#67e8f9' : grid.weights.has(i) ? '#78350f' : '#161b22';
      c.fillRect(x + 0.5, y + 0.5, s - 1, s - 1);
      if (grid.weights.has(i)) { c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(x + s / 2, y + s / 2, s / 7, 0, 7); c.fill(); }
    }
  });

  const cellAt = (e: PointerEvent) => {
    const b = ref.current!.getBoundingClientRect(), s = Math.min(size.w / COLS, size.h / ROWS);
    const c = Math.floor((e.clientX - b.left) / s), r = Math.floor((e.clientY - b.top) / s);
    return r >= 0 && c >= 0 && r < ROWS && c < COLS ? r * COLS + c : -1;
  };
  const paint = (i: number) => setGrid(g => {
    const d = drag.current;
    if (!d || i < 0) return g;
    if (d === 'start' || d === 'end') return i === (d === 'start' ? g.end : g.start) || g.walls.has(i) ? g : { ...g, [d]: i };
    if (i === g.start || i === g.end) return g;
    const walls = new Set(g.walls), weights = new Set(g.weights);
    walls.delete(i); weights.delete(i);
    if (d === 'wall') walls.add(i); else if (d === 'weight') weights.add(i);
    return { ...g, walls, weights };
  });
  /** Fill skipped cells so a fast drag leaves no gaps. */
  const stroke = (i: number) => {
    const a = lastCell.current;
    if (i < 0 || i === a) return;
    if (a >= 0 && drag.current !== 'start' && drag.current !== 'end') {
      const ar = Math.floor(a / COLS), ac = a % COLS, dr = Math.floor(i / COLS) - ar, dc = (i % COLS) - ac;
      const len = Math.max(Math.abs(dr), Math.abs(dc));
      for (let k = 1; k < len; k++) paint(Math.round(ar + dr * k / len) * COLS + Math.round(ac + dc * k / len));
    }
    paint(i); lastCell.current = i;
  };

  const run = () => {
    setN(0);
    setResult(algo === 'astar' ? astar(grid, heur) : algo === 'bfs' ? bfs(grid) : algo === 'dfs' ? dfs(grid) : dijkstra(grid));
  };
  const maze = (make: typeof randomWalls) => {
    const walls = make(ROWS, COLS);
    walls.delete(START); walls.delete(END);
    reset(); setGrid({ ...empty(), walls });
  };
  const finished = result && n >= total;

  return <section className="flex min-h-0 flex-1 flex-col gap-2 p-3">
    <div className="flex flex-wrap items-center gap-2">
      <select value={algo} onChange={e => { setAlgo(e.target.value as AlgoId); reset(); }} aria-label="Thuật toán">
        {Object.entries(info).filter(([, v]) => v.kind === 'path').map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
      </select>
      {algo === 'astar' && <select value={heur} onChange={e => { setHeur(e.target.value as Heuristic); reset(); }} aria-label="Heuristic">
        <option value="manhattan">Manhattan</option><option value="euclidean">Euclidean</option></select>}
      <button className="on" onClick={run}>Chạy</button>
      {(['wall', 'weight', 'erase'] as Tool[]).map(t => <button key={t} className={tool === t ? 'on' : ''} onClick={() => setTool(t)}>
        {{ wall: 'Tường', weight: 'Bùn (5)', erase: 'Tẩy' }[t]}</button>)}
      <button onClick={() => maze(recursiveBacktracking)}>Generate Maze</button>
      <button onClick={() => maze(randomWalls)}>Random Walls</button>
      <button onClick={reset}>Clear Path</button>
      <button onClick={() => { reset(); setGrid(empty()); }}>Clear Board</button>
    </div>
    <StatsBar items={[['Visited Nodes', state.visited.size], ['Path Length', finished ? (result.path.length ? result.path.length - 1 : 'Không có đường') : '–'],
    ['Chi phí', finished && result.path.length ? result.cost : '–']]} />
    <div className="relative min-h-0 flex-1"><canvas ref={ref} className="absolute"
      onPointerDown={e => {
        if (e.button !== 0) return;
        const i = cellAt(e);
        drag.current = i === grid.start ? 'start' : i === grid.end ? 'end' : tool;
        lastCell.current = -1; e.currentTarget.setPointerCapture(e.pointerId); reset(); stroke(i);
      }}
      onPointerMove={e => drag.current && stroke(cellAt(e))}
      onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} /></div>
  </section>;
}
