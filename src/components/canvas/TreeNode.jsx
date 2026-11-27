import { Plus, Minus, Move } from 'lucide-react';
import { CATEGORY_STYLES } from '../../data/categoryStyles';
import { ICON_MAP } from '../../data/iconMap';
import { NODES_DATA } from '../../data/nodesData';

// ============================================================================
// TreeNode: Individual crystal/glass bubble node in the tree canvas
// ============================================================================

export default function TreeNode({
  id,
  positions,
  expandedIds,
  selectedId,
  activeSimNodeId,
  searchMatches,
  completedActions,
  onPointerDown,
  onDoubleClick,
  onToggleExpand
}) {
  const node = NODES_DATA[id];
  const pos = positions[id] || { x: 400, y: 200 };
  const style = CATEGORY_STYLES[node.category];
  const Icon = ICON_MAP[node.icon] || ICON_MAP.Rocket;
  const hasChildren = node.children.length > 0;
  const isExpanded = expandedIds.has(id);
  const isSelected = selectedId === id;
  const isSimActive = activeSimNodeId === id;
  const isSearchMatch = searchMatches.has(id);

  const nodeDone = node.actions.filter((_, idx) =>
    completedActions.has(`${id}:${idx}`)
  ).length;

  // Different crystal shapes based on hierarchy level
  const shapeClass =
    node.level === 0
      ? 'w-56 h-56 rounded-full justify-center'  // Root: Crystal Sphere Core
      : node.level === 1
      ? 'w-52 rounded-[30px]'                     // Level 1: Faceted Glass Prism
      : node.level === 2
      ? 'w-48 rounded-[40px]'                     // Level 2: Liquid Glass Orb
      : 'w-44 rounded-2xl';                       // Level 3: Crystal Diamond Capsule

  return (
    <div
      onPointerDown={(e) => onPointerDown(id, e)}
      onDoubleClick={(e) => { if (hasChildren) onDoubleClick(id, e); }}
      style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      className="pointer-events-auto absolute animate-bubble-pop cursor-grab active:cursor-grabbing group"
    >
      {/* Rotating Orbital Ring for Root Crystal Sphere */}
      {node.level === 0 && (
        <div className="pointer-events-none absolute -inset-4 rounded-full border border-dashed border-indigo-300/40 animate-orbit" />
      )}

      <div
        className={`glass-shine relative overflow-hidden flex flex-col items-center text-center transition-all duration-300 ${shapeClass} p-4 bg-gradient-to-br ${style.glassBg} backdrop-blur-2xl border ${
          style.border
        } ${style.glow} shadow-[inset_0_1px_2px_rgba(255,255,255,0.5),inset_0_-8px_20px_rgba(0,0,0,0.25)] ${
          isSelected
            ? `ring-4 ${style.ring} scale-105`
            : 'hover:scale-105 hover:border-white/80'
        } ${isSimActive ? 'animate-crystal-pulse ring-4 ring-white' : ''} ${
          isSearchMatch ? 'ring-4 ring-yellow-300' : ''
        }`}
      >
        {/* Top Liquid Specular Highlight */}
        <div className="pointer-events-none absolute top-1.5 left-1/2 -translate-x-1/2 w-3/4 h-4 rounded-full bg-gradient-to-b from-white/35 to-transparent blur-[1px]" />

        {/* Drag Grip Icon */}
        <div className="absolute top-2.5 left-3.5 opacity-0 group-hover:opacity-80 transition-opacity">
          <Move className="w-3 h-3 text-white" />
        </div>

        {/* Checklist Progress Badge */}
        <div
          className={`absolute ${
            node.level === 0 ? 'top-4 right-7' : 'top-2.5 right-3'
          } text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/35 border border-white/20 text-white backdrop-blur-md`}
        >
          {nodeDone}/{node.actions.length}
        </div>

        {/* Crystal Icon Housing */}
        <div
          className={`p-2.5 ${
            node.level === 3 ? 'rotate-45 rounded-xl' : 'rounded-2xl'
          } bg-white/15 border border-white/35 backdrop-blur-md mb-2 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]`}
        >
          <Icon
            className={`w-5 h-5 text-white ${node.level === 3 ? '-rotate-45' : ''}`}
          />
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-xs sm:text-sm font-bold text-white leading-tight drop-shadow-sm">
          {node.title}
        </h3>
        <span className="text-[10px] text-white/80 mt-0.5 font-medium">
          {node.subtitle}
        </span>

        {/* Expand / Collapse Crystal Pill */}
        {hasChildren && (
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => onToggleExpand(id, e)}
            className="mt-2.5 flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 hover:bg-white/30 text-white text-[11px] font-semibold border border-white/35 backdrop-blur-md shadow-lg transition-all active:scale-95"
            title={isExpanded ? 'Collapse children' : 'Expand children'}
          >
            {isExpanded ? (
              <>
                <Minus className="w-3 h-3" />
                <span>Hide ({node.children.length})</span>
              </>
            ) : (
              <>
                <Plus className="w-3 h-3" />
                <span>Open ({node.children.length})</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
