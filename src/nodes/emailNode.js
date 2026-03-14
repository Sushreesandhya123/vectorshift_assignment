// emailNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

const field = 'block text-[10px] text-muted uppercase tracking-wider mb-1';
const inp   = 'nodrag w-full bg-surf2 border border-border rounded-md text-xs text-slate-200 px-2.5 py-1.5 outline-none focus:border-[var(--accent)] transition-colors';

export const EmailNode = ({ id, data, selected }) => {
  const [to, setTo]           = useState(data?.to || '');
  const [subject, setSubject] = useState(data?.subject || '');

  return (
    <BaseNode id={id} label="Email" icon="✉️" accentColor="#f472b6"
      selected={selected}
      inputs={[{ id: 'content', label: 'content' }, { id: 'recipient', label: 'recipient' }]}
      outputs={[{ id: 'status', label: 'status' }]}>
      <div className="flex flex-col gap-2">
        <div>
          <label className={field}>To</label>
          <input className={inp} type="text" value={to}
            onChange={e => setTo(e.target.value)} placeholder="recipient@email.com" />
        </div>
        <div>
          <label className={field}>Subject</label>
          <input className={inp} type="text" value={subject}
            onChange={e => setSubject(e.target.value)} placeholder="Email subject" />
        </div>
      </div>
    </BaseNode>
  );
};