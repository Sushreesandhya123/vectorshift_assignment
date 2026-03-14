// draggableNode.js
export const DraggableNode = ({ type, label, icon, color = '#6366f1' }) => {
  const onDragStart = (e) => {
    e.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }));
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="group flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surf2 border-l-[3px] border border-border cursor-grab select-none shrink-0 transition-all duration-150 hover:bg-surf3 hover:-translate-y-px"
      style={{ borderLeftColor: color }}
      draggable
      onDragStart={onDragStart}
    >
      <span className="text-sm leading-none" aria-hidden="true">{icon}</span>
      <span className="text-[11px] font-medium text-dim group-hover:text-slate-200 transition-colors whitespace-nowrap">
        {label}
      </span>
    </div>
  );
};
