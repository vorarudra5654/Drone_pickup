// ============================================================================
// CanvasLegend: Bottom-left color legend for the 4 pillars
// ============================================================================

export default function CanvasLegend() {
  return (
    <div className="hidden sm:flex absolute bottom-3 left-3 z-10 items-center gap-3 px-3.5 py-2 rounded-2xl bg-white/[0.06] border border-white/15 backdrop-blur-2xl text-[11px] text-slate-200 shadow-lg">
      <span className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" /> E-Commerce
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" /> Warehouse
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" /> Drone AI
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]" /> Cloud &amp; Law
      </span>
    </div>
  );
}
