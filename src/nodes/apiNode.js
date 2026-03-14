// apiNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

const field = 'block text-[10px] text-muted uppercase tracking-wider mb-1';
const inp   = 'nodrag w-full bg-surf2 border border-border rounded-md text-xs text-slate-200 px-2.5 py-1.5 outline-none focus:border-[var(--accent)] transition-colors';
const sel   = inp + ' cursor-pointer';

const METHOD_COLOR = { GET: '#22d3a5', POST: '#60a5fa', PUT: '#f59e0b', DELETE: '#f87171' };

export const APINode = ({ id, data, selected }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl]       = useState(data?.url || '');

  return (
    <BaseNode id={id} label="API Request" icon="🌐" accentColor="#38bdf8"
      selected={selected}
      inputs={[{ id: 'body', label: 'body' }]}
      outputs={[{ id: 'response', label: 'response' }, { id: 'status', label: 'status' }]}>
      <div className="flex flex-col gap-2">
        <div>
          <label className={field}>Method</label>
          <select className={sel} value={method} onChange={e => setMethod(e.target.value)}
            style={{ color: METHOD_COLOR[method] || '#e2e8f0' }}>
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
        <div>
          <label className={field}>URL</label>
          <input className={inp} type="text" value={url}
            onChange={e => setUrl(e.target.value)} placeholder="https://api.example.com/…" />
        </div>
      </div>
    </BaseNode>
  );
};