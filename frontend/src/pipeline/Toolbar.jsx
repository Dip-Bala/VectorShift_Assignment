import { DraggableNode } from './DraggableNode';
import { SubmitButton } from './Submit';
import { NODE_REGISTRY } from '../nodes/registry';

export const PipelineToolbar = () => {
  return (
  <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-[color:var(--bg-0)] border-b border-[color:var(--border-0)] backdrop-blur-md">

      <div className="flex gap-2 flex-wrap">
        {NODE_REGISTRY.map((node) => (
          <DraggableNode key={node.type} type={node.type} label={node.label} />
        ))}
      </div>
      <SubmitButton />
    </div>
  );
};