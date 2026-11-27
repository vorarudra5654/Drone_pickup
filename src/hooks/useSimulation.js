import { useState, useEffect } from 'react';
import { NODES_DATA } from '../data/nodesData';
import { SIM_STEPS } from '../data/simulationSteps';
import { computeTreeLayout } from '../utils/treeLayout';

// ============================================================================
// useSimulation: Controls the auto-play delivery simulation ticker
// ============================================================================

export function useSimulation({ setExpandedIds, setPositions, setSelectedId, fitViewFn }) {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simIndex, setSimIndex] = useState(-1);

  useEffect(() => {
    if (!isSimulating) {
      setSimIndex(-1);
      return;
    }

    const all = new Set(Object.keys(NODES_DATA));
    setExpandedIds(all);
    const newLayout = computeTreeLayout(all);
    setPositions(newLayout);
    setTimeout(() => fitViewFn && fitViewFn(newLayout, Object.keys(NODES_DATA)), 80);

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

  return {
    isSimulating,
    setIsSimulating,
    simIndex
  };
}
