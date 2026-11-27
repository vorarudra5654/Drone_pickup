import { useRef } from 'react';

// ============================================================================
// useCanvasDrag: Handles pan & node drag interactions on the canvas
// ============================================================================

export function useCanvasDrag({ zoom, setPan, setPositions }) {
  const dragRef = useRef({
    type: null,
    nodeId: null,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: false
  });

  const handleNodePointerDown = (nodeId, e, positions) => {
    e.stopPropagation();
    const pos = positions[nodeId] || { x: 0, y: 0 };
    dragRef.current = {
      type: 'node',
      nodeId,
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
      moved: false
    };
  };

  const handleCanvasPointerDown = (e, pan) => {
    dragRef.current = {
      type: 'pan',
      nodeId: null,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
      moved: false
    };
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d.type) return;

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      d.moved = true;
    }

    if (d.type === 'node' && d.nodeId) {
      setPositions((prev) => ({
        ...prev,
        [d.nodeId]: {
          x: d.origX + dx / zoom,
          y: d.origY + dy / zoom
        }
      }));
    } else if (d.type === 'pan') {
      setPan({
        x: d.origX + dx,
        y: d.origY + dy
      });
    }
  };

  const handlePointerUp = (onNodeClick) => {
    const d = dragRef.current;
    if (d.type === 'node' && d.nodeId && !d.moved) {
      onNodeClick && onNodeClick(d.nodeId);
    }
    dragRef.current.type = null;
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.08 : 0.92;
    // zoom setter is passed down — handled in component
    return factor;
  };

  return {
    dragRef,
    handleNodePointerDown,
    handleCanvasPointerDown,
    handlePointerMove,
    handlePointerUp,
    handleWheel
  };
}
