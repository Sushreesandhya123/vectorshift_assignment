// toolbar.js
import { DraggableNode } from './draggableNode';

const NODE_CATALOG = [
  { type: 'customInput',  label: 'Input',    icon: '📥', color: '#22d3a5' },
  { type: 'customOutput', label: 'Output',   icon: '📤', color: '#f59e0b' },
  { type: 'llm',          label: 'LLM',      icon: '🤖', color: '#7c6fff' },
  { type: 'text',         label: 'Text',     icon: '📝', color: '#60a5fa' },
  { type: 'email',        label: 'Email',    icon: '✉️', color: '#f472b6' },
  { type: 'api',          label: 'API',      icon: '🌐', color: '#38bdf8' },
  { type: 'database',     label: 'Database', icon: '🗄️', color: '#a78bfa' },
  { type: 'filter',       label: 'Filter',   icon: '🔍', color: '#fb923c' },
  { type: 'math',         label: 'Math',     icon: '🔢', color: '#34d399' },
];

export const PipelineToolbar = () => (
  <header className="flex items-center gap-3 px-5 h-[56px] bg-surface border-b border-border shrink-0 z-20">
    {/* Brand */}
    <div className="flex items-center gap-2 mr-2 shrink-0">
      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7c6fff] to-[#a78bfa] flex items-center justify-content shrink-0">
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="mx-auto">
          <circle cx="3"  cy="7.5" r="2"   fill="#fff" />
          <circle cx="12" cy="4"   r="2"   fill="#fff" />
          <circle cx="12" cy="11"  r="2"   fill="#fff" />
          <line x1="5" y1="7.5" x2="10" y2="4"  stroke="#fff" strokeWidth="1.2" />
          <line x1="5" y1="7.5" x2="10" y2="11" stroke="#fff" strokeWidth="1.2" />
        </svg>
      </div>
      <span className="text-[15px] font-bold text-slate-100 tracking-tight whitespace-nowrap">
        PipelineAI
      </span>
    </div>

    {/* Divider */}
    <div className="w-px h-7 bg-border shrink-0" />

    {/* Node palette */}
    <div className="flex items-center gap-2 overflow-x-auto flex-1 pb-0.5">
      {NODE_CATALOG.map((n) => (
        <DraggableNode key={n.type} type={n.type} label={n.label} icon={n.icon} color={n.color} />
      ))}
    </div>
  </header>
);
