import { useState, useCallback } from 'react';
import { NODES_DATA } from '../data/nodesData';
import { computeTreeLayout } from '../utils/treeLayout';

// ============================================================================
// useTreeState: Manages tree expansion, node positions, and selection
// ============================================================================

export function useTreeState() {
  const [expandedIds, setExpandedIds] = useState(() => new Set(['root']));
  const [positions, setPositions] = useState(() => computeTreeLayout(new Set(['root'])));
  const [selectedId, setSelectedId] = useState('root');

  const toggleExpand = useCallback((nodeId, e) => {
    if (e) e.stopPropagation();
    const node = NODES_DATA[nodeId];
    if (!node || node.children.length === 0) return;

    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        const removeDescendants = (id) => {
          next.delete(id);
          NODES_DATA[id].children.forEach(removeDescendants);
        };
        removeDescendants(nodeId);
      } else {
        next.add(nodeId);
      }
      const newLayout = computeTreeLayout(next);
      setPositions(newLayout);
      return next;
    });
  }, []);

  const expandAll = useCallback((fitViewFn) => {
    const all = new Set(Object.keys(NODES_DATA));
    setExpandedIds(all);
    const newLayout = computeTreeLayout(all);
    setPositions(newLayout);
    setTimeout(() => fitViewFn && fitViewFn(newLayout, Object.keys(NODES_DATA)), 60);
  }, []);

  const collapseToRoot = useCallback((fitViewFn) => {
    const base = new Set(['root']);
    setExpandedIds(base);
    const newLayout = computeTreeLayout(base);
    setPositions(newLayout);
    setSelectedId('root');
    const vis = ['root', ...NODES_DATA.root.children];
    setTimeout(() => fitViewFn && fitViewFn(newLayout, vis), 60);
  }, []);

  const autoArrange = useCallback((currentExpandedIds, visibleNodeIds, fitViewFn) => {
    const newLayout = computeTreeLayout(currentExpandedIds);
    setPositions(newLayout);
    setTimeout(() => fitViewFn && fitViewFn(newLayout, visibleNodeIds), 60);
  }, []);

  const focusNode = useCallback((nodeId) => {
    const ancestors = [];
    let curr = NODES_DATA[nodeId]?.parentId;
    while (curr) {
      ancestors.push(curr);
      curr = NODES_DATA[curr]?.parentId;
    }

    setExpandedIds((prev) => {
      const next = new Set(prev);
      let changed = false;
      ancestors.forEach((a) => {
        if (!next.has(a)) {
          next.add(a);
          changed = true;
        }
      });
      if (changed) {
        const newLayout = computeTreeLayout(next);
        setPositions(newLayout);
      }
      return next;
    });
    setSelectedId(nodeId);
  }, []);

  return {
    expandedIds,
    positions,
    setPositions,
    selectedId,
    setSelectedId,
    toggleExpand,
    expandAll,
    collapseToRoot,
    autoArrange,
    focusNode
  };
}
