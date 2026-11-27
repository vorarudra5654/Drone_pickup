import { useState, useEffect } from 'react';
import { NODES_DATA } from '../data/nodesData';

// ============================================================================
// useChecklist: Manages action item checklist with localStorage persistence
// ============================================================================

export function useChecklist() {
  const [completedActions, setCompletedActions] = useState(() => {
    try {
      const saved = localStorage.getItem('drone_startup_checklist_v1');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Persist to localStorage whenever checklist changes
  useEffect(() => {
    try {
      localStorage.setItem(
        'drone_startup_checklist_v1',
        JSON.stringify(Array.from(completedActions))
      );
    } catch {
      // Ignore storage errors
    }
  }, [completedActions]);

  const toggleAction = (nodeId, idx) => {
    const key = `${nodeId}:${idx}`;
    setCompletedActions((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  // Calculate overall startup readiness stats
  const progressStats = (() => {
    let total = 0;
    Object.values(NODES_DATA).forEach((n) => {
      total += n.actions.length;
    });
    const done = completedActions.size;
    return {
      total,
      done,
      pct: total > 0 ? Math.round((done / total) * 100) : 0
    };
  })();

  return { completedActions, toggleAction, progressStats };
}
