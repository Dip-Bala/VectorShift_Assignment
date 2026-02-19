// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className="
flex items-center gap-2
px-4 py-2
rounded-md
bg-[color:var(--bg-1)]
text-[color:var(--text-0)]
border border-[color:var(--border-0)]
text-sm font-medium
cursor-grab
transition-all duration-150
hover:bg-[color:var(--bg-2)]
hover:border-[color:var(--accent-0)]
hover:shadow-md
active:scale-95
"

        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        draggable
      >
          <span>{label}</span>
      </div>
    );
  };
  