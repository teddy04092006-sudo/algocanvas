import { useEffect, useRef, useState } from 'react';
import { quickSort } from '../algorithms/sorting/quickSort';
import { mergeSort } from '../algorithms/sorting/mergeSort';
import { heapSort } from '../algorithms/sorting/heapSort';
import { insertionSort } from '../algorithms/sorting/insertionSort';
import { bubbleSort } from '../algorithms/sorting/bubbleSort';
import type { Op } from '../algorithms/sorting/recorder';
import { info, type AlgoId } from '../data/algorithmInfo';
import { tone } from '../utils/audioEngine';
import { useCanvas } from './useCanvas';
import StatsBar from './StatsBar';

const sorts: Partial<Record<AlgoId, (a: number[]) => Op[]>> = { quick: quickSort, merge: mergeSort, heap: heapSort, insertion: insertionSort, bubble: bubbleSort };
const random = (n: number) => Array.from({ length: n }, () => 5 + Math.floor(Math.random() * 96));
const fresh = (arr: number[]) => ({ arr, ops: null as Op[] | null, k: 0, cmp: 0, swaps: 0, ms: 0, active: null as Op | null, done: new Set<number>() });

export default function SortingBoard({ algo, setAlgo }: { algo: AlgoId; setAlgo: (a: AlgoId) => void }) {
  const [count, setCount] = useState(60);
  const [speed, setSpeed] = useState(40);
  const [s, setS] = useState(() => fresh(random(60)));
  const [playing, setPlaying] = useState(false);
  const finished = !!s.ops && s.k >= s.ops.length;

  const advance = (elapsed = 0) => setS(p => {
    const ops = p.ops ?? sorts[algo]!(p.arr);
    const op = ops[p.k];
    if (!op) return p;
    const arr = [...p.arr], done = new Set(p.done);
    let { cmp, swaps } = p;
    if (op.t === 'cmp') cmp++;
    if (op.t === 'swap') { swaps++;[arr[op.i], arr[op.j]] = [arr[op.j], arr[op.i]]; }
    if (op.t === 'set') arr[op.i] = op.v;
    if (op.t === 'done') done.add(op.i);
    return { arr, ops, k: p.k + 1, cmp, swaps, done, ms: p.ms + elapsed, active: op.t === 'done' ? null : op };
  });
  const step = useRef(advance);
  step.current = advance;

  useEffect(() => {
    if (!playing || finished) return;
    let id = 0, last = performance.now(), budget = 0, pending = 0;
    const loop = (now: number) => {
      const dt = now - last; last = now; pending += dt;
      budget += dt * (speed * speed) / 5000; // tối đa 2 ops/ms
      const times = Math.floor(budget); budget -= times;
      for (let t = 0; t < times; t++) step.current(t === 0 ? pending : 0);
      if (times) pending = 0;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [playing, speed, finished]);

  useEffect(() => { const a = s.active; if (a) tone(s.arr[a.i] / 100); }, [s]);
  useEffect(() => { if (finished) setPlaying(false); }, [finished]);

  const { ref } = useCanvas((c, w, h) => {
    const bw = w / s.arr.length, a = s.active;
    c.clearRect(0, 0, w, h);
    s.arr.forEach((v, i) => {
      const hit = a && (a.i === i || ('j' in a && a.j === i));
      c.fillStyle = hit ? (a.t === 'cmp' ? '#facc15' : '#f43f5e') : s.done.has(i) ? '#22c55e' : '#0891b2';
      c.fillRect(i * bw, h - (v / 100) * h, Math.max(1, bw - 1), (v / 100) * h);
    });
  });
  const regen = (n = count) => { setPlaying(false); setS(fresh(random(n))); };

  return <section className="flex min-h-0 flex-1 flex-col gap-2 p-3">
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <select value={algo} aria-label="Thuật toán" onChange={e => { setAlgo(e.target.value as AlgoId); setPlaying(false); setS(p => fresh(p.ops ? random(count) : p.arr)); }}>
        {Object.entries(info).filter(([, v]) => v.kind === 'sort').map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
      </select>
      <button onClick={() => regen()}>Generate New Array</button>
      <button className="on" disabled={finished} onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : s.k ? 'Resume' : 'Start'}</button>
      <button disabled={playing || finished} onClick={() => advance()}>Step Forward</button>
      <label>Số cột {count} <input type="range" min={10} max={150} value={count} onChange={e => { setCount(+e.target.value); regen(+e.target.value); }} /></label>
      <label>Tốc độ <input type="range" min={1} max={100} value={speed} onChange={e => setSpeed(+e.target.value)} /></label>
    </div>
    <StatsBar items={[['Comparisons', s.cmp], ['Swaps', s.swaps], ['Thời gian chạy', (s.ms / 1000).toFixed(1) + ' s']]} />
    <div className="relative min-h-0 flex-1"><canvas ref={ref} className="absolute" /></div>
  </section>;
}
