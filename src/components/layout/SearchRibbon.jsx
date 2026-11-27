import { ChevronRight } from 'lucide-react';
import { NODES_DATA } from '../../data/nodesData';

// ============================================================================
// SearchBar Results Ribbon: Shows matched node pills below the header
// ============================================================================

export default function SearchRibbon({ searchQuery, searchMatches, focusNode }) {
  if (!searchQuery.trim()) return null;

  return (
    <div className="relative z-20 bg-white/[0.04] border-b border-white/15 backdrop-blur-xl px-4 py-2 flex items-center gap-2 overflow-x-auto">
      <span className="text-xs text-slate-300 shrink-0">
        Matches ({searchMatches.size}):
      </span>
      {searchMatches.size === 0 ? (
        <span className="text-xs text-slate-400">No matching crystal node found.</span>
      ) : (
        Array.from(searchMatches).map((id) => (
          <button
            key={id}
            onClick={() => focusNode(id)}
            className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-white/10 text-cyan-200 border border-white/25 hover:bg-white/20 transition"
          >
            <span>{NODES_DATA[id].title}</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        ))
      )}
    </div>
  );
}
