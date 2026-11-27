import { Maximize2, Minimize2, GitBranch, Plus, Minus, RotateCcw } from 'lucide-react';

// ============================================================================
// CanvasToolbar: Floating toolbar for tree expand/collapse/zoom controls
// ============================================================================

export default function CanvasToolbar({ zoom, setZoom, onExpandAll, onCollapseToRoot, onAutoArrange, onFitView }) {
  return (
    <div
      onPointerDown={(e) => e.stopPropagation()}
      className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-white/[0.06] border border-white/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.25)]"
    >
      <button
        onClick={onExpandAll}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-white/90 hover:bg-white/15 transition"
        title="Expand all crystal bubbles"
      >
        <Maximize2 className="w-3.5 h-3.5 text-cyan-300" />
        <span className="hidden sm:inline">Expand All</span>
      </button>

      <button
        onClick={onCollapseToRoot}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-white/90 hover:bg-white/15 transition"
        title="Collapse to Root"
      >
        <Minimize2 className="w-3.5 h-3.5 text-amber-300" />
        <span className="hidden sm:inline">Collapse</span>
      </button>

      <button
        onClick={onAutoArrange}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-white/90 hover:bg-white/15 transition"
        title="Auto-arrange crystal tree"
      >
        <GitBranch className="w-3.5 h-3.5 text-emerald-300" />
        <span className="hidden sm:inline">Auto-Arrange</span>
      </button>

      <div className="h-4 w-px bg-white/20 mx-0.5" />

      <button
        onClick={() => setZoom((z) => Math.min(1.6, z + 0.15))}
        className="p-1.5 rounded-xl text-white/85 hover:bg-white/15 transition"
        title="Zoom In"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>

      <span className="text-[11px] font-mono text-slate-200 w-9 text-center">
        {Math.round(zoom * 100)}%
      </span>

      <button
        onClick={() => setZoom((z) => Math.max(0.3, z - 0.15))}
        className="p-1.5 rounded-xl text-white/85 hover:bg-white/15 transition"
        title="Zoom Out"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>

      <button
        onClick={onFitView}
        className="p-1.5 rounded-xl text-white/85 hover:bg-white/15 transition"
        title="Reset & Fit View"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
