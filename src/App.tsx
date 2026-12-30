import { useState } from 'react';
import TopNavbar, { type Mode } from './components/TopNavbar';
import PathfindingBoard from './components/PathfindingBoard';
import SortingBoard from './components/SortingBoard';
import ComplexityDrawer from './components/ComplexityDrawer';
import type { AlgoId } from './data/algorithmInfo';
import { setMuted } from './utils/audioEngine';

export default function App() {
  const [mode, setMode] = useState<Mode>('path');
  const [path, setPath] = useState<AlgoId>('dijkstra');
  const [sort, setSort] = useState<AlgoId>('quick');
  const [muted, setM] = useState(false);
  return <div className="flex h-dvh flex-col overflow-hidden">
    <TopNavbar mode={mode} setMode={setMode} muted={muted} toggle={() => { setMuted(!muted); setM(!muted); }} />
    <main className="flex min-h-0 flex-1 flex-col lg:flex-row">
      {mode === 'path' ? <PathfindingBoard algo={path} setAlgo={setPath} /> : <SortingBoard algo={sort} setAlgo={setSort} />}
      <ComplexityDrawer id={mode === 'path' ? path : sort} />
    </main>
  </div>;
}
