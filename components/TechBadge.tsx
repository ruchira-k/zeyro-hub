export default function TechBadge({ label }: { label: string }) {
  return (
    <div className="rounded-xl bg-white/5 border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 hover:bg-white/10 hover:border-cyan-500/50 transition-all cursor-default">
      {label}
    </div>
  );
}