import { Handle, Position } from 'reactflow';

const positionMap = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

export default function BaseNode({ id, title, children, handles = [], className = '', style }) {
  // Example output: { left: [..], right: [..] }
  const handlesGroupedByPosition = handles.reduce((grouped, handleConfig) => {
    if (!grouped[handleConfig.position]) {
      grouped[handleConfig.position] = [];
    }
    grouped[handleConfig.position].push(handleConfig);
    return grouped;
  }, {});
  // console.log("handles", handles)

  return (
    <div
      className={`rounded-lg bg-[color:var(--bg-1)] p-4 min-w-3xs max-w-md text-[color:var(--text-0)] shadow-purple-100 hover:shadow-lg hover:scale-110 border border-[color:var(--border-0)] hover:border-[color:var(--accent-0)] backdrop-blur-lg ${className} `}
      style={style}
    >
      <h1 className="text-md font-medium">{title}</h1>
      <div className="flex flex-col gap-2 mt-2">{children}</div>

      {handles.map((handleConfig) => {
        const sameSideHandles = handlesGroupedByPosition[handleConfig.position] || [handleConfig];
        const handleIndexOnSide = sameSideHandles.findIndex(
          (currentHandle) => currentHandle.id === handleConfig.id
        );
        const topPercent = `${((handleIndexOnSide + 1) * 100) / (sameSideHandles.length + 1)}%`;

        const handleStyle = {
          background: 'var(--accent-0)',
          border: "none",
          width: 6,
          height: 6,
          ...(handleConfig.position === 'left' || handleConfig.position === 'right'
            ? { top: topPercent }
            : {}),
          ...handleConfig.style,
        };

        return (
          <Handle
            key={`${id}-${handleConfig.id}`}
            type={handleConfig.type}
            position={positionMap[handleConfig.position]}
            id={`${id}-${handleConfig.id}`}
            style={handleStyle}
          />
        );
      })}
    </div>
  );
}
