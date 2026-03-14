// databaseNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

const field = 'block text-[10px] text-muted uppercase tracking-wider mb-1';
const inp   = 'nodrag w-full bg-surf2 border border-border rounded-md text-xs text-slate-200 px-2.5 py-1.5 outline-none focus:border-[var(--accent)] transition-colors';
const sel   = inp + ' cursor-pointer';

export const DatabaseNode = ({ id, data, selected }) => {
  const [op, setOp]       = useState(data?.operation || 'SELECT');
  const [table, setTable] = useState(data?.table || '');

  return (
    <BaseNode id={id} label="Database" icon="🗄️" accentColor="#a78bfa"
      selected={selected}
      inputs={[{ id: 'query', label: 'query' }]}
      outputs={[{ id: 'result', label: 'result' }]}>
      <div className="flex flex-col gap-2">
        <div>
          <label className={field}>Operation</label>
          <select className={sel} value={op} onChange={e => setOp(e.target.value)}>
            <option value="SELECT">SELECT</option>
            <option value="INSERT">INSERT</option>
            <option value="UPDATE">UPDATE</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
        <div>
          <label className={field}>Table</label>
          <input className={inp} type="text" value={table}
            onChange={e => setTable(e.target.value)} placeholder="table_name" />
        </div>
      </div>
    </BaseNode>
  );
};