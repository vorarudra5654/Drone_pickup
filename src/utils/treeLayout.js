import { NODES_DATA } from '../data/nodesData';

// ============================================================================
// TREE LAYOUT UTILITY: Computes x,y positions for each node in the tree
// ============================================================================

const NODE_SLOT_W = 245;
const LEVEL_Y_GAP = 195;
const START_Y = 95;

function calcWidth(id, expandedIds, widths) {
  const node = NODES_DATA[id];
  const isExpanded = expandedIds.has(id);
  const children = isExpanded ? node.children : [];

  if (children.length === 0) {
    widths[id] = NODE_SLOT_W;
    return NODE_SLOT_W;
  }

  let sum = 0;
  children.forEach((cId) => {
    sum += calcWidth(cId, expandedIds, widths);
  });
  widths[id] = Math.max(NODE_SLOT_W, sum);
  return widths[id];
}

function assignPos(id, centerX, depth, expandedIds, widths, positions) {
  positions[id] = { x: centerX, y: START_Y + depth * LEVEL_Y_GAP };
  const node = NODES_DATA[id];
  const isExpanded = expandedIds.has(id);
  const children = isExpanded ? node.children : [];
  if (children.length === 0) return;

  const totalChildWidth = children.reduce((acc, cId) => acc + widths[cId], 0);
  let cursorX = centerX - totalChildWidth / 2;

  children.forEach((cId) => {
    const w = widths[cId];
    assignPos(cId, cursorX + w / 2, depth + 1, expandedIds, widths, positions);
    cursorX += w;
  });
}

export function computeTreeLayout(expandedIds) {
  const positions = {};
  const widths = {};

  calcWidth('root', expandedIds, widths);
  assignPos('root', 720, 0, expandedIds, widths, positions);

  return positions;
}
