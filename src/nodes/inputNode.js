// inputNode.js
// Pattern reference: demonstrates how to use BaseNode for all other nodes.
import { useState } from 'react';
import { BaseNode } from './BaseNode';

// Shared Tailwind class strings (reused across nodes via local const)
const field = 'block text-[10px] text-muted uppercase tracking-wider mb-1';
const inp   = 'nodrag w-full bg-surf2 border border-border rounded-md text-xs text-slate-200 px-2.5 py-1.5 outline-none focus:border-[var(--accent)] transition-colors';
const sel   = 'nodrag w-full bg-surf2 border border-border rounded-md text-xs text-slate-200 px-2.5 py-1.5 outline-none focus:border-[var(--accent)] transition-colors cursor-pointer';

export const InputNode = ({ id, data, selected }) => {
  const [name, setName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [type, setType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      label="Input"
      icon="📥"
      accentColor="#22d3a5"
      selected={selected}
      outputs={[{ id: 'value', label: 'value' }]}
    >
      <div className="flex flex-col gap-2">
        <div>
          <label className={field}>Name</label>
          <input className={inp} type="text" value={name}
            onChange={e => setName(e.target.value)} placeholder="input_name" />
        </div>
        <div>
          <label className={field}>Type</label>
          <select className={sel} value={type} onChange={e => setType(e.target.value)}>
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
};
