import { AlertTriangle, Lightbulb, Sparkles, Zap, ShieldCheck } from 'lucide-react';

// ============================================================================
// OverviewTab: Problem, Solution, Understanding, Data Flow & Tips panel
// ============================================================================

export default function OverviewTab({ node }) {
  return (
    <>
      <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-300/30 backdrop-blur-md">
        <div className="flex items-center gap-1.5 text-xs font-bold text-rose-200 mb-1">
          <AlertTriangle className="w-3.5 h-3.5" />
          PROBLEM (Kyun Zaroori Hai?)
        </div>
        <p className="text-xs text-slate-200 leading-relaxed">{node.problem}</p>
      </div>

      <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-300/30 backdrop-blur-md">
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-200 mb-1">
          <Lightbulb className="w-3.5 h-3.5" />
          SOLUTION (System Design)
        </div>
        <p className="text-xs text-slate-200 leading-relaxed">{node.solution}</p>
      </div>

      <div className="p-3.5 rounded-2xl bg-white/[0.05] border border-white/15 backdrop-blur-md">
        <h4 className="text-xs font-bold text-cyan-200 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          Deep Understanding
        </h4>
        <p className="text-xs text-slate-200/90 leading-relaxed">{node.understanding}</p>
      </div>

      <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-300/25 backdrop-blur-md">
        <h4 className="text-xs font-bold text-indigo-200 uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5" />
          Live Data Pipeline
        </h4>
        <p className="text-xs font-mono text-indigo-100 leading-relaxed">{node.dataFlow}</p>
      </div>

      <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-300/30 backdrop-blur-md">
        <h4 className="text-xs font-bold text-amber-200 uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          Pro Tip / Mistake to Avoid
        </h4>
        <p className="text-xs text-amber-100/90 leading-relaxed">{node.mistakeToAvoid}</p>
      </div>
    </>
  );
}
