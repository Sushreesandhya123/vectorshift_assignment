// llmNode.js
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data, selected }) => (
  <BaseNode id={id} label="LLM" icon="🤖" accentColor="#7c6fff" selected={selected}
    inputs={[{ id: 'system', label: 'system' }, { id: 'prompt', label: 'prompt' }]}
    outputs={[{ id: 'response', label: 'response' }]}
  >
    <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-surf2 border border-border">
      <span className="w-1.5 h-1.5 rounded-full bg-[#22d3a5] shrink-0" />
      <span className="text-[11px] text-dim">GPT-4 · Claude 3 · Gemini</span>
    </div>
  </BaseNode>
);
