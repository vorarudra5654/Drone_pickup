// ============================================================================
// AuroraBackground: Animated floating background orbs
// ============================================================================

export default function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      <div className="aurora-orb-1 absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-600/25 blur-[110px]" />
      <div className="aurora-orb-2 absolute top-1/3 right-1/4 w-[420px] h-[420px] rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="aurora-orb-3 absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-fuchsia-600/20 blur-[110px]" />
    </div>
  );
}
