// ============================================================================
// CUSTOM ANIMATIONS: Global CSS keyframes & animation classes
// ============================================================================

export const GLOBAL_STYLES = `
  @keyframes dashFlow {
    to { stroke-dashoffset: -48; }
  }
  @keyframes bubblePop {
    0% { opacity: 0; transform: translate(-50%, -50%) scale(0.4); }
    70% { opacity: 1; transform: translate(-50%, -50%) scale(1.06); }
    100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  }
  @keyframes orbitSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes auroraFloat1 {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(60px, 40px) scale(1.12); }
  }
  @keyframes auroraFloat2 {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(-50px, 60px) scale(0.92); }
  }
  @keyframes crystalPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0.45), 0 0 40px rgba(56,189,248,0.4); }
    50% { box-shadow: 0 0 0 14px rgba(255,255,255,0), 0 0 60px rgba(56,189,248,0.65); }
  }
  .animate-dash {
    stroke-dasharray: 8 8;
    animation: dashFlow 1.5s linear infinite;
  }
  .animate-bubble-pop {
    animation: bubblePop 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }
  .animate-orbit {
    animation: orbitSpin 18s linear infinite;
  }
  .aurora-orb-1 { animation: auroraFloat1 16s ease-in-out infinite; }
  .aurora-orb-2 { animation: auroraFloat2 20s ease-in-out infinite; }
  .aurora-orb-3 { animation: auroraFloat1 24s ease-in-out infinite reverse; }
  .animate-crystal-pulse {
    animation: crystalPulse 1.5s ease-in-out infinite;
  }
  .glass-shine::after {
    content: '';
    position: absolute;
    top: -50%;
    left: -75%;
    width: 50%;
    height: 200%;
    background: linear-gradient(to right, transparent, rgba(255,255,255,0.28), transparent);
    transform: rotate(25deg);
    transition: left 0.6s ease;
    pointer-events: none;
  }
  .glass-shine:hover::after {
    left: 130%;
  }
`;
