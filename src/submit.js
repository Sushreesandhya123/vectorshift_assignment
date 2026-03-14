// submit.js
import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (s) => ({ nodes: s.nodes, edges: s.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [status, setStatus]   = useState('idle');
  const [result, setResult]   = useState(null);
  const [modal,  setModal]    = useState(false);

  const handleSubmit = async () => {
    setStatus('loading');
    setResult(null);
    try {
      const res  = await fetch('http://localhost:8000/pipelines/parse', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ nodes, edges }),
      });
      const data = await res.json();
      setResult(data);
      setStatus('success');
      setModal(true);
    } catch {
      setStatus('error');
    }
    setTimeout(() => setStatus('idle'), 4000);
  };

  const btnClass =
    status === 'success' ? 'bg-emerald-500 hover:bg-emerald-400' :
    status === 'error'   ? 'bg-red-500 hover:bg-red-400'         :
                           'bg-[#7c6fff] hover:bg-[#9d8fff]';

  return (
    <>
      <footer className="flex items-center justify-center gap-4 px-5 py-3 bg-surface border-t border-border shrink-0">
        <span className="text-[11px] text-muted">
          {nodes.length} node{nodes.length !== 1 ? 's' : ''} · {edges.length} edge{edges.length !== 1 ? 's' : ''}
        </span>

        <button
          onClick={handleSubmit}
          disabled={status === 'loading'}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg text-[13px] font-semibold text-white transition-all duration-200 shadow-[0_2px_12px_rgba(124,111,255,0.35)] disabled:opacity-70 disabled:cursor-not-allowed ${btnClass}`}
        >
          {status === 'loading' && (
            <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          )}
          {status === 'loading' ? 'Running\u2026' :
           status === 'success' ? 'Done!'         :
           status === 'error'   ? 'Failed'        : 'Run Pipeline'}
        </button>
      </footer>

      {modal && result && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setModal(false)}
        >
          <div
            className="bg-surface border border-border rounded-2xl p-6 w-[320px] shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-slate-200">Pipeline Result</span>
              <button
                onClick={() => setModal(false)}
                className="text-muted hover:text-slate-200 transition-colors text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center py-2.5 px-3 bg-surf2 rounded-lg border border-border">
                <span className="text-[11px] text-muted uppercase tracking-wider">Nodes</span>
                <span className="text-sm font-mono font-bold text-slate-200">{result.num_nodes}</span>
              </div>
              <div className="flex justify-between items-center py-2.5 px-3 bg-surf2 rounded-lg border border-border">
                <span className="text-[11px] text-muted uppercase tracking-wider">Edges</span>
                <span className="text-sm font-mono font-bold text-slate-200">{result.num_edges}</span>
              </div>
              <div className="flex justify-between items-center py-2.5 px-3 bg-surf2 rounded-lg border border-border">
                <span className="text-[11px] text-muted uppercase tracking-wider">Is DAG</span>
                <span className={`text-sm font-mono font-bold ${result.is_dag ? 'text-[#22d3a5]' : 'text-red-400'}`}>
                  {result.is_dag ? 'Yes' : 'No'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setModal(false)}
              className="mt-4 w-full py-2 rounded-lg bg-[#7c6fff] hover:bg-[#9d8fff] text-white text-[13px] font-semibold transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
