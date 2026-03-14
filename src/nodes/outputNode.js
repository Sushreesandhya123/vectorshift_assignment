// outputNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

const field = 'block text-[10px] text-muted uppercase tracking-wider mb-1';
const inp   = 'nodrag w-full bg-surf2 border border-border rounded-md text-xs text-slate-200 px-2.5 py-1.5 outline-none focus:border-[var(--accent)] transition-colors';
const sel   = inp + ' cursor-pointer';

export const OutputNode = ({ id, data, selected }) => {
  const [name, setName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [type, setType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode id={id} label='Output' icon='📤' accentColor='#f59e0b'
      selected={selected} inputs={[{ id: 'value', label: 'value' }]}>
      <div className='flex flex-col gap-2'>
        <div>
          <label className={field}>Name</label>
          <input className={inp} type='text' value={name}
            onChange={e => setName(e.target.value)} placeholder='output_name' />
        </div>
        <div>
          <label className={field}>Type</label>
          <select className={sel} value={type} onChange={e => setType(e.target.value)}>
            <option value='Text'>Text</option>
            <option value='Image'>Image</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
};
