import BaseNode from './BaseNode';

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      handles={[
        { id: 'system', position: 'left', type: 'target' },
        { id: 'prompt', position: 'left', type: 'target' },
        { id: 'response', position: 'right', type: 'source' },
      ]}
    >
      <div className="text-xs text-gray-700">This is an LLM node.</div>
    </BaseNode>
  );
};
