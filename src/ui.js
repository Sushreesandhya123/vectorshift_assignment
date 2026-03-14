// ui.js — React Flow canvas
import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

import { InputNode    } from './nodes/inputNode';
import { LLMNode      } from './nodes/llmNode';
import { OutputNode   } from './nodes/outputNode';
import { TextNode     } from './nodes/textNode';
import { EmailNode    } from './nodes/emailNode';
import { APINode      } from './nodes/apiNode';
import { DatabaseNode } from './nodes/databaseNode';
import { FilterNode   } from './nodes/filterNode';
import { MathNode     } from './nodes/mathNode';

import 'reactflow/dist/style.css';

const gridSize   = 24;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput:  InputNode,
  llm:          LLMNode,
  customOutput: OutputNode,
  text:         TextNode,
  email:        EmailNode,
  api:          APINode,
  database:     DatabaseNode,
  filter:       FilterNode,
  math:         MathNode,
};

const minimapColor = {
  customInput:  '#22d3a5',
  customOutput: '#f59e0b',
  llm:          '#7c6fff',
  text:         '#60a5fa',
  email:        '#f472b6',
  api:          '#38bdf8',
  database:     '#a78bfa',
  filter:       '#fb923c',
  math:         '#34d399',
};

const selector = (state) => ({
  nodes:         state.nodes,
  edges:         state.edges,
  getNodeID:     state.getNodeID,
  addNode:       state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect:     state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper  = useRef(null);
  const [rfInstance, setRfInstance] = useState(null);

  const {
    nodes, edges, getNodeID, addNode,
    onNodesChange, onEdgesChange, onConnect,
  } = useStore(selector, shallow);

  const onDrop = useCallback((event) => {
    event.preventDefault();
    const bounds = reactFlowWrapper.current.getBoundingClientRect();
    const raw    = event?.dataTransfer?.getData('application/reactflow');
    if (!raw) return;

    const { nodeType: type } = JSON.parse(raw);
    if (!type) return;

    const position = rfInstance.project({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });

    const nodeID  = getNodeID(type);
    addNode({ id: nodeID, type, position, data: { id: nodeID, nodeType: type } });
  }, [rfInstance]);   // eslint-disable-line react-hooks/exhaustive-deps

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div ref={reactFlowWrapper} style={{ flex: 1, minHeight: 0 }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setRfInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
        connectionLineStyle={{ stroke: '#7c6fff', strokeWidth: 2 }}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: true,
          style: { stroke: '#7c6fff', strokeWidth: 2 },
        }}
        fitView
      >
        <Background variant="dots" color="#2a2a3e" gap={gridSize} size={1.5} />
        <Controls />
        <MiniMap
          nodeColor={(n) => minimapColor[n.type] || '#4a5280'}
          maskColor="rgba(13,13,20,0.8)"
          style={{ background: '#1a1a28', border: '1px solid #2a2a3e', borderRadius: 10 }}
        />
      </ReactFlow>
    </div>
  );
};
