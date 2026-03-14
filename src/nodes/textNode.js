// textNode.js
import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { BaseNode } from './BaseNode';

const extractVariables = (text) => {
  const regex = /\{\{(\w+)\}\}/g;
  const seen = new Set();
  let match;
  while ((match = regex.exec(text)) !== null) seen.add(match[1]);
  return Array.from(seen);
};

export const TextNode = ({ id, data, selected }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  const variables = useMemo(() => extractVariables(text), [text]);

  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  useEffect(() => { autoResize(); }, [autoResize]);

  const handleChange = (e) => {
    setText(e.target.value);
    autoResize();
  };

  const inputs = useMemo(
    () => variables.map((v) => ({ id: v, label: v })),
    [variables]
  );

  return (
    <BaseNode
      id={id}
      label="Text"
      icon="📝"
      accentColor="#60a5fa"
      selected={selected}
      inputs={inputs}
      outputs={[{ id: 'output', label: 'output' }]}
      badge={variables.length > 0 ? `${variables.length} var${variables.length !== 1 ? 's' : ''}` : undefined}
      minWidth={260}
    >
      <div className="flex flex-col gap-2">
        <label className="block text-[10px] text-muted uppercase tracking-wider">Content</label>
        <textarea
          ref={textareaRef}
          className="nodrag nopan w-full bg-surf2 border border-border rounded-md text-xs text-slate-200 px-2.5 py-1.5 outline-none focus:border-[var(--accent)] transition-colors resize-none overflow-hidden"
          value={text}
          onChange={handleChange}
          placeholder="Type text with {{variables}}…"
          rows={2}
        />
        {variables.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {variables.map((v) => (
              <span
                key={v}
                className="text-[9px] font-mono px-1.5 py-0.5 rounded border text-[var(--accent)]"
                style={{ background: '#60a5fa18', borderColor: '#60a5fa40' }}
              >
                {`{{${v}}}`}
              </span>
            ))}
          </div>
        )}
      </div>
    </BaseNode>
  );
};
