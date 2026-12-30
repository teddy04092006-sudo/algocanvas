export default function StatsBar({ items }: { items: [string, string | number][] }) {
  return <div className="flex gap-6 text-sm text-slate-400" aria-live="polite">
    {items.map(([k, v]) => <span key={k}>{k}: <b className="tabular-nums text-cyan-300">{v}</b></span>)}
  </div>;
}
