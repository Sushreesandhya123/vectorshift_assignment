// BaseNode.js
// ─────────────────────────────────────────────────────────────
// Shared card abstraction for every pipeline node.
//
// Props
//   id          – React Flow node id (required)
//   label       – header text (uppercase)
//   icon        – emoji string  e.g. "🤖"
//   accentColor – hex colour driving header gradient, handle + badge tint
//   inputs      – [{ id, label }]  →  left-side target handles
//   outputs     – [{ id, label }]  →  right-side source handles
//   children    – form fields rendered in the body
//   minWidth    – card min-width in px (default 220)
//   badge       – small pill shown in the header (e.g. "2 vars")
//   selected    – injected automatically by React Flow
//
// Styling strategy
//   • Tailwind utility classes for all layout / spacing / typography
//   • CSS custom property  --accent  (set via one style prop on root)
//     is used by Tailwind arbitrary-value classes: border-[var(--accent)]
//   • Handle positioning uses a style prop for the dynamic `top` value
//     (unavoidable – Tailwind cannot generate dynamic percentage strings)
// ─────────────────────────────────────────────────────────────

import { Handle, Position } from 'reactflow';

// Evenly space handles along the node's height
const handleTop = (items, i) =>
  items.length === 1 ? '50%' : `${((i + 1) / (items.length + 1)) * 100}%`;

export const BaseNode = ({
  id,
  label       = '',
  icon        = '',
  accentColor = '#7c6fff',
  inputs      = [],
  outputs     = [],
  children,
  minWidth    = 220,
  badge,
  selected    = false,
}) => {
  const hasPorts = inputs.length > 0 || outputs.length > 0;

  return (
    // --accent is the single CSS-variable injection; everything else is Tailwind
    <div
      className={[
        'relative rounded-[14px] border-[1.5px] bg-surface',
        'transition-all duration-200 ease-out font-sans',
        selected
          ? 'border-[var(--accent)] shadow-[0_0_0_1px_var(--accent),0_0_28px_rgba(0,0,0,0.5)]'
          : 'border-border hover:border-[var(--accent)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.5)]',
      ].join(' ')}
      style={{ '--accent': accentColor, minWidth }}
    >
      {/* ── Input (target) handles ─────────────────────── */}
      {inputs.map((inp, i) => (
        <Handle
          key={inp.id}
          type="target"
          position={Position.Left}
          id={`${id}-${inp.id}`}
          style={{ top: handleTop(inputs, i), background: accentColor, borderColor: '#0d0d14' }}
        />
      ))}

      {/* ── Output (source) handles ────────────────────── */}
      {outputs.map((out, i) => (
        <Handle
          key={out.id}
          type="source"
          position={Position.Right}
          id={`${id}-${out.id}`}
          style={{ top: handleTop(outputs, i), background: accentColor, borderColor: '#0d0d14' }}
        />
      ))}

      {/* ── Header ─────────────────────────────────────── */}
      <div
        className="flex items-center gap-2 px-3.5 py-2.5 border-b border-border rounded-t-[13px]"
        style={{ background: `linear-gradient(120deg, ${accentColor}20 0%, transparent 65%)` }}
      >
        {icon && (
          <span className="text-base leading-none select-none" aria-hidden="true">
            {icon}
          </span>
        )}
        <span className="flex-1 text-[11px] font-bold uppercase tracking-widest text-slate-200">
          {label}
        </span>
        {badge && (
          <span
            className="text-[9px] font-mono px-1.5 py-0.5 rounded border text-[var(--accent)]"
            style={{ background: `${accentColor}18`, borderColor: `${accentColor}40` }}
          >
            {badge}
          </span>
        )}
      </div>

      {/* ── Port legend ─────────────────────────────────── */}
      {hasPorts && (
        <div className="flex justify-between gap-2 px-3.5 py-2 border-b border-border">
          {/* inputs */}
          <div className="flex flex-col gap-1">
            {inputs.map((inp) => (
              <div key={inp.id} className="flex items-center gap-1.5 h-[18px]">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: accentColor }}
                />
                <span className="text-[10px] text-muted font-medium">{inp.label}</span>
              </div>
            ))}
          </div>
          {/* outputs */}
          <div className="flex flex-col gap-1 items-end">
            {outputs.map((out) => (
              <div key={out.id} className="flex items-center gap-1.5 h-[18px]">
                <span className="text-[10px] text-muted font-medium">{out.label}</span>
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: accentColor }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Body ────────────────────────────────────────── */}
      {children && <div className="px-3.5 py-3">{children}</div>}
    </div>
  );
};
