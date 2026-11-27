import { SIM_STEPS } from '../../data/simulationSteps';

// ============================================================================
// SimulationTicker: Live delivery simulation progress bar & step label
// ============================================================================

export default function SimulationTicker({ simIndex }) {
  if (simIndex < 0) return null;
  const activeSimStep = SIM_STEPS[simIndex];

  return (
    <div className="relative z-20 bg-emerald-500/15 border-b border-emerald-300/30 backdrop-blur-xl px-4 py-2 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="flex h-2.5 w-2.5 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
        </span>
        <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
          Step {simIndex + 1}/{SIM_STEPS.length}
        </span>
        <span className="text-xs sm:text-sm text-white font-medium">
          {activeSimStep.label}
        </span>
      </div>
      <div className="hidden sm:flex items-center gap-1">
        {SIM_STEPS.map((st, idx) => (
          <div
            key={st.nodeId}
            className={`h-1.5 w-3 rounded-full transition-all ${
              idx <= simIndex ? 'bg-emerald-300 shadow-[0_0_8px_#6ee7b7]' : 'bg-white/15'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
