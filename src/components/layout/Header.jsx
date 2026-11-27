import { Plane, Search, Play, Square, X } from 'lucide-react';

// ============================================================================
// Header: Top navigation bar with search, progress meter & simulate button
// ============================================================================

export default function Header({
  searchQuery,
  setSearchQuery,
  progressStats,
  isSimulating,
  setIsSimulating
}) {
  return (
    <header className="relative z-30 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white/[0.04] border-b border-white/15 backdrop-blur-2xl shadow-[inset_0_-1px_0_rgba(255,255,255,0.08)]">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-2xl bg-gradient-to-br from-indigo-500/50 to-cyan-500/40 border border-white/30 backdrop-blur-xl shadow-[0_0_20px_rgba(99,102,241,0.4)]">
          <Plane className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-sm sm:text-base font-bold tracking-tight text-white flex items-center gap-2">
            DroneDrop Crystal Architect
            <span className="hidden md:inline-flex items-center px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-white/10 text-cyan-200 border border-white/20 backdrop-blur-md">
              3D Glass Tree • Double-Click to Open/Hide
            </span>
          </h1>
          <p className="text-[11px] text-slate-300/80 hidden sm:block">
            Drag crystal bubbles freely • Double-click or tap <span className="text-white font-semibold">+ / −</span> • Inspect Code, Cost &amp; Action Plan
          </p>
        </div>
      </div>

      {/* Search + Progress + Simulate */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-300 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search PX4, YOLO, cost..."
            className="w-40 sm:w-52 pl-8 pr-7 py-1.5 text-xs bg-white/[0.07] border border-white/20 rounded-xl text-white placeholder-slate-400 backdrop-blur-xl focus:outline-none focus:border-cyan-400/70"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Startup Readiness Crystal Meter */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/15 backdrop-blur-xl">
          <span className="text-[11px] text-slate-300">Readiness</span>
          <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 transition-all duration-300"
              style={{ width: `${progressStats.pct}%` }}
            />
          </div>
          <span className="text-[11px] font-semibold text-cyan-300">
            {progressStats.done}/{progressStats.total}
          </span>
        </div>

        <button
          onClick={() => setIsSimulating((s) => !s)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold backdrop-blur-xl border transition-all ${
            isSimulating
              ? 'bg-rose-500/30 text-rose-100 border-rose-300/50 shadow-[0_0_20px_rgba(244,63,94,0.35)]'
              : 'bg-gradient-to-r from-emerald-500/60 to-cyan-500/60 text-white border-white/30 shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:brightness-110'
          }`}
        >
          {isSimulating ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              Stop Flow
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              Simulate Flow
            </>
          )}
        </button>
      </div>
    </header>
  );
}
