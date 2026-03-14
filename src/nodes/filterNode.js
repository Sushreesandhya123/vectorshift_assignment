// filterNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

const field = 'block text-[10px] text-muted uppercase tracking-wider mb-1';
const inp   = 'nodrag w-full bg-surf2 border border-border rounded-md text-xs text-slate-200 px-2.5 py-1.5 outline-none focus:border-[var(--accent)] transition-colors';
const sel   = inp + ' cursor-pointer';

export const FilterNode = ({ id, data, selected }) => {
  const [condition, setCondition] = useState(data?.condition || 'contains');
  const [value, setValue]         = useState(data?.value || '');

  return (
    <BaseNode id={id} label="Filter" icon="🔍" accentColor="#fb923c"
      selected={selected}
      inputs={[{ id: 'data', label: 'data' }]}
      outputs={[{ id: 'pass', label: 'pass' }, { id: 'fail', label: 'fail' }]}>
      <div className="flex flex-col gap-2">
        <div>
          <label className={field}>Condition</label>
          <select className={sel} value={condition} onChange={e => setCondition(e.target.value)}>
            <option value="contains">contains</option>
            <option value="equals">equals</option>
            <option value="startsWith">starts with</option>
            <option value="endsWith">ends with</option>
            <option value="gt">greater than</option>
            <option value="lt">less than</option>
          </select>
        </div>
        <div>
          <label className={field}>Value</label>
          <input className={inp} type="text" value={value}
            onChange={e => setValue(e.target.value)} placeholder="filter value" />
        </div>
      </div>
    </BaseNode>
  );
};