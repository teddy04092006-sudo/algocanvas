import { Volume2, VolumeX, Waypoints } from 'lucide-react';
export type Mode = 'path' | 'sort';
export default function TopNavbar(p: { mode: Mode; setMode: (m: Mode) => void; muted: boolean; toggle: () => void }) {
  return <header className="flex items-center gap-2 border-b border-[#30363d] px-3 py-2">
    <Waypoints className="text-cyan-400" /><h1 className="mr-auto font-bold">AlgoCanvas</h1>
    <button className={p.mode === 'path' ? 'on' : ''} onClick={() => p.setMode('path')}>Tìm đường</button>
    <button className={p.mode === 'sort' ? 'on' : ''} onClick={() => p.setMode('sort')}>Sắp xếp</button>
    <button onClick={p.toggle} aria-label={p.muted ? 'Bật tiếng' : 'Tắt tiếng'}>{p.muted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button>
  </header>;
}
