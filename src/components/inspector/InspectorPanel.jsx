import { BookOpen, Code2, Wrench, IndianRupee } from 'lucide-react';
import { CATEGORY_STYLES } from '../../data/categoryStyles';
import { ICON_MAP } from '../../data/iconMap';
import OverviewTab from './OverviewTab';
import CodeTab from './CodeTab';
import ActionTab from './ActionTab';

// ============================================================================
// InspectorPanel: Right side panel showing node details with 3 tabs
// ============================================================================

export default function InspectorPanel({
  selectedNode,
  activeTab,
  setActiveTab,
  copiedCode,
  completedActions,
  expandedIds,
  onCopyCode,
  onToggleAction,
  onToggleExpand,
  onFocusParent,
  setSelectedId
}) {
  const style = CATEGORY_STYLES[selectedNode.category];
  const SelectedIcon = ICON_MAP[selectedNode.icon] || ICON_MAP.Rocket;

  return (
    <aside className="w-full lg:w-[430px] xl:w-[470px] h-[46vh] lg:h-full bg-white/[0.05] border-t lg:border-t-0 lg:border-l border-white/15 backdrop-blur-2xl flex flex-col overflow-hidden z-20 shadow-[-10px_0_40px_rgba(0,0,0,0.5)]">
      {/* Crystal Inspector Header */}
      <div className={`p-4 bg-gradient-to-r ${style.glassBg} border-b border-white/15 backdrop-blur-xl`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/15 border border-white/30 backdrop-blur-md shadow-inner">
              <SelectedIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                <span className="text-[10px] uppercase tracking-wider font-bold text-white/85">
                  {selectedNode.subtitle}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/30 border border-white/20 text-cyan-200 font-semibold">
                  {selectedNode.phase}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                {selectedNode.title}
              </h2>
            </div>
          </div>

          {selectedNode.parentId && (
            <button
              onClick={() => onFocusParent(selectedNode.parentId)}
              className="shrink-0 text-[11px] px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition"
            >
              ↑ Parent
            </button>
          )}
        </div>

        {/* Cost Pill */}
        <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-white/90 bg-black/25 border border-white/15 rounded-xl px-2.5 py-1 w-fit">
          <IndianRupee className="w-3.5 h-3.5 text-emerald-300" />
          <span className="text-slate-300">Est. Cost:</span>
          <span className="font-semibold text-emerald-200">{selectedNode.estCost}</span>
        </div>

        {/* 3 Interactive Glass Tabs */}
        <div className="mt-3 grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-black/30 border border-white/15">
          {[
            { id: 'overview', Icon: BookOpen, label: 'Overview' },
            { id: 'code',     Icon: Code2,   label: 'Code & Stack' },
            { id: 'actions',  Icon: Wrench,  label: 'Action Plan' }
          ].map(({ id, Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === id
                  ? 'bg-white/20 text-white shadow-sm border border-white/25'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Tab Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 select-text">
        {activeTab === 'overview' && <OverviewTab node={selectedNode} />}
        {activeTab === 'code' && (
          <CodeTab
            node={selectedNode}
            style={style}
            copiedCode={copiedCode}
            onCopyCode={onCopyCode}
          />
        )}
        {activeTab === 'actions' && (
          <ActionTab
            node={selectedNode}
            completedActions={completedActions}
            expandedIds={expandedIds}
            onToggleAction={onToggleAction}
            onToggleExpand={onToggleExpand}
            setSelectedId={setSelectedId}
          />
        )}
      </div>
    </aside>
  );
}
