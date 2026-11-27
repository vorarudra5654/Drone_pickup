import { Copy, Check } from 'lucide-react';

// ============================================================================
// CodeTab: Tech stack badges + syntax-highlighted code snippet with copy
// ============================================================================

export default function CodeTab({ node, style, copiedCode, onCopyCode }) {
  return (
    <>
      <div>
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
          Required Tech &amp; Hardware Stack
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {node.techStack.map((tech) => (
            <span
              key={tech}
              className={`px-2.5 py-1 rounded-xl text-xs font-medium border backdrop-blur-md ${style.badge}`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-black/50 border border-white/20 overflow-hidden backdrop-blur-xl">
        <div className="flex items-center justify-between px-3 py-2 bg-white/[0.06] border-b border-white/10">
          <span className="text-xs font-semibold text-cyan-200">
            {node.codeTitle}
          </span>
          <button
            onClick={() => onCopyCode(node.codeSnippet)}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] text-white transition"
          >
            {copiedCode ? (
              <>
                <Check className="w-3 h-3 text-emerald-300" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                Copy
              </>
            )}
          </button>
        </div>
        <pre className="p-3 text-[11px] font-mono text-emerald-200 overflow-x-auto leading-relaxed">
          <code>{node.codeSnippet}</code>
        </pre>
      </div>
    </>
  );
}
