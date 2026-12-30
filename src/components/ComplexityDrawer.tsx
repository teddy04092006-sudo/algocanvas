import { info, type AlgoId } from '../data/algorithmInfo';
export default function ComplexityDrawer({ id }: { id: AlgoId }) {
  const a = info[id];
  return <aside className="w-full lg:w-64 shrink-0 overflow-auto border-l border-[#30363d] p-3 text-sm max-lg:max-h-40">
    <h2 className="text-lg font-semibold">{a.name}</h2>
    <p className="my-2 text-slate-400">{a.desc}</p>
    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
      {[['Tốt nhất', a.best], ['Trung bình', a.avg], ['Xấu nhất', a.worst], ['Bộ nhớ', a.space]].map(([k, v]) =>
        <div key={k} className="contents"><dt className="text-slate-400">{k}</dt><dd className="font-mono">{v}</dd></div>)}
    </dl>
    <p className="my-2 text-emerald-300">{a.guarantee}</p>
    <pre className="whitespace-pre-wrap rounded bg-[#161b22] p-2 text-xs">{a.code}</pre>
  </aside>;
}
