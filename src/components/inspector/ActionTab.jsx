import { Wrench, CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { NODES_DATA } from '../../data/nodesData';

// ============================================================================
// ActionTab: Checklist of actions + sub-system navigation links
// ============================================================================

export default function ActionTab({
  node,
  completedActions,
  expandedIds,
  onToggleAction,
  onToggleExpand,
  setSelectedId
}) {
  return (
    <>
      <div>
        <h4 className="text-xs font-bold text-amber-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Wrench className="w-3.5 h-3.5" />
          Tumhe Kya Karna Padega (Step-by-Step)
        </h4>
        <div className="space-y-2">
          {node.actions.map((action, idx) => {
            const isDone = completedActions.has(`${node.id}:${idx}`);
            return (
              <button
                key={idx}
                onClick={() => onToggleAction(node.id, idx)}
                className={`w-full text-left flex items-start gap-2.5 p-3 rounded-2xl border backdrop-blur-md transition-all ${
                  isDone
                    ? 'bg-emerald-500/15 border-emerald-400/40 text-slate-300 line-through'
                    : 'bg-white/[0.05] border-white/15 text-slate-100 hover:border-cyan-400/50 hover:bg-white/[0.08]'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                )}
                <span className="text-xs leading-relaxed">{action}</span>
              </button>
            );
          })}
        </div>
      </div>

      {node.children.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
            Sub-Systems Inside This ({node.children.length})
          </h4>
          <div className="space-y-1.5">
            {node.children.map((cId) => {
              const child = NODES_DATA[cId];
              return (
                <button
                  key={cId}
                  onClick={() => {
                    if (!expandedIds.has(node.id)) {
                      onToggleExpand(node.id);
                    }
                    setSelectedId(cId);
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-left transition group"
                >
                  <div>
                    <div className="text-xs font-semibold text-white group-hover:text-cyan-200 transition">
                      {child.title}
                    </div>
                    <div className="text-[11px] text-slate-300/80">{child.subtitle}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-cyan-300 transition" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
