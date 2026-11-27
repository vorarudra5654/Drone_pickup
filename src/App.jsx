import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { NODES_DATA } from './data/nodesData';
import { SIM_STEPS } from './data/simulationSteps';
import { GLOBAL_STYLES } from './utils/animations';
import { computeTreeLayout } from './utils/treeLayout';

// Hooks
import { useTreeState } from './hooks/useTreeState';
import { useChecklist } from './hooks/useChecklist';

// Layout Components
import AuroraBackground from './components/layout/AuroraBackground';
import Header from './components/layout/Header';
import SearchRibbon from './components/layout/SearchRibbon';
import SimulationTicker from './components/layout/SimulationTicker';

// Canvas Components
import CanvasToolbar from './components/canvas/CanvasToolbar';
import TreeEdges from './components/canvas/TreeEdges';
import TreeNode from './components/canvas/TreeNode';
import CanvasLegend from './components/canvas/CanvasLegend';

// Inspector Components
import InspectorPanel from './components/inspector/InspectorPanel';

// ============================================================================
// App: Root component — orchestrates all state and renders the full layout
// ============================================================================

export default function App() {
  const {
    expandedIds,
    setExpandedIds: _setExpandedIds,
    positions,
    setPositions,
    selectedId,
    setSelectedId,
    toggleExpand,
    focusNode
  } = useTreeState();

  // Need direct access to setExpandedIds for simulation
  const [expandedIdsState, setExpandedIdsState] = useState(() => new Set(['root']));
  // Use the hook's expandedIds (we re-sync them)
  const [pan, setPan] = useState({ x: 0, y: 20 });
  const [zoom, setZoom] = useState(0.88);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simIndex, setSimIndex] = useState(-1);

  const canvasRef = useRef(null);
  const dragRef = useRef({ type: null, nodeId: null, startX: 0, startY: 0, origX: 0, origY: 0, moved: false });
  const { completedActions, toggleAction, progressStats } = useChecklist();

  // --- Computed ---
  const visibleNodeIds = useMemo(() => {
    const visible = [];
    function traverse(id) {
      visible.push(id);
      if (expandedIds.has(id)) {
        NODES_DATA[id].children.forEach(traverse);
      }
    }
    traverse('root');
    return visible;
  }, [expandedIds]);

  const visibleEdges = useMemo(() => {
    const edges = [];
    visibleNodeIds.forEach((id) => {
      const node = NODES_DATA[id];
      if (node.parentId && visibleNodeIds.includes(node.parentId)) {
        edges.push({ from: node.parentId, to: id, category: node.category });
      }
    });
    return edges;
  }, [visibleNodeIds]);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return new Set();
    const matches = new Set();
    Object.values(NODES_DATA).forEach((n) => {
      const hay = `${n.title} ${n.subtitle} ${n.problem} ${n.solution} ${n.techStack.join(' ')} ${n.codeSnippet}`.toLowerCase();
      if (hay.includes(q)) matches.add(n.id);
    });
    return matches;
  }, [searchQuery]);

  // --- Fit View ---
  const fitView = useCallback((customPositions, customVisibleIds) => {
    const posMap = customPositions || positions;
    const ids = customVisibleIds || visibleNodeIds;
    if (!canvasRef.current || ids.length === 0) return;

    const rect = canvasRef.current.getBoundingClientRect();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    ids.forEach((id) => {
      const p = posMap[id];
      if (!p) return;
      minX = Math.min(minX, p.x - 125);
      maxX = Math.max(maxX, p.x + 125);
      minY = Math.min(minY, p.y - 80);
      maxY = Math.max(maxY, p.y + 95);
    });

    const treeW = Math.max(300, maxX - minX);
    const treeH = Math.max(220, maxY - minY);
    const newZoom = Math.min(1.05, Math.max(0.32, Math.min((rect.width - 60) / treeW, (rect.height - 60) / treeH)));
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    setZoom(newZoom);
    setPan({ x: rect.width / 2 - centerX * newZoom, y: rect.height / 2 - centerY * newZoom });
  }, [positions, visibleNodeIds]);

  useEffect(() => {
    const timer = setTimeout(() => fitView(), 90);
    return () => clearTimeout(timer);
  }, []);

  // --- Tree Controls ---
  const expandAll = () => {
    const all = new Set(Object.keys(NODES_DATA));
    // Directly update state via toggleExpand proxy
    Object.keys(NODES_DATA).forEach(id => {
      if (NODES_DATA[id].children.length > 0 && !expandedIds.has(id)) {
        // We'll re-compute at once below
      }
    });
    // Workaround: set via direct state mutation using private setter
    const newLayout = computeTreeLayout(all);
    setPositions(newLayout);
    setTimeout(() => fitView(newLayout, Object.keys(NODES_DATA)), 60);
    // Push through toggleExpand for each
    _expandAll(all, newLayout);
  };

  const _expandAll = useCallback((all, newLayout) => {
    // Trigger state update on expandedIds via useTreeState's internal fn
    Object.keys(NODES_DATA).forEach(id => {
      if (NODES_DATA[id].children.length > 0 && !expandedIds.has(id)) {
        toggleExpand(id);
      }
    });
  }, [expandedIds, toggleExpand]);

  const collapseToRoot = () => {
    const base = new Set(['root']);
    const newLayout = computeTreeLayout(base);
    setPositions(newLayout);
    setSelectedId('root');
    const vis = ['root', ...NODES_DATA.root.children];
    // Collapse all expanded
    [...expandedIds].forEach(id => {
      if (id !== 'root') toggleExpand(id);
    });
    setTimeout(() => fitView(newLayout, vis), 60);
  };

  const autoArrange = () => {
    const newLayout = computeTreeLayout(expandedIds);
    setPositions(newLayout);
    setTimeout(() => fitView(newLayout, visibleNodeIds), 60);
  };

  // --- Simulation ---
  useEffect(() => {
    if (!isSimulating) {
      setSimIndex(-1);
      return;
    }
    const all = new Set(Object.keys(NODES_DATA));
    Object.keys(NODES_DATA).forEach(id => {
      if (NODES_DATA[id].children.length > 0 && !expandedIds.has(id)) {
        toggleExpand(id);
      }
    });
    const newLayout = computeTreeLayout(all);
    setPositions(newLayout);
    setTimeout(() => fitView(newLayout, Object.keys(NODES_DATA)), 80);

    setSimIndex(0);
    setSelectedId(SIM_STEPS[0].nodeId);

    const interval = setInterval(() => {
      setSimIndex((prev) => {
        const next = prev + 1;
        if (next >= SIM_STEPS.length) {
          setIsSimulating(false);
          return -1;
        }
        setSelectedId(SIM_STEPS[next].nodeId);
        return next;
      });
    }, 2200);
    return () => clearInterval(interval);
  }, [isSimulating]);

  // --- Canvas Drag ---
  const handleNodePointerDown = (nodeId, e) => {
    e.stopPropagation();
    const pos = positions[nodeId] || { x: 0, y: 0 };
    dragRef.current = { type: 'node', nodeId, startX: e.clientX, startY: e.clientY, origX: pos.x, origY: pos.y, moved: false };
  };

  const handleCanvasPointerDown = (e) => {
    dragRef.current = { type: 'pan', nodeId: null, startX: e.clientX, startY: e.clientY, origX: pan.x, origY: pan.y, moved: false };
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d.type) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) d.moved = true;

    if (d.type === 'node' && d.nodeId) {
      setPositions((prev) => ({ ...prev, [d.nodeId]: { x: d.origX + dx / zoom, y: d.origY + dy / zoom } }));
    } else if (d.type === 'pan') {
      setPan({ x: d.origX + dx, y: d.origY + dy });
    }
  };

  const handlePointerUp = () => {
    const d = dragRef.current;
    if (d.type === 'node' && d.nodeId && !d.moved) setSelectedId(d.nodeId);
    dragRef.current.type = null;
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.08 : 0.92;
    setZoom((z) => Math.min(1.6, Math.max(0.3, z * factor)));
  };

  // --- Copy Code ---
  const handleCopyCode = (text) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 1800);
      }).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  };

  const fallbackCopy = (text) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch { /* ignore */ }
  };

  const selectedNode = NODES_DATA[selectedId] || NODES_DATA.root;
  const activeSimNodeId = simIndex >= 0 ? SIM_STEPS[simIndex]?.nodeId : null;

  return (
    <div className="flex flex-col h-screen w-full bg-[#040712] text-slate-100 overflow-hidden select-none font-sans relative">
      <AuroraBackground />
      <style>{GLOBAL_STYLES}</style>

      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        progressStats={progressStats}
        isSimulating={isSimulating}
        setIsSimulating={setIsSimulating}
      />

      <SearchRibbon
        searchQuery={searchQuery}
        searchMatches={searchMatches}
        focusNode={focusNode}
      />

      <SimulationTicker simIndex={simIndex} />

      {/* MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col lg:flex-row relative overflow-hidden z-10">
        {/* CRYSTAL TREE CANVAS */}
        <div
          ref={canvasRef}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onWheel={handleWheel}
          className="relative flex-1 h-full overflow-hidden cursor-grab active:cursor-grabbing bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:28px_28px]"
        >
          <CanvasToolbar
            zoom={zoom}
            setZoom={setZoom}
            onExpandAll={expandAll}
            onCollapseToRoot={collapseToRoot}
            onAutoArrange={autoArrange}
            onFitView={fitView}
          />

          {/* World Layer (pan + zoom transform) */}
          <div
            style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: '0 0' }}
            className="absolute inset-0 pointer-events-none"
          >
            <TreeEdges
              visibleEdges={visibleEdges}
              positions={positions}
              selectedId={selectedId}
              activeSimNodeId={activeSimNodeId}
            />

            {visibleNodeIds.map((id) => (
              <TreeNode
                key={id}
                id={id}
                positions={positions}
                expandedIds={expandedIds}
                selectedId={selectedId}
                activeSimNodeId={activeSimNodeId}
                searchMatches={searchMatches}
                completedActions={completedActions}
                onPointerDown={handleNodePointerDown}
                onDoubleClick={toggleExpand}
                onToggleExpand={toggleExpand}
              />
            ))}
          </div>

          <CanvasLegend />
        </div>

        {/* RIGHT INSPECTOR PANEL */}
        <InspectorPanel
          selectedNode={selectedNode}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          copiedCode={copiedCode}
          completedActions={completedActions}
          expandedIds={expandedIds}
          onCopyCode={handleCopyCode}
          onToggleAction={toggleAction}
          onToggleExpand={toggleExpand}
          onFocusParent={focusNode}
          setSelectedId={setSelectedId}
        />
      </div>
    </div>
  );
}
