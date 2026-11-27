import { CATEGORY_STYLES } from '../../data/categoryStyles';

// ============================================================================
// TreeEdges: SVG glowing conduit lines connecting parent-child nodes
// ============================================================================

export default function TreeEdges({ visibleEdges, positions, selectedId, activeSimNodeId }) {
  return (
    <svg className="overflow-visible absolute top-0 left-0 w-1 h-1 pointer-events-none">
      <defs>
        <filter id="glowLine" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {visibleEdges.map((edge) => {
        const p1 = positions[edge.from];
        const p2 = positions[edge.to];
        if (!p1 || !p2) return null;

        const midY = (p1.y + p2.y) / 2;
        const pathD = `M ${p1.x} ${p1.y} C ${p1.x} ${midY}, ${p2.x} ${midY}, ${p2.x} ${p2.y}`;
        const style = CATEGORY_STYLES[edge.category] || CATEGORY_STYLES.root;
        const isHighlighted =
          selectedId === edge.to ||
          selectedId === edge.from ||
          activeSimNodeId === edge.to;

        return (
          <g key={`${edge.from}-${edge.to}`}>
            {/* Outer Glass Tube Glow */}
            <path
              d={pathD}
              fill="none"
              stroke={style.stroke}
              strokeWidth={isHighlighted ? 8 : 4}
              strokeOpacity={isHighlighted ? 0.35 : 0.14}
              filter="url(#glowLine)"
            />
            {/* Crisp Glass Core Line */}
            <path
              d={pathD}
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth={isHighlighted ? 2.5 : 1.5}
            />
            {/* Animated Energy Stream */}
            <path
              d={pathD}
              fill="none"
              stroke={style.stroke}
              strokeWidth={isHighlighted ? 3 : 2}
              strokeOpacity={isHighlighted ? 1 : 0.7}
              className="animate-dash"
            />
            {/* Dual Traveling Light Orbs */}
            <circle r={isHighlighted ? 5 : 3.5} fill="#ffffff" filter="url(#glowLine)">
              <animateMotion
                dur={isHighlighted ? '1.3s' : '2.4s'}
                repeatCount="indefinite"
                path={pathD}
              />
            </circle>
            <circle r={isHighlighted ? 3 : 2} fill={style.stroke}>
              <animateMotion
                dur={isHighlighted ? '1.3s' : '2.4s'}
                begin="0.65s"
                repeatCount="indefinite"
                path={pathD}
              />
            </circle>
          </g>
        );
      })}
    </svg>
  );
}
