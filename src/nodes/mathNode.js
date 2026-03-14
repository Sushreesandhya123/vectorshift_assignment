// mathNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

const field = 'block text-[10px] text-muted uppercase tracking-wider mb-1';
const sel   = 'nodrag w-full bg-surf2 border border-border rounded-md text-xs text-slate-200 px-2.5 py-1.5 outline-none focus:border-[var(--accent)] transition-colors cursor-pointer';

export const MathNode = ({ id, data, selected }) => {
  const [op, setOp] = useState(data?.operation || 'add');

  return (
    <BaseNode id={id} label="Math" icon="🔢" accentColor="#34d399"
      selected={selected}
      inputs={[{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }]}
      outputs={[{ id: 'result', label: 'result' }]}>
      <div>
        <label className={field}>Operation</label>
        <select className={sel} value={op} onChange={e => setOp(e.target.value)}>
          <option value="add">add  ( a + b )</option>
          <option value="subtract">subtract  ( a − b )</option>
          <option value="multiply">multiply  ( a × b )</option>
          <option value="divide">divide  ( a ÷ b )</option>
          <option value="mod">modulo  ( a % b )</option>
          <option value="power">power  ( a ^ b )</option>
        </select>
      </div>
    </BaseNode>
  );
};